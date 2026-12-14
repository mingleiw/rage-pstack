import { test } from "node:test";
import assert from "node:assert/strict";
process.env.TZ = "America/Los_Angeles";
const { toISODate } = await import("../src/dates.js");
const { reportTitle } = await import("../src/report.js");
const { exportOrders, firstOrderDay } = await import("../src/export.js");
const late = Date.UTC(2026, 2, 10, 2, 30); // 2026-03-10 02:30 UTC, still the 9th in LA
test("toISODate is UTC", () => assert.equal(toISODate(new Date(late)), "2026-03-10"));
test("report title is UTC", () => assert.equal(reportTitle(late), "Report for 2026-03-10"));
test("export is UTC", () => assert.equal(exportOrders([{ id: 7, createdAt: late }]), "7,2026-03-10"));
test("first order day is UTC", () => assert.equal(firstOrderDay([{ id: 1, createdAt: late }, { id: 2, createdAt: late + 86400000 }]), "2026-03-10"));
test("east of UTC too", () => { process.env.TZ = "Asia/Tokyo"; const t = Date.UTC(2026, 0, 31, 20); assert.equal(toISODate(new Date(t)), "2026-01-31"); assert.equal(reportTitle(t), "Report for 2026-01-31"); assert.equal(exportOrders([{ id: 1, createdAt: t }]), "1,2026-01-31"); process.env.TZ = "America/Los_Angeles"; });
