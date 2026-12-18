import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { ACTIVITY_START_MS, ACTIVITY_WINDOW_MS, recordActivity, activitySourceKey, newestSourceActivity } from "../app/record-activity.mjs";

const at = Date.parse("2026-10-20T05:00:00Z");
const addedAt = new Date(at).toISOString();
test("NEW lasts exactly fifteen rolling days, including across month boundaries", () => {
  assert.equal(recordActivity({addedAt}, at).label, "NEW");
  assert.equal(recordActivity({addedAt}, at + ACTIVITY_WINDOW_MS - 1).label, "NEW");
  assert.equal(recordActivity({addedAt}, at + ACTIVITY_WINDOW_MS), null);
  assert.equal(recordActivity({addedAt: "2026-10-30T01:00:00Z"}, Date.parse("2026-11-14T01:00:00Z")), null);
});
test("the fifteen-day window is 360 hours, not calendar labels or build days", () => {
  assert.equal(ACTIVITY_WINDOW_MS, 360 * 60 * 60 * 1000);
  const lateNight = Date.parse("2026-10-20T23:59:59-04:00");
  const entry = {addedAt: new Date(lateNight).toISOString()};
  assert.equal(recordActivity(entry, lateNight + ACTIVITY_WINDOW_MS - 1).label, "NEW");
  assert.equal(recordActivity(entry, lateNight + ACTIVITY_WINDOW_MS), null);
});
test("a genuine update starts its own fifteen-day window and takes precedence", () => {
  const updatedAt = new Date(at + 3600000).toISOString();
  assert.equal(recordActivity({addedAt, updatedAt}, at + 3600000).label, "UPDATED");
  assert.equal(recordActivity({addedAt, updatedAt: addedAt}, at).label, "NEW");
  assert.equal(recordActivity({updatedAt}, at + 3600000 + ACTIVITY_WINDOW_MS), null);
});
test("unknown, invalid, future and historical document dates do not create badges", () => {
  for (const entry of [undefined, {}, {addedAt:"invalid"}, {addedAt:"2030-01-01"}, {year:"2018", modified:"2026-09-15"}]) assert.equal(recordActivity(entry, at), null);
  assert.equal(recordActivity({addedAt}, null), null);
});
test("catalog, raw, relative and page-cited references share one activity identity", () => {
  const path = "/findings-docs/045-25d3c10b9ea8.pdf";
  for (const url of [path, path+"#page=157", "https://github.com/BLAXWATER/cadillac-pfas-event-trace/blob/4535081d2398301cd01bb92501f2fc2e1a83e3ed/public"+path, "https://raw.githubusercontent.com/cazey43/cadillac-pfas-event-trace/4535081d2398301cd01bb92501f2fc2e1a83e3ed/public"+path]) assert.equal(activitySourceKey(url), path);
});
test("event blocks select the latest active source; all expire without data edits", () => {
  const records = {"/one.pdf":{addedAt}, "/two.pdf":{updatedAt:new Date(at+1000).toISOString()}};
  assert.equal(newestSourceActivity(["/one.pdf","/two.pdf"], records, at+1000).label,"UPDATED");
  assert.equal(newestSourceActivity(["/one.pdf","/two.pdf"], records, at+1000+ACTIVITY_WINDOW_MS),null);
});
test("UPDATED disappears exactly at fifteen days, even with an older upload", () => {
  const updatedAt = new Date(at).toISOString();
  const entry = { addedAt: "2020-01-01T00:00:00Z", updatedAt };
  assert.equal(recordActivity(entry, at + ACTIVITY_WINDOW_MS - 1).label, "UPDATED");
  assert.equal(recordActivity(entry, at + ACTIVITY_WINDOW_MS), null);
  assert.equal(recordActivity(entry, at + ACTIVITY_WINDOW_MS + 1), null);
});
test("cached initial HTML cannot use the ledger date to resurrect expired badges", () => {
  const source = readFileSync(new URL("../app/record-activity-badge.tsx", import.meta.url), "utf8");
  assert.match(source, /const getServerSnapshot = \(\) => null;/);
  assert.doesNotMatch(source, /ledgerSnapshot/);
  assert.match(source, /snapshot = Date\.now\(\)/);
  assert.equal(recordActivity({ addedAt }, null), null);
});
test("October 19 activity is excluded even when less than fifteen days old", () => {
  for (const date of ["2026-10-19T00:00:00-04:00", "2026-10-19T23:59:59.999-04:00"]) {
    assert.equal(recordActivity({ addedAt: date }, at), null);
    assert.equal(recordActivity({ updatedAt: date }, at), null);
  }
  assert.equal(ACTIVITY_START_MS, Date.parse("2026-10-20T04:00:00Z"));
  assert.equal(recordActivity({ addedAt: new Date(ACTIVITY_START_MS).toISOString() }, ACTIVITY_START_MS).label, "NEW");
});
test("an older document genuinely updated from October 20 qualifies as UPDATED", () => {
  const entry = { addedAt: "2026-10-10T12:00:00-04:00", updatedAt: addedAt };
  assert.equal(recordActivity(entry, at).label, "UPDATED");
  assert.equal(recordActivity(entry, at + ACTIVITY_WINDOW_MS), null);
});
