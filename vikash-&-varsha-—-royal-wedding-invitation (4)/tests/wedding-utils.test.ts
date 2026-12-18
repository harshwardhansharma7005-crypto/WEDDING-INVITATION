import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const WeddingUtils = require('../public/js/wedding-utils.js');
const RoyalQR = require('../public/js/qr-encoder.js');

const SAMPLE_CONFIG = {
  site: { canonicalUrl: 'https://vikashwedsvarsha.in' },
  couple: {
    groom: 'Vikash Sharma',
    groomHi: 'विकास शर्मा',
    bride: 'Varsha Sharma',
    brideHi: 'वर्षा शर्मा',
  },
  wedding: {
    displayDateEn: 'Wednesday, 27th January, 2027',
    displayDateHi: 'बुधवार, 27 जनवरी, 2027',
    isoStart: '2027-01-27T14:00:00+05:30',
    isoEnd: '2027-01-27T23:30:00+05:30',
  },
  djNight: {
    isoStart: '2027-01-26T19:30:00+05:30',
    isoEnd: '2027-01-26T23:30:00+05:30',
  },
  baraat: {
    address: 'Building No. 131, Flat No. 101, Nirti Khand-II, Indrapuram, Ghaziabad, U.P.',
  },
  venue: {
    name: 'NIKUNJ BY LAGAN WAVE CITY',
    nameHi: 'निकुंज बाय लगन वेव सिटी',
    address: 'NH-24, Ghaziabad, Near By Lal Kuwan',
    addressHi: 'एनएच-24, गाज़ियाबाद, लाल कुआँ के पास',
    mapsUrl: 'https://maps.google.com/?q=Nikunj+by+Lagan+Wave+City+NH-24+Ghaziabad',
  },
  events: [
    { dateLabel: 'Tue, 26 Jan', time: '7:30 PM Onwards', titleEn: 'DJ Night' },
    { dateLabel: 'Wed, 27 Jan', time: '2:00 PM', titleEn: 'Ghurchari' },
    { dateLabel: 'Wed, 27 Jan', time: '4:00 PM', titleEn: 'Departure of Baraat' },
    { dateLabel: 'Wed, 27 Jan', time: '5:00 PM', titleEn: 'Lagan Sagai Ceremony' },
    { dateLabel: 'Wed, 27 Jan', time: '6:00 PM', titleEn: 'Dinner' },
  ],
};

test('computeCountdown calculates exact days, hours, minutes, seconds before event', () => {
  const target = '2027-01-27T14:00:00+05:30';
  // Exactly 2 days, 3 hours, 4 minutes, 5 seconds before target
  const targetMs = Date.parse(target);
  const deltaMs = ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
  const result = WeddingUtils.computeCountdown(target, targetMs - deltaMs);

  assert.equal(result.isPast, false);
  assert.equal(result.days, 2);
  assert.equal(result.hours, 3);
  assert.equal(result.minutes, 4);
  assert.equal(result.seconds, 5);
  assert.deepEqual(result.formatted, { days: '02', hours: '03', minutes: '04', seconds: '05' });
});

test('computeCountdown returns isPast true at or after wedding timestamp', () => {
  const target = '2027-01-27T14:00:00+05:30';
  const targetMs = Date.parse(target);
  assert.equal(WeddingUtils.computeCountdown(target, targetMs).isPast, true);
  assert.equal(WeddingUtils.computeCountdown(target, targetMs + 60000).isPast, true);
});

test('buildIcsContent produces RFC 5545 VCALENDAR with 26 Jan DJ Night and 27 Jan Ceremony', () => {
  const ics = WeddingUtils.buildIcsContent(SAMPLE_CONFIG);
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('END:VCALENDAR'));
  // 2027-01-26 19:30 IST == 2027-01-26 14:00:00Z
  assert.ok(ics.includes('DTSTART:20270126T140000Z'));
  assert.ok(ics.includes('DJ Night'));
  // 2027-01-27 14:00 IST == 2027-01-27 08:30:00Z
  assert.ok(ics.includes('DTSTART:20270127T083000Z'));
  assert.ok(ics.includes('DTEND:20270127T180000Z'));
  assert.ok(ics.includes('Ghurchari'));
  assert.ok(ics.includes('Departure of Baraat'));
  assert.ok(ics.includes('Lagan Sagai Ceremony'));
  assert.ok(ics.includes('Dinner'));
  assert.ok(ics.includes('NIKUNJ BY LAGAN WAVE CITY'));
});

