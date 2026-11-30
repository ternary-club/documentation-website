# syntax=docker/dockerfile:1
FROM node:24-bookworm AS toolchain
ARG ZIG_VERSION=0.17.1
ARG ZIG_SHA256=3581863e3cbcfd0fce0efc682ce7e9e93da96668a977791d356a26d2a7e9b17a
RUN apt-get update && apt-get install -y --no-install-recommends cmake && rm -rf /var/lib/apt/lists/*
RUN curl -fsSLo /tmp/zig.tar.xz "https://ziglang.org/download/$ZIG_VERSION/zig-x86_64-linux-$ZIG_VERSION.tar.xz" \
 && echo "$ZIG_SHA256  /tmp/zig.tar.xz" | sha256sum -c - \
 && mkdir /opt/zig && tar -xJf /tmp/zig.tar.xz -C /opt/zig --strip-components=1 && rm /tmp/zig.tar.xz
ENV PATH=/opt/zig:$PATH
ARG TOOLCHAIN_REF=v1.0.0
ADD https://github.com/ternary-club/taylor.git#${TOOLCHAIN_REF} /src/taylor
ADD https://github.com/ternary-club/terryc.git#${TOOLCHAIN_REF} /src/terryc
ADD https://github.com/ternary-club/truman.git#${TOOLCHAIN_REF} /src/truman
ADD https://github.com/ternary-club/playground-frontend.git#${TOOLCHAIN_REF} /src/playground-frontend
WORKDIR /src
RUN cmake -S truman -B truman/build -DCMAKE_BUILD_TYPE=Release \
      -DFETCHCONTENT_SOURCE_DIR_TAYLOR=/src/taylor -DFETCHCONTENT_SOURCE_DIR_TERRYC=/src/terryc \
 && cmake --build truman/build \
 && playground-frontend/wasm/build.sh

FROM toolchain AS deps
WORKDIR /src/documentation-website
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS build
COPY . .
RUN npm run build

FROM caddy:2.11.9-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /src/documentation-website/build /srv
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO /dev/null http://127.0.0.1:8080/ || exit 1
