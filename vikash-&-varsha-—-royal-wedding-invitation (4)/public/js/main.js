/**
 * ============================================================================
 * VIKASH SHARMA & VARSHA SHARMA — ROYAL DIGITAL WEDDING INVITATION
 * ============================================================================
 * Edit ONLY the CONFIG object below to customize names, dates, ceremonies,
 * venue, Google Maps URL, phone numbers, music, and bilingual copy.
 */
const CONFIG = {
  site: {
    canonicalUrl: '', // Leave empty to auto-use current window URL, or set e.g. 'https://vikashwedsvarsha.in'
    ogImage: '/assets/images/og-preview.jpg',
  },

  couple: {
    groom: 'Vikash Sharma',
    groomFirst: 'Vikash',
    groomHi: 'विकास शर्मा',
    groomFirstHi: 'विकास',
    bride: 'Varsha Sharma',
    brideFirst: 'Varsha',
    brideHi: 'वर्षा शर्मा',
    brideFirstHi: 'वर्षा',
    monogram: 'V & V',
  },

  wedding: {
    displayDateEn: 'Wednesday, 27th January, 2027',
    displayDateHi: 'बुधवार, 27 जनवरी, 2027',
    isoStart: '2027-01-27T14:00:00+05:30', // 27 Jan 2027, 2:00 PM IST
    isoEnd: '2027-01-27T23:30:00+05:30',
  },

  djNight: {
    isoStart: '2027-01-26T19:30:00+05:30', // 26 Jan 2027, 7:30 PM IST
    isoEnd: '2027-01-26T23:30:00+05:30',
    titleEn: 'DJ Night',
    titleHi: 'डीजे नाइट',
  },

  baraat: {
    address:
      'Building No. 131, Flat No. 101, Nirti Khand-II, Indrapuram, Ghaziabad, U.P.',
    addressHi:
      'भवन संख्या 131, फ्लैट संख्या 101, नीती खंड-II, इंदिरापुरम, गाज़ियाबाद, उ.प्र.',
  },

  venue: {
    name: 'NIKUNJ BY LAGAN WAVE CITY',
    nameHi: 'निकुंज बाय लगन वेव सिटी',
    address: 'NH-24, Ghaziabad, Near By Lal Kuwan',
    addressHi: 'एनएच-24, गाज़ियाबाद, लाल कुआँ के पास',
    // Replace with your exact Google Maps short/share link [MAPS_LINK]
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Nikunj+by+Lagan+Wave+City+NH-24+Ghaziabad+Near+Lal+Kuwan',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Nikunj+by+Lagan+Wave+City+NH-24+Ghaziabad+Near+Lal+Kuwan',
    embedUrl:
      'https://maps.google.com/maps?q=Nikunj+by+Lagan+Wave+City+NH-24+Ghaziabad+Lal+Kuwan&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },

  events: [
    {
      id: 'djnight',
      dateLabel: 'Tue, 26 Jan',
      time: '7:30 PM Onwards',
      timeHi: 'शाम 7:30 बजे से',
      titleEn: 'DJ Night',
      titleHi: 'डीजे नाइट',
    },
    {
      id: 'ghurchari',
      dateLabel: 'Wed, 27 Jan',
      time: '2:00 PM',
      timeHi: 'दोपहर 2:00 बजे',
      titleEn: 'Ghurchari',
      titleHi: 'घुड़चढ़ी',
    },
    {
      id: 'baraat',
      dateLabel: 'Wed, 27 Jan',
      time: '4:00 PM',
      timeHi: 'शाम 4:00 बजे',
      titleEn: 'Departure of Baraat',
      titleHi: 'बारात प्रस्थान',
    },
    {
      id: 'lagan',
      dateLabel: 'Wed, 27 Jan',
      time: '5:00 PM',
      timeHi: 'शाम 5:00 बजे',
      titleEn: 'Lagan Sagai Ceremony',
      titleHi: 'लगन सगाई समारोह',
    },
    {
      id: 'dinner',
      dateLabel: 'Wed, 27 Jan',
      time: '6:00 PM',
      timeHi: 'शाम 6:00 बजे',
      titleEn: 'Dinner',
      titleHi: 'प्रीतिभोज',
    },
  ],

  wbcf: [
    'Mr. Sonu Pathak Ji (President, Udhyog Vyapar Mandal)',
    'Dilip Pandey Ji (Ex MLA)',
    'Amarender Jha Ji',
    'Akash Builder',
    'RCR Bazar',
    'Sampoorna Bachat Bazar',
  ],

  contacts: [
    { labelEn: 'Satyadev Sharma', labelHi: 'सत्यदेव शर्मा', phone: '9350935597' },
    { labelEn: 'Dinesh Sharma', labelHi: 'दिनेश शर्मा', phone: '8860479532' },
    { labelEn: 'Mukesh Sharma', labelHi: 'मुकेश शर्मा', phone: '7065889771' },
    { labelEn: 'Manoj Sharma', labelHi: 'मनोज शर्मा', phone: '9312582227' },
  ],

  audio: {
    // Uploaded celebratory Rajasthani wedding folk soundtrack ("Luk Chup Na Jao Ji")
    src: '/assets/aistudio/Luk_Chup_Na_Jao_Ji__rajasthani__folkdance__chaudhary__viral__trendingreels___trendingsongs_MP3_98d294b1.mp3',
    volume: 0.78,
    fadeDurationMs: 900,
  },

  assets: {
    ganeshImg: '/assets/aistudio/Lord_Ganesha_____Divine_Beauty___Blessings_d73a8c18.jpg',
    doorPanelImg: '/assets/images/royal-door-panel.jpg',
    mandapBgImg: '/assets/images/royal-mandap-backdrop.jpg',
    groomImg: '/assets/aistudio/Gemini_Generated_Image_169610f4718f1116_c03fc064.png',
    brideImg: '/assets/aistudio/Gemini_Generated_Image_339b120156e8bd73_bcd8b3ab.png',
    couplePhotoImg: '/assets/aistudio/Gemini_Generated_Image_791882be8c9aabf6_d3529a0d.png',
    brideLehengaImg: '/assets/aistudio/Gemini_Generated_Image_11cec76b74723132_1ccd91f2.png',
    groomSherwaniImg: '/assets/aistudio/Gemini_Generated_Image_9663716b74a9f5ef_0041e59d.png',
    palaceImg: '/assets/images/palace-skyline.jpg',
    elephantImg: '/assets/images/elephant.jpg',
  },

  i18n: {
    en: {
      musicPlaying: 'Music On',
      musicPaused: 'Sound Off',
      gateShubhVivah: 'Shubh Vivah · Royal Wedding Invitation',
      gateCoupleLine: 'Vikash &amp; Varsha',
      gateMusicNote: 'Best experienced with wedding music',
      tapToOpen: 'Tap to Open the Invitation',
      gateDateLine: 'Wednesday · 27th January, 2027',
      ganeshInvocation: '॥ श्री गणेशाय नमः ॥',
      ganeshShlok:
        'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      ganeshShlokMeaning:
        'May Lord Ganesha, radiant as a crore suns, bless this sacred union and remove all obstacles forever.',
      performAarti: 'Perform Aarti &amp; Offer Flowers',
      scrollToUnfold: 'Scroll to Unfold',
      coverKicker: 'Together With Their Families',
      weddingInvitation: 'Wedding Invitation',
      weds: 'Weds',
      venueShortLine: 'Nikunj by Lagan Wave City · NH-24, Ghaziabad',
      blessingsKicker: 'With Heavenly Blessings',
      blessingsHeading: 'Two Families, One Sacred Bond',
      blessingsLead:
        'With heavenly blessings of <strong>Smt. Manju Sharma &amp; Sh. Manoj Sharma</strong> desires the sweet fragrance of your loving presence on the auspicious occasion of the Marriage Ceremony of their loving Son',
      groomLineage: '(G/S/o Late Smt. Urmila Devi &amp; Late Sh. Ramdev Sharma)',
      brideLineage:
        '(D/o Smt. Payal Sharma &amp; Dr. Anil Kumar Sharma)<br />Resi.: Noida, Distt. G.B. Nagar, U.P.',
      deviShlok:
        'सर्व मंगल मांगल्ये शिवे सर्वार्थ साधिके।<br />शरण्ये त्र्यम्बके गौरी नारायणी नमोऽस्तुते॥',
      loveLineTop: 'Two hearts, one celebration',
      loveLineBottom: 'Invite you to witness the beginning of their forever.',
      scrollGently: 'Scroll gently ⌄',
      goldenMoments: 'Golden Moments',
      momentsDatesSpan: 'Tuesday, 26th &amp; Wednesday, 27th January, 2027',
      djDayLabel: 'Tuesday · 26th January, 2027',
      event0Time: 'Tue, 26 Jan · 7:30 PM Onwards',
      event0Title: 'DJ Night',
      event0Desc: 'An evening of music, dance, rhythm &amp; joyful celebration under the stars',
      weddingDayLabel: 'Wednesday · 27th January, 2027 · Wedding Day',
      event1Time: '2:00 PM',
      event1Title: 'Ghurchari',
      event1Desc: 'Auspicious traditional procession and blessings before the Baraat',
      event2Time: '4:00 PM',
      event2Title: 'Departure of Baraat',
      event2Desc: 'Royal wedding procession departing from Indrapuram residence',
      event3Time: '5:00 PM',
      event3Title: 'Lagan Sagai Ceremony',
      event3Desc: 'Sacred exchange of blessings, rings, and ceremonial welcome',
      event4Time: '6:00 PM',
      event4Title: 'Dinner',
      event4Desc: 'Grand celebratory wedding feast with family &amp; friends',
      memoriesKicker: 'Our Story So Far',
      memoriesHeading: 'Moments &amp; Memories',
      memoryCap1: 'Together, Always',
      memoryCap2: 'Radiant Bride · Varsha',
      memoryCap3: 'Royal Groom · Vikash',
      memoriesHint: 'Swipe · Tap any portrait to view larger',
      lightboxShowColor: 'View Watercolor Sketch',
      lightboxShowSketch: 'View Heirloom Monochrome',
      addToCalendarIcs: 'Add to Calendar (.ics)',
      googleCalendarBtn: 'Google Calendar',
      baraatKicker: 'Royal Procession',
      baraatHeading: 'Baraat &amp; Wedding Venue',
      baraatNote:
        'Baraat will depart from our residence, Building No. 131, Flat No. 101, Nirti Khand-II, Indrapuram, Ghaziabad, U.P. and proceed to the Wedding Venue',
      weddingVenueLabel: 'Wedding Venue',
      openGoogleMaps: 'Open in Google Maps',
      getDirections: 'Get Directions',
      scanVenueQr: 'Scan for Venue Map',
      scanVenueHint:
        'Point your phone camera at this QR code to launch turn-by-turn navigation straight to the venue.',
      scratchKicker: 'A Golden Surprise',
      scratchHeading: 'Scratch to Reveal',
      saveTheDate: 'Save the Date',
      scratchCity: 'Wednesday · Ghaziabad',
      scratchPrompt: 'Rub the gold foil with your finger to spark fireworks',
      scratchRevealed: 'Shubh Vivah · 27th January, 2027 — Celebration ignited!',
      scratchFoilLabel: '✦ Scratch Here ✦',
      tapRevealDate: 'Tap to Reveal Date',
      countdownKicker: 'Counting Every Precious Moment',
      countdownHeading: 'Until The Royal Celebration Begins',
      countdownTargetText: '27th January, 2027 · 2:00 PM IST',
      unitDays: 'Days',
      unitHours: 'Hours',
      unitMinutes: 'Minutes',
      unitSeconds: 'Seconds',
      countdownComplete: 'Thank you for blessing us',
      familyLoveKicker: 'With Love &amp; Joy From The Little Ones',
      familyLoveQuote:
        '“Cold Drink Piyenge, Popcorn Khayenge,<br />Bhai / Mama / Chacha ki Shadi Me Dhoom Machayenge”',
      familyLoveSign: '— Yashi, Manan (Kanha), Anup, Arnit, Shristi, Radha',
      rsvpKicker: 'Warmest Regards',
      rsvpHeading: 'RSVP &amp; Family Directory',
      rsvpTitle: 'R.S.V.P.',
      rsvpValue:
        "Saurabh Sharma · Gaurav Sharma · Aakash Sharma<br />All Sharma's Family, All Relatives &amp; Friends",
      wbcfTitle: 'W.B.C.F.',
      wbcfValue:
        'Mr. Sonu Pathak Ji (President, Udhyog Vyapar Mandal)<br />Dilip Pandey Ji (Ex MLA) · Amarender Jha Ji<br />Akash Builder, RCR Bazar, Sampoorna Bachat Bazar',
      cordialInviteTitle: 'A Cordial Invite From',
      cordialInviteNames:
        'Satyadev Sharma · Dinesh Sharma · Mukesh Sharma · Manoj Sharma · Aashish Sharma',
      residenceTitle: 'Residence',
      residenceAddress:
        'H. No. 50, Street No. 2, Phase-VII, Shiv Vihar, Karawal Nagar, Delhi-110094',
      contactHeading: 'Connect With The Family',
      callBtn: 'Call',
      whatsappBtn: 'WhatsApp',
      shareWhatsApp: 'Share Invitation on WhatsApp',
      showerPetals: 'Shower Blessings',
      closingLine: 'We look forward to celebrating with you.',
    },
    hi: {
      musicPlaying: 'संगीत चालू',
      musicPaused: 'संगीत बंद',
      gateShubhVivah: 'शुभ विवाह · शाही आमंत्रण',
      gateCoupleLine: 'विकास संग वर्षा',
      gateMusicNote: 'मंगल संगीत के साथ सर्वोत्तम अनुभव',
      tapToOpen: 'निमंत्रण खोलने के लिए स्पर्श करें',
      gateDateLine: 'बुधवार · 27 जनवरी, 2027',
      ganeshInvocation: '॥ श्री गणेशाय नमः ॥',
      ganeshShlok:
        'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      ganeshShlokMeaning:
        'सूर्य के समान तेजस्वी भगवान श्री गणेश इस पावन विवाह को सदा निर्विघ्न और मंगलमय बनाएं।',
      performAarti: 'आरती एवं पुष्प अर्पित करें',
      scrollToUnfold: 'निमंत्रण पढ़ने के लिए स्क्रॉल करें',
      coverKicker: 'परिवार सहित स्नेहभरा आमंत्रण',
      weddingInvitation: 'शुभ विवाह निमंत्रण',
      weds: 'संग',
      venueShortLine: 'निकुंज बाय लगन वेव सिटी · एनएच-24, गाज़ियाबाद',
      blessingsKicker: 'पावन आशीर्वाद सहित',
      blessingsHeading: 'दो परिवारों का पावन मिलन',
      blessingsLead:
        '<strong>श्रीमती मंजू शर्मा एवं श्री मनोज शर्मा</strong> के आशीर्वाद से अपने प्रिय सुपुत्र के पावन विवाह समारोह के शुभ अवसर पर आपकी स्नेहमयी उपस्थिति की मधुर सुगंध की अभिलाषा करते हैं',
      groomLineage: '(पौत्र: स्व. श्रीमती उर्मिला देवी एवं स्व. श्री रामदेव शर्मा)',
      brideLineage:
        '(सुपुत्री: श्रीमती पायल शर्मा एवं डॉ. अनिल कुमार शर्मा)<br />निवासी: नोएडा, ज़िला गौतम बुद्ध नगर, उ.प्र.',
      deviShlok:
        'सर्व मंगल मांगल्ये शिवे सर्वार्थ साधिके।<br />शरण्ये त्र्यम्बके गौरी नारायणी नमोऽस्तुते॥',
      loveLineTop: 'दो दिल, एक पावन उत्सव',
      loveLineBottom: 'आपको अपने जीवनभर के पावन बंधन के साक्षी बनने का स्नेहभरा आमंत्रण देते हैं।',
      scrollGently: 'धीरे-धीरे स्क्रॉल करें ⌄',
      goldenMoments: 'स्वर्णिम मांगलिक पल',
      momentsDatesSpan: 'मंगलवार, 26 एवं बुधवार, 27 जनवरी, 2027',
      djDayLabel: 'मंगलवार · 26 जनवरी, 2027',
      event0Time: 'मंगलवार, 26 जनवरी · शाम 7:30 बजे से',
      event0Title: 'डीजे नाइट',
      event0Desc: 'सितारों की छाँव में संगीत, नृत्य और खुशियों से भरी एक संगीतमय संध्या',
      weddingDayLabel: 'बुधवार · 27 जनवरी, 2027 · शुभ विवाह दिवस',
      event1Time: 'दोपहर 2:00 बजे',
      event1Title: 'घुड़चढ़ी',
      event1Desc: 'बारात से पूर्व पारंपरिक मंगल आशीर्वाद एवं शोभायात्रा',
      event2Time: 'शाम 4:00 बजे',
      event2Title: 'बारात प्रस्थान',
      event2Desc: 'इंदिरापुरम निवास स्थान से भव्य बारात का प्रस्थान',
      event3Time: 'शाम 5:00 बजे',
      event3Title: 'लगन सगाई समारोह',
      event3Desc: 'पावन तिलक, आशीर्वाद एवं लगन सगाई संस्कार',
      event4Time: 'शाम 6:00 बजे',
      event4Title: 'प्रीतिभोज',
      event4Desc: 'परिवार एवं स्नेहीजनों संग भव्य विवाह भोज',
      memoriesKicker: 'हमारी मधुर स्मृतियाँ',
      memoriesHeading: 'स्नेह भरे पल',
      memoryCap1: 'सदैव एक साथ',
      memoryCap2: 'सुंदर दुल्हन · वर्षा',
      memoryCap3: 'शाही दूल्हा · विकास',
      memoriesHint: 'स्लाइड करें · बड़ा देखने के लिए किसी भी चित्र पर टैप करें',
      lightboxShowColor: 'रंगीन स्केच देखें',
      lightboxShowSketch: 'मोनोक्रोम स्केच देखें',
      addToCalendarIcs: 'कैलेंडर में जोड़ें (.ics)',
      googleCalendarBtn: 'गूगल कैलेंडर',
      baraatKicker: 'शाही बारात प्रस्थान',
      baraatHeading: 'बारात एवं विवाह स्थल',
      baraatNote:
        'बारात हमारे निवास स्थान भवन संख्या 131, फ्लैट संख्या 101, नीती खंड-II, इंदिरापुरम, गाज़ियाबाद, उ.प्र. से प्रस्थान कर विवाह स्थल के लिए रवाना होगी',
      weddingVenueLabel: 'विवाह स्थल',
      openGoogleMaps: 'गूगल मैप्स में खोलें',
      getDirections: 'दिशा-निर्देश प्राप्त करें',
      scanVenueQr: 'विवाह स्थल का क्यूआर स्कैन करें',
      scanVenueHint:
        'अपने फोन का कैमरा इस क्यूआर कोड पर लगाएं और सीधे विवाह स्थल का मार्ग खोलें।',
      scratchKicker: 'एक स्वर्णिम उपहार',
      scratchHeading: 'शुभ तिथि देखने के लिए खुरचें',
      saveTheDate: 'शुभ विवाह तिथि',
      scratchCity: 'बुधवार · गाज़ियाबाद',
      scratchPrompt: 'आतिशबाज़ी देखने के लिए सुनहरी परत पर उंगली घुमाएं',
      scratchRevealed: 'शुभ विवाह · 27 जनवरी, 2027 — उत्सव की आतिशबाज़ी प्रारंभ!',
      scratchFoilLabel: '✦ यहाँ खुरचें ✦',
      tapRevealDate: 'तिथि देखने के लिए टैप करें',
      countdownKicker: 'हर पावन पल की प्रतीक्षा',
      countdownHeading: 'शुभ विवाह उत्सव प्रारंभ होने में शेष समय',
      countdownTargetText: '27 जनवरी, 2027 · दोपहर 2:00 बजे (IST)',
      unitDays: 'दिन',
      unitHours: 'घंटे',
      unitMinutes: 'मिनट',
      unitSeconds: 'सेकंड',
      countdownComplete: 'हमें आशीर्वाद देने के लिए हृदय से धन्यवाद',
      familyLoveKicker: 'नन्हे-मुन्नों का प्यार भरा संदेश',
      familyLoveQuote:
        '“कोल्ड ड्रिंक पिएंगे, पॉपकॉर्न खाएंगे,<br />भाई / मामा / चाचा की शादी में धूम मचाएंगे”',
      familyLoveSign: '— यशी, मनन (कान्हा), अनूप, अर्णित, सृष्टि, राधा',
      rsvpKicker: 'स्नेहभरा निवेदन',
      rsvpHeading: 'दर्शनाभिलाषी एवं संपर्क सूत्र',
      rsvpTitle: 'दर्शनाभिलाषी (R.S.V.P.)',
      rsvpValue:
        'सौरभ शर्मा · गौरव शर्मा · आकाश शर्मा<br />समस्त शर्मा परिवार, समस्त संबंधी एवं मित्रगण',
      wbcfTitle: 'शुभेच्छु (W.B.C.F.)',
      wbcfValue:
        'श्री सोनू पाठक जी (अध्यक्ष, उद्योग व्यापार मंडल)<br />दिलीप पाण्डेय जी (पूर्व विधायक) · अमरेन्द्र झा जी<br />आकाश बिल्डर, आरसीआर बाज़ार, सम्पूर्ण बचत बाज़ार',
      cordialInviteTitle: 'विनीत',
      cordialInviteNames: 'सत्यदेव शर्मा · दिनेश शर्मा · मुकेश शर्मा · मनोज शर्मा · आशीष शर्मा',
      residenceTitle: 'निवास स्थान',
      residenceAddress:
        'मकान नं. 50, गली नं. 2, फेज़-VII, शिव विहार, करावल नगर, दिल्ली-110094',
      contactHeading: 'परिवार से संपर्क करें',
      callBtn: 'कॉल करें',
      whatsappBtn: 'व्हाट्सऐप',
      shareWhatsApp: 'व्हाट्सऐप पर निमंत्रण साझा करें',
      showerPetals: 'पुष्प वर्षा करें',
      closingLine: 'आपके साथ इस पावन उत्सव को मनाने की प्रतीक्षा है।',
    },
  },
};

// Expose CONFIG globally for easy debugging / inspection
window.WEDDING_CONFIG = CONFIG;

(function initRoyalInvitation() {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const urlParams = new URLSearchParams(window.location.search);
  const autoStart = urlParams.get('autostart') === '1';

  let currentLang = 'en';
  let gateOpened = false;
  let ganeshTimelinePlayed = false;

  /* ========================================================================
     1. CEREMONIAL AUDIO ENGINE (Custom MP3 + Built-In Shehnai/Tanpura Synth)
     ======================================================================== */
  class CeremonialAudio {
    constructor(audioConfig) {
      this.cfg = audioConfig;
      this.isPlaying = false;
      this.userMuted = false;
      this.htmlAudio = null;
      this.audioCtx = null;
      this.masterGain = null;
      this.melodyTimer = null;
      this.droneNodes = [];
      this._fadeRafId = null;
    }

    async start() {
      if (this.isPlaying) return;
      this.userMuted = false;

      if (this.cfg.src) {
        try {
          if (!this.htmlAudio) {
            const domAudio = document.getElementById('weddingAudio');
            if (domAudio && domAudio.tagName === 'AUDIO') {
              this.htmlAudio = domAudio;
              if (!this.htmlAudio.getAttribute('src')) {
                this.htmlAudio.src = this.cfg.src;
              }
            } else {
              this.htmlAudio = new Audio(this.cfg.src);
            }
            this.htmlAudio.loop = true;
            this.htmlAudio.volume = 0;
          }
          await this.htmlAudio.play();
          this.isPlaying = true;
          this._fadeHtmlVolume(this.cfg.volume, this.cfg.fadeDurationMs);
          this._syncButton();
          return;
        } catch (_err) {
          // Gracefully fall back to built-in Shehnai & Tanpura synth if MP3 missing/blocked
        }
      }

      this._startWebAudioShehnai();
      this._syncButton();
    }

    stop(markUserMuted) {
      if (markUserMuted) this.userMuted = true;
      if (!this.isPlaying) return;
      this.isPlaying = false;

      if (this.htmlAudio) {
        this._fadeHtmlVolume(0, 450, () => {
          if (!this.isPlaying && this.htmlAudio) this.htmlAudio.pause();
        });
      }

      if (this.melodyTimer) {
        clearInterval(this.melodyTimer);
        this.melodyTimer = null;
      }

      if (this.audioCtx && this.masterGain) {
        const now = this.audioCtx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
        setTimeout(() => {
          if (!this.isPlaying && this.audioCtx && this.audioCtx.state === 'running') {
            this.audioCtx.suspend().catch(() => {});
          }
        }, 420);
      }

      this._syncButton();
    }

    toggle() {
      if (this.isPlaying) {
        this.stop(true);
      } else {
        this.start();
      }
    }

    handleVisibilityChange() {
      if (document.hidden) {
        if (this.isPlaying) this.stop(false);
      } else if (gateOpened && !this.userMuted && !this.isPlaying) {
        this.start();
      }
    }

    _fadeHtmlVolume(target, durationMs, onDone) {
      if (!this.htmlAudio) return;
      if (this._fadeRafId) {
        cancelAnimationFrame(this._fadeRafId);
        this._fadeRafId = null;
      }
      const startVol = this.htmlAudio.volume;
      const startTime = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - startTime) / Math.max(100, durationMs));
        if (this.htmlAudio) {
          this.htmlAudio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * t));
        }
        if (t < 1) {
          this._fadeRafId = requestAnimationFrame(step);
        } else {
          this._fadeRafId = null;
          if (onDone) onDone();
        }
      };
      this._fadeRafId = requestAnimationFrame(step);
    }

    _startWebAudioShehnai() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextCtor();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.value = 0.0001;
        this.masterGain.connect(this.audioCtx.destination);

        // Warm Tanpura Drone (Sa = D3 146.83Hz, Pa = A3 220Hz, Upper Sa = D4 293.66Hz)
        const droneFreqs = [146.83, 220.0, 293.66];
        droneFreqs.forEach((freq, idx) => {
          const osc = this.audioCtx.createOscillator();
          const filter = this.audioCtx.createBiquadFilter();
          const gain = this.audioCtx.createGain();
          osc.type = idx === 1 ? 'triangle' : 'sine';
          osc.frequency.value = freq;
          filter.type = 'lowpass';
          filter.frequency.value = 520;
          gain.gain.value = idx === 0 ? 0.09 : 0.05;
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.masterGain);
          osc.start();
          this.droneNodes.push(osc);
        });
      }

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }

      const now = this.audioCtx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.22, now, 0.55);
      this.isPlaying = true;

      // Gentle Raag Yaman ceremonial Shehnai-inspired motif (Ni-Re-Ga-Ma#-Pa-Dha-Ni-Sa)
      const phrase = [
        293.66, 329.63, 369.99, 415.3, 440.0, 369.99, 329.63, 293.66,
        369.99, 440.0, 493.88, 554.37, 587.33, 493.88, 440.0, 369.99,
      ];
      let noteIndex = 0;

      const playNote = () => {
        if (!this.isPlaying || !this.audioCtx || this.audioCtx.state !== 'running') return;
        const freq = phrase[noteIndex % phrase.length];
        noteIndex++;
        const t = this.audioCtx.currentTime;

        const osc = this.audioCtx.createOscillator();
        const vibrato = this.audioCtx.createOscillator();
        const vibGain = this.audioCtx.createGain();
        const filter = this.audioCtx.createBiquadFilter();
        const env = this.audioCtx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);

        vibrato.frequency.value = 5.2;
        vibGain.gain.value = 3.2;
        vibrato.connect(vibGain);
        vibGain.connect(osc.frequency);

        filter.type = 'bandpass';
        filter.frequency.value = freq * 2.1;
        filter.Q.value = 3.2;

        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(0.085, t + 0.35);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 2.0);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.masterGain);

        osc.start(t);
        vibrato.start(t);
        osc.stop(t + 2.1);
        vibrato.stop(t + 2.1);
      };

      playNote();
      if (this.melodyTimer) clearInterval(this.melodyTimer);
      this.melodyTimer = setInterval(playNote, 1950);
    }

    playTempleBellChime() {
      if (prefersReducedMotion) return;
      try {
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) return;
        const ctx = this.audioCtx || new AudioContextCtor();
        if (!this.audioCtx) this.audioCtx = ctx;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const now = ctx.currentTime;
        const notes = [660, 880, 990];
        notes.forEach((freq, idx) => {
          const strike = now + idx * 0.22;
          [1, 2.76, 5.4].forEach((mult, hIdx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq * mult, strike);
            const amp = 0.08 / (hIdx + 1);
            g.gain.setValueAtTime(0.0001, strike);
            g.gain.linearRampToValueAtTime(amp, strike + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, strike + 1.55 / (hIdx + 1));
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(strike);
            osc.stop(strike + 1.65);
          });
        });
      } catch (_err) {
        // Safe no-op when audio synthesis is disallowed
      }
    }

    _syncButton() {
      const btn = document.getElementById('musicToggleBtn');
      if (!btn) return;
      btn.classList.toggle('is-playing', this.isPlaying);
      btn.setAttribute('aria-pressed', String(this.isPlaying));
      btn.setAttribute(
        'aria-label',
        this.isPlaying ? 'Mute wedding music' : 'Play wedding music'
      );
      const label = btn.querySelector('.audio-label');
      if (label) {
        const dict = CONFIG.i18n[currentLang] || CONFIG.i18n.en;
        label.textContent = this.isPlaying ? dict.musicPlaying : dict.musicPaused;
      }
    }
  }

  const audioEngine = new CeremonialAudio(CONFIG.audio);

  /* ========================================================================
     2. HTML5 CANVAS ENGINE (3-Layer Petals, Gold Dust, Diya Sparkles & Bursts)
     ======================================================================== */
  class PetalCanvasEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.particles = [];
      this.burstParticles = [];
      this.rockets = [];
      this.sparks = [];
      this.quiet = false;
      this.rafId = null;
      this.running = false;
      this.pointer = { x: -999, y: -999, vx: 0 };
      this.width = window.innerWidth;
      this.height = window.innerHeight;

      if (!this.canvas || !this.ctx || prefersReducedMotion) return;
      this._resize();
      this._seedAmbient();
      window.addEventListener('resize', () => this._resize());
      window.addEventListener(
        'pointermove',
        (e) => {
          this.pointer.vx = Math.max(-14, Math.min(14, e.clientX - this.pointer.x));
          this.pointer.x = e.clientX;
          this.pointer.y = e.clientY;
        },
        { passive: true }
      );
    }

    setQuiet(flag) {
      this.quiet = Boolean(flag);
    }

    _resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    _targetCount() {
      return this.width < 768 ? 38 : 84; // Capped ~40 mobile, ~90 desktop
    }

    _createParticle(randomY) {
      const layer = Math.random() < 0.34 ? 0 : Math.random() < 0.72 ? 1 : 2; // 0=far, 1=mid, 2=near
      const isSparkle = Math.random() < 0.34;
      const palette = isSparkle
        ? ['#F5D76E', '#FFE99A', '#D4AF37']
        : ['#E76F51', '#F4A261', '#D85A73', '#F3C9C9', '#E9B44C'];

      return {
        kind: isSparkle ? 'gold' : 'petal',
        layer,
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : isSparkle ? this.height + 12 : -20,
        size: isSparkle
          ? 1.5 + layer * 1.1 + Math.random() * 1.4
          : 5.5 + layer * 3.2 + Math.random() * 4.5,
        vy: isSparkle
          ? -(0.22 + layer * 0.14 + Math.random() * 0.25)
          : 0.42 + layer * 0.34 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.028,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.016,
        alpha: isSparkle ? 0.38 + Math.random() * 0.48 : 0.45 + layer * 0.18,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    }

    _seedAmbient() {
      const target = this._targetCount();
      this.particles = [];
      for (let i = 0; i < target; i++) {
        this.particles.push(this._createParticle(true));
      }
    }

    burst(originX, originY, count) {
      if (prefersReducedMotion || !this.ctx) return;
      const maxAdd = Math.min(count || 26, this.width < 768 ? 22 : 38);
      const colors = ['#F5D76E', '#E76F51', '#D85A73', '#F3C9C9', '#F4A261'];
      for (let i = 0; i < maxAdd; i++) {
        const theta = Math.random() * Math.PI * 2;
        const speed = 2.2 + Math.random() * 4.8;
        this.burstParticles.push({
          x: originX,
          y: originY,
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed - 2.6,
          size: 5 + Math.random() * 6,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.12,
          life: 1,
          color: colors[i % colors.length],
        });
      }
    }

    launchRocket(targetX, targetY) {
      if (prefersReducedMotion || !this.ctx) return;
      const x = typeof targetX === 'number' ? targetX : this.width * (0.18 + Math.random() * 0.64);
      const ty = typeof targetY === 'number' ? targetY : this.height * (0.16 + Math.random() * 0.34);
      const colors = ['#F5D76E', '#FF8DA1', '#FFA94D', '#FFEFA8', '#F46A8E'];
      this.rockets.push({
        x,
        y: this.height + 16,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(8.5 + Math.random() * 3.8),
        targetY: ty,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    burstFireworks(cx, cy, baseColor) {
      if (prefersReducedMotion || !this.ctx) return;
      const palette = ['#F5D76E', '#FFEFA8', '#FF8DA1', '#F4A261', '#FF5C8D'];
      const isHeart = Math.random() < 0.25;
      const count = isHeart ? 44 : 38;
      for (let i = 0; i < count; i++) {
        let vx;
        let vy;
        if (isHeart) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const scale = 0.19 + Math.random() * 0.04;
          vx = hx * scale;
          vy = hy * scale;
        } else {
          const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
          const speed = 1.6 + Math.random() * 4.4;
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }
        this.sparks.push({
          x: cx,
          y: cy,
          vx,
          vy,
          life: 1,
          decay: 0.015 + Math.random() * 0.012,
          size: 1.6 + Math.random() * 2.1,
          color: baseColor && i % 2 === 0 ? baseColor : palette[i % palette.length],
        });
      }
    }

    celebrate() {
      if (prefersReducedMotion || !this.ctx) return;
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          this.launchRocket(
            this.width * (0.2 + i * 0.2 + (Math.random() - 0.5) * 0.08),
            this.height * (0.18 + Math.random() * 0.25)
          );
        }, i * 170);
      }
      this.burst(this.width * 0.5, this.height * 0.45, 24);
    }

    start() {
      if (prefersReducedMotion || !this.ctx || this.running) return;
      this.running = true;
      const tick = () => {
        if (!this.running) return;
        this._drawFrame();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    pause() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    _drawPetal(p) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.45, p.size * 0.72, p.size * 0.75, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.72, p.size * 0.75, -p.size * 0.85, -p.size * 0.45, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    _drawFrame() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Re-balance particle count on orientation change
      const cap = this._targetCount();
      while (this.particles.length > cap) this.particles.pop();
      while (this.particles.length < cap) this.particles.push(this._createParticle(true));

      if (!this.quiet) {
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          p.swayPhase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.swayPhase) * (0.28 + p.layer * 0.16);
          p.y += p.vy;
          p.angle += p.spin;

          // Gentle cursor / touch breeze
          const dx = p.x - this.pointer.x;
          const dy = p.y - this.pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 11000 && distSq > 1) {
            const push = (1 - Math.sqrt(distSq) / 105) * 1.4;
            p.x += (dx / Math.sqrt(distSq)) * push;
            p.y += (dy / Math.sqrt(distSq)) * push * 0.5;
          }

          if (p.kind === 'petal') {
            this._drawPetal(p);
            if (p.y > this.height + 24) {
              p.y = -20;
              p.x = Math.random() * this.width;
            }
          } else {
            const pulse = 0.55 + 0.45 * Math.sin(p.swayPhase * 2.2);
            ctx.save();
            ctx.globalAlpha = p.alpha * pulse;
            // Warm golden firefly halo
            const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.4);
            glow.addColorStop(0, '#FFF7CC');
            glow.addColorStop(0.42, p.color);
            glow.addColorStop(1, 'rgba(245, 215, 110, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3.4, 0, Math.PI * 2);
            ctx.fill();
            // Crisp star glint on near-layer sparks
            if (p.layer === 2) {
              ctx.fillStyle = '#FFFBE0';
              ctx.beginPath();
              ctx.moveTo(p.x, p.y - p.size * 1.9);
              ctx.lineTo(p.x + p.size * 0.45, p.y - p.size * 0.45);
              ctx.lineTo(p.x + p.size * 1.9, p.y);
              ctx.lineTo(p.x + p.size * 0.45, p.y + p.size * 0.45);
              ctx.lineTo(p.x, p.y + p.size * 1.9);
              ctx.lineTo(p.x - p.size * 0.45, p.y + p.size * 0.45);
              ctx.lineTo(p.x - p.size * 1.9, p.y);
              ctx.lineTo(p.x - p.size * 0.45, p.y - p.size * 0.45);
              ctx.closePath();
              ctx.fill();
            }
            ctx.restore();
            if (p.y < -18) {
              p.y = this.height + 16;
              p.x = Math.random() * this.width;
            }
          }

          if (p.x < -30) p.x = this.width + 20;
          if (p.x > this.width + 30) p.x = -20;
        }
      }

      // Celebratory confetti-petal bursts
      for (let i = this.burstParticles.length - 1; i >= 0; i--) {
        const b = this.burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.085; // Soft gravity
        b.vx *= 0.99;
        b.angle += b.spin;
        b.life -= 0.014;
        if (b.life <= 0) {
          this.burstParticles.splice(i, 1);
          continue;
        }
        this._drawPetal({
          x: b.x,
          y: b.y,
          size: b.size,
          angle: b.angle,
          alpha: Math.max(0, b.life),
          color: b.color,
        });
      }

      // Firework rockets & glowing radial/heart sparks
      if (this.rockets.length || this.sparks.length) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (let i = this.rockets.length - 1; i >= 0; i--) {
          const r = this.rockets[i];
          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.08;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
          ctx.fill();

          this.sparks.push({
            x: r.x,
            y: r.y,
            vx: (Math.random() - 0.5) * 0.6,
            vy: 0.7,
            life: 0.55,
            decay: 0.05,
            size: 1.5,
            color: r.color,
          });

          if (r.y <= r.targetY || r.vy >= -0.8) {
            this.burstFireworks(r.x, r.y, r.color);
            this.rockets.splice(i, 1);
          }
        }

        for (let i = this.sparks.length - 1; i >= 0; i--) {
          const s = this.sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.045;
          s.vx *= 0.982;
          s.life -= s.decay;
          if (s.life <= 0) {
            this.sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.max(0, s.life);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }
  }

  const particleEngine = new PetalCanvasEngine(document.getElementById('petalCanvas'));

  /* ========================================================================
     3. HYDRATE CONFIG, BILINGUAL I18N, CONTACTS, CALENDAR, MAPS & QR CODE
     ======================================================================== */
  function hydrateStaticLinksAndQr() {
    const utils = window.WeddingUtils;

    // Venue links & map
    const mapsLink = document.getElementById('openMapsLink');
    const dirLink = document.getElementById('getDirectionsLink');
    const mapIframe = document.getElementById('venueMapIframe');
    if (mapsLink) mapsLink.href = CONFIG.venue.mapsUrl;
    if (dirLink) dirLink.href = CONFIG.venue.directionsUrl;
    if (mapIframe && CONFIG.venue.embedUrl) mapIframe.src = CONFIG.venue.embedUrl;

    // Google Calendar link
    const gcalLink = document.getElementById('googleCalendarLink');
    if (gcalLink && utils) {
      gcalLink.href = utils.buildGoogleCalendarUrl(CONFIG);
    }

    // Download .ics handler
    const icsBtn = document.getElementById('downloadIcsBtn');
    if (icsBtn && utils) {
      icsBtn.addEventListener('click', () => {
        const icsContent = utils.buildIcsContent(CONFIG);
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = 'Vikash-Weds-Varsha-27-Jan-2027.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      });
    }

    // Render genuine scannable QR code onto canvas
    const qrCanvas = document.getElementById('venueQrCanvas');
    if (qrCanvas && window.RoyalQR) {
      window.RoyalQR.renderToCanvas(qrCanvas, CONFIG.venue.mapsUrl, {
        pixelSize: 180,
        quietZone: 3,
        fgColor: '#5A0F1E',
        bgColor: '#FBF3E0',
        finderAccent: '#8B1A2B',
      });
    }

    // Shower blessings button
    const showerBtn = document.getElementById('replayCelebrationBtn');
    if (showerBtn) {
      showerBtn.addEventListener('click', () => {
        particleEngine.burst(window.innerWidth * 0.5, window.innerHeight * 0.45, 34);
      });
    }
  }

  function renderContacts(lang) {
    const grid = document.getElementById('contactsGrid');
    const utils = window.WeddingUtils;
    if (!grid || !utils) return;

    const dict = CONFIG.i18n[lang] || CONFIG.i18n.en;
    grid.innerHTML = '';

    CONFIG.contacts.forEach((person) => {
      const formatted = utils.formatPhoneLinks(person.phone, '91');

      const card = document.createElement('div');
      card.className = 'contact-card';
      card.innerHTML =
        '<div class="contact-meta">' +
        '<span class="contact-number tabular-nums">' +
        formatted.display +
        '</span>' +
        '</div>' +
        '<div class="contact-actions">' +
        '<a class="contact-action-btn contact-btn-call ripple-target" href="' +
        formatted.telHref +
        '" aria-label="Call ' +
        formatted.display +
        '">' +
        '<span>' +
        dict.callBtn +
        '</span></a>' +
        '<a class="contact-action-btn contact-btn-wa ripple-target" href="' +
        formatted.waHref +
        '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ' +
        formatted.display +
        '">' +
        '<span>' +
        dict.whatsappBtn +
        '</span></a>' +
        '</div>';

      grid.appendChild(card);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    document.documentElement.lang = currentLang;
    document.body.dataset.lang = currentLang;

    const dict = CONFIG.i18n[currentLang];

    // Toggle active button state
    document.querySelectorAll('[data-lang-target]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-target') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Update all i18n nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    // Update couple & venue CONFIG-driven nodes
    const configMap = {
      groomName: currentLang === 'hi' ? CONFIG.couple.groomHi : CONFIG.couple.groom,
      brideName: currentLang === 'hi' ? CONFIG.couple.brideHi : CONFIG.couple.bride,
      groomFirst: currentLang === 'hi' ? CONFIG.couple.groomFirstHi : CONFIG.couple.groomFirst,
      brideFirst: currentLang === 'hi' ? CONFIG.couple.brideFirstHi : CONFIG.couple.brideFirst,
      groomUpper:
        currentLang === 'hi'
          ? CONFIG.couple.groomHi
          : CONFIG.couple.groom.toUpperCase(),
      brideUpper:
        currentLang === 'hi'
          ? CONFIG.couple.brideHi
          : CONFIG.couple.bride.toUpperCase(),
      displayDate:
        currentLang === 'hi' ? CONFIG.wedding.displayDateHi : CONFIG.wedding.displayDateEn,
      venueName: currentLang === 'hi' ? CONFIG.venue.nameHi : CONFIG.venue.name,
      venueAddress: currentLang === 'hi' ? CONFIG.venue.addressHi : CONFIG.venue.address,
    };

    document.querySelectorAll('[data-config-text]').forEach((el) => {
      const key = el.getAttribute('data-config-text');
      if (key && Object.prototype.hasOwnProperty.call(configMap, key)) {
        el.textContent = configMap[key];
      }
    });

    renderContacts(currentLang);
    audioEngine._syncButton();

    if (typeof window.__refreshScratchFoilLang === 'function') {
      window.__refreshScratchFoilLang();
    }
    if (typeof window.__refreshLightboxBtnLang === 'function') {
      window.__refreshLightboxBtnLang();
    }

    // Refresh WhatsApp invitation share link for current language
    const shareBtn = document.getElementById('whatsappShareBtn');
    if (shareBtn && window.WeddingUtils) {
      const sharePageUrl =
        CONFIG.site.canonicalUrl || window.location.origin + window.location.pathname;
      shareBtn.href = window.WeddingUtils.buildWhatsAppShareUrl(
        CONFIG,
        currentLang,
        sharePageUrl
      );
    }
  }

  /* ========================================================================
     4. LIVE COUNTDOWN (27 JAN 2027, 2:00 PM IST)
     ======================================================================== */
  function startCountdown() {
    const utils = window.WeddingUtils;
    if (!utils) return;

    const daysEl = document.getElementById('cdDays');
    const hoursEl = document.getElementById('cdHours');
    const minsEl = document.getElementById('cdMinutes');
    const secsEl = document.getElementById('cdSeconds');
    const gridEl = document.getElementById('countdownGrid');
    const doneEl = document.getElementById('countdownCompleteMsg');

    const update = () => {
      const state = utils.computeCountdown(CONFIG.wedding.isoStart, Date.now());
      if (state.isPast) {
        if (gridEl) gridEl.hidden = true;
        if (doneEl) doneEl.hidden = false;
        return;
      }
      if (gridEl) gridEl.hidden = false;
      if (doneEl) doneEl.hidden = true;
      if (daysEl) daysEl.textContent = state.formatted.days;
      if (hoursEl) hoursEl.textContent = state.formatted.hours;
      if (minsEl) minsEl.textContent = state.formatted.minutes;
      if (secsEl) secsEl.textContent = state.formatted.seconds;
    };

    update();
    setInterval(update, 1000);
  }

  /* ========================================================================
     5. GSAP 3 + SCROLLTRIGGER CINEMATIC CHOREOGRAPHY
     ======================================================================== */
  function prepareSvgStrokeDraw(selector) {
    const paths = document.querySelectorAll(selector);
    paths.forEach((el) => {
      if (typeof el.getTotalLength === 'function') {
        const len = el.getTotalLength();
        el.style.strokeDasharray = String(len);
        el.style.strokeDashoffset = String(len);
      }
    });
    return paths;
  }

  function playGaneshSceneTimeline() {
    if (ganeshTimelinePlayed) return;
    ganeshTimelinePlayed = true;

    if (prefersReducedMotion || typeof window.gsap === 'undefined') {
      document
        .querySelectorAll(
          '.surya-mandala-svg, .yantra-ring-svg, .ganesh-sunburst, .halo-ring, .halo-light-burst, .sanctum-pedestal-glow'
        )
        .forEach((el) => {
          el.style.opacity = '1';
        });
      return;
    }

    const gsap = window.gsap;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Stage 1: Sacred Sunburst, Surya Mandala & Sri Yantra Chakra Ignition
    tl.to('.ganesh-sunburst', { opacity: 1, duration: 1.05, ease: 'power2.out' }, 0)
      .to(
        '.surya-mandala-svg',
        { opacity: 1, scale: 1, duration: 1.1, ease: 'expo.out' },
        0.06
      )
      .to(
        '.yantra-ring-svg',
        { opacity: 0.92, scale: 1, duration: 1.1, ease: 'expo.out' },
        0.12
      )
      // Stage 2: Photorealistic Shri Ganesh Ji Gilded Sanctum Arch & Radiant Pedestal
      .fromTo(
        '.ganesh-sanctum-arch',
        { scale: 0.88, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 1.05, ease: 'expo.out' },
        0.08
      )
      .fromTo(
        '.sanctum-pedestal-glow',
        { scale: 0.72, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
        0.2
      )
      .fromTo(
        '.sanctum-top-finial',
        { y: 12, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.6)' },
        0.34
      )
      .to(
        ['.halo-ring-outer', '.halo-ring-inner', '.halo-light-burst'],
        {
          opacity: 1,
          scale: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: 'expo.out',
        },
        0.2
      )
      // Stage 3: Staggered Sacred Invocation, Shlok, Interactive Aarti Trigger & Scroll Cue
      .fromTo(
        ['.ganesh-title', '.ganesh-shlok', '.shlok-translation', '.ganesh-diyas', '.scroll-cue'],
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, ease: 'power3.out' },
        0.42
      );

    // Continuous Counter-Rotating Sacred Mandalas & Radiating Sunburst
    gsap.to('.surya-mandala-svg', {
      rotation: 360,
      duration: 54,
      repeat: -1,
      ease: 'none',
    });
    gsap.to('.yantra-ring-svg', {
      rotation: -360,
      duration: 46,
      repeat: -1,
      ease: 'none',
    });
    gsap.to('.halo-ring-outer', {
      rotation: 360,
      duration: 38,
      repeat: -1,
      ease: 'none',
    });
    gsap.to('.ganesh-sunburst', {
      rotation: 26,
      duration: 14,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });
  }

  let boostGaneshSanctumAura = () => {};

  function initGaneshAuraCanvas() {
    const scene = document.getElementById('scene-ganesh');
    const canvas = document.getElementById('ganeshAuraCanvas');
    if (!scene || !canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    const resize = () => {
      const rect = scene.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(300, rect.width);
      ch = Math.max(420, rect.height);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const orbCount = cw < 768 ? 34 : 58;
    const orbs = [];
    for (let i = 0; i < orbCount; i++) {
      const isOrbit = i < orbCount * 0.65;
      orbs.push({
        isOrbit,
        angle: Math.random() * Math.PI * 2,
        radius: 120 + Math.random() * 190,
        speed: (0.003 + Math.random() * 0.006) * (i % 2 === 0 ? 1 : -1),
        xRatio: Math.random(),
        yRatio: Math.random(),
        rise: 0.35 + Math.random() * 0.65,
        size: 1.5 + Math.random() * 3.2,
        phase: Math.random() * Math.PI * 2,
        color: i % 5 === 0 ? '#FFEFA8' : i % 4 === 0 ? '#FF9EB5' : '#F5D76E',
      });
    }

    let boostUntil = 0;
    boostGaneshSanctumAura = () => {
      boostUntil = performance.now() + 4800;
    };

    let inView = true;
    let rafId = null;

    const tick = (now) => {
      if (!inView) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, cw, ch);

      const archEl = document.getElementById('ganeshEmblemWrap');
      let cx = cw * 0.5;
      let cy = ch * 0.36;
      if (archEl) {
        const sRect = scene.getBoundingClientRect();
        const aRect = archEl.getBoundingClientRect();
        cx = aRect.left - sRect.left + aRect.width * 0.5;
        cy = aRect.top - sRect.top + aRect.height * 0.48;
      }

      const speedMult = now < boostUntil ? 2.6 : 1;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        let x;
        let y;
        if (o.isOrbit) {
          o.angle += o.speed * speedMult;
          const wobble = Math.sin(now * 0.002 + o.phase) * 14;
          x = cx + Math.cos(o.angle) * (o.radius * (cw < 540 ? 0.66 : 1) + wobble);
          y = cy + Math.sin(o.angle) * (o.radius * 0.78 + wobble * 0.5);
        } else {
          o.yRatio -= (o.rise * speedMult) / Math.max(420, ch);
          if (o.yRatio < -0.05) {
            o.yRatio = 1.04;
            o.xRatio = 0.1 + Math.random() * 0.8;
          }
          x = o.xRatio * cw + Math.sin(now * 0.0018 + o.phase) * 18;
          y = o.yRatio * ch;
        }

        const alpha = 0.42 + 0.5 * Math.sin(now * 0.004 + o.phase);
        const r = o.size * (now < boostUntil ? 3.8 : 3.0);
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, '#FFFDF0');
        grad.addColorStop(0.4, o.color);
        grad.addColorStop(1, 'rgba(245, 215, 110, 0)');
        ctx.globalAlpha = Math.max(0.15, alpha);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            if (inView && !rafId) {
              rafId = requestAnimationFrame(tick);
            }
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(scene);
    } else {
      rafId = requestAnimationFrame(tick);
    }
  }

  function initScrollTimelines() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Gold thread scroll progress indicator
    const progressEl = document.getElementById('scrollProgress');
    if (progressEl) {
      const updateProgress = () => {
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        progressEl.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }

    if (!window.ScrollTrigger) return;

    // Scene 2: Cover Reveal
    const coverUnderline = prepareSvgStrokeDraw('.cover-underline-path');
    const monogramRings = prepareSvgStrokeDraw('.monogram-ring-draw');
    const cornerStrokes = prepareSvgStrokeDraw('.floral-stroke');

    const coverTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene-cover',
        start: 'top 76%',
        once: true,
      },
      defaults: { ease: 'power3.out' },
    });

    coverTl
      .from('.royal-cover-card', { y: 44, opacity: 0, duration: 0.95, ease: 'expo.out' })
      .to(cornerStrokes, { strokeDashoffset: 0, duration: 1.0, stagger: 0.08 }, '-=0.55')
      .from('.floral-bloom', { scale: 0.3, opacity: 0, duration: 0.7, stagger: 0.08, transformOrigin: 'center' }, '-=0.7')
      .to(coverUnderline, { strokeDashoffset: 0, duration: 0.9, ease: 'expo.out' }, '-=0.5')
      .to(monogramRings, { strokeDashoffset: 0, duration: 1.1, stagger: 0.14 }, '-=0.6')
      .from('.monogram-leaves', { scale: 0.82, opacity: 0, duration: 0.8, transformOrigin: 'center' }, '-=0.7')
      .from(
        ['.couple-name-groom', '.weds-crest', '.couple-name-bride', '.cover-date-block'],
        { y: 20, opacity: 0, duration: 0.75, stagger: 0.13 },
        '-=0.55'
      );

    gsap.from('.palace-skyline-img', {
      y: 48,
      scale: 1.05,
      opacity: 0.2,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.palace-skyline-wrap',
        start: 'top 90%',
        once: true,
      },
    });

    // Scene 3: Blessings & Families (Pencil Sketch Portraits + Animated SVG Borders & Varmala)
    const blessingsTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene-blessings',
        start: 'top 76%',
        once: true,
        onEnter: () => {
          document.querySelectorAll('#scene-blessings .portrait-frame').forEach((f) => {
            f.classList.add('is-sketch-animated');
          });
        },
      },
      defaults: { ease: 'power3.out' },
    });

    blessingsTl
      .from('.portrait-groom', { x: -34, opacity: 0, duration: 0.62 })
      .from('.portrait-bride', { x: 34, opacity: 0, duration: 0.62 }, '<')
      .to('#scene-blessings .sketch-border-stroke', { strokeDashoffset: 0, duration: 0.82, stagger: 0.08 }, '-=0.42')
      .from('.varmala-garland', { y: -12, opacity: 0, duration: 0.48 }, '-=0.5')
      .from('.reveal-line', { y: 12, opacity: 0, duration: 0.44, stagger: 0.06 }, '-=0.38');

    // Scene 4: Golden Moments Scroll Banner Unfurl + Drawing Event Icons & Dotted Connectors
    const eventPaths = prepareSvgStrokeDraw('.event-draw-path');
    const connectorLines = prepareSvgStrokeDraw('.connector-draw-line');

    const momentsTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene-moments',
        start: 'top 86%',
        once: true,
      },
      defaults: { ease: 'power3.out' },
    });

    momentsTl
      .from('.devi-shlok', { y: 18, opacity: 0, duration: 0.55 })
      .from('#goldenMomentsBanner', { scaleX: 0.35, opacity: 0, duration: 0.7, ease: 'expo.out' }, '-=0.35')
      .from('.kalash-svg', { y: 16, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.5')
      .from('.timeline-item', { y: 24, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.45')
      .to(eventPaths, { strokeDashoffset: 0, duration: 0.85, stagger: 0.04, ease: 'expo.out' }, '-=0.55')
      .to(connectorLines, { strokeDashoffset: 0, duration: 0.65, stagger: 0.1 }, '-=0.65');

    // Scene 4B: Animated Pencil-Sketch Memories Gallery Reveal (Zero Stagger Alignment Skew)
    const memoriesTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene-memories',
        start: 'top 84%',
        once: true,
        onEnter: () => {
          document.querySelectorAll('#memoriesDeck .memory-photo-wrap').forEach((w) => {
            w.classList.add('is-sketch-animated');
          });
        },
      },
      defaults: { ease: 'power3.out' },
    });

    memoriesTl
      .from('.memory-card', { y: 16, opacity: 0, duration: 0.48, stagger: 0.06 })
      .to('#memoriesDeck .sketch-border-stroke', { strokeDashoffset: 0, duration: 0.85, stagger: 0.08 }, '-=0.3');

    // Scene 5: Royal Elephants Walk In & Venue Reveal
    const venueTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene-venue',
        start: 'top 76%',
        once: true,
      },
      defaults: { ease: 'power3.out' },
    });

    venueTl
      .from('.elephant-left', { x: -56, opacity: 0, duration: 1.0 })
      .from('.elephant-right', { x: 56, opacity: 0, duration: 1.0 }, '<')
      .from('.baraat-note-card', { y: 26, opacity: 0, duration: 0.85 }, '-=0.65')
      .from(['.venue-details-card', '.venue-map-frame'], { y: 30, opacity: 0, duration: 0.85, stagger: 0.16 }, '-=0.45');

    // Scene 6: Scratch-to-Reveal Card & Countdown Cards Reveal
    gsap.from('.scratch-stage', {
      y: 30,
      opacity: 0,
      duration: 0.85,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '#scene-countdown',
        start: 'top 82%',
        once: true,
      },
    });

    gsap.from('.countdown-card', {
      y: 26,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#scene-countdown',
        start: 'top 74%',
        once: true,
      },
    });

    // Scene 7: With Love From the Family + Confetti Petal Burst on Scroll
    gsap.from('.family-love-card', {
      y: 32,
      scale: 0.96,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '#scene-family-love',
        start: 'top 78%',
        once: true,
        onEnter: () => {
          particleEngine.burst(window.innerWidth * 0.5, window.innerHeight * 0.48, 30);
        },
      },
    });

    // Scene 8: RSVP & Finale Petal Shower + Celebration Fireworks
    gsap.from(['.heritage-info-card', '.contact-card'], {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.09,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#scene-rsvp',
        start: 'top 80%',
        once: true,
      },
    });

    window.ScrollTrigger.create({
      trigger: '#scene-finale',
      start: 'top 85%',
      once: true,
      onEnter: () => {
        particleEngine.celebrate();
      },
    });
  }

  /* ========================================================================
     6. GATE GARLANDS, SKY LANTERNS, LOVE STORY, LIGHTBOX & SCRATCH REVEAL
     ======================================================================== */
  function hydrateGateLadis() {
    ['gateLadiLeft', 'gateLadiRight'].forEach((containerId, sideIdx) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = '';
      for (let s = 0; s < 5; s++) {
        const strand = document.createElement('div');
        strand.className = 'ladi-strand';
        strand.style.animationDelay = (s * 0.35 + sideIdx * 0.4).toFixed(2) + 's';
        const count = 8 + (s % 3) * 2;
        for (let f = 0; f < count; f++) {
          const flower = document.createElement('span');
          const kind = f % 4 === 0 ? 'rose' : f % 2 === 0 ? 'gold' : 'white';
          flower.className = 'ladi-flower ' + kind;
          strand.appendChild(flower);
        }
        container.appendChild(strand);
      }
    });
  }

  function hydrateSkyLanterns() {
    const layer = document.getElementById('skyLanternsLayer');
    if (!layer) return;
    layer.innerHTML = '';
    const count = 9;
    for (let i = 0; i < count; i++) {
      const lantern = document.createElement('span');
      lantern.className = 'sky-lantern';
      lantern.style.left = (8 + ((i * 11) % 84)) + '%';
      lantern.style.setProperty('--lx', ((i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 9)) + 'px');
      lantern.style.animationDuration = (11 + (i % 5) * 2.4).toFixed(1) + 's';
      lantern.style.animationDelay = (i * 1.15).toFixed(2) + 's';
      lantern.style.transform = 'scale(' + (0.65 + (i % 4) * 0.14).toFixed(2) + ')';
      layer.appendChild(lantern);
    }
  }

  function initLoveHeartStory() {
    const scene = document.getElementById('scene-love');
    const canvas = document.getElementById('loveHeartCanvas');
    if (!scene || !canvas) return;

    const ringLeft = document.getElementById('loveRingLeft');
    const ringRight = document.getElementById('loveRingRight');
    const lineTop = scene.querySelector('.love-line-top');
    const lineBottom = scene.querySelector('.love-line-bottom');
    const usLockup = scene.querySelector('.love-us-lockup');
    const scrollHint = scene.querySelector('.love-scroll-hint');

    if (prefersReducedMotion) {
      if (lineTop) lineTop.style.opacity = '1';
      if (usLockup) usLockup.style.opacity = '1';
      if (lineBottom) lineBottom.style.opacity = '1';
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-render crisp offscreen rose/marigold petal sprites
    const spritePalette = ['#FF8DA1', '#E75480', '#F5D76E', '#F4A261'];
    const sprites = spritePalette.map((color) => {
      const off = document.createElement('canvas');
      off.width = 36;
      off.height = 36;
      const octx = off.getContext('2d');
      octx.translate(18, 18);
      octx.fillStyle = color;
      octx.beginPath();
      octx.moveTo(0, -12);
      octx.bezierCurveTo(10, -5, 8, 9, 0, 12);
      octx.bezierCurveTo(-8, 9, -10, -5, 0, -12);
      octx.fill();
      return off;
    });

    const petalCount = window.innerWidth < 768 ? 130 : 185;
    const petals = [];
    for (let i = 0; i < petalCount; i++) {
      const t = (i / petalCount) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      petals.push({
        sprite: sprites[i % sprites.length],
        hx,
        hy,
        scatterX: (Math.random() - 0.5) * 1.9,
        scatterY: (Math.random() - 0.5) * 1.8,
        angle: Math.random() * Math.PI * 2,
        phase: Math.random() * Math.PI * 2,
        scale: 0.42 + Math.random() * 0.48,
      });
    }

    let cw = 0;
    let ch = 0;
    const resizeLoveCanvas = () => {
      const rect = scene.querySelector('.love-pin').getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(300, rect.width);
      ch = Math.max(400, rect.height);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeLoveCanvas();
    window.addEventListener('resize', resizeLoveCanvas);

    let inView = false;
    let rafId = null;

    const smoothstep = (min, max, val) => {
      const x = Math.max(0, Math.min(1, (val - min) / (max - min)));
      return x * x * (3 - 2 * x);
    };

    const drawLoveFrame = (timeNow) => {
      if (!inView) {
        rafId = null;
        return;
      }

      const rect = scene.getBoundingClientRect();
      const scrollable = Math.max(1, scene.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));

      ctx.clearRect(0, 0, cw, ch);

      const heartScale = cw < 560 ? cw * 0.0245 : Math.min(cw, ch) * 0.0175;
      const cx = cw * 0.5;
      const cy = ch * 0.56;
      const converge = smoothstep(0.06, 0.55, p);
      const breathe = 1 + 0.03 * Math.sin(timeNow * 0.0028);

      for (let i = 0; i < petals.length; i++) {
        const pt = petals[i];
        const targetX = cx + pt.hx * heartScale * breathe;
        const targetY = cy + pt.hy * heartScale * breathe;
        const startX = cx + pt.scatterX * cw * 0.52 + Math.sin(timeNow * 0.001 + pt.phase) * 14;
        const startY = cy + pt.scatterY * ch * 0.52 + Math.cos(timeNow * 0.0012 + pt.phase) * 14;
        const px = startX + (targetX - startX) * converge;
        const py = startY + (targetY - startY) * converge;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(pt.angle + timeNow * 0.0005);
        ctx.globalAlpha = 0.55 + converge * 0.4;
        const sz = 28 * pt.scale;
        ctx.drawImage(pt.sprite, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.restore();
      }

      // Sync SVG rings, headings & lockup opacity cleanly
      const ringSlide = (1 - smoothstep(0.18, 0.58, p)) * 52;
      if (ringLeft) ringLeft.setAttribute('transform', 'translate(' + (-ringSlide).toFixed(2) + ', 0)');
      if (ringRight) ringRight.setAttribute('transform', 'translate(' + ringSlide.toFixed(2) + ', 0)');

      const topAlpha = smoothstep(0.08, 0.3, p);
      const lockupAlpha = smoothstep(0.42, 0.7, p);
      const bottomAlpha = smoothstep(0.62, 0.85, p);

      if (lineTop) lineTop.style.opacity = topAlpha.toFixed(3);
      if (usLockup) {
        usLockup.style.opacity = lockupAlpha.toFixed(3);
        usLockup.style.transform = 'scale(' + (0.9 + lockupAlpha * 0.1).toFixed(3) + ')';
      }
      if (lineBottom) lineBottom.style.opacity = bottomAlpha.toFixed(3);
      if (scrollHint) scrollHint.style.opacity = (1 - smoothstep(0.7, 0.95, p)).toFixed(3);

      rafId = requestAnimationFrame(drawLoveFrame);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            particleEngine.setQuiet(inView);
            if (inView && !rafId) {
              rafId = requestAnimationFrame(drawLoveFrame);
            }
          });
        },
        { threshold: 0.02 }
      );
      observer.observe(scene);
    } else {
      inView = true;
      rafId = requestAnimationFrame(drawLoveFrame);
    }
  }

  /* ========================================================================
     HAND-DRAWN PENCIL SKETCH CANVAS ENGINE (ALL 5 PORTRAITS + LIGHTBOX)
     ======================================================================== */
  function renderPencilSketchCanvas(img, canvas, sketchKind, targetW, targetH) {
    if (!img || !canvas || !img.naturalWidth || !img.naturalHeight) return false;
    const w = targetW || 480;
    const h = targetH || 640;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return false;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Warm ivory handmade sketch paper base (#F9F7F2)
    ctx.fillStyle = '#F9F7F2';
    ctx.fillRect(0, 0, w, h);

    // Preserve complete full-length artwork inside crisp cotton-paper frame without cropping
    const pad = 0.96;
    const scale = Math.min((w * pad) / iw, (h * pad) / ih);
    const dw = Math.round(iw * scale);
    const dh = Math.round(ih * scale);
    const dx = Math.round((w - dw) * 0.5);
    const dy = Math.round((h - dh) * 0.5);
    ctx.drawImage(img, 0, 0, iw, ih, dx, dy, dw, dh);

    const imgData = ctx.getImageData(0, 0, w, h);
    const px = imgData.data;
    const len = w * h;
    const gray = new Uint8Array(len);

    for (let i = 0; i < len; i++) {
      const idx = i * 4;
      gray[i] = (px[idx] * 77 + px[idx + 1] * 150 + px[idx + 2] * 29) >> 8;
    }

    // Separable fast box-blur on inverted grayscale (radius = 6) for true graphite color-dodge
    const radius = 6;
    const win = radius * 2 + 1;
    const horiz = new Float32Array(len);
    const invBlur = new Uint8Array(len);

    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        const cx = Math.min(w - 1, Math.max(0, k));
        sum += 255 - gray[row + cx];
      }
      for (let x = 0; x < w; x++) {
        horiz[row + x] = sum / win;
        const removeX = Math.max(0, x - radius);
        const addX = Math.min(w - 1, x + radius + 1);
        sum += (255 - gray[row + addX]) - (255 - gray[row + removeX]);
      }
    }

    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        const cy = Math.min(h - 1, Math.max(0, k));
        sum += horiz[cy * w + x];
      }
      for (let y = 0; y < h; y++) {
        invBlur[y * w + x] = Math.min(255, Math.round(sum / win));
        const removeY = Math.max(0, y - radius);
        const addY = Math.min(h - 1, y + radius + 1);
        sum += horiz[addY * w + x] - horiz[removeY * w + x];
      }
    }

    const isSceneCard = sketchKind === 'couple' || sketchKind === 'bride' || sketchKind === 'groom';

    for (let y = 0; y < h; y++) {
      const row = y * w;
      const ny = (y / h - 0.46) / 0.5;
      for (let x = 0; x < w; x++) {
        const i = row + x;
        const idx = i * 4;
        const g = gray[i];
        const b = invBlur[i];

        // Color-dodge + crisp Sobel graphite contour linework
        const denom = Math.max(1, 255 - b);
        const dodge = b >= 254 ? 255 : Math.min(255, (g * 255) / denom);

        let edge = 0;
        if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
          const tl = gray[i - w - 1];
          const tc = gray[i - w];
          const tr = gray[i - w + 1];
          const ml = gray[i - 1];
          const mr = gray[i + 1];
          const bl = gray[i + w - 1];
          const bc = gray[i + w];
          const br = gray[i + w + 1];
          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          edge = Math.min(255, (Math.abs(gx) + Math.abs(gy)) * 0.42);
        }

        const tone = Math.pow(dodge / 255, 2.2) * 255;
        let inkVal = Math.max(16, tone - edge * 0.36);

        // Diagonal hand-drawn pencil hatching in midtones + subtle cotton paper grain
        if (inkVal < 232) {
          const shadeDepth = 1 - inkVal / 235;
          if ((x + y) % 5 === 0) {
            inkVal = Math.max(14, inkVal - 15 * shadeDepth);
          } else if ((x * 2 - y + 900) % 13 === 0) {
            inkVal = Math.max(18, inkVal - 9 * shadeDepth);
          }
        }
        const grain = ((x * 37 + y * 17) % 7) - 3;
        inkVal = Math.max(12, Math.min(255, inkVal + grain));

        // Interpolate espresso-maroon graphite ink (#34161C) onto ivory paper (#FAF2DF)
        const t = inkVal / 255;
        let rOut = 52 + (250 - 52) * t;
        let gOut = 22 + (242 - 22) * t;
        let bOut = 28 + (223 - 28) * t;

        // Kiss 18% subtle royal pastel tint (preserves lehenga crimson & sherwani gold accents inside sketch)
        rOut = rOut * 0.82 + px[idx] * 0.18;
        gOut = gOut * 0.82 + px[idx + 1] * 0.18;
        bOut = bOut * 0.82 + px[idx + 2] * 0.18;

        // Gentle elliptical sketch-paper feathering around edges for candid backgrounds
        if (isSceneCard) {
          const nx = (x / w - 0.5) / 0.47;
          let dist = Math.sqrt(nx * nx + ny * ny);
          if (sketchKind === 'groom' && y < h * 0.16) {
            // Soften dark overhead showroom sign outside Vikash's hair silhouette
            const headDist = Math.abs(x / w - 0.5) / 0.15;
            if (headDist > 0.75 || y < h * 0.065) {
              const topFade = Math.min(1, Math.max(0, (h * 0.16 - y) / (h * 0.11)));
              dist = Math.max(dist, 0.72 + topFade * 0.34);
            }
          }
          if (dist > 0.72) {
            const fade = Math.min(1, (dist - 0.72) / 0.32);
            const smooth = fade * fade * (3 - 2 * fade);
            rOut = rOut + (250 - rOut) * smooth;
            gOut = gOut + (242 - gOut) * smooth;
            bOut = bOut + (223 - bOut) * smooth;
          }
        }

        px[idx] = Math.round(rOut);
        px[idx + 1] = Math.round(gOut);
        px[idx + 2] = Math.round(bOut);
        px[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    return true;
  }

  function initPencilSketchPortraits() {
    const imgs = document.querySelectorAll('img[data-sketch-kind]');
    imgs.forEach((img) => {
      const container = img.closest('.portrait-frame, .memory-photo-wrap');
      const canvas = container ? container.querySelector('.sketch-render-canvas') : null;
      const kind = img.getAttribute('data-sketch-kind') || 'couple';
      if (!container || !canvas) return;

      const draw = () => {
        if (renderPencilSketchCanvas(img, canvas, kind, 480, 640)) {
          container.classList.add('is-sketch-ready');
        }
      };

      if (img.complete && img.naturalWidth > 0) {
        draw();
      } else {
        img.addEventListener('load', draw, { once: true });
      }
    });
  }

  function initMemoriesGallery() {
    const lightbox = document.getElementById('photoLightbox');
    const lightboxFrame = lightbox ? lightbox.querySelector('.lightbox-frame') : null;
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCanvas = document.getElementById('lightboxSketchCanvas');
    const modeBtn = document.getElementById('lightboxModeBtn');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const cards = document.querySelectorAll('#memoriesDeck .memory-card');
    if (!lightbox || !lightboxImg || !lightboxFrame || !cards.length) return;

    let lastFocused = null;
    let isSketchView = false;

    const syncModeUi = () => {
      lightboxFrame.classList.toggle('is-sketch-view', isSketchView);
      if (modeBtn) {
        const dict = CONFIG.i18n[currentLang] || CONFIG.i18n.en;
        modeBtn.setAttribute('data-i18n', isSketchView ? 'lightboxShowColor' : 'lightboxShowSketch');
        modeBtn.textContent = isSketchView ? dict.lightboxShowColor : dict.lightboxShowSketch;
      }
    };
    window.__refreshLightboxBtnLang = syncModeUi;

    const ensureSketchCanvasRendered = () => {
      if (!lightboxCanvas || !lightboxImg.naturalWidth) return;
      const isWide = lightboxImg.naturalWidth > lightboxImg.naturalHeight;
      const targetW = isWide ? 840 : 720;
      const targetH = isWide ? 768 : 960;
      renderPencilSketchCanvas(lightboxImg, lightboxCanvas, 'full', targetW, targetH);
    };

    const openLightbox = (src, alt) => {
      if (!src) return;
      lastFocused = document.activeElement;
      isSketchView = false;
      lightboxImg.className = '';
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      syncModeUi();

      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.className = '';
      lightboxImg.src = '';
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        isSketchView = !isSketchView;
        if (isSketchView) {
          if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
            ensureSketchCanvasRendered();
          } else {
            lightboxImg.addEventListener('load', ensureSketchCanvasRendered, { once: true });
          }
        }
        syncModeUi();
      });
    }

    cards.forEach((card) => {
      const trigger = () => {
        openLightbox(
          card.getAttribute('data-lightbox-src'),
          card.getAttribute('data-lightbox-alt')
        );
      };
      card.addEventListener('click', trigger);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  function initScratchRevealCard() {
    const canvas = document.getElementById('scratchCanvas');
    const promptEl = document.getElementById('scratchPrompt');
    const revealBtn = document.getElementById('scratchRevealBtn');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let revealed = false;
    let isDrawing = false;
    let strokeCounter = 0;

    const paintGoldFoil = () => {
      if (revealed) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.globalCompositeOperation = 'source-over';

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#9E6E08');
      grad.addColorStop(0.28, '#F5D76E');
      grad.addColorStop(0.55, '#D4AF37');
      grad.addColorStop(0.82, '#FFE89E');
      grad.addColorStop(1, '#A67408');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle diagonal shimmer lines on foil
      ctx.strokeStyle = 'rgba(255, 252, 232, 0.24)';
      ctx.lineWidth = 2;
      for (let x = -h; x < w + h; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h * 0.7, h);
        ctx.stroke();
      }

      // Inner hairline foil border
      ctx.strokeStyle = 'rgba(90, 15, 30, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      const dict = CONFIG.i18n[currentLang] || CONFIG.i18n.en;
      ctx.fillStyle = '#4A0918';
      ctx.font = 'bold 30px "Playfair Display", "Tiro Devanagari Hindi", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(dict.scratchFoilLabel || '✦ Scratch Here ✦', w * 0.5, h * 0.5);
    };

    paintGoldFoil();
    window.__refreshScratchFoilLang = paintGoldFoil;

    const completeReveal = () => {
      if (revealed) return;
      revealed = true;
      canvas.classList.add('is-revealed');
      if (revealBtn) revealBtn.classList.add('is-hidden');
      if (promptEl) {
        promptEl.setAttribute('data-i18n', 'scratchRevealed');
        const dict = CONFIG.i18n[currentLang] || CONFIG.i18n.en;
        promptEl.textContent = dict.scratchRevealed;
      }
      particleEngine.celebrate();
    };

    const scrubAt = (clientX, clientY) => {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / Math.max(1, rect.width);
      const scaleY = canvas.height / Math.max(1, rect.height);
      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 36, 0, Math.PI * 2);
      ctx.fill();

      strokeCounter++;
      if (strokeCounter % 6 === 0) {
        try {
          const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let cleared = 0;
          const totalSamples = Math.floor(pixels.length / (4 * 16));
          for (let i = 3; i < pixels.length; i += 4 * 16) {
            if (pixels[i] < 128) cleared++;
          }
          if (totalSamples > 0 && cleared / totalSamples >= 0.4) {
            completeReveal();
          }
        } catch (_err) {
          if (strokeCounter > 26) completeReveal();
        }
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      scrubAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      scrubAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => {
      isDrawing = false;
    });
    canvas.addEventListener('pointercancel', () => {
      isDrawing = false;
    });

    if (revealBtn) {
      revealBtn.addEventListener('click', completeReveal);
    }
  }

  /* ========================================================================
     7. SCENE 0 OPENING GATE, PRELOADER, RIPPLES & SUBTLE 3D DEPTH
     ======================================================================== */
  function openRoyalGate(skipMusic) {
    if (gateOpened) return;
    gateOpened = true;

    const gateEl = document.getElementById('scene-gate');
    document.body.dataset.gateState = 'open';
    document.body.classList.remove('gate-locked');

    if (!skipMusic) {
      audioEngine.playTempleBellChime();
      audioEngine.start();
    }

    if (gateEl) {
      if (prefersReducedMotion || skipMusic) {
        gateEl.classList.add('is-opened');
        gateEl.setAttribute('aria-hidden', 'true');
        playGaneshSceneTimeline();
        particleEngine.start();
      } else {
        gateEl.classList.add('is-opening');
        particleEngine.start();
        particleEngine.celebrate();
        setTimeout(() => {
          playGaneshSceneTimeline();
        }, 420);
        setTimeout(() => {
          gateEl.classList.add('is-opened');
          gateEl.setAttribute('aria-hidden', 'true');
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        }, 1280);
      }
    }
  }

  function initMicroInteractions() {
    // Gold Ripple on buttons
    document.addEventListener('click', (e) => {
      const target = e.target.closest('.ripple-target');
      if (!target || prefersReducedMotion) return;
      const rect = target.getBoundingClientRect();
      const wave = document.createElement('span');
      const diameter = Math.max(rect.width, rect.height);
      wave.className = 'ripple-wave';
      wave.style.width = diameter + 'px';
      wave.style.height = diameter + 'px';
      wave.style.left = e.clientX - rect.left - diameter / 2 + 'px';
      wave.style.top = e.clientY - rect.top - diameter / 2 + 'px';
      target.appendChild(wave);
      setTimeout(() => wave.remove(), 680);
    });

    // Subtle Desktop Card Tilt (GPU transform only)
    if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('.tilt-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            'perspective(1100px) rotateX(' +
            (-y * 3.2).toFixed(2) +
            'deg) rotateY(' +
            (x * 3.2).toFixed(2) +
            'deg)';
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });

      // Gentle flat parallax response on Ganesh Sanctum (Safari/WebKit layer-culling safe)
      const ganeshStage = document.getElementById('ganeshEmblemWrap');
      const depthRig = ganeshStage ? ganeshStage.querySelector('.ganesh-depth-rig') : null;
      if (ganeshStage && depthRig) {
        ganeshStage.addEventListener('mousemove', (e) => {
          const r = ganeshStage.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          depthRig.style.transform =
            'translate3d(' + (x * 6).toFixed(1) + 'px, ' + (y * 6).toFixed(1) + 'px, 0)';
        });
        ganeshStage.addEventListener('mouseleave', () => {
          depthRig.style.transform = '';
        });
      }
    }
  }

  function dismissPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    preloader.classList.add('is-hidden');
    setTimeout(() => {
      preloader.setAttribute('aria-hidden', 'true');
    }, 650);
  }

  /* ========================================================================
     8. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateGateLadis();
    hydrateSkyLanterns();
    hydrateStaticLinksAndQr();
    initGaneshAuraCanvas();
    initPencilSketchPortraits();
    initLoveHeartStory();
    initMemoriesGallery();
    initScratchRevealCard();
    applyLanguage('en');
    startCountdown();
    initMicroInteractions();

    // Language switch bindings
    document.querySelectorAll('[data-lang-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang-target'));
      });
    });

    // Music toggle binding
    const musicBtn = document.getElementById('musicToggleBtn');
    if (musicBtn) {
      musicBtn.addEventListener('click', () => audioEngine.toggle());
    }

    // Opening gate trigger
    const openBtn = document.getElementById('openGateBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => openRoyalGate(false));
    }

    // Interactive Sacred Aarti Flame Revolution & Pushpa Varsha (Flower Shower)
    const ganeshWrap = document.getElementById('ganeshEmblemWrap');
    const aartiBtn = document.getElementById('performAartiBtn');
    const aartiOrbiter = document.getElementById('aartiOrbiter');
    let aartiResetTimer = null;

    let blessResetTimer = null;

    const triggerSacredAarti = () => {
      audioEngine.playTempleBellChime();
      boostGaneshSanctumAura();
      if (ganeshWrap) {
        const rect = ganeshWrap.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.46;
        particleEngine.burst(cx, cy, 38);
        setTimeout(() => particleEngine.burst(cx, cy - 28, 26), 420);

        ganeshWrap.classList.remove('is-blessing');
        void ganeshWrap.offsetWidth;
        ganeshWrap.classList.add('is-blessing');
        clearTimeout(blessResetTimer);
        blessResetTimer = setTimeout(() => {
          ganeshWrap.classList.remove('is-blessing');
        }, 4850);
      }

      if (aartiOrbiter) {
        aartiOrbiter.classList.remove('is-active');
        void aartiOrbiter.offsetWidth; // Force clean restart
        aartiOrbiter.classList.add('is-active');
        clearTimeout(aartiResetTimer);
        aartiResetTimer = setTimeout(() => {
          aartiOrbiter.classList.remove('is-active');
        }, 4850);
      }

      if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
        window.gsap.fromTo(
          '.halo-light-burst',
          { scale: 0.92, opacity: 0.7 },
          { scale: 1.32, opacity: 1, duration: 0.85, yoyo: true, repeat: 1, ease: 'power2.out' }
        );
      }
    };

    if (ganeshWrap) {
      ganeshWrap.addEventListener('click', triggerSacredAarti);
      ganeshWrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerSacredAarti();
        }
      });
    }
    if (aartiBtn) {
      aartiBtn.addEventListener('click', triggerSacredAarti);
    }

    // Desktop Royal Chapter Navigator active indicator
    const chapterDots = Array.from(document.querySelectorAll('.chapter-dot[data-chapter]'));
    if (chapterDots.length && 'IntersectionObserver' in window) {
      const dotBySection = new Map();
      chapterDots.forEach((dot) => {
        const id = dot.getAttribute('data-chapter');
        if (id) dotBySection.set(id, dot);
      });
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const match = dotBySection.get(entry.target.id);
              if (match) {
                chapterDots.forEach((d) => d.classList.remove('is-active'));
                match.classList.add('is-active');
              }
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );
      dotBySection.forEach((_dot, id) => {
        const sec = document.getElementById(id);
        if (sec) observer.observe(sec);
      });
    }

    // Pause canvas & audio when browser tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        particleEngine.pause();
      } else {
        particleEngine.start();
      }
      audioEngine.handleVisibilityChange();
    });

    initScrollTimelines();
    // Start subtle floating gold dust, fireflies & petals immediately on Scene 0
    particleEngine.start();

    if (autoStart) {
      dismissPreloader();
      openRoyalGate(true);
    } else {
      window.addEventListener(
        'load',
        () => {
          setTimeout(dismissPreloader, 350);
        },
        { once: true }
      );
      // Failsafe preloader clear so slow fonts never block entry
      setTimeout(dismissPreloader, 1400);
    }
  });
})();
