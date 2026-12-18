import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOCK_ACTIVITY_WINDOW_MS, newestSourceActivity, recordActivity } from '../app/record-activity.mjs';
const start = Date.parse('2026-10-20T12:00:00Z');
const iso = value => new Date(value).toISOString();
test('block NEW and UPDATED expire at exactly 168 hours', () => {
  assert.equal(BLOCK_ACTIVITY_WINDOW_MS, 168 * 60 * 60 * 1000);
  for (const field of ['addedAt', 'updatedAt']) {
    const records = {'/a.pdf': {[field]:iso(start)}};
    assert.equal(newestSourceActivity(['/a.pdf'],records,start+BLOCK_ACTIVITY_WINDOW_MS-1,BLOCK_ACTIVITY_WINDOW_MS).label,field==='addedAt'?'NEW':'UPDATED');
    assert.equal(newestSourceActivity(['/a.pdf'],records,start+BLOCK_ACTIVITY_WINDOW_MS,BLOCK_ACTIVITY_WINDOW_MS),null);
  }
  assert.equal(recordActivity({addedAt:iso(start)},start+BLOCK_ACTIVITY_WINDOW_MS).label,'NEW','Document-level fifteen-day policy remains separate');
});
test('blocks use newest contained activity and reject unknown, future and old records', () => {
  const records={'/a.pdf':{addedAt:iso(start)},'/b.pdf':{updatedAt:iso(start+1000)},'/old.pdf':{addedAt:'2026-10-19T23:00:00-04:00'},'/future.pdf':{addedAt:iso(start+5000)}};
  assert.equal(newestSourceActivity(['/a.pdf','/b.pdf'],records,start+1000,BLOCK_ACTIVITY_WINDOW_MS).label,'UPDATED');
  assert.equal(newestSourceActivity(['/missing.pdf','/old.pdf','/future.pdf'],records,start,BLOCK_ACTIVITY_WINDOW_MS),null);
  assert.equal(newestSourceActivity(['/a.pdf','/a.pdf'],records,start+BLOCK_ACTIVITY_WINDOW_MS,BLOCK_ACTIVITY_WINDOW_MS),null);
});
