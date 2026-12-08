/* =========================================================================
   0. BILINGUAL DICTIONARY (ENGLISH & MARATHI)
   ========================================================================= */
let currentLang = 'en';
let lastRsvpSubmission = null;
let lenis = null;

const i18n = {
  en: {
    pageTitle: 'Shubh Vivaah — Dipak & Priya Wedding Invitation',
    ganpatiMantraTop: '॥ श्री गणेशाय नमः ॥',
    ganpatiShloka: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    ganpatiBlessingCover: 'WITH BLESSINGS OF GANPATI BAPPA',
    shreeGaneshaya: '॥ श्री गणेशाय नमः ॥',
    bookTitle: 'SHUBH VIVAAH',
    bookSubtitle: 'DIPAK & PRIYA • A WEDDING INVITATION',
    bookMonogram: 'D & P',
    tapPrompt: 'TAP THE BOOK TO OPEN',
    togetherWith: 'TOGETHER WITH THEIR FAMILIES',
    groomName: 'Dipak',
    sonOf: 'SON OF',
    groomParents: 'Mr. Asaram Ghige & Mrs. Indu Ghige',
    brideName: 'Priya',
    daughterOf: 'DAUGHTER OF',
    brideParents: 'Mr. Raju Pendu & Mrs. Laxmi Pendu',
    inviteLine: 'Together with their families, Dipak & Priya request the pleasure of your company at their wedding.',
    scrollLabel: 'SCROLL',
    divineEyebrow: 'DIVINE GRACE & ETERNAL UNION',
    mahadevParvatiHeading: 'Mahadev & Parvati Blessings',
    harHarMahadev: '॥ ॐ नमः शिवाय • गौरीशंकराय नमः ॥',
    shivParvatiVerse: '“May Lord Mahadev & Goddess Parvati shower eternal love, harmony, strength, and lifelong togetherness upon Dipak & Priya.”',
    shivParvatiSub: 'BLESSED BY SHIVA & SHAKTI',
    saveDateEyebrow: 'SAVE THE DATE',
    pullToReveal: 'Pull to Reveal',
    weddingDay: 'MONDAY',
    weddingDateNum: '14',
    weddingMonth: 'December',
    weddingYear: '2026',
    weddingMuhurat: 'Pheras at 12:21 pm • Atithi Banquet Hall',
    dragHint: 'Drag or tap the tassel down',
    revealedPill: 'See you on Monday, 14 December 2026',
    currentTimeLabel: 'CURRENT TIME (IST)',
    countdownHeading: 'COUNTDOWN TO SHUBH MUHURAT',
    targetMuhuratLine: '14 December 2026 • 12:21 PM IST',
    cdDays: 'DAYS',
    cdHrs: 'HRS',
    cdMin: 'MIN',
    cdSec: 'SEC',
    addToCalendar: 'ADD TO CALENDAR',
    savedatebanner: 'A Day to Remember',
    saveDateCaption: 'Two hearts, one soul, a lifetime of togetherness',
    preWeddingEyebrow: 'OUR LOVE STORY IN FRAMES',
    preWeddingHeading: 'Pre-Wedding Shoots',
    preWeddingSub: 'Candid laughter, stolen glances, and timeless moments captured before we say “I Do”.',
    ChapterBegins: 'A New Chapter Begins ✨',
    preWeddingFilmTag: 'TEASER FILM',
    preWeddingVideoCaption: 'Tap play to watch our romantic pre-wedding teaser reel',
    tapPhotoHint: 'TAP ANY PHOTO TO EXPAND',
    pwCard1Title: 'Golden Hour Promise',
    pwCard1Sub: 'Forever Begins Here',
    pwCard2Title: 'Hand in Hand',
    pwCard2Sub: 'Together Always',
    pwCard3Title: 'Written in the Stars',
    pwCard3Sub: 'Dipak & Priya',
    pwCard4Title: 'Countdown to 14 Dec',
    pwCard4Sub: 'Alandi, Pune',
    celebrationsEyebrow: 'CELEBRATIONS',
    festivitiesHeading: 'Wedding Festivities',
    swipePrompt: 'Swipe cards to explore each ceremony',
    dressCodeLabel: 'DRESS CODE',
    receptionEyebrow: 'YOU ARE INVITED TO THE',
    receptionHeading: 'Reception Ceremony',
    receptionDate: 'Monday, 14 December 2026',
    receptionTime: '3:00 pm onwards',
    receptionLine: 'Dinner & Capturing Memories',
    receptionVenue: 'Atithi Banquet Hall, Alandi',
    receptionTag: 'BLESSINGS & CELEBRATION',
    locationEyebrow: 'LOCATION',
    howToReach: 'How to Reach',
    venueName: 'Atithi Banquet Hall',
    tapToOpenMaps: 'Tap to open in Maps',
    venueAddress: 'Indrayani Tower, Near Nagar Parishad, PMT Bus Stop, Devachi, Alandi-412105, Maharashtra',
    getDirections: 'GET DIRECTIONS',
    copyAddress: 'COPY ADDRESS',
    copiedButton: 'COPIED!',
    copiedToast: 'Copied! Address saved to clipboard',
    calendarToast: 'Calendar invite downloaded',
    rsvpEyebrow: 'KINDLY RESPOND',
    rsvpHeading: 'Will You Join Us?',
    guestNameLabel: 'Guest Name',
    guestNamePlaceholder: 'Enter your full name',
    guestWhatsappLabel: 'Guest WhatsApp Number',
    responseLabel: 'Response',
    acceptOption: 'Joyfully Accepts',
    declineOption: 'Regretfully Declines',
    guestsLabel: 'Guests',
    guestOptions: ['Sweet Solo✨', 'Love Birds❤️', 'Triple Trouble😜', 'With Family😍'],
    blessingsLabel: 'Blessings for the Couple (Optional)',
    blessingsPlaceholder: 'Warm wishes for Dipak & Priya...',
    sendRsvpBtn: 'SEND RSVP',
    thankYouHeading: 'Thank You!',
    updateResponseBtn: 'Update Response',
    closingLine: 'We can’t wait to celebrate with you',
    closingFamilies: 'With love, The Ghige & Pendu Families',
    createdBy: 'Crafted with ❤️ by Dipak Ghige',
    langToggleBtn: 'मराठी',
    langSwitchedToast: 'Switched to English'
  },
  mr: {
    pageTitle: 'शुभ विवाह — दिपक आणि प्रिया विवाह निमंत्रण',
    ganpatiMantraTop: '॥ श्री गणेशाय नमः ॥',
    ganpatiShloka: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    ganpatiBlessingCover: 'श्री गणपती बाप्पांच्या कृपाशीर्वादाने',
    shreeGaneshaya: '॥ श्री गणेशाय नमः ॥',
    bookTitle: 'शुभ विवाह',
    bookSubtitle: 'दिपक आणि प्रिया • विवाह निमंत्रण पत्रिका',
    bookMonogram: 'दी & प्रि',
    tapPrompt: 'पत्रिका उघडण्यासाठी स्पर्श करा',
    togetherWith: 'सस्नेह निमंत्रण',
    groomName: 'दिपक',
    sonOf: 'चिरंजीव',
    groomParents: 'श्री. आसाराम घिगे आणि सौ. इंदू घिगे यांचे सुपुत्र',
    brideName: 'प्रिया',
    daughterOf: 'चि. सौ. कां.',
    brideParents: 'श्री. राजू पेंडू आणि सौ. लक्ष्मी पेंडू यांची सुकन्या',
    inviteLine: 'आपल्या कुटुंबीयांसह, दिपक आणि प्रिया आपल्या शुभविवाहाप्रसंगी आपणास सहकुटुंब सहपरिवार आग्रहाचे निमंत्रण देत आहेत.',
    scrollLabel: 'खाली पहा',
    divineEyebrow: 'ईश्वरीय कृपा आणि अखंड सौभाग्य',
    mahadevParvatiHeading: 'महादेव आणि पार्वती यांचे शुभाशीर्वाद',
    harHarMahadev: '॥ ॐ नमः शिवाय • गौरीशंकराय नमः ॥',
    shivParvatiVerse: '“भगवान महादेव आणि माता पार्वती यांच्या दिव्य कृपेने दिपक आणि प्रिया यांच्या संसारात अखंड प्रेम, सुख-समृद्धी आणि चिरंतन साथ नांदो.”',
    shivParvatiSub: 'शिव-पार्वतीच्या कृपाशीर्वादाने शुभमंगल सावधान',
    saveDateEyebrow: 'शुभ मुहूर्त',
    pullToReveal: 'तारीख पाहण्यासाठी ओढा',
    weddingDay: 'सोमवार',
    weddingDateNum: '१४',
    weddingMonth: 'डिसेंबर',
    weddingYear: '२०२६',
    weddingMuhurat: 'शुभ मुहूर्त दुपारी १२:२१ वा. • अतिथी बँक्वेट हॉल',
    dragHint: 'गोंडा खाली ओढा किंवा स्पर्श करा',
    revealedPill: 'सोमवार, १४ डिसेंबर २०२६ रोजी नक्की या!',
    currentTimeLabel: 'सध्याची वेळ (IST)',
    countdownHeading: 'शुभ मुहूर्ताची उलटगणती',
    targetMuhuratLine: '१४ डिसेंबर २०२६ • दुपारी १२:२१ वा.',
    cdDays: 'दिवस',
    cdHrs: 'तास',
    cdMin: 'मिनिटे',
    cdSec: 'सेकंद',
    addToCalendar: 'कॅलेंडरमध्ये जोडा',
    savedatebanner: 'अविस्मरणीय दिवस',
    saveDateCaption: 'दोन मने, एक आत्मा आणि जन्मोजन्मीची साथ',
    preWeddingEyebrow: 'प्रेमप्रवासातील खास क्षण',
    preWeddingHeading: 'प्री-वेडिंग छायाचित्रे',
    preWeddingSub: 'विवाहबंधनात अडकण्यापूर्वी टिपलेले काही हसरे, भावूक आणि अविस्मरणीय क्षण.',
    ChapterBegins: 'एका नव्या प्रवासाची सुरुवात ✨',
    preWeddingFilmTag: 'टीझर फिल्म',
    preWeddingVideoCaption: 'आमचा रोमँटिक प्री-वेडिंग टीझर व्हिडिओ पाहण्यासाठी प्ले करा',
    tapPhotoHint: 'मोठा फोटो पाहण्यासाठी स्पर्श करा',
    pwCard1Title: 'सोन्यासारखे क्षण',
    pwCard1Sub: 'नव्या प्रवासाची चाहूल',
    pwCard2Title: 'हातात हात घेऊन',
    pwCard2Sub: 'कायमची साथ',
    pwCard3Title: 'जन्मोजन्मीचे बंध',
    pwCard3Sub: 'दिपक आणि प्रिया',
    pwCard4Title: 'आतुरता १४ डिसेंबरची',
    pwCard4Sub: 'आळंदी, पुणे',
    celebrationsEyebrow: 'विवाह सोहळे',
    festivitiesHeading: 'मंगलमय कार्यक्रम',
    swipePrompt: 'प्रत्येक सोहळा पाहण्यासाठी कार्ड सरकवा',
    dressCodeLabel: 'पोशाख (ड्रेस कोड)',
    receptionEyebrow: 'आपणास आग्रहाचे निमंत्रण',
    receptionHeading: 'स्वागत समारंभ',
    receptionDate: 'सोमवार, १४ डिसेंबर २०२६',
    receptionTime: 'सायंकाळी ३:०० वाजल्यापासून पुढे',
    receptionLine: 'स्नेहभोजन आणि अविस्मरणीय क्षण',
    receptionVenue: 'अतिथी बँक्वेट हॉल, आळंदी',
    receptionTag: 'शुभाशीर्वाद आणि आनंदोत्सव',
    locationEyebrow: 'विवाह स्थळ',
    howToReach: 'येथे कसे पोहोचाल',
    venueName: 'अतिथी बँक्वेट हॉल',
    tapToOpenMaps: 'नकाशा उघडण्यासाठी स्पर्श करा',
    venueAddress: 'इंद्रायणी टॉवर, नगर परिषदेजवळ, पी.एम.टी. बस स्टॉप, देवाची आळंदी-४१२१०५, महाराष्ट्र',
    getDirections: 'दिशा पहा (मॅप्स)',
    copyAddress: 'पत्ता कॉपी करा',
    copiedButton: 'कॉपी केले!',
    copiedToast: 'पत्ता क्लिपबोर्डवर कॉपी केला आहे!',
    calendarToast: 'कॅलेंडर निमंत्रण डाउनलोड झाले',
    rsvpEyebrow: 'कृपया आपला प्रतिसाद कळवा',
    rsvpHeading: 'आपण सोहळ्याला येणार का?',
    guestNameLabel: 'पाहुण्यांचे पूर्ण नाव',
    guestNamePlaceholder: 'आपले पूर्ण नाव लिहा',
    guestWhatsappLabel: 'पाहुण्यांचा व्हॉट्सॲप नंबर (ऐच्छिक)',
    responseLabel: 'प्रतिसाद',
    acceptOption: 'आनंदाने उपस्थित राहू',
    declineOption: 'दिलगिरीसह अनुपस्थित',
    guestsLabel: 'पाहुण्यांची संख्या',
    guestOptions: ['सोलो ✨', 'लव्ह बर्ड्स ❤️', 'ट्रिपल धमाल 😜', 'सहकुटुंब 😍'],
    blessingsLabel: 'नवदांपत्यासाठी शुभेच्छा (ऐच्छिक)',
    blessingsPlaceholder: 'दिपक आणि प्रियासाठी शुभाशीर्वाद...',
    sendRsvpBtn: 'प्रतिसाद पाठवा',
    thankYouHeading: 'मनःपूर्वक धन्यवाद!',
    updateResponseBtn: 'प्रतिसाद बदला',
    closingLine: 'आपल्या आगमनाची आम्ही आतुरतेने वाट पाहत आहोत',
    closingFamilies: 'आपले नम्र, घिगे आणि पेंडू परिवार',
    createdBy: 'प्रेमपूर्वक निर्मिती — दिपक घिगे ❤️',
    langToggleBtn: 'English',
    langSwitchedToast: 'मराठी भाषा निवडली आहे'
  }
};

