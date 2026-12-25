import test from 'node:test';
import assert from 'node:assert/strict';

import {
  advisers,
  cfpTopics,
  importantDates,
  lastNameListingNote,
  organizers,
  researchQuestions,
  schedule,
  speakers,
  submissionPolicy,
  studentOrganizers,
  workshop,
} from '../app/workshop-data.mjs';
import {
  escapeHtml,
  renderDates,
  renderPeople,
  renderSchedule,
} from '../app/workshop-render.mjs';

test('accepted workshop content has the exact public workshop contract', () => {
  assert.equal(workshop.title, 'LLM Agents Under Threat in Cyberspace');
  assert.equal(workshop.status, 'AAAI-27 Workshop');
  assert.equal(workshop.location, 'Montréal, Canada');
  assert.equal(workshop.date, 'February 23, 2027');
  assert.equal(workshop.contact, 'llm-agents-under-threat@googlegroups.com');
  assert.match(submissionPolicy.review, /^Double-blind,/);
  assert.equal(researchQuestions.length, 3);
  assert.equal(cfpTopics.length, 10);
  assert.match(cfpTopics.find(({ number }) => number === '05')?.text ?? '', /unauthorized actions and resource abuse/);
  assert.match(cfpTopics.find(({ number }) => number === '07')?.text ?? '', /access control/);
  assert.match(cfpTopics.find(({ number }) => number === '07')?.text ?? '', /resource controls/);
  assert.match(cfpTopics.find(({ number }) => number === '09')?.text ?? '', /adaptive red teaming/);
  assert.match(cfpTopics.find(({ number }) => number === '09')?.text ?? '', /security, utility, availability, and performance metrics/);
  assert.deepEqual(importantDates, [
    { label: 'Submission deadline', value: 'November 27, 2026', note: '23:59 AoE · November 28, 20:59 JST · 19:59 Beijing · 06:59 Montréal (EST)' },
    { label: 'Format check and reviewer assignment', value: 'November 29, 2026', note: 'Completed by 23:59 AoE' },
    { label: 'Official review period', value: 'November 30 – December 13, 2026', note: 'Two full weeks · Anywhere on Earth' },
    { label: 'Borderline-paper third reviews and reviewer discussion', value: 'December 14, 2026', note: 'Internal review discussion · Anywhere on Earth' },
    { label: 'Program Chair decisions', value: 'December 15, 2026', note: 'Anywhere on Earth' },
    { label: 'Author notification', value: 'December 15, 2026', note: 'No later than December 16' },
    { label: 'Workshop', value: 'February 23, 2027', note: 'Full day · In person · Montréal' },
  ]);
  assert.equal(schedule.length, 9);
  assert.equal(speakers.length, 6);
  assert.deepEqual(
    speakers.map(({ name, affiliation, role }) => ({ name, affiliation, role })),
    [
      { name: 'Yousra Aafer', affiliation: 'University of Waterloo', role: 'Invited Speaker' },
      { name: 'David Lie', affiliation: 'University of Toronto', role: 'Invited Speaker' },
      { name: 'Yiwei Lu', affiliation: 'University of Ottawa', role: 'Invited Speaker' },
      { name: 'Sirisha Rambhatla', affiliation: 'University of Waterloo', role: 'Invited Speaker' },
      { name: 'Irina Rish', affiliation: 'Université de Montréal · Mila', role: 'Invited Speaker' },
      { name: 'Yue Zhao', affiliation: 'University of Southern California', role: 'Invited Speaker' },
    ],
  );
  assert.deepEqual(speakers.map(({ lastName }) => lastName), ['Aafer', 'Lie', 'Lu', 'Rambhatla', 'Rish', 'Zhao']);
  assert.equal(lastNameListingNote, 'Listed alphabetically by last name.');
  assert.ok(speakers.every((speaker) => speaker.url?.startsWith('https://')));
  assert.ok(speakers.every((speaker) => speaker.imageAvailable && speaker.image));
  assert.equal(organizers.length, 4);
  assert.deepEqual(organizers.map(({ lastName }) => lastName), ['Li', 'Pan', 'Raghunathan', 'Shen']);
  assert.ok(organizers.every((organizer) => organizer.imageAvailable && organizer.image));
  assert.equal(organizers.find(({ name }) => name === 'Xinfeng Li')?.role, 'General Chair');
  assert.equal(organizers.find(({ name }) => name === 'Xinyue Shen')?.role, 'Local Arrangement Chair');
  assert.equal(organizers.find(({ name }) => name === 'Wenbo Pan')?.role, 'Publicity Chair');
  assert.equal(studentOrganizers.length, 4);
  assert.deepEqual(studentOrganizers.map(({ name }) => name), ['Xin Gao', 'Can Shen', 'Xinzuo Wang', 'Haochen Shi']);
  assert.ok(studentOrganizers.every((organizer) => organizer.imageAvailable && organizer.image));
  assert.equal(advisers.length, 6);
  assert.deepEqual(advisers.map(({ lastName }) => lastName), ['Dong', 'Gong', 'Liu', 'Smith', 'Tramèr', 'Wang']);
  assert.ok(advisers.every((adviser) => adviser.imageAvailable && adviser.image));

  const publicContent = JSON.stringify({
    workshop,
    researchQuestions,
    cfpTopics,
    importantDates,
    schedule,
    speakers,
    organizers,
    studentOrganizers,
    advisers,
  });
  assert.doesNotMatch(publicContent, /phone|postal|room\s+\d|street address/i);
  assert.doesNotMatch(publicContent, /openreview|hotcrp|register now|submit now/i);
  assert.doesNotMatch(publicContent, /tentative|proposed|under review|pending confirmation|after workshop confirmation|subject to change/i);
});

