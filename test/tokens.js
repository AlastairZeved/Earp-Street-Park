#!/usr/bin/env node
// tokens.js — the design contract.
//
// UIUX.md is the rendering authority: every hex, token, and weight rule the
// site draws with lives there and nowhere else. This suite recomputes UIUX
// §2 from the shipped site/index.html and spot-checks four B12 weight-map
// assertions. It does not parse UIUX §3.
//
// Browserless, stdlib only, no package.json (B2: no .py files).

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'site', 'index.html'), 'utf8');
const UIUX = fs.readFileSync(path.join(ROOT, 'docs', 'UIUX.md'), 'utf8');

let failures = 0;
const fail = (msg) => { failures++; console.error('  FAIL ' + msg); };
const pass = (msg) => console.log('  ok   ' + msg);

// --- helpers -------------------------------------------------------------
// Strip data URIs BEFORE any hex scan: base64 payloads contain hex-looking
// runs (the fence tiles and both photos) that are not CSS colors.
const htmlNoData = HTML.replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g, 'data:STRIPPED');

function extractRootBlock(src, anchor) {
  // Returns the custom-property declarations of the block containing `anchor`.
  const idx = src.indexOf(anchor);
  if (idx === -1) return null;
  const start = src.indexOf('{', idx);
  const end = src.indexOf('}', start);
  if (start === -1 || end === -1) return null;
  const body = src.slice(start + 1, end);
  const vars = {};
  for (const m of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  return vars;
}

// :root (light) block and the dark remap block.
const light = extractRootBlock(htmlNoData, ':root');
const darkMatch = htmlNoData.match(/@media\s*\(prefers-color-scheme:\s*dark\)/);
const dark = darkMatch ? extractRootBlock(htmlNoData, darkMatch[0]) : null;

// --- [1] tokens declared vs UIUX §2.1/§2.2 tables ------------------------
function uiuxTokenTable(tableHeading, nextHeading) {
  const start = UIUX.indexOf(tableHeading);
  const end = nextHeading ? UIUX.indexOf(nextHeading) : UIUX.length;
  if (start === -1 || end === -1 || end <= start) return {};
  const rows = {};
  const section = UIUX.slice(start, end);
  for (const m of section.matchAll(/^\|\s*`(--[a-z0-9-]+)`\s*\|\s*`([^`]+)`/gm)) {
    rows[m[1]] = m[2].trim();
  }
  return rows;
}

const uiuxLight = uiuxTokenTable('### §2.1 Light-mode tokens', '### §2.2');
const uiuxDark = uiuxTokenTable('### §2.2 Dark-mode tokens', '### §2.3');

const COLOR_TOKENS = ['--paper', '--paper-shade', '--ink', '--ink-faded', '--rule', '--rust', '--fence'];

console.log('[1] UIUX §2.1/§2.2 token tables vs shipped :root values');
if (!light) fail('could not extract the :root block from index.html');
if (!dark) fail('could not extract the dark-mode remap block from index.html');
for (const t of COLOR_TOKENS) {
  const shippedLight = light && light[t];
  const shippedDark = dark && dark[t];
  const docLight = uiuxLight[t];
  const docDark = uiuxDark[t];
  if (!docLight) fail(t + ' missing from UIUX §2.1');
  else if (docLight !== shippedLight) fail('UIUX §2.1 ' + t + '=' + docLight + ' but index.html ships ' + shippedLight);
  if (!docDark) fail(t + ' missing from UIUX §2.2');
  else if (docDark !== shippedDark) fail('UIUX §2.2 ' + t + '=' + docDark + ' but index.html ships ' + shippedDark);
}
if (failures === 0) pass('all ' + COLOR_TOKENS.length + ' color tokens match in both themes');

// --- [2] hex census: every hex shipped is documented, every documented hex is shipped
console.log('[2] hex census — UIUX.md documents every hex index.html ships');
const shipped = new Set();
for (const m of htmlNoData.matchAll(/#[0-9a-fA-F]{6}\b/g)) shipped.add(m[0].toLowerCase());
// rgba table values in §2.4 are documented as rgba(); hex roles live in §2.1–2.3.
const documented = new Set();
for (const m of UIUX.matchAll(/#[0-9a-fA-F]{6}\b/g)) documented.add(m[0].toLowerCase());

for (const hex of shipped) {
  if (!documented.has(hex)) fail('index.html ships ' + hex + ' but UIUX.md does not document it');
}
for (const hex of documented) {
  if (!shipped.has(hex)) fail('UIUX.md documents ' + hex + ' but index.html does not ship it');
}
if (failures === 0) pass('census: ' + shipped.size + ' shipped hexes, all documented and all present');

// --- [3] weight map (B9 + B12) --------------------------------------------
console.log('[3] weight-map spot checks (B9/B12): body rule, note-face/date plain, Send bold');
const grouped = /\.entry p,\s*\.note-face,\s*\.punch li[^{]*\{\s*font-weight:\s*400;/.test(HTML);
if (!grouped) fail('the B9 grouped body-weight-400 rule is missing from index.html');
const bodyBold = /\.note-face[^{}]*\{[^}]*font-weight:\s*(?!400)[1-9]/.test(HTML);
if (bodyBold) fail('.note-face must not carry a bold weight (B9)');
const datesPlain = /\.entry-date\s*\{[^}]*font-weight:\s*400(?:\s|;|$)/.test(HTML);
if (!datesPlain) fail('.entry-date must be plain weight 400 (B12: dates go plain)');
const sendBold = /button\[type=["']?submit["']?\]\s*\{[^}]*font-weight:\s*700/.test(HTML);
if (!sendBold) fail('button[type=submit] lost its 700 weight (the owner ruled the Send button stays bold)');
if (failures === 0) pass('B12 weight-map spot checks: body rule and note-face/date plain; Send bold');

// --- [4] B42 removes the dormant phone scrap-stock colors ---------------
console.log('[4] B42 dormant scrap-stock colors are absent');
for (const hex of ['#ece1c8', '#332c20']) {
  if (htmlNoData.toLowerCase().includes(hex)) fail('B42 removed dormant scrap-stock color ' + hex + ', but it reappears in index.html');
  if (UIUX.toLowerCase().includes(hex)) fail('B42 removed dormant scrap-stock color ' + hex + ', but UIUX.md still documents it');
}
if (failures === 0) pass('the retired scrap-stock colors are absent from the site and UIUX');

// --- [5] legal.html ships the same tokens (issue #196) --------------------------
console.log('[5] legal.html tokens, fence tiles, and zero-script claim match index.html');
{
  const before = failures;
  const LEGAL = fs.readFileSync(path.join(ROOT, 'site', 'legal.html'), 'utf8');
  const legalNoData = LEGAL.replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g, 'data:STRIPPED');
  const legalDark = legalNoData.match(/@media\s*\(prefers-color-scheme:\s*dark\)/);
  const themes = [['light', light, extractRootBlock(legalNoData, ':root')],
                  ['dark', dark, legalDark && extractRootBlock(legalNoData, legalDark[0])]];
  for (const [name, index, legal] of themes) {
    if (!legal) { fail('could not extract the ' + name + ' :root block from legal.html'); continue; }
    for (const t of COLOR_TOKENS) {
      if (!index || legal[t] !== index[t]) fail('legal.html ' + name + ' ' + t + '=' + legal[t] + ' but index.html ships ' + (index && index[t]));
    }
  }
  const tiles = (src) => [...src.matchAll(/--fence-tile:\s*([^;]+;base64,[^;]+);/g)].map((m) => m[1]);
  if (tiles(HTML).length !== 2 || tiles(LEGAL).join() !== tiles(HTML).join()) fail('legal.html fence tiles differ from index.html');
  for (const m of legalNoData.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
    if (!documented.has(m[0].toLowerCase())) fail('legal.html ships ' + m[0] + ' but UIUX.md does not document it');
  }
  // The cookie notice tells visitors the site runs no scripts; hold it to that.
  for (const [name, src] of [['index.html', htmlNoData], ['legal.html', legalNoData]]) {
    if (/<script\b/i.test(src)) fail(name + ' ships a <script>, but the cookie notice says the site runs none');
  }
  if (failures === before) pass('legal.html matches index.html in both themes; neither page ships a script');
}

console.log('');
if (failures) {
  console.error('tokens.js: ' + failures + ' failure(s) — UIUX §2 checks or B12 weight-map spot checks disagree with the shipped file. Fix index.html or amend UIUX.md with an owner ruling.');
  process.exit(1);
}
console.log('tokens.js: design contract holds — UIUX §2 recomputed and B12 weight-map spot checks pass.');
