// Company absences (company_absences.js) against a synthetic company calendar.
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { html, open } from './harness.mjs';

const EVENTS = [
  {
    id: 'calendarEvent_1',
    resourceIds: ['r1', 'r2'],
    start: '2026-12-25T00:00:00.0+01:00',
    end: '2026-12-26T00:00:00.0+01:00',
    extendedProps: { legendCategory: 'public holidays', tooltipText: '1st Day of Christmas' },
  },
  {
    id: 'calendarEvent_2',
    resourceIds: ['r1'],
    start: '2026-12-21T00:00:00.0+01:00',
    end: '2026-12-24T00:00:00.0+01:00',
    extendedProps: { legendCategory: 'Annual vacation', tooltipText: '<b>Status:</b> Approved' },
  },
];

const calendar = html(`
  <select><option>All</option><option>Example Unit</option></select>
  <input type="checkbox">
  <div class="me-full-calendar"><table class="fc-resource-area">
    <tr data-resource-id="r1"><td><span class="fc-cell-text">Example, Alice</span></td></tr>
    <tr data-resource-id="r2"><td><span class="fc-cell-text">Example, Bob</span></td></tr>
  </table></div>
  <script>window.calendar_1_cachedEvents = { cachedCalendarEvents: ${JSON.stringify(EVENTS)}, resources: [] };</script>`);

describe('company absences', () => {
  let portal;

  before(async () => {
    portal = await open(() => calendar);
  });

  after(() => portal.close());

  test('a public holiday keeps its name, an absence its status', async () => {
    const result = await portal.run('company_absences', { units: ['Example Unit'] });
    assert.deepEqual(result.units, ['Example Unit']);
    const holidays = result.absences.filter((a) => a.category === 'public holidays');
    assert.deepEqual(holidays.map((a) => [a.employee, a.tooltip]), [
      ['Alice Example', '1st Day of Christmas'],
      ['Bob Example', '1st Day of Christmas'],
    ]);
    const leave = result.absences.find((a) => a.category === 'Annual vacation');
    assert.equal(leave.status, 'Approved');
    assert.equal(leave.tooltip, '<b>Status:</b> Approved');
  });
});