test('full-day schedule follows the AAAI workshop time requirements', () => {
  assert.deepEqual(
    schedule.map(({ time, title }) => [time, title]),
    [
      ['09:00–09:45', 'Invited Talk: Sirisha Rambhatla'],
      ['09:45–10:30', 'Invited Talk'],
      ['10:30–11:00', 'Morning Break'],
      ['11:00–11:45', 'Invited Talk: David Lie'],
      ['11:45–12:30', 'Invited Talk'],
      ['12:30–14:00', 'Lunch Break'],
      ['14:00–14:45', 'Invited Talk'],
      ['14:45–15:30', 'Invited Talk: Yousra Aafer'],
      ['15:30–17:00', 'Poster Session'],
    ],
  );
  assert.deepEqual(
    schedule.filter(({ title }) => title.includes(':')).map(({ title }) => title),
    ['Invited Talk: Sirisha Rambhatla', 'Invited Talk: David Lie', 'Invited Talk: Yousra Aafer'],
  );
  assert.equal(schedule.filter(({ type }) => type === 'Speaker assignment to be announced').length, 3);
  assert.ok(schedule.filter(({ title }) => title.includes(':')).every(({ type }) => type.startsWith('45 min')));
  assert.match(schedule.at(-1)?.type ?? '', /10 posters/);
  assert.match(schedule.at(-1)?.type ?? '', /Shared Space/);
});

test('event-specific records no longer carry proposal-stage flags', () => {
  for (const records of [importantDates, schedule, speakers, organizers, advisers]) {
    assert.ok(records.every((record) => !('tentative' in record)));
  }
});

test('render helpers escape content and preserve semantic labels', () => {
  assert.equal(escapeHtml('<script>"x" & y</script>'), '&lt;script&gt;&quot;x&quot; &amp; y&lt;/script&gt;');

  const datesMarkup = renderDates([
    { label: '<Deadline>', value: 'Nov 27', note: 'Anywhere on Earth' },
  ]);
  assert.match(datesMarkup, /&lt;Deadline&gt;/);
  assert.doesNotMatch(datesMarkup, /Tentative/i);

  const scheduleMarkup = renderSchedule([
    { time: '08:30–08:45', title: 'Opening', type: 'Workshop' },
  ]);
  assert.match(scheduleMarkup, /<time[^>]*>08:30–08:45<\/time>/);
  assert.doesNotMatch(scheduleMarkup, /Tentative/i);

  const peopleMarkup = renderPeople([
    { name: 'A. Researcher', affiliation: 'Example University', role: 'Program Chair', url: 'https://example.com/?a=1&b=2' },
  ], 'organizer');
  assert.match(peopleMarkup, /data-kind="organizer"/);
  assert.match(peopleMarkup, /Program Chair/);
  assert.match(peopleMarkup, /href="https:\/\/example\.com\/\?a=1&amp;b=2"/);
  assert.doesNotMatch(peopleMarkup, /Tentative/i);
});