/* =========================================================================
   0.5 LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER INITIALIZATION
   ========================================================================= */
function initLenisAndGSAP() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4
    });

    // Lock scroll while the 3D opening book cover is closed
    lenis.stop();

    lenis.on('scroll', () => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.update();
      }
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  setupScrollTriggerAnimations();
}

function setupScrollTriggerAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // 1. Top Gold Scroll Progress Bar
  gsap.to('#scroll-progress-bar', {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: '#invite-main',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.25
    }
  });

  // 2. Parallax Depth on Top Corner Florals & Marigold Garlands
  gsap.utils.toArray('.parallax-floral').forEach((el) => {
    const speed = parseFloat(el.dataset.speed || '40');
    gsap.to(el, {
      y: speed,
      ease: 'none',
      scrollTrigger: {
        trigger: '#invite-main',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8
      }
    });
  });

  // Subtle counter-drift on bottom corner roses
  gsap.to('.parallax-floral-bottom', {
    y: -18,
    ease: 'none',
    scrollTrigger: {
      trigger: '#invite-main',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8
    }
  });

  // 3. Staggered Editorial Reveal for Every Section
  gsap.utils.toArray('.gsap-section').forEach((section) => {
    const targets = section.querySelectorAll('.gsap-reveal');
    if (!targets.length) return;

    gsap.fromTo(
      targets,
      {
        opacity: 0,
        y: 36,
        scale: 0.97
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true
        }
      }
    );
  });

  // 4. Gentle Tassel Nudge when scrolling into "Save the Date"
  ScrollTrigger.create({
    trigger: '#save-the-date',
    start: 'top 68%',
    once: true,
    onEnter: () => {
      if (!isScrollRevealed && tasselHandle) {
        gsap.fromTo(
          tasselHandle,
          { y: 0 },
          { y: 12, duration: 0.45, yoyo: true, repeat: 3, ease: 'power1.inOut' }
        );
      }
    }
  });
}

