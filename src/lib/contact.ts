import { createHash, timingSafeEqual } from "crypto";

export interface ContactMessage {
  name: string;
  email: string;
  company: string;
  message: string;
}

export const MOST_BODY_BYTES = 10_000;

const LONGEST = { name: 100, email: 254, company: 200, message: 5000 } as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The message a visitor sent, cleaned up, or null when it is not one we will keep. */
export function contactMessageFrom(body: unknown): ContactMessage | null {
  if (typeof body !== "object" || body === null) return null;
  const fields = body as Record<string, unknown>;
  const name = textOf(fields.name, LONGEST.name);
  const email = textOf(fields.email, LONGEST.email);
  const company = fields.company === undefined ? "" : textOf(fields.company, LONGEST.company);
  const message = textOf(fields.message, LONGEST.message);
  if (!name || !email || company === null || !message) return null;
  if (!EMAIL.test(email)) return null;
  return { name, email, company, message };
}

function textOf(value: unknown, longest: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length <= longest ? text : null;
}

/** Whether the token a caller presented is the configured one. No token configured admits nobody. */
export function isAdminToken(presented: string | null, configured: string | undefined): boolean {
  if (!presented || !configured) return false;
  return timingSafeEqual(digestOf(presented), digestOf(configured));
}

function digestOf(text: string): Buffer {
  return createHash("sha256").update(text).digest();
}

/** The token in an `Authorization: Bearer <token>` header, or null. */
export function bearerTokenIn(header: string | null): string | null {
  const match = /^Bearer (.+)$/.exec(header ?? "");
  return match ? match[1] : null;
}

/** Allows each caller so many requests in a window of time, and no more. */
export class RateLimit {
  private readonly times = new Map<string, number[]>();
  private readonly most: number;
  private readonly windowMs: number;

  constructor(most: number, windowMs: number) {
    this.most = most;
    this.windowMs = windowMs;
  }

  allows(caller: string, now: number): boolean {
    const recent = (this.times.get(caller) ?? []).filter((time) => now - time < this.windowMs);
    if (recent.length >= this.most) {
      this.times.set(caller, recent);
      return false;
    }
    recent.push(now);
    this.times.set(caller, recent);
    this.forgetQuietCallers(now);
    return true;
  }

  private forgetQuietCallers(now: number) {
    for (const [caller, times] of this.times) {
      if (times.every((time) => now - time >= this.windowMs)) this.times.delete(caller);
    }
  }
}

/** Text safe to put on one line of a log. */
export function onOneLine(text: string): string {
  return text.replace(/[\r\n\t]+/g, " ");
}
