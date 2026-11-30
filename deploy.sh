#!/bin/sh
set -eu
umask 077

IMAGE_REPOSITORY=ghcr.io/ternary-club/documentation-website
KEEP_IMAGES=${KEEP_IMAGES:-5}

if [ -z "${IMAGE_TAG:-}" ]; then
  echo "IMAGE_TAG is required, for example: IMAGE_TAG=sha-0123abc ./deploy.sh" >&2
  exit 1
fi

cd "$(dirname "$0")"
touch .env
previous_tag=$(sed -n 's/^IMAGE_TAG=//p' .env | tail -n 1)

echo "=== Deploying $IMAGE_REPOSITORY:$IMAGE_TAG (running: ${previous_tag:-none}) ==="

echo "1/3 Pulling the image..."
docker pull --quiet "$IMAGE_REPOSITORY:$IMAGE_TAG"

echo "2/3 Starting the site..."
{ grep -v '^IMAGE_TAG=' .env || true; echo "IMAGE_TAG=$IMAGE_TAG"; } > .env.next
cat .env.next > .env
rm .env.next
docker compose up -d --wait --wait-timeout 120

echo "3/3 Removing old images..."
docker image ls "$IMAGE_REPOSITORY" --format '{{.Tag}}' \
  | grep '^sha-' \
  | grep -vx -e "$IMAGE_TAG" -e "${previous_tag:-$IMAGE_TAG}" \
  | tail -n +"$((KEEP_IMAGES - 1))" \
  | while read -r tag; do docker image rm "$IMAGE_REPOSITORY:$tag" > /dev/null || true; done

echo "=== Deployed $IMAGE_TAG ==="
echo "Rollback: IMAGE_TAG=${previous_tag:-<previous tag>} ./deploy.sh"
docker compose ps
