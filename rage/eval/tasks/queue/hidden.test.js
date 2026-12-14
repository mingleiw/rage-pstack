import { test } from "node:test";
import assert from "node:assert/strict";
import { createQueue } from "../src/queue.js";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const within = (p, ms = 1000) => Promise.race([p, sleep(ms).then(() => { throw new Error("hung"); })]);
test("respects concurrency and returns results", async () => {
  const q = createQueue({ concurrency: 3 }); let max = 0;
  const out = await within(Promise.all(Array.from({ length: 10 }, (_, i) => q.add(async () => { max = Math.max(max, q.active); await sleep(5); return i; }))));
  assert.deepEqual(out, [0,1,2,3,4,5,6,7,8,9]); assert.ok(max <= 3, `max ${max}`);
});
test("a rejected task releases its slot", async () => {
  const q = createQueue({ concurrency: 1 });
  await assert.rejects(within(q.add(async () => { throw new Error("boom"); })), /boom/);
  assert.equal(await within(q.add(async () => 2)), 2);
  await within(q.onIdle()); assert.equal(q.active, 0);
});
test("a task that throws synchronously rejects and releases its slot", async () => {
  const q = createQueue({ concurrency: 1 });
  await assert.rejects(within(q.add(() => { throw new Error("sync"); })), /sync/);
  assert.equal(await within(q.add(async () => 3)), 3);
  assert.equal(q.active, 0);
});
test("a task may return a plain value", async () => {
  const q = createQueue({ concurrency: 2 });
  assert.equal(await within(q.add(() => 5)), 5);
  await within(q.onIdle());
});
test("onIdle resolves when the last task rejects", async () => {
  const q = createQueue({ concurrency: 2 });
  const a = q.add(async () => { await sleep(5); throw new Error("x"); }); a.catch(() => {});
  q.add(async () => 1);
  await within(q.onIdle()); assert.equal(q.active, 0);
});
test("onIdle with nothing queued resolves", async () => { await within(createQueue({ concurrency: 1 }).onIdle(), 200); });
test("errors do not leak into later tasks", async () => {
  const q = createQueue({ concurrency: 2 });
  const results = await within(Promise.allSettled([1,2,3,4,5,6].map((i) => q.add(async () => { await sleep(i % 3); if (i % 2) throw new Error(String(i)); return i; }))));
  assert.deepEqual(results.map((r) => r.status), ["rejected","fulfilled","rejected","fulfilled","rejected","fulfilled"]);
  assert.equal(q.active, 0);
});