function formatRsvpMessage(data) {
  if (!data) return '';
  if (currentLang === 'mr') {
    const guestMap = { '1': '१ पाहुणा', '2': '२ पाहुणे', '3': '३ पाहुणे', '5': 'सहकुटुंब' };
    const guestLabel = guestMap[data.guests] || data.guests;
    if (data.status === 'attending') {
      return `${data.name}, दिपक आणि प्रिया यांच्या विवाह सोहळ्यासाठी ${guestLabel} यांच्या उपस्थितीची नोंद झाली आहे. शुभ मुहूर्त सोमवार, १४ डिसेंबर २०२६ रोजी दु. १२:२१ वा. • अतिथी बँक्वेट हॉल, देवाची आळंदी.`;
    }
    return `आपला निरोप कळवल्याबद्दल धन्यवाद, ${data.name}. सोमवार, १४ डिसेंबर २०२६ रोजी होणाऱ्या सोहळ्यात आपली उणीव नक्कीच भासेल!`;
  } else {
    const guestText = data.guests === '1' ? '1 Guest' : `${data.guests} Guests`;
    if (data.status === 'attending') {
      return `We have reserved seats for ${guestText} under ${data.name} for Dipak & Priya's wedding on Monday, 14 December 2026 (Muhurat/Pheras at 12:21 pm, Reception 3:00 pm onwards) at Atithi Banquet Hall, Alandi.`;
    }
    return `Thank you for letting us know, ${data.name}. We will miss you on Monday, 14 December 2026 at Atithi Banquet Hall, Alandi!`;
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = i18n[lang];
  document.documentElement.lang = lang;
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  scrollStatusPill.textContent = isScrollRevealed ? t.revealedPill : t.dragHint;

  document.getElementById('rsvp-name').placeholder = t.guestNamePlaceholder;
  document.getElementById('rsvp-note').placeholder = t.blessingsPlaceholder;

  const statusSelect = document.getElementById('rsvp-status');
  statusSelect.options[0].textContent = t.acceptOption;
  statusSelect.options[1].textContent = t.declineOption;

  const guestsSelect = document.getElementById('rsvp-guests');
  t.guestOptions.forEach((label, idx) => {
    if (guestsSelect.options[idx]) {
      guestsSelect.options[idx].textContent = label;
    }
  });

  if (lastRsvpSubmission) {
    document.getElementById('rsvp-confirm-text').textContent = formatRsvpMessage(lastRsvpSubmission);
  }

  document.getElementById('lang-toggle-label').textContent = t.langToggleBtn;
  renderFestivities();
}

document.getElementById('lang-toggle-btn').addEventListener('click', () => {
  const nextLang = currentLang === 'en' ? 'mr' : 'en';
  applyLanguage(nextLang);
  showToast(i18n[nextLang].langSwitchedToast);
});

/* =========================================================================
   1. INTERACTIVE 3D TILT ENGINE FOR CARDS, ARCH & OPENING BOOK
   ========================================================================= */
function init3DTiltEffects() {
  const tiltCards = document.querySelectorAll('.tilt-3d-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  const bookTrigger = document.getElementById('book-trigger');
  const bookElem = document.getElementById('book-3d');
  if (bookTrigger && bookElem) {
    bookTrigger.addEventListener('mousemove', (e) => {
      if (isBookOpened) return;
      const rect = bookTrigger.getBoundingClientRect();
      const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -14;
      const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 18;
      bookElem.style.animation = 'none';
      bookElem.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    });

    bookTrigger.addEventListener('mouseleave', () => {
      if (isBookOpened) return;
      bookElem.style.transform = '';
      bookElem.style.animation = 'bookFloat 4.2s ease-in-out infinite';
    });
  }
}

/* =========================================================================
2. BACKGROUND SONG + VIDEO SOUND COORDINATION
   ========================================================================= */
const bgAudio = document.getElementById('bg-song-audio');
const inviteVideo = document.getElementById('invite-video');
let isMusicPlaying = false;
let wasMusicPlayingBeforeVideo = false;

function syncMusicButton(playing) {
  isMusicPlaying = playing;
  const btn = document.getElementById('music-toggle-btn');
  if (btn) {
    btn.classList.toggle('eq-playing', playing);
  }
}

const bgMusicPlayer = {
  start() {
    if (!bgAudio) return;
    bgAudio.volume = 0.45;
    bgAudio.play()
      .then(() => syncMusicButton(true))
      .catch(() => {
        syncMusicButton(false);
        showToast('Could not play wedding-music.mp3');
      });
  },
  stop() {
    if (!bgAudio) return;
    bgAudio.pause();
    syncMusicButton(false);
  },
  toggle() {
    if (isMusicPlaying || (bgAudio && !bgAudio.paused)) {
      wasMusicPlayingBeforeVideo = false;
      this.stop();
    } else {
      this.start();
    }
  }
};

if (bgAudio) {
  bgAudio.addEventListener('play', () => syncMusicButton(true));
  bgAudio.addEventListener('pause', () => syncMusicButton(false));
  bgAudio.addEventListener('error', () => {
    syncMusicButton(false);
    showToast('Audio file not found: wedding-music.mp3');
  });
}

if (inviteVideo) {
  inviteVideo.addEventListener('play', () => {
    if (isMusicPlaying || (bgAudio && !bgAudio.paused)) {
      wasMusicPlayingBeforeVideo = true;
      bgMusicPlayer.stop();
    }
  });

  const resumeBgMusicAfterVideo = () => {
    if (wasMusicPlayingBeforeVideo) {
      wasMusicPlayingBeforeVideo = false;
      bgMusicPlayer.start();
    }
  };

  inviteVideo.addEventListener('pause', resumeBgMusicAfterVideo);
  inviteVideo.addEventListener('ended', resumeBgMusicAfterVideo);
}

/* =========================================================================
3. ROSE PETALS, GOLDEN ROSE FLOWERS & GLOWING SPARKLES PARTICLE ENGINE
   ========================================================================= */
const petalCanvas = document.getElementById('petal-canvas');
const pCtx = petalCanvas ? petalCanvas.getContext('2d') : null;
let particles = [];
let isPetalLoopRunning = false;
let ambientPetalsActive = true;
const MAX_PARTICLES = 30;

function resizePetalCanvas() {
  if (!petalCanvas) return;
  petalCanvas.width = window.innerWidth;
  petalCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizePetalCanvas);
resizePetalCanvas();

function spawnParticle(burst = false, originX = null, originY = null) {
  const width = petalCanvas ? petalCanvas.width : window.innerWidth;
  const roll = Math.random();

  let type = 'petal';
  if (roll < 0.25) {
    type = 'goldenRose';
  } else if (roll < 0.5) {
    type = 'sparkle';
  }

  const petalColors = ['#e8a5a0', '#f4c7c3', '#c96b70', '#f9dfdc'];
  const goldColors = ['#d4af37', '#f3c969', '#f8e3ac', '#cfa855'];

  return {
    type,
    x: originX !== null ? originX : Math.random() * width,
    y: originY !== null ? originY : -20,
    vx: burst ? (Math.random() - 0.5) * 8.5 : (Math.random() - 0.5) * 0.95,
    vy: burst
      ? (Math.random() - 0.7) * 7.5 - 1
      : type === 'sparkle'
        ? 0.45 + Math.random() * 0.65
        : 0.8 + Math.random() * 1.1,
    size:
      type === 'goldenRose'
        ? 8 + Math.random() * 5
        : type === 'sparkle'
          ? 3.5 + Math.random() * 3.5
          : 6.5 + Math.random() * 5.5,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * (type === 'sparkle' ? 0.14 : 0.07),
    pulseOffset: Math.random() * Math.PI * 2,
    color:
      type === 'petal'
        ? petalColors[Math.floor(Math.random() * petalColors.length)]
        : goldColors[Math.floor(Math.random() * goldColors.length)],
    life: burst ? 105 : 999
  };
}

function triggerBurst(x, y, count = 24) {
  if (!petalCanvas || !pCtx) return;
  if (petalCanvas.width === 0 || petalCanvas.height === 0) resizePetalCanvas();

  const availableSlots = Math.max(0, MAX_PARTICLES - particles.length);
  const spawnCount = Math.min(count, availableSlots);

  for (let i = 0; i < spawnCount; i++) {
    particles.push(spawnParticle(true, x, y));
  }
  startPetalAnimation();
}

function drawGoldenRose(ctx, size, color) {
  const petalCount = 6;
  const ringRadius = size * 0.55;

  for (let i = 0; i < petalCount; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / petalCount);
    ctx.beginPath();
    ctx.ellipse(0, -ringRadius * 0.65, size * 0.34, size * 0.52, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = '#fff3cf';
    ctx.stroke();
    ctx.restore();
  }

  // Inner rose spiral core
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = '#b88b32';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, size * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = '#fff6dc';
  ctx.fill();
}

function drawSparkle(ctx, size, color, alpha) {
  ctx.save();
  ctx.shadowColor = '#f8e3ac';
  ctx.shadowBlur = 10;
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;

  // 4-point star flare
  const inner = size * 0.28;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size : inner;
    const a = (Math.PI * i) / 4;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animatePetals(timestamp = 0) {
  if (!petalCanvas || !pCtx) return;

  if (petalCanvas.width === 0 || petalCanvas.height === 0) {
    resizePetalCanvas();
  }

  pCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);

  if (ambientPetalsActive && particles.length < MAX_PARTICLES && Math.random() < 0.14) {
    particles.push(spawnParticle(false));
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx + Math.sin(p.angle) * 0.45;
    p.y += p.vy;

    if (p.life < 500) {
      p.vy += 0.15;
      p.vx *= 0.97;
      p.life--;
    }
    p.angle += p.spin;

    const fadeAlpha = p.life < 25 ? Math.max(0, p.life / 25) : 0.9;

    pCtx.save();
    pCtx.translate(p.x, p.y);
    pCtx.rotate(p.angle);
    pCtx.globalAlpha = fadeAlpha;

    if (p.type === 'goldenRose') {
      pCtx.shadowColor = 'rgba(243, 201, 105, 0.55)';
      pCtx.shadowBlur = 8;
      drawGoldenRose(pCtx, p.size, p.color);
    } else if (p.type === 'sparkle') {
      const shimmer = 0.55 + 0.45 * Math.sin(timestamp * 0.008 + p.pulseOffset);
      drawSparkle(pCtx, p.size, p.color, fadeAlpha * shimmer);
    } else {
      pCtx.fillStyle = p.color;
      pCtx.beginPath();
      pCtx.moveTo(0, -p.size * 0.6);
      pCtx.bezierCurveTo(p.size, -p.size * 0.6, p.size, p.size * 0.6, 0, p.size * 0.75);
      pCtx.bezierCurveTo(-p.size, p.size * 0.6, -p.size, -p.size * 0.6, 0, -p.size * 0.6);
      pCtx.fill();
    }

    pCtx.restore();

    if (p.y > petalCanvas.height + 30 || p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animatePetals);
}

function startPetalAnimation() {
  if (isPetalLoopRunning || !petalCanvas || !pCtx) return;
  isPetalLoopRunning = true;
  resizePetalCanvas();

  const initialCount = Math.min(12, MAX_PARTICLES);
  for (let i = 0; i < initialCount; i++) {
    const p = spawnParticle(false);
    p.y = Math.random() * petalCanvas.height;
    particles.push(p);
  }
  requestAnimationFrame(animatePetals);
}

/* =========================================================================
   4. OPENING 3D BOOK & LENIS SMOOTH ANCHOR SCROLLING
   ========================================================================= */
const bookOverlay = document.getElementById('book-overlay');
const book3d = document.getElementById('book-3d');
const inviteMain = document.getElementById('invite-main');
let isBookOpened = false;

function openWeddingBook() {
  if (isBookOpened) return;
  isBookOpened = true;

  book3d.style.transform = '';
  book3d.classList.add('swing-open');
  bgMusicPlayer.start();
  triggerBurst(window.innerWidth / 2, window.innerHeight / 2, 46);

  setTimeout(() => {
    bookOverlay.classList.add('opened');
    inviteMain.classList.remove('opacity-0');
    ambientPetalsActive = true;

    if (lenis) {
      lenis.start();
    }
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }

    revealHeroTypography();
  }, 680);
}

bookOverlay.addEventListener('click', openWeddingBook);
bookOverlay.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openWeddingBook();
});

