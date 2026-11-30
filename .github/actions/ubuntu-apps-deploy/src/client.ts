import { SIGNATURE_HEADER, signRequest, TIMESTAMP_HEADER } from "./signature.ts";

type DeployView = { id: string; state: string; error: string | null; log: string; logLength: number };
type Reply = { status: number; body: Record<string, unknown> | undefined };

const POLL_INTERVAL_MS = 5_000;
const MAX_ATTEMPTS = 5;
const RETRYABLE_STATUSES = new Set([502, 503, 504, 520, 521, 522, 523, 524, 530]);
const FINAL_STATES = new Set(["succeeded", "failed"]);

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required`);
  return value;
}

const baseUrl = required("DEPLOY_URL").replace(/\/+$/, "");
const project = required("DEPLOY_PROJECT");
const secret = required("DEPLOY_SECRET");
const accessClientId = required("DEPLOY_ACCESS_CLIENT_ID");
const accessClientSecret = required("DEPLOY_ACCESS_CLIENT_SECRET");
const sha = required("DEPLOY_SHA");
const token = required("DEPLOY_GITHUB_TOKEN");
const actor = required("DEPLOY_ACTOR");
const timeoutMs = Number(process.env.DEPLOY_TIMEOUT_MINUTES ?? "20") * 60_000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function fail(message: string): never {
  process.stdout.write(`::error::${message}\n`);
  process.exit(1);
}

async function call(method: "GET" | "POST", path: string, body = ""): Promise<Reply> {
  for (let attempt = 1; ; attempt++) {
    const timestamp = Math.floor(Date.now() / 1000);
    try {
      const response = await fetch(`${baseUrl}${path}`, {
        method,
        body: method === "POST" ? body : undefined,
        redirect: "manual",
        signal: AbortSignal.timeout(30_000),
        headers: {
          "content-type": "application/json",
          "cf-access-client-id": accessClientId,
          "cf-access-client-secret": accessClientSecret,
          [TIMESTAMP_HEADER]: String(timestamp),
          [SIGNATURE_HEADER]: signRequest(secret, timestamp, method, path, body),
        },
      });
      if (RETRYABLE_STATUSES.has(response.status) && attempt < MAX_ATTEMPTS) {
        process.stdout.write(`deploy-hook answered ${response.status}, retrying\n`);
        await sleep(attempt * 3_000);
        continue;
      }
      if (response.status >= 300 && response.status < 400) fail("Cloudflare Access did not accept the deploy service token");
      const text = await response.text();
      try {
        return { status: response.status, body: JSON.parse(text) as Record<string, unknown> };
      } catch {
        return { status: response.status, body: undefined };
      }
    } catch (error) {
      if (attempt >= MAX_ATTEMPTS) throw error;
      process.stdout.write(`deploy-hook unreachable (${error instanceof Error ? error.message : error}), retrying\n`);
      await sleep(attempt * 3_000);
    }
  }
}

const submitted = await call("POST", `/projects/${project}/deploys`, JSON.stringify({ sha, token, actor }));
if (submitted.status !== 202 || typeof submitted.body?.id !== "string") {
  fail(`deploy-hook refused the deploy (${submitted.status}): ${String(submitted.body?.error ?? "no details")}`);
}
const id = submitted.body.id;
process.stdout.write(`Deploy ${id} queued for ${project} at ${sha}\n`);

const deadline = Date.now() + timeoutMs;
let offset = 0;
for (;;) {
  await sleep(POLL_INTERVAL_MS);
  const polled = await call("GET", `/projects/${project}/deploys/${id}?since=${offset}`);
  if (polled.status !== 200 || !polled.body) fail(`deploy-hook answered ${polled.status} while following deploy ${id}`);
  const deploy = polled.body as unknown as DeployView;
  if (deploy.log) process.stdout.write(deploy.log);
  offset = deploy.logLength;
  if (FINAL_STATES.has(deploy.state)) {
    if (deploy.state === "failed") fail(`Deploy ${id} failed: ${deploy.error ?? "see the log above"}`);
    process.stdout.write(`Deploy ${id} succeeded\n`);
    process.exit(0);
  }
  if (Date.now() > deadline) fail(`Stopped following deploy ${id} after ${timeoutMs / 60_000} minutes; it may still finish on the server`);
}
