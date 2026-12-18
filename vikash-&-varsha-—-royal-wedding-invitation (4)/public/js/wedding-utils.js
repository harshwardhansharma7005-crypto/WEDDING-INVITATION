/**
 * Pure helper utilities for the Royal Wedding Invitation.
 * Shared across the static browser bundle (window.WeddingUtils) and Node unit tests.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WeddingUtils = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  /**
   * Computes countdown breakdown to an ISO timestamp (e.g. "2027-01-27T14:00:00+05:30").
   */
  function computeCountdown(targetIso, nowMs) {
    const targetMs = Date.parse(targetIso);
    const currentMs = typeof nowMs === 'number' ? nowMs : Date.now();
    if (Number.isNaN(targetMs)) {
      return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
    }
    const diff = targetMs - currentMs;
    if (diff <= 0) {
      return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
    }
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return {
      isPast: false,
      days,
      hours,
      minutes,
      seconds,
      totalMs: diff,
      formatted: {
        days: String(days).padStart(2, '0'),
        hours: pad2(hours),
        minutes: pad2(minutes),
        seconds: pad2(seconds),
      },
    };
  }

  /**
   * Formats a Date into basic UTC format YYYYMMDDTHHMMSSZ for ICS & Google Calendar.
   */
  function toUtcCompactStamp(isoString) {
    const date = new Date(isoString);
    return (
      date.getUTCFullYear().toString() +
      pad2(date.getUTCMonth() + 1) +
      pad2(date.getUTCDate()) +
      'T' +
      pad2(date.getUTCHours()) +
      pad2(date.getUTCMinutes()) +
      pad2(date.getUTCSeconds()) +
      'Z'
    );
  }

  function escapeIcsText(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  /**
   * Generates an RFC 5545 .ics calendar payload including the full ceremony schedule.
   */
  function buildIcsContent(config) {
    const startUtc = toUtcCompactStamp(config.wedding.isoStart);
    const endUtc = toUtcCompactStamp(config.wedding.isoEnd);
    const dtStamp = toUtcCompactStamp(new Date().toISOString());
    const scheduleLines = (config.events || []).map(function (ev) {
      return (ev.dateLabel ? ev.dateLabel + ' · ' : '') + ev.time + ' - ' + ev.titleEn;
    });
    const description = [
      'Wedding Ceremony of ' + config.couple.groom + ' & ' + config.couple.bride,
      '',
      'Golden Moments Schedule:',
      scheduleLines.join('\n'),
      '',
      'Baraat Departure: ' + config.baraat.address,
      'Wedding Venue: ' + config.venue.name + ', ' + config.venue.address,
      'Google Maps: ' + config.venue.mapsUrl,
    ].join('\n');

    const location = config.venue.name + ', ' + config.venue.address;
    const summary = config.couple.groom + ' Weds ' + config.couple.bride + ' — Wedding Ceremony';

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Royal Digital Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];

    if (config.djNight && config.djNight.isoStart && config.djNight.isoEnd) {
      const djStartUtc = toUtcCompactStamp(config.djNight.isoStart);
      const djEndUtc = toUtcCompactStamp(config.djNight.isoEnd);
      lines.push(
        'BEGIN:VEVENT',
        'UID:djnight-' + djStartUtc + '@vikash-weds-varsha',
        'DTSTAMP:' + dtStamp,
        'DTSTART:' + djStartUtc,
        'DTEND:' + djEndUtc,
        'SUMMARY:' +
          escapeIcsText(config.couple.groom + ' & ' + config.couple.bride + ' — DJ Night'),
        'DESCRIPTION:' +
          escapeIcsText(
            'DJ Night Celebration (Tuesday, 26th January, 2027 · 7:30 PM Onwards).'
          ),
        'STATUS:CONFIRMED',
        'END:VEVENT'
      );
    }

    lines.push(
      'BEGIN:VEVENT',
      'UID:wedding-' + startUtc + '@vikash-weds-varsha',
      'DTSTAMP:' + dtStamp,
      'DTSTART:' + startUtc,
      'DTEND:' + endUtc,
      'SUMMARY:' + escapeIcsText(summary),
      'DESCRIPTION:' + escapeIcsText(description),
      'LOCATION:' + escapeIcsText(location),
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    );

    return lines.join('\r\n');
  }

  /**
   * Builds a Google Calendar event creation link with full ceremony schedule.
   */
  function buildGoogleCalendarUrl(config) {
    const startUtc = toUtcCompactStamp(config.wedding.isoStart);
    const endUtc = toUtcCompactStamp(config.wedding.isoEnd);
    const scheduleText = (config.events || [])
      .map(function (ev) {
        return '• ' + (ev.dateLabel ? ev.dateLabel + ' · ' : '') + ev.time + ' — ' + ev.titleEn;
      })
      .join('\n');
    const details = [
      'With the heavenly blessings of Smt. Manju Sharma & Sh. Manoj Sharma, you are warmly invited to the Wedding Ceremony of ' +
        config.couple.groom +
        ' & ' +
        config.couple.bride +
        '.',
      '',
      'Schedule:',
      scheduleText,
      '',
      'Baraat Departure: ' + config.baraat.address,
      'Maps: ' + config.venue.mapsUrl,
    ].join('\n');

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: config.couple.groom + ' Weds ' + config.couple.bride + ' — Wedding Ceremony',
      dates: startUtc + '/' + endUtc,
      location: config.venue.name + ', ' + config.venue.address,
      details: details,
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  /**
   * Builds a pre-filled WhatsApp invitation share link.
   */
  function buildWhatsAppShareUrl(config, lang, pageUrl) {
    const url = pageUrl || config.site.canonicalUrl || '';
    const isHi = lang === 'hi';
    const message = isHi
      ? [
          '॥ श्री गणेशाय नमः ॥',
          '',
          'स्नेहभरा निमंत्रण ✨',
          config.couple.groomHi + ' संग ' + config.couple.brideHi + ' के पावन विवाह समारोह में आप सपरिवार सादर आमंत्रित हैं।',
          '',
          '📅 ' + config.wedding.displayDateHi,
          '📍 ' + config.venue.nameHi + ', ' + config.venue.addressHi,
          url ? '\nडिजिटल निमंत्रण देखें:\n' + url : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          '॥ श्री गणेशाय नमः ॥',
          '',
          'With the blessings of Smt. Manju Sharma & Sh. Manoj Sharma, we warmly invite you to celebrate the Wedding Ceremony of',
          config.couple.groom + ' & ' + config.couple.bride,
          '',
          'Date: ' + config.wedding.displayDateEn,
          'Venue: ' + config.venue.name + ', ' + config.venue.address,
          url ? '\nOpen Digital Invitation:\n' + url : '',
        ]
          .filter(Boolean)
          .join('\n');

    return 'https://wa.me/?text=' + encodeURIComponent(message);
  }

  /**
   * Normalizes a 10-digit Indian mobile number into tel:, WhatsApp, and readable display strings.
   */
  function formatPhoneLinks(rawNumber, countryCode) {
    const cc = String(countryCode || '91').replace(/\D/g, '');
    const digits = String(rawNumber || '').replace(/\D/g, '');
    const local10 = digits.length > 10 ? digits.slice(-10) : digits;
    const display =
      local10.length === 10
        ? '+91 ' + local10.slice(0, 5) + ' ' + local10.slice(5)
        : local10;
    return {
      raw: local10,
      display,
      telHref: 'tel:+' + cc + local10,
      waHref: 'https://wa.me/' + cc + local10,
    };
  }

  /**
   * Verifies that every English i18n key also exists in Hindi.
   */
  function findMissingTranslationKeys(enDict, hiDict) {
    const missing = [];
    const enKeys = Object.keys(enDict || {});
    for (let i = 0; i < enKeys.length; i++) {
      const k = enKeys[i];
      if (!hiDict || typeof hiDict[k] !== 'string' || hiDict[k].trim().length === 0) {
        missing.push(k);
      }
    }
    return missing;
  }

  return {
    computeCountdown,
    toUtcCompactStamp,
    buildIcsContent,
    buildGoogleCalendarUrl,
    buildWhatsAppShareUrl,
    formatPhoneLinks,
    findMissingTranslationKeys,
  };
});