document.getElementById('music-toggle-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  bgMusicPlayer.toggle();
});

function revealHeroTypography() {
  if (typeof gsap !== 'undefined') {
    gsap.fromTo(
      '.hero-stagger',
      { opacity: 0, y: 18, filter: 'blur(6px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'filter'
      }
    );
  }
}

// Smooth Anchor Scrolling routed through Lenis
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -20, duration: 1.4 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

/* =========================================================================
   5. SAVE THE DATE — DRAG OR TAP TASSEL TO UNROLL SCROLL
   ========================================================================= */
const scrollBody = document.getElementById('scroll-body');
const tasselHandle = document.getElementById('tassel-handle');
const dragHandHint = document.getElementById('drag-hand-hint');
const scrollStatusPill = document.getElementById('scroll-status-pill');

const MAX_SCROLL_HEIGHT = 272;
let currentScrollHeight = 0;
let isScrollRevealed = false;
let isDraggingTassel = false;
let dragStartY = 0;
let startHeight = 0;

function completeScrollReveal() {
  scrollBody.classList.add('smooth-snap');
  currentScrollHeight = MAX_SCROLL_HEIGHT;
  scrollBody.style.height = `${MAX_SCROLL_HEIGHT}px`;

  if (!isScrollRevealed) {
    isScrollRevealed = true;
    dragHandHint.classList.add('hidden');
    scrollStatusPill.textContent = i18n[currentLang].revealedPill;
    scrollStatusPill.classList.add('bg-[#6e1f2f]', 'text-[#6e1f2f]', 'border-[#6e1f2f]');

    const rect = scrollBody.getBoundingClientRect();
    triggerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 55);

    setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 750);
  }
}

