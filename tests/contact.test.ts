import assert from "node:assert/strict";
import { test } from "node:test";
import { RateLimit, bearerTokenIn, contactMessageFrom, isAdminToken, onOneLine } from "../src/lib/contact.ts";

const A_MESSAGE = { name: "Ada", email: "ada@example.com", message: "Hello" };

test("contact: a message with a name, an email and words is kept, trimmed", () => {
  const kept = contactMessageFrom({ name: " Ada ", email: "ada@example.com ", message: " Hello " });
  assert.deepEqual(kept, { name: "Ada", email: "ada@example.com", company: "", message: "Hello" });
});

test("contact: a message keeps its company when it has one", () => {
  assert.equal(contactMessageFrom({ ...A_MESSAGE, company: "Engines Ltd" })?.company, "Engines Ltd");
});

test("contact: a message with a field missing or blank is refused", () => {
  assert.equal(contactMessageFrom({ ...A_MESSAGE, name: "   " }), null);
  assert.equal(contactMessageFrom({ name: "Ada", email: "ada@example.com" }), null);
});

test("contact: a field that is not text is refused", () => {
  assert.equal(contactMessageFrom({ ...A_MESSAGE, message: { $ne: "" } }), null);
  assert.equal(contactMessageFrom({ ...A_MESSAGE, company: 7 }), null);
  assert.equal(contactMessageFrom("Hello"), null);
  assert.equal(contactMessageFrom(null), null);
});

test("contact: something that is not an email address is refused", () => {
  assert.equal(contactMessageFrom({ ...A_MESSAGE, email: "ada at example" }), null);
});

test("contact: a field longer than its limit is refused", () => {
  assert.equal(contactMessageFrom({ ...A_MESSAGE, message: "x".repeat(5001) }), null);
  assert.equal(contactMessageFrom({ ...A_MESSAGE, name: "x".repeat(101) }), null);
  assert.notEqual(contactMessageFrom({ ...A_MESSAGE, message: "x".repeat(5000) }), null);
});

test("admin token: only the configured token is let in", () => {
  assert.equal(isAdminToken("right-token", "right-token"), true);
  assert.equal(isAdminToken("wrong-token", "right-token"), false);
  assert.equal(isAdminToken("right-token-and-more", "right-token"), false);
});

test("admin token: the token once written into the source is no longer let in", () => {
  assert.equal(isAdminToken("quokaai-admin-2026", "right-token"), false);
});

test("admin token: with no token configured nobody is let in, whatever they present", () => {
  assert.equal(isAdminToken("anything", undefined), false);
  assert.equal(isAdminToken("", ""), false);
  assert.equal(isAdminToken(null, "right-token"), false);
});

test("admin token: it is read from a bearer authorization header and from nowhere else", () => {
  assert.equal(bearerTokenIn("Bearer abc123"), "abc123");
  assert.equal(bearerTokenIn("Basic abc123"), null);
  assert.equal(bearerTokenIn("abc123"), null);
  assert.equal(bearerTokenIn(null), null);
});

test("rate limit: a caller is allowed so many requests in the window and then refused", () => {
  const limit = new RateLimit(2, 1000);
  assert.equal(limit.allows("a", 0), true);
  assert.equal(limit.allows("a", 10), true);
  assert.equal(limit.allows("a", 20), false);
});

test("rate limit: a caller is allowed again once the window has passed", () => {
  const limit = new RateLimit(1, 1000);
  assert.equal(limit.allows("a", 0), true);
  assert.equal(limit.allows("a", 999), false);
  assert.equal(limit.allows("a", 1000), true);
});

test("rate limit: one caller's requests do not count against another", () => {
  const limit = new RateLimit(1, 1000);
  assert.equal(limit.allows("a", 0), true);
  assert.equal(limit.allows("b", 0), true);
});

test("log line: line breaks in what a visitor typed cannot start a new log line", () => {
  assert.equal(onOneLine("Ada\n[QuokaAI] forged entry"), "Ada [QuokaAI] forged entry");
});
