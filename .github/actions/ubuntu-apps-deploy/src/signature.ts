import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const TIMESTAMP_HEADER = "x-deploy-timestamp";
export const SIGNATURE_HEADER = "x-deploy-signature";
export const MAX_CLOCK_SKEW_SECONDS = 300;

export function signRequest(secret: string, timestamp: number, method: string, path: string, body: string): string {
  const bodyHash = createHash("sha256").update(body).digest("hex");
  return createHmac("sha256", secret)
    .update(`${timestamp}\n${method.toUpperCase()}\n${path}\n${bodyHash}`)
    .digest("hex");
}

export type Check = { ok: true } | { ok: false; reason: string };

export type SignedRequest = {
  secret: string;
  timestamp: string | undefined;
  signature: string | undefined;
  method: string;
  path: string;
  body: string;
  nowSeconds: number;
};

export function verifySignedRequest(request: SignedRequest): Check {
  if (!request.timestamp || !/^\d{1,12}$/.test(request.timestamp)) return { ok: false, reason: "missing timestamp" };
  const timestamp = Number(request.timestamp);
  if (Math.abs(request.nowSeconds - timestamp) > MAX_CLOCK_SKEW_SECONDS) return { ok: false, reason: "timestamp outside the allowed window" };
  if (!request.signature || !/^[a-f0-9]{64}$/.test(request.signature)) return { ok: false, reason: "missing signature" };
  const expected = Buffer.from(signRequest(request.secret, timestamp, request.method, request.path, request.body), "hex");
  const received = Buffer.from(request.signature, "hex");
  return timingSafeEqual(expected, received) ? { ok: true } : { ok: false, reason: "signature mismatch" };
}

export function createReplayGuard(windowSeconds = MAX_CLOCK_SKEW_SECONDS * 2) {
  const seen = new Map<string, number>();
  return function firstUse(signature: string, nowSeconds: number): boolean {
    for (const [known, expiresAt] of seen) if (expiresAt <= nowSeconds) seen.delete(known);
    if (seen.has(signature)) return false;
    seen.set(signature, nowSeconds + windowSeconds);
    return true;
  };
}