function onDragStart(clientY) {
  if (isScrollRevealed) return;
  isDraggingTassel = true;
  dragStartY = clientY;
  startHeight = currentScrollHeight;
  scrollBody.classList.remove('smooth-snap');
}

function onDragMove(clientY) {
  if (!isDraggingTassel || isScrollRevealed) return;
  const delta = clientY - dragStartY;
  currentScrollHeight = Math.max(0, Math.min(MAX_SCROLL_HEIGHT, startHeight + delta));
  scrollBody.style.height = `${currentScrollHeight}px`;
  if (currentScrollHeight >= MAX_SCROLL_HEIGHT * 0.48) {
    isDraggingTassel = false;
    completeScrollReveal();
  }
}

function onDragEnd() {
  if (!isDraggingTassel) return;
  isDraggingTassel = false;
  if (currentScrollHeight < MAX_SCROLL_HEIGHT * 0.48) {
    completeScrollReveal();
  }
}

tasselHandle.addEventListener('mousedown', (e) => {
  e.preventDefault();
  onDragStart(e.clientY);
});
window.addEventListener('mousemove', (e) => onDragMove(e.clientY));
window.addEventListener('mouseup', onDragEnd);

tasselHandle.addEventListener('touchstart', (e) => {
  onDragStart(e.touches[0].clientY);
}, { passive: true });
window.addEventListener('touchmove', (e) => {
  if (isDraggingTassel) onDragMove(e.touches[0].clientY);
}, { passive: true });
window.addEventListener('touchend', onDragEnd);

 const targetWeddingTime = new Date('2026-12-14T12:21:00+05:30').getTime();

  function updateCountdownAndClock() {
    const now = new Date();
    const diff = Math.max(0, targetWeddingTime - now.getTime());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');

    // Update Live Current Time in IST
    const clockEl = document.getElementById('live-clock-time');
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    }
  }

  setInterval(updateCountdownAndClock, 1000);
  updateCountdownAndClock();

document.getElementById('add-calendar-btn').addEventListener('click', () => {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shubh Vivaah//Dipak & Priya Wedding Invitation//EN',
    'BEGIN:VEVENT',
    'DTSTART:20261214T065100Z',
    'DTEND:20261214T163000Z',
    'SUMMARY:Dipak & Priya Wedding & Reception',
    'LOCATION:Atithi Banquet Hall, Indrayani Tower, Near Nagar Parishad, PMT Bus Stop, Devachi, Alandi-412105, Maharashtra',
    'DESCRIPTION:Shubh Vivaah — Dipak & Priya Wedding (Pheras at 12:21 pm, Reception Ceremony 3:00 pm onwards).',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Dipak-Priya-Wedding-14Dec2026.ics';
  a.click();
  URL.revokeObjectURL(url);
  showToast(i18n[currentLang].calendarToast);
});