test('buildGoogleCalendarUrl encodes wedding date, venue, and schedule cleanly', () => {
  const url = WeddingUtils.buildGoogleCalendarUrl(SAMPLE_CONFIG);
  assert.ok(url.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(url.includes('20270127T083000Z%2F20270127T180000Z'));
  assert.ok(url.includes('Vikash+Sharma+Weds+Varsha+Sharma'));
});

test('buildWhatsAppShareUrl creates valid English and Hindi share messages', () => {
  const enUrl = WeddingUtils.buildWhatsAppShareUrl(SAMPLE_CONFIG, 'en', 'https://example.com');
  const hiUrl = WeddingUtils.buildWhatsAppShareUrl(SAMPLE_CONFIG, 'hi', 'https://example.com');
  assert.ok(enUrl.startsWith('https://wa.me/?text='));
  assert.ok(decodeURIComponent(enUrl).includes('Vikash Sharma & Varsha Sharma'));
  assert.ok(decodeURIComponent(hiUrl).includes('विकास शर्मा संग वर्षा शर्मा'));
});

test('formatPhoneLinks builds valid tel: and WhatsApp links for all family contacts', () => {
  const links = WeddingUtils.formatPhoneLinks('9350935597', '91');
  assert.equal(links.telHref, 'tel:+919350935597');
  assert.equal(links.waHref, 'https://wa.me/919350935597');
  assert.equal(links.display, '+91 93509 35597');
});

test('RoyalQR.generateMatrix generates valid square QR matrix with 3 finder patterns', () => {
  const qr = RoyalQR.generateMatrix(SAMPLE_CONFIG.venue.mapsUrl);
  assert.ok(qr.size >= 21);
  assert.equal(qr.modules.length, qr.size);
  assert.equal(qr.modules[0].length, qr.size);
  // Top-left 7x7 finder corners & center must be dark
  assert.equal(qr.modules[0][0], true);
  assert.equal(qr.modules[3][3], true);
  assert.equal(qr.modules[0][qr.size - 1], true);
  assert.equal(qr.modules[qr.size - 1][0], true);
});

test('CONFIG in public/js/main.js has 100% EN -> HI translation key parity', () => {
  const mainJsPath = path.resolve(process.cwd(), 'public/js/main.js');
  const source = fs.readFileSync(mainJsPath, 'utf8');
  // Extract CONFIG block safely using Function sandbox
  const configEndIdx = source.indexOf('// Expose CONFIG globally');
  assert.ok(configEndIdx > 0, 'CONFIG marker should exist in main.js');
  const configSnippet = source.slice(0, configEndIdx) + '\nreturn CONFIG;';
  const cfg = new Function(configSnippet)();

  const missing = WeddingUtils.findMissingTranslationKeys(cfg.i18n.en, cfg.i18n.hi);
  assert.deepEqual(missing, [], `Missing Hindi translation keys: ${missing.join(', ')}`);
  assert.equal(cfg.contacts.length, 4);
  assert.ok(
    cfg.audio.src.includes('Luk_Chup_Na_Jao_Ji'),
    'CONFIG.audio.src should reference the newly uploaded wedding song'
  );
  const audioDiskPath = path.resolve(process.cwd(), 'public', cfg.audio.src.replace(/^\//, ''));
  assert.equal(fs.existsSync(audioDiskPath), true, 'Uploaded MP3 should exist in public/');

  Object.entries(cfg.assets as Record<string, string>).forEach(([key, assetUrl]) => {
    const assetDiskPath = path.resolve(process.cwd(), 'public', assetUrl.replace(/^\//, ''));
    assert.equal(
      fs.existsSync(assetDiskPath),
      true,
      `Asset CONFIG.assets.${key} (${assetUrl}) should exist in public/`
    );
  });
});
