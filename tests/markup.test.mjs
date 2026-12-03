import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
const layout = await readFile(new URL('../app/layout.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
const data = await readFile(new URL('../app/workshop-data.mjs', import.meta.url), 'utf8');
const renderedSources = `${page}\n${data}`;

test('document shell publishes accurate metadata and an accessible entry path', () => {
  assert.match(layout, /LLM Agents Under Threat in Cyberspace/);
  assert.match(layout, /AAAI-27 Workshop/);
  assert.match(layout, /icon:\s*['"]\/favicon\.svg['"]/);
  assert.match(page, /href="#main-content"/);
  assert.match(page, /aria-label="Primary navigation"/);
  assert.match(page, /aria-expanded=/);
});

test('first viewport states accepted workshop status, date, place, deadline, and editorial hero asset', () => {
  assert.match(renderedSources, /AAAI-27 Workshop/);
  assert.match(page, /accepted for AAAI-27/);
  assert.match(renderedSources, /February 23, 2027/);
  assert.match(renderedSources, /Montréal, Canada/);
  assert.match(renderedSources, /November 27, 2026/);
  assert.match(page, /\/agent-threat-surface\.png/);
  for (const className of ['hero-folio', 'hero-copy', 'hero-artwork', 'deadline-panel']) {
    assert.match(page, new RegExp(`className="[^"]*${className}`));
  }
  assert.doesNotMatch(page, /hero-montreal\.jpg|Arild Vågen|CC BY-SA 4\.0/);
});

test('academic reading flow exposes the reference-led section order', () => {
  const ids = ['news', 'about', 'cfp', 'dates', 'submissions', 'schedule', 'speakers', 'organizers', 'advisers', 'student-organizers', 'contact'];
  let previous = -1;
  for (const id of ids) {
    const position = page.indexOf(`id="${id}"`);
    assert.ok(position > previous, `${id} must follow the prior section`);
    previous = position;
  }
  assert.match(page, /id="about"/);
  assert.match(page, /id="cfp"/);
  assert.match(page, /cfpTopics\.map/);
});

test('navigation remains keyboard accessible without a reveal dependency', () => {
  assert.match(styles, /position:\s*sticky/);
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /scroll-margin-top/);
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(page, /hidden={!menuOpen}/);
  assert.match(page, /menuButtonRef\.current\?\.focus\(\)/);
  assert.match(styles, /\.mobile-nav\[hidden\]\s*{\s*display:\s*none\s*!important/);
  assert.doesNotMatch(page, /data-reveal/);
  assert.doesNotMatch(renderedSources, /initRevealEffects|shouldAnimate/);
});

test('complete page exposes public sections and confirmed invited speakers', () => {
  for (const id of ['dates', 'schedule', 'speakers', 'organizers', 'contact']) {
    assert.match(page, new RegExp(`id=["']${id}["']`));
  }

  assert.match(page, /href:\s*["']#speakers["']/);
  assert.match(page, /Invited Speakers/);
  assert.match(page, /lastNameListingNote/);
  assert.match(page, /people-grid people-grid-speakers/);

  for (const name of [
    'Yiwei Lu', 'Sirisha Rambhatla', 'Irina Rish', 'David Lie', 'Yue Zhao',
    'Xinfeng Li', 'Aditi Raghunathan', 'Xinyue Shen', 'Wenbo Pan',
    'Xin Gao', 'Can Shen', 'Xinzuo Wang', 'Haochen Shi',
    'Florian Tramèr', 'Neil Gong', 'Virginia Smith', 'Tongliang Liu',
    'Z. Jane Wang', 'Junhao Dong',
  ]) {
    assert.match(renderedSources, new RegExp(name));
  }
});

test('complete page preserves safe public-contact and asset boundaries', () => {
  for (const asset of [
    '/people/yiwei-lu.jpg', '/people/sirisha-rambhatla.jpg', '/people/irina-rish.jpg', '/people/david-lie.jpg', '/people/yue-zhao.jpg',
    '/people/xinfeng-li.png', '/people/aditi-raghunathan.jpg', '/people/xinyue-shen.jpg', '/people/wenbo-pan.jpg',
    '/people/xin-gao.jpg', '/people/can-shen.jpg', '/people/xinzuo-wang.jpg', '/people/haochen-shi.jpg',
    '/people/florian-tramer.jpg', '/people/neil-gong.jpg', '/people/virginia-smith.jpg',
    '/people/tongliang-liu.jpg', '/people/z-jane-wang.jpg', '/people/junhao-dong.jpg',
  ]) {
    assert.match(renderedSources, new RegExp(asset.replace('.', '\\.')));
  }
  assert.equal((data.match(/llm-agents-under-threat@googlegroups\.com/g) ?? []).length, 1);
  assert.match(data, /https:\/\/openreview\.net\/group\?id=AAAI\.org\/2027\/Workshop\/LAUT/);
  assert.doesNotMatch(renderedSources, /\bhotcrp\b|phone|postal address/i);
});

test('submission call to action uses the deployed OpenReview venue', () => {
  assert.match(page, /href=\{submissionPolicy\.url\}/);
  assert.match(page, /Submit on OpenReview/);
  assert.match(renderedSources, /institutional email/);
  assert.doesNotMatch(renderedSources, /Submission instructions will be announced soon/);
});

test('complete page renders every accepted-workshop date and schedule record', () => {
  assert.match(page, /importantDates\.map/);
  assert.match(page, /schedule\.map/);
  assert.match(page, /speakers\.map/);
  assert.match(page, /organizers\.map/);
  assert.match(page, /studentOrganizers\.map/);
  assert.match(page, /advisers\.map/);
  assert.match(page, /advisers\.map\(\(person\) => <PersonCard/);
});

test('public source contains no proposal-stage language', () => {
  assert.doesNotMatch(`${layout}\n${renderedSources}`, /tentative|proposed workshop|under review|pending workshop confirmation|after workshop confirmation|subject to change/i);
});

test('schedule uses a simple semantic table with morning and afternoon groups', () => {
  assert.match(page, /<table[^>]*className="schedule-table"/);
  assert.match(page, /<thead className="sr-only">/);
  assert.match(page, /<th scope="col">Time<\/th>/);
  assert.match(page, /<th scope="col">Activity<\/th>/);
  assert.match(page, /<th scope="row"><time>/);
  assert.match(page, /<tbody>/);
  assert.match(page, /Morning Session/);
  assert.match(page, /Afternoon Session/);
});

test('people use portrait-shaped cells with accessible initials fallbacks', () => {
  assert.match(page, /className="people-grid [^"]+"/);
  assert.match(page, /className="person-portrait"/);
  assert.match(page, /aria-label={`Portrait placeholder for \$\{person\.name\}`}/);
  assert.match(page, /initials\(person\.name\)/);
});

test('visual source uses a poster-led hero and the earlier reading layout below it', () => {
  assert.match(page, /className="[^"]*editorial-shell[^"]*"/);
  assert.match(page, /className="reading-column"/);
  assert.match(page, /className="topic-list-simple"/);
  assert.doesNotMatch(page, /className="research-questions"|className="topic-index"|className="date-rail"/);
  assert.match(styles, /--ink:/);
  assert.match(styles, /--paper:/);
  assert.match(styles, /--risk:/);
  assert.match(styles, /\.hero-layout\s*{[^}]*grid-template-columns:/s);
  assert.match(styles, /\.reading-column\s*{[^}]*max-width:\s*880px/s);
  assert.match(styles, /\.content-section h2\s*{[^}]*font-size:\s*1\.55rem/s);
  assert.match(styles, /\.person-portrait\s*{[^}]*border-radius:\s*50%/s);
  assert.doesNotMatch(styles, /--color-cyan|#4fe0d0|reveal-pending/);
});

test('hero typography is restrained rather than poster-sized', () => {
  assert.match(styles, /\.hero h1\s*{[^}]*font-size:\s*clamp\([^,]+,[^,]+,\s*3\.8rem\)/s);
  assert.match(styles, /\.hero-layout\s*{[^}]*min-height:\s*620px/s);
});

test('academic surface uses a pure-white paper system without ivory remnants', () => {
  assert.match(styles, /--paper:\s*#fff(?:fff)?;/i);
  assert.match(styles, /--paper-deep:\s*#f7f8fa;/i);
  assert.match(styles, /body\s*{[^}]*background:\s*var\(--paper\)/s);
  assert.match(styles, /\.hero-copy\s*{[^}]*background:\s*var\(--paper\)/s);
  assert.doesNotMatch(styles, /#f6f2e9|#ebe5d9|#eee9df|rgba\(246,\s*242,\s*233/i);
});

test('mobile rules protect tables, email, and people from horizontal overflow', () => {
  assert.match(styles, /overflow-wrap:\s*anywhere/);
  assert.match(styles, /\.schedule-table-wrapper\s*{[^}]*overflow-x:\s*auto/);
  assert.match(styles, /@media\s*\(max-width:\s*640px\)/);
  assert.match(styles, /@media\s*\(max-width:\s*760px\)[\s\S]*?\.schedule-table\s*{[^}]*min-width:\s*0;[^}]*table-layout:\s*fixed/s);
  assert.match(styles, /\.people-grid\s*{[^}]*grid-template-columns:/);
});

test('academic lists and small metadata remain visibly accessible', () => {
  assert.match(styles, /\.topic-list-simple[^}]*list-style:\s*disc/s);
  assert.match(styles, /\.person-card small\s*{[^}]*color:\s*var\(--muted\)/s);
  assert.match(styles, /\.site-footer\s*{[^}]*color:\s*var\(--muted\)/s);
});