/* =========================================================================
   6. WEDDING FESTIVITIES — ENHANCED 3D SWIPEABLE CAROUSEL
   ========================================================================= */
const ceremonies = [
  // {
  //   dateTime: { en: 'SAT · 12 DEC · 3:00 PM', mr: 'शनिवार · १२ डिसेंबर · दु. ३:०० वा.' },
  //   title: { en: 'Mehendi', mr: 'मेहंदी सोहळा' },
  //   venue: { en: 'Kamatghar, Bhiwandi', mr: 'कामतघर, भिवंडी' },
  //   dressCode: { en: 'Wear green', mr: 'हिरव्या रंगाचे सुंदर पोशाख' },
  //   swatch: 'linear-gradient(135deg, #7da168 0%, #567943 100%)',
  //   bgGradient: 'linear-gradient(180deg, #98b985 0%, #cfe0c3 65%, #ffffff 100%)',
  //   sceneSvg: `
  //     <rect x="85" y="25" width="34" height="62" rx="17" transform="rotate(-14 102 56)" fill="#e8c3a5"/>
  //     <rect x="148" y="25" width="34" height="62" rx="17" transform="rotate(14 165 56)" fill="#e8c3a5"/>
  //     <circle cx="102" cy="56" r="10" fill="none" stroke="#8c5438" stroke-width="1.5" stroke-dasharray="2 2"/>
  //     <circle cx="165" cy="56" r="10" fill="none" stroke="#8c5438" stroke-width="1.5" stroke-dasharray="2 2"/>
  //   `,
  //   badgeSvg: `
  //     <path d="M27 12 L32 16 L21 31 L18 28 Z" fill="#4f733c"/>
  //     <path d="M19 30 C16 34, 23 36, 26 33 C29 30, 33 34, 30 37" fill="none" stroke="#6e3b23" stroke-width="1.5" stroke-linecap="round"/>
  //   `
  // },
  {
    dateTime: { en: 'MON · 14 DEC · 10:00 AM', mr: 'सोमवार · १४ डिसेंबर · स. १०:०० वा.' },
    title: { en: 'Haldi', mr: 'हळद समारंभ' },
    venue: { en: 'Atithi Banquet Hall, Alandi', mr: 'अतिथी बँक्वेट हॉल, आळंदी' },
    dressCode: { en: 'Wear yellow', mr: 'पिवळ्या रंगाचे पारंपरिक वस्त्र' },
    swatch: 'linear-gradient(135deg, #f9d448 0%, #e4a81b 100%)',
    bgGradient: 'linear-gradient(180deg, #f5b92a 0%, #fbe084 65%, #ffffff 100%)',
    sceneSvg: `
      <rect x="65" y="65" width="136" height="24" rx="6" fill="#f28c28"/>
      <circle cx="133" cy="34" r="11" fill="#59281d"/>
      <path d="M115 65 L123 45 H143 L151 65 Z" fill="#ffd43b"/>
      <circle cx="52" cy="25" r="8" fill="#f27a1a" opacity="0.6"/>
      <circle cx="214" cy="30" r="9" fill="#f27a1a" opacity="0.6"/>
    `,
    badgeSvg: `
      <path d="M13 24 H35 L32 33 C31 36 17 36 16 33 Z" fill="#d97b24"/>
      <ellipse cx="24" cy="24" rx="11" ry="3.5" fill="#f7c838"/>
      <circle cx="19" cy="15" r="2.5" fill="#f39c12"/>
      <circle cx="28" cy="13" r="3" fill="#f1c40f"/>
    `
  },
  {
    dateTime: { en: 'MON · 14 DEC · 12:21 PM', mr: 'सोमवार · १४ डिसेंबर · दु. १२:२१ वा.' },
    title: { en: 'Pheras', mr: 'शुभ विवाह' },
    venue: { en: 'Atithi Banquet Hall, Alandi', mr: 'अतिथी बँक्वेट हॉल, आळंदी' },
    dressCode: { en: 'Festive red & gold', mr: 'पारंपरिक लाल आणि सोनेरी' },
    swatch: 'linear-gradient(135deg, #8b1c2e 50%, #e0b454 50%)',
    bgGradient: 'linear-gradient(180deg, #5a1825 0%, #a54e5d 65%, #ffffff 100%)',
    sceneSvg: `
      <line x1="75" y1="35" x2="75" y2="95" stroke="#f3c669" stroke-width="3"/>
      <line x1="191" y1="35" x2="191" y2="95" stroke="#f3c669" stroke-width="3"/>
      <path d="M65 35 Q133 18 201 35" fill="none" stroke="#f3c669" stroke-width="4"/>
      <path d="M127 88 Q133 72 139 88 Z" fill="#ff9f1c"/>
    `,
    badgeSvg: `
      <line x1="14" y1="16" x2="14" y2="34" stroke="#b88b32" stroke-width="1.6"/>
      <line x1="34" y1="16" x2="34" y2="34" stroke="#b88b32" stroke-width="1.6"/>
      <path d="M12 16 Q24 10 36 16" fill="none" stroke="#8b1c2e" stroke-width="2"/>
      <path d="M21 33 Q24 24 27 33 Z" fill="#f39c12"/>
    `
  },
  {
    dateTime: { en: 'MON · 14 DEC · 02:00 PM', mr: 'सोमवार · १४ डिसेंबर · दु. ०२:०० वा.' },
    title: { en: 'Feast & Reception', mr: 'जेवण & स्वागत समारंभ' },
    venue: { en: 'Atithi Banquet Hall, Alandi', mr: 'अतिथी बँक्वेट हॉल, आळंदी' },
    dressCode: { en: 'Indo-western, purple & pink', mr: 'इंडो-वेस्टर्न, जांभळा व गुलाबी' },
    swatch: 'linear-gradient(135deg, #d84b9e 0%, #832b7d 100%)',
    bgGradient: 'linear-gradient(180deg, #742968 0%, #b96ba8 65%, #ffffff 100%)',
    sceneSvg: `
      <circle cx="75" cy="25" r="7" fill="#ff66b2" opacity="0.6"/>
      <circle cx="195" cy="22" r="8" fill="#ffd166" opacity="0.6"/>
      <path d="M60 95 L70 58 H86 L96 95 Z" fill="#d9468f"/>
      <path d="M115 95 L125 55 H143 L153 95 Z" fill="#f3a833"/>
      <path d="M172 95 L182 58 H198 L208 95 Z" fill="#9b4dca"/>
    `,
    badgeSvg: `
      <rect x="14" y="19" width="20" height="11" rx="3" fill="#c97a38"/>
      <line x1="17" y1="19" x2="21" y2="30" stroke="#f7e3b2" stroke-width="1.3"/>
      <line x1="21" y1="30" x2="25" y2="19" stroke="#f7e3b2" stroke-width="1.3"/>
      <line x1="25" y1="19" x2="29" y2="30" stroke="#f7e3b2" stroke-width="1.3"/>
      <circle cx="24" cy="12" r="1.8" fill="#d84b9e"/>
      <circle cx="31" cy="14" r="1.5" fill="#f3a833"/>
    `
  }
];

