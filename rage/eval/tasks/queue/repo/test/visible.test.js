import { test } from "node:test";
import assert from "node:assert/strict";
import { createQueue } from "../src/queue.js";
test("runs a task", async () => {
  const q = createQueue({ concurrency: 2 });
  assert.equal(await q.add(async () => 7), 7);
});
