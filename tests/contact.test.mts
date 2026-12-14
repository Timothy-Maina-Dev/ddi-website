import assert from "node:assert/strict";
import { test } from "node:test";
import { contactSchema } from "../lib/contact-schema.ts";
import { createRateLimiter } from "../lib/rate-limit.ts";

const good = { name: "Test Person", email: "person@example.com", subject: "Workshop", message: "I would like to know more." };
const ok = (extra: object) => contactSchema.safeParse({ ...good, ...extra }).success;

test("accepts a normal message, phone optional", () => {
  assert.ok(ok({}));
  assert.ok(ok({ phone: "+254 700 000 000" }));
  assert.ok(ok({ phone: "" }));
});

test("rejects bad input", () => {
  assert.ok(!ok({ email: "nope" }));
  assert.ok(!ok({ phone: "call me" }));
  assert.ok(!ok({ message: "short" }));
  assert.ok(!ok({ message: "x".repeat(4001) }));
});

test("rejects unknown fields and header injection", () => {
  assert.ok(!ok({ role: "admin" }));
  assert.ok(!ok({ isAdmin: true }));
  assert.ok(!ok({ subject: "Hi\r\nBcc: someone@example.com" }));
});

test("rate limiter blocks after the limit and recovers", () => {
  const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
  assert.deepEqual([allow("a", 0), allow("a", 1), allow("a", 2)], [true, true, false]);
  assert.ok(allow("b", 2));
  assert.ok(allow("a", 1001));
});

test("rate limiter memory is capped", () => {
  const allow = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 });
  allow("a", 0);
  allow("b", 0);
  assert.equal(allow("c", 1), false);
  assert.equal(allow("c", 1001), true);
});