const festivitiesStage = document.getElementById('festivities-stage');
const eventDotsContainer = document.getElementById('event-dots');
let activeEventIndex = 0; 

function renderFestivities() {
  festivitiesStage.innerHTML = '';
  eventDotsContainer.innerHTML = '';
  const dressLabel = i18n[currentLang].dressCodeLabel;

  ceremonies.forEach((ev, idx) => {
    const card = document.createElement('div');
    card.className = 'event-card-3d cursor-pointer';
    card.dataset.index = idx;
    card.innerHTML = `
      <div class="h-[138px] w-full relative overflow-hidden" style="background: ${ev.bgGradient};">
        <svg class="w-full h-full opacity-80" viewBox="0 0 266 138" preserveAspectRatio="xMidYMid slice">
          ${ev.sceneSvg}
        </svg>
        <div class="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      <div class="w-16 h-16 rounded-full bg-white shadow-md border border-[#cfa855]/35 flex items-center justify-center mx-auto -mt-9 relative z-10">
        <svg class="w-11 h-11" viewBox="0 0 48 48">
          ${ev.badgeSvg}
        </svg>
      </div>

      <div class="px-5 pt-3 pb-5 flex-1 flex flex-col items-center justify-between text-center">
        <div>
          <p class="font-sans-clean text-[8.5px] font-semibold tracking-[0.18em] text-[#9b7a42] uppercase">
            ${ev.dateTime[currentLang]}
          </p>
          <h3 class="font-serif-display text-[23px] leading-tight text-[#6e1f2f] mt-1">
            ${ev.title[currentLang]}
          </h3>
          <p class="font-sans-clean text-[10.5px] text-[#7c6662] mt-1 leading-snug">
            ${ev.venue[currentLang]}
          </p>
        </div>

        <div class="w-full mt-3 px-3 py-2 rounded-2xl bg-[#fbf6f0] border border-[#cfa855]/30 flex items-center gap-2.5 text-left">
          <span class="w-7 h-7 rounded-lg shrink-0 shadow-inner border border-black/10" style="background: ${ev.swatch};"></span>
          <div>
            <p class="font-sans-clean text-[7.5px] font-semibold tracking-[0.18em] text-[#9b7a42] uppercase">
              ${dressLabel}
            </p>
            <p class="font-sans-clean text-[10.5px] font-semibold text-[#5a222d] leading-tight">
              ${ev.dressCode[currentLang]}
            </p>
          </div>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      if (idx !== activeEventIndex) {
        activeEventIndex = idx;
        updateCarouselPositions();
      }
    });

    festivitiesStage.appendChild(card);

    const dot = document.createElement('button');
    dot.ariaLabel = `Go to ${ev.title[currentLang]}`;
    dot.className = 'h-1.5 rounded-full transition-all cursor-pointer';
    dot.addEventListener('click', () => {
      activeEventIndex = idx;
      updateCarouselPositions();
    });
    eventDotsContainer.appendChild(dot);
  });

  updateCarouselPositions();
}

function updateCarouselPositions() {
  const cards = festivitiesStage.querySelectorAll('.event-card-3d');
  const dots = eventDotsContainer.querySelectorAll('button');
  const total = ceremonies.length;

  cards.forEach((card, idx) => {
    let diff = idx - activeEventIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    if (diff === 0) {
      card.style.transform = 'translateX(0px) translateZ(36px) scale(1.02) rotateY(0deg)';
      card.style.opacity = '1';
      card.style.filter = 'blur(0px)';
      card.style.zIndex = '20';
    } else if (diff === -1) {
      card.style.transform = 'translateX(-162px) translateZ(-40px) scale(0.84) rotateY(22deg)';
      card.style.opacity = '0.72';
      card.style.filter = 'blur(1.5px)';
      card.style.zIndex = '10';
    } else if (diff === 1) {
      card.style.transform = 'translateX(162px) translateZ(-40px) scale(0.84) rotateY(-22deg)';
      card.style.opacity = '0.72';
      card.style.filter = 'blur(1.5px)';
      card.style.zIndex = '10';
    } else {
      card.style.transform = `translateX(${diff * 180}px) translateZ(-90px) scale(0.7)`;
      card.style.opacity = '0';
      card.style.filter = 'blur(3px)';
      card.style.zIndex = '1';
    }
  });

  dots.forEach((dot, idx) => {
    if (idx === activeEventIndex) {
      dot.classList.add('w-5', 'bg-[#6e1f2f]');
      dot.classList.remove('w-1.5', 'bg-[#cfa855]/50');
    } else {
      dot.classList.add('w-1.5', 'bg-[#cfa855]/50');
      dot.classList.remove('w-5', 'bg-[#6e1f2f]');
    }
  });
}

document.getElementById('prev-event').addEventListener('click', () => {
  activeEventIndex = (activeEventIndex - 1 + ceremonies.length) % ceremonies.length;
  updateCarouselPositions();
});

document.getElementById('next-event').addEventListener('click', () => {
  activeEventIndex = (activeEventIndex + 1) % ceremonies.length;
  updateCarouselPositions();
});

let touchStartX = 0;
festivitiesStage.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });
festivitiesStage.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 36) {
    if (dx < 0) activeEventIndex = (activeEventIndex + 1) % ceremonies.length;
    else activeEventIndex = (activeEventIndex - 1 + ceremonies.length) % ceremonies.length;
    updateCarouselPositions();
  }
});

renderFestivities();

/* =========================================================================
   7. GOOGLE SHEETS SAVE, WHATSAPP WEBHOOK & THANKS POPUP
   ========================================================================= */
const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycby_t7WvA22so8Y5-Y5Z5xXOXeRnKX-rZVrtL1WjxojN2NjLfCcLz8b08NtU4Uh_uZRJ/exec';
const WHATSAPP_WEBHOOK_URL = 'YOUR_WHATSAPP_API_WEBHOOK_URL';
const GROOM_WHATSAPP = '91XXXXXXXXXX';
const BRIDE_WHATSAPP = '91XXXXXXXXXX';

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/BZy5rXUEpRbzrNj5A';
const FULL_VENUE_ADDRESS = 'Atithi Banquet Hall, Indrayani Tower, Near Nagar Parishad, PMT Bus Stop, Devachi, Alandi-412105, Maharashtra';

function normalizeWhatsAppPhone(rawPhone) {
  const digits = (rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  return digits.length === 10 ? `91${digits}` : digits;
}

function buildWhatsAppInviteMessage(data) {
  const statusText = data.status === 'attending' ? 'Joyfully Accepts' : 'Regretfully Declines';
  const guestText = data.guests === '1' ? '1 Guest' : `${data.guests} Guests`;
  const lines = [
    'Shubh Vivaah — Dipak & Priya Wedding',
    `Guest: ${data.name}`,
    data.whatsapp ? `Guest WhatsApp: ${normalizeWhatsAppPhone(data.whatsapp)}` : null,
    `Response: ${statusText} (${guestText})`,
    'Date: Monday, 14 December 2026',
    'Muhurat (Pheras): 12:21 pm (Reception 3:00 pm onwards)',
    `Venue: ${FULL_VENUE_ADDRESS}`,
    `Google Maps: ${GOOGLE_MAPS_URL}`
  ].filter(Boolean);

  if (data.note) {
    lines.push(`Blessings: ${data.note}`);
  }
  return lines.join('\n');
}

function saveRsvpToGoogleSheet(data) {
  if (!GOOGLE_SHEET_WEBHOOK_URL || GOOGLE_SHEET_WEBHOOK_URL.includes('YOUR_GOOGLE')) {
    return Promise.resolve(false);
  }

  const payload = {
    name: data.name,
    whatsapp: normalizeWhatsAppPhone(data.whatsapp),
    statusLabel: data.status === 'attending' ? 'Joyfully Accepts' : 'Regretfully Declines',
    guests: data.guests,
    note: data.note,
    lang: currentLang
  };

  return fetch(GOOGLE_SHEET_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  })
    .then(() => true)
    .catch((err) => {
      console.error('Google Sheet save error:', err);
      return false;
    });
}

function sendRsvpDirectlyToWhatsApp(data) {
  if (!WHATSAPP_WEBHOOK_URL || WHATSAPP_WEBHOOK_URL === 'YOUR_WHATSAPP_API_WEBHOOK_URL') {
    return Promise.resolve(false);
  }

  const groomPhone = normalizeWhatsAppPhone(GROOM_WHATSAPP);
  const bridePhone = normalizeWhatsAppPhone(BRIDE_WHATSAPP);
  const guestPhone = normalizeWhatsAppPhone(data.whatsapp);
  const recipients = [groomPhone, bridePhone, guestPhone].filter(Boolean);
  const message = buildWhatsAppInviteMessage(data);

  return fetch(WHATSAPP_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      groomPhone,
      bridePhone,
      guestPhone,
      recipients,
      message,
      weddingDetails: {
        date: 'Monday, 14 December 2026',
        muhurat: '12:21 pm',
        receptionTime: '3:00 pm onwards',
        venue: FULL_VENUE_ADDRESS,
        googleMapsUrl: GOOGLE_MAPS_URL
      },
      rsvp: {
        name: data.name,
        whatsapp: guestPhone,
        status: data.status,
        statusLabel: data.status === 'attending' ? 'Joyfully Accepts' : 'Regretfully Declines',
        guests: data.guests,
        note: data.note,
        language: currentLang
      }
    })
  })
    .then((res) => res.ok)
    .catch(() => false);
}

function openRsvpPopup(data) {
  const modal = document.getElementById('rsvp-popup-modal');
  const popupBody = document.getElementById('popup-thanks-body');
  if (!modal) return;

  if (popupBody) {
    popupBody.textContent = formatRsvpMessage(data);
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeRsvpPopup() {
  const modal = document.getElementById('rsvp-popup-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function showToast(message) {
  const toast = document.getElementById('toast-msg');
  toast.textContent = message;
  toast.classList.remove('opacity-0');
  setTimeout(() => toast.classList.add('opacity-0'), 2400);
}

const copyBtn = document.getElementById('copy-address-btn');
copyBtn.addEventListener('click', () => {
  const tempInput = document.createElement('textarea');
  tempInput.value = FULL_VENUE_ADDRESS;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);

  const labelSpan = copyBtn.querySelector('span');
  labelSpan.textContent = i18n[currentLang].copiedButton;
  showToast(i18n[currentLang].copiedToast);
  setTimeout(() => {
    labelSpan.textContent = i18n[currentLang].copyAddress;
  }, 2200);
});

const rsvpForm = document.getElementById('rsvp-form');
const rsvpConfirmation = document.getElementById('rsvp-confirmation');

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('rsvp-name').value.trim();
  const whatsappInput = document.getElementById('rsvp-whatsapp');
  const whatsapp = whatsappInput ? whatsappInput.value.trim() : '';
  const status = document.getElementById('rsvp-status').value;
  const guests = document.getElementById('rsvp-guests').value;
  const note = document.getElementById('rsvp-note').value.trim();

  lastRsvpSubmission = { name, whatsapp, status, guests, note };
  document.getElementById('rsvp-confirm-text').textContent = formatRsvpMessage(lastRsvpSubmission);

  rsvpForm.classList.add('hidden');
  rsvpConfirmation.classList.remove('hidden');
  triggerBurst(window.innerWidth / 2, window.innerHeight * 0.65, 32);

  openRsvpPopup(lastRsvpSubmission);
  saveRsvpToGoogleSheet(lastRsvpSubmission);
  sendRsvpDirectlyToWhatsApp(lastRsvpSubmission);
});

document.getElementById('rsvp-reset').addEventListener('click', () => {
  rsvpConfirmation.classList.add('hidden');
  rsvpForm.classList.remove('hidden');
});

document.getElementById('close-rsvp-popup').addEventListener('click', closeRsvpPopup);

document.getElementById('rsvp-popup-modal').addEventListener('click', (e) => {
  if (e.target.id === 'rsvp-popup-modal') {
    closeRsvpPopup();
  }
});

window.onload = function () {
  animatePetals();
  init3DTiltEffects();
  initLenisAndGSAP();
};