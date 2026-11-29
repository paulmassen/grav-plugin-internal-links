const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
let Component;
class HTMLElement {}
const window = { __GRAV_MODAL_TAG: 'grav-internal-links--modal-page-picker', __GRAV_API_SERVER_URL: 'https://example.test/sub', location: { href: 'https://example.test/sub/admin' } };
const customElements = { get() {}, define(_name, klass) { Component = klass; } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../admin-next/modals/page-picker.js'), 'utf8'), { window, customElements, HTMLElement, URL, URLSearchParams, CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options?.detail; } } });

function run(selectedText, route, context = { selectedText, from: 0, to: selectedText.length, contentLanguage: 'fr' }) {
  let event;
  const picker = new Component();
  picker.context = context;
  picker.dispatchEvent = e => { event = e; };
  picker.insert(route);
  return event;
}

// Only the route is inserted: Grav adds the language prefix and base folder itself.
let event = run('monde', '/contact');
assert.equal(event.type, 'resolve');
assert.equal(event.detail.insertContent, '[monde](/contact)');
assert.deepEqual({ ...event.detail.select }, { from: 1, to: 6 });

event = run('', '/');
assert.equal(event.detail.insertContent, '[](/)');
assert.deepEqual({ ...event.detail.select }, { from: 1, to: 1 });

event = run('A [B]', '/ma page');
assert.equal(event.detail.insertContent, '[A \\[B\\]](/ma%20page)');

// Back-to-back brackets are all escaped.
assert.equal(run('[[x]]', '/a').detail.insertContent, '[\\[\\[x\\]\\]](/a)');
assert.equal(run('a]]b', '/a').detail.insertContent, '[a\\]\\]b](/a)');
// Already escaped brackets stay as they are; an escaped backslash does not protect a bracket.
assert.equal(run('\\[x\\]', '/a').detail.insertContent, '[\\[x\\]](/a)');
assert.equal(run('\\\\[x', '/a').detail.insertContent, '[\\\\\\[x](/a)');

event = run('Texte', '/page(1)');
assert.equal(event.detail.insertContent, '[Texte](/page%281%29)');

// Without editorContext (Admin2 < 2.2.18), nothing is resolved.
event = run('Texte', '/contact', null);
assert.equal(event, undefined);

console.log('modal insertion tests: OK');
