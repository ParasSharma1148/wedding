/* =========================================================
   NAINA & DEEPAK WEDDING INVITATION — INTERACTIVE SCRIPT
   ========================================================= */

(() => {
  'use strict';

  // =======================================================
  // BILINGUAL TRANSLATIONS (ENGLISH & HINDI / हिंदी)
  // =======================================================
  const LANG_STORAGE_KEY = 'naina_deepak_lang_v2';
  let currentLang = 'hi';

  const TRANSLATIONS = {
    en: {
      palace_invited: "You're invited",
      palace_tagline: 'TO A ROYAL WEDDING IN AGRA',
      palace_welcome: 'Welcome to the wedding of',
      bride_first: 'Naina',
      amp_word: '&',
      groom_first: 'Deepak',
      palace_date_place: '10 MARCH • LAAJ GARDEN, AGRA',
      enter_invitation: 'Open Invitation →',
      tap_light_lamp: 'Tap to light the lamp',
      couple_heart: 'Naina ❤ Deepak',
      garden_short_loc: 'Laaj Garden • Tajganj, Agra',
      shubh_vivah: 'Shubh Vivah',
      date_10_march: '10 March',
      date_6_march: '6 March',
      date_8_march: '8 March',
      date_9_march: '9 March',
      date_11_march: '11 March',
      mobile_top_title: 'Naina & Deepak • 10 March',
      nav_home: 'Home',
      nav_couple_full: 'Bride & Groom',
      nav_events: 'Events',
      nav_venues: 'Venues',
      nav_blessings: 'Blessings',
      dock_couple: 'Couple',
      radha_krishna_caption: '|| Jai Shri Radhe Krishna ||',
      invite_tag: 'Together with their families, joyfully invite you to celebrate the auspicious wedding of',
      bride_full: 'Naina Sharma',
      groom_full: 'Deepak Sharma',
      weds: 'Weds',
      wedding_venue_label: 'Wedding Venue',
      ev_lagun_short: 'Lagun',
      ev_haldi_short: 'Haldi & Mehendi',
      ev_haldi_tab: 'Haldi',
      ev_mandap_short: 'Mandap',
      ev_wedding_short: 'Wedding',
      ev_vidaai_short: 'Bhegi Palake',
      ev_vidaai_tab: 'Vidaai',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_minutes: 'Minutes',
      cd_seconds: 'Seconds',
      btn_explore_events: 'Explore Events',
      btn_save_calendar: 'Save Date to Calendar',
      scroll_hint: 'Scroll for Shubh Karyakram',
      couple_kicker: 'Shubh Parivaar',
      couple_title: 'The Bride & The Groom',
      couple_subtitle: 'Two souls, two cherished families, uniting in sacred harmony with the blessings of elders.',
      bride_badge: 'सौ. कां. वधू • The Bride',
      groom_badge: 'चि. वर • The Groom',
      daughter_of: 'Daughter of',
      granddaughter_of: 'Granddaughter of',
      son_of: 'Son of',
      grandson_of: 'Grandson of',
      residence_label: 'Residence',
      forever_together: 'Forever Together',
      bride_father: 'Shri Gajendra Dutt Sharma',
      bride_mother: 'Smt. Manju Devi',
      bride_gf: 'Late Shri Jai Kaishor Sharma',
      bride_gm: 'Late Shrimati Santi Devi',
      bride_address: '15 Bn PAC, Tajganj, Agra',
      groom_father: 'Shri Grish Sharma',
      groom_mother: 'Shrimati Sunita Sharma',
      groom_gf: 'Late Shri Ramji Lal Sharma',
      groom_gm: 'Late Shrimati Kiran Devi',
      groom_address: 'Village Shyora, Post Beswan, Aligarh',
      events_kicker: 'Shubh Karyakram',
      events_title: 'Wedding Celebrations',
      events_subtitle: 'Every ritual is a celebration of love, tradition, and togetherness. Your gracious presence will multiply our joy.',
      tab_6_mar: '6 Mar',
      tab_8_mar: '8 Mar',
      tab_9_mar: '9 Mar',
      tab_10_mar: '10 Mar',
      tab_11_mar: '11 Mar',
      mar_short: 'MAR',
      swipe_hint: '← Swipe ceremony cards or tap a date →',
      ev1_title: 'Lagun Ceremony',
      ev1_desc: 'The auspicious beginning of our wedding festivities — exchanging the sacred Lagun Patrika, gifts, tilak, and blessings between both families.',
      ev2_title: 'Haldi & Mehendi',
      ev2_desc: 'A radiant celebration drenched in golden turmeric glow, fragrant henna artistry, joyful folk melodies, and vibrant colors of love.',
      ev3_title: 'Mandap Ceremony',
      ev3_desc: 'Sacred Mandap Sthapana, Vedic prayers, traditional rituals, and evening celebrations beneath marigold canopies and glowing diyas.',
      featured_ribbon: 'Auspicious Wedding Day',
      ev4_title: 'The Royal Wedding',
      ev4_desc: 'Baraat Swagat, enchanting Jaimala, Kanyadaan, and the sacred Saat Phere as Naina & Deepak promise a lifetime of togetherness.',
      ev4_venue_prefix: '📍 Laaj Garden • 15 Bn PAC, Tajganj, Agra •',
      ev4_garden_link: 'Laaj Garden Map & QR →',
      ev5_title: 'Bhegi Palake',
      ev5_desc: 'A heartfelt farewell filled with blessings, warm tears, and lifelong prayers as the bride begins her new chapter with love.',
      venues_kicker: 'Venue & Family Residences',
      venues_title: 'Where We Gather',
      garden_badge: 'Shubh Vivah Destination • 10 March',
      garden_title: 'Laaj Garden',
      garden_subtitle: 'Laaj Garden • Wedding Venue',
      garden_note: 'Scan the QR barcode with your phone camera or tap below for turn-by-turn Google Maps directions to Laaj Garden.',
      map_link_label: 'Map Link:',
      btn_open_garden_map: 'Open Laaj Garden in Google Maps →',
      btn_download_qr: 'Download QR Barcode ⬇',
      qr_caption: 'Scan Barcode for Laaj Garden',
      agra_badge: "Bride's Side & Wedding Destination",
      agra_title: 'Agra Residence',
      agra_host: 'Host: Shri Gajendra Dutt Sharma & Smt. Manju Devi',
      aligarh_badge: "Groom's Family Residence",
      aligarh_title: 'Aligarh Residence',
      aligarh_host: 'Host: Shri Grish Sharma & Shrimati Sunita Sharma',
      btn_open_map: 'Open in Google Maps →',
      blessings_kicker: 'Ashirwad & Wishes',
      blessings_title: 'Send Your Blessings',
      blessings_subtitle: 'Shower your love, prayers, and heartfelt wishes upon Naina & Deepak as they begin their new journey together.',
      label_name: 'Your Name',
      ph_name: 'e.g., Ramesh Sharma & Family',
      label_guest_of: 'Guest Of',
      opt_bride_side: "Bride's Side (Naina)",
      opt_groom_side: "Groom's Side (Deepak)",
      opt_both: 'Both Families',
      label_guests_count: 'Number of Guests',
      label_events_attending: 'Events Attending',
      chk_6: '6 Mar Lagun',
      chk_8: '8 Mar Haldi & Mehendi',
      chk_9: '9 Mar Mandap',
      chk_10: '10 Mar Wedding',
      chk_11: '11 Mar Bhegi Palake',
      label_message: 'Blessing / Message for the Couple',
      ph_message: 'Wishing Naina & Deepak a lifetime of happiness...',
      btn_send_blessing: 'Send Blessings ✨',
      board_title: 'Wall of Blessings',
      footer_meta: 'Laaj Garden • 15 Bn PAC, Tajganj, Agra • Village Shyora, Post Beswan, Aligarh',
      countdown_prefix: 'Counting down to the Auspicious Day (10 March',
      audio_playing: 'Playing',
      audio_muted: 'Muted',
      audio_paused: 'Paused • Tap to play',
      audio_title: 'Shehnai Mangalam',
      audio_subtitle: 'Raag Bhupali',
      gallery_kicker: 'Shahi Jhalakiyan',
      gallery_title: 'Royal Wedding Glimpses',
      gallery_subtitle: 'Tap any card or glide through our sacred celebrations in 3D royal view.',
      gal_0_tag: 'Blessings',
      gal_0_title: 'Shri Radha Krishna Darshan',
      gal_0_desc: 'With eternal grace and divine blessings guiding Naina & Deepak forever.',
      gal_1_tag: 'The Couple',
      gal_1_title: 'Naina & Deepak — Royal Union',
      gal_1_desc: 'Two hearts, two cherished families, united in timeless tradition and love.',
      gal_2_tag: '8 March',
      gal_2_title: 'Haldi & Mehendi Radiance',
      gal_2_desc: 'Turmeric glow, fragrant henna artistry, marigold blooms, and joyful melodies.',
      gal_3_tag: '9 March',
      gal_3_title: 'Mandap Sthapana',
      gal_3_desc: 'Twilight fairy lights, floral arches, and sacred prayers beneath the royal canopy.',
      gal_4_tag: '10 March',
      gal_4_title: 'Shubh Vivah & Saat Phere',
      gal_4_desc: 'Sacred vows around the holy fire at Laaj Garden, Tajganj, Agra.',
      gal_zoom_hint: 'Tap active card to view fullscreen ✨'
    },
    hi: {
      palace_invited: 'सादर आमंत्रण',
      palace_tagline: 'आगरा शुभ विवाह महोत्सव',
      palace_welcome: 'शुभ विवाह में आपका स्वागत है',
      bride_first: 'नैना',
      amp_word: 'एवं',
      groom_first: 'दीपक',
      palace_date_place: '10 मार्च • लाज गार्डन, आगरा',
      enter_invitation: 'निमंत्रण देखें →',
      tap_light_lamp: 'दीपक जलाने के लिए छुएं',
      couple_heart: 'नैना ❤ दीपक',
      garden_short_loc: 'लाज गार्डन • ताजगंज, आगरा',
      shubh_vivah: 'शुभ विवाह',
      date_10_march: '10 मार्च',
      date_6_march: '6 मार्च',
      date_8_march: '8 मार्च',
      date_9_march: '9 मार्च',
      date_11_march: '11 मार्च',
      mobile_top_title: 'नैना एवं दीपक • 10 मार्च',
      nav_home: 'मुख्य पृष्ठ',
      nav_couple_full: 'वधू एवं वर',
      nav_events: 'कार्यक्रम',
      nav_venues: 'विवाह स्थल',
      nav_blessings: 'आशीर्वाद',
      dock_couple: 'वर-वधू',
      radha_krishna_caption: '|| जय श्री राधे कृष्ण ||',
      invite_tag: 'दोनों परिवारों की ओर से आपको इस पावन शुभ विवाह महोत्सव में पधारने का स्नेहभरा निमंत्रण है',
      bride_full: 'नैना शर्मा',
      groom_full: 'दीपक शर्मा',
      weds: 'संग',
      wedding_venue_label: 'विवाह स्थल',
      ev_lagun_short: 'लगन',
      ev_haldi_short: 'हल्दी व मेहंदी',
      ev_haldi_tab: 'हल्दी',
      ev_mandap_short: 'मंडप',
      ev_wedding_short: 'शुभ विवाह',
      ev_vidaai_short: 'भीगी पलकें',
      ev_vidaai_tab: 'विदाई',
      cd_days: 'दिन',
      cd_hours: 'घंटे',
      cd_minutes: 'मिनट',
      cd_seconds: 'सेकंड',
      btn_explore_events: 'कार्यक्रम देखें',
      btn_save_calendar: 'कैलेंडर में सेव करें',
      scroll_hint: 'शुभ कार्यक्रम देखने के लिए स्क्रॉल करें',
      couple_kicker: 'शुभ परिवार',
      couple_title: 'वधू एवं वर',
      couple_subtitle: 'बड़ों के आशीर्वाद एवं दोनों परिवारों के स्नेह से दो आत्माओं का पावन संगम।',
      bride_badge: 'सौ. कां. वधू • कन्या पक्ष',
      groom_badge: 'चि. वर • वर पक्ष',
      daughter_of: 'सुपुत्री',
      granddaughter_of: 'सुपौत्री',
      son_of: 'सुपुत्र',
      grandson_of: 'सुपौत्र',
      residence_label: 'निवास स्थान',
      forever_together: 'सदा साथ',
      bride_father: 'श्री गजेन्द्र दत्त शर्मा',
      bride_mother: 'श्रीमती मंजू देवी',
      bride_gf: 'स्व. श्री जय किशोर शर्मा',
      bride_gm: 'स्व. श्रीमती शान्ति देवी',
      bride_address: '15वीं वाहिनी पीएसी, ताजगंज, आगरा',
      groom_father: 'श्री गिरीश शर्मा',
      groom_mother: 'श्रीमती सुनीता शर्मा',
      groom_gf: 'स्व. श्री रामजी लाल शर्मा',
      groom_gm: 'स्व. श्रीमती किरण देवी',
      groom_address: 'ग्राम श्योरा, पोस्ट बेसवां, अलीगढ़',
      events_kicker: 'शुभ कार्यक्रम',
      events_title: 'मांगलिक कार्यक्रम',
      events_subtitle: 'हर रस्म प्रेम, परंपरा और परिवार के मिलन का उत्सव है। आपकी स्नेहमयी उपस्थिति से हमारी खुशियाँ दोगुनी होंगी।',
      tab_6_mar: '6 मार्च',
      tab_8_mar: '8 मार्च',
      tab_9_mar: '9 मार्च',
      tab_10_mar: '10 मार्च',
      tab_11_mar: '11 मार्च',
      mar_short: 'मार्च',
      swipe_hint: '← कार्ड स्वाइप करें या तिथि चुनें →',
      ev1_title: 'लगन समारोह',
      ev1_desc: 'विवाह उत्सव का पावन शुभारंभ — लगन पत्रिका, तिलक, शगुन और दोनों परिवारों के मधुर मिलन व आशीर्वाद की शुभ बेला।',
      ev2_title: 'हल्दी एवं मेहंदी',
      ev2_desc: 'सुनहरी हल्दी की चमक, सुगंधित मेहंदी के रंग, मंगल लोकगीत और हर्षोल्लास से भरा रंगारंग उत्सव।',
      ev3_title: 'मंडप पूजन',
      ev3_desc: 'वैदिक मंत्रोच्चार के साथ मंडप स्थापना, पारंपरिक पूजन एवं गेंदे के फूलों और दीपों से सजी संध्या।',
      featured_ribbon: 'पावन विवाह दिवस',
      ev4_title: 'शुभ विवाह',
      ev4_desc: 'बारात स्वागत, जयमाला, कन्यादान और पावन अग्नि के सात फेरों के साथ नैना एवं दीपक का जीवनभर का अटूट बंधन।',
      ev4_venue_prefix: '📍 लाज गार्डन • 15वीं वाहिनी पीएसी, ताजगंज, आगरा •',
      ev4_garden_link: 'लाज गार्डन लोकेशन व QR →',
      ev5_title: 'भीगी पलकें (विदाई)',
      ev5_desc: 'नम आँखों, ढेरों आशीर्वाद और शुभकामनाओं के साथ लाडली बेटी की अपने नए जीवन की सुखद शुरुआत।',
      venues_kicker: 'विवाह एवं निवास स्थल',
      venues_title: 'स्वागत एवं पधारने का स्थान',
      garden_badge: 'शुभ विवाह स्थल • 10 मार्च',
      garden_title: 'लाज गार्डन',
      garden_subtitle: 'लाज गार्डन • विवाह स्थल',
      garden_note: 'गूगल मैप्स से लाज गार्डन का रास्ता देखने के लिए अपने फोन कैमरे से QR बारकोड स्कैन करें या नीचे दिए बटन पर क्लिक करें।',
      map_link_label: 'लोकेशन लिंक:',
      btn_open_garden_map: 'गूगल मैप्स में लाज गार्डन खोलें →',
      btn_download_qr: 'QR बारकोड डाउनलोड करें ⬇',
      qr_caption: 'लाज गार्डन लोकेशन के लिए स्कैन करें',
      agra_badge: 'कन्या पक्ष एवं विवाह नगर',
      agra_title: 'आगरा निवास',
      agra_host: 'स्वागताकांक्षी: श्री गजेन्द्र दत्त शर्मा एवं श्रीमती मंजू देवी',
      aligarh_badge: 'वर पक्ष निवास',
      aligarh_title: 'अलीगढ़ निवास',
      aligarh_host: 'स्वागताकांक्षी: श्री गिरीश शर्मा एवं श्रीमती सुनीता शर्मा',
      btn_open_map: 'गूगल मैप्स में देखें →',
      blessings_kicker: 'आशीर्वाद एवं शुभकामनाएँ',
      blessings_title: 'अपना आशीर्वाद भेजें',
      blessings_subtitle: 'नैना एवं दीपक के सुखद दांपत्य जीवन के लिए अपना स्नेह, प्रार्थनाएँ और शुभकामनाएँ लिखें।',
      label_name: 'आपका शुभ नाम',
      ph_name: 'जैसे: रमेश शर्मा एवं परिवार',
      label_guest_of: 'अतिथि पक्ष',
      opt_bride_side: 'कन्या पक्ष (नैना)',
      opt_groom_side: 'वर पक्ष (दीपक)',
      opt_both: 'दोनों परिवार',
      label_guests_count: 'मेहमानों की संख्या',
      label_events_attending: 'सम्मिलित होने वाले कार्यक्रम',
      chk_6: '6 मार्च लगन',
      chk_8: '8 मार्च हल्दी व मेहंदी',
      chk_9: '9 मार्च मंडप',
      chk_10: '10 मार्च शुभ विवाह',
      chk_11: '11 मार्च भीगी पलकें',
      label_message: 'वर-वधू के लिए आशीर्वाद संदेश',
      ph_message: 'नैना एवं दीपक को सुखमय जीवन की हार्दिक शुभकामनाएँ...',
      btn_send_blessing: 'आशीर्वाद भेजें ✨',
      board_title: 'आशीर्वाद पटल',
      footer_meta: 'लाज गार्डन • 15वीं वाहिनी पीएसी, ताजगंज, आगरा • ग्राम श्योरा, पोस्ट बेसवां, अलीगढ़',
      countdown_prefix: 'शुभ विवाह की पावन घड़ी की प्रतीक्षा (10 मार्च',
      audio_playing: 'चल रहा है',
      audio_muted: 'म्यूट',
      audio_paused: 'रुका हुआ • बजाने के लिए छुएं',
      audio_title: 'शहनाई मंगलम',
      audio_subtitle: 'राग भूपाली',
      gallery_kicker: 'शाही झलकियाँ',
      gallery_title: 'विवाह उत्सव की पावन झलक',
      gallery_subtitle: 'किसी भी कार्ड को छुएं और 3D शाही अंदाज़ में विवाह के पावन रंग देखें।',
      gal_0_tag: 'आशीर्वाद',
      gal_0_title: 'श्री राधे कृष्ण दर्शन',
      gal_0_desc: 'राधा-कृष्ण के पावन आशीर्वाद से नैना एवं दीपक का जीवन सदैव मंगलमय रहे।',
      gal_1_tag: 'वर-वधू',
      gal_1_title: 'नैना एवं दीपक — पावन मिलन',
      gal_1_desc: 'दो परिवारों का स्नेहमय संगम और जीवनभर का अटूट प्रेम बंधन।',
      gal_2_tag: '8 मार्च',
      gal_2_title: 'हल्दी एवं मेहंदी उत्सव',
      gal_2_desc: 'सुनहरी हल्दी, सुगंधित मेहंदी के रंग और मंगल गीतों से सजी सुबह।',
      gal_3_tag: '9 मार्च',
      gal_3_title: 'शाही मंडप सज्जा',
      gal_3_desc: 'दीपों की रोशनी, गेंदे के तोरण और वैदिक मंत्रों की मधुर गूँज।',
      gal_4_tag: '10 मार्च',
      gal_4_title: 'शुभ विवाह एवं सात फेरे',
      gal_4_desc: 'लाज गार्डन, ताजगंज, आगरा में पावन अग्नि के समक्ष सात वचनों का शुभ संगम।',
      gal_zoom_hint: 'बड़ा देखने के लिए बीच वाले कार्ड को छुएं ✨'
    }
  };

  function applyLanguage(lang) {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.langOpt === currentLang);
    });

    const headingEl = document.getElementById('countdown-heading');
    if (headingEl) {
      const yr = getNextMarch10().getFullYear();
      headingEl.textContent = `${dict.countdown_prefix} ${yr})`;
    }

    weddingAudio.updateUI();
    if (typeof updateGalleryCaption === 'function') {
      updateGalleryCaption();
    }
  }

  function setupLanguageToggle() {
    let saved = 'hi';
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'hi' || stored === 'en') saved = stored;
    } catch (_) {
      // Ignore storage errors
    }

    applyLanguage(saved);

    const handleToggle = () => {
      const next = currentLang === 'en' ? 'hi' : 'en';
      applyLanguage(next);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage errors
      }
    };

    ['gate-lang-btn', 'nav-lang-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', handleToggle);
    });
  }

  // =======================================================
  // EASY AUDIO CONFIG — CHANGE YOUR WEDDING SONG HERE!
  // Included files in the "audio/" folder:
  //   - 'audio/shehnai-mangalam.wav'
  //   - 'audio/sitar-milan.wav'
  //   - 'audio/baraat-dholak.wav'
  // To use any other song: drop your .mp3/.wav file into "audio/"
  // and update audioFile below (or update <audio src="..."> in index.html).
  // =======================================================
  const WEDDING_AUDIO_CONFIG = {
    audioFile: 'audio/shehnai-mangalam.wav',
    title: 'Shehnai Mangalam',
    subtitle: 'Raag Bhupali'
  };

  // -------------------------------------------------------
  // 1. INDIAN WEDDING AUDIO ENGINE (audio/ file + Synth fallback)
  // -------------------------------------------------------
  class IndianWeddingAudio {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.delayNode = null;
      this.isPlaying = false;
      this.isMuted = false;
      this.stepTimer = null;
      this.droneNodes = [];
      this.stepIndex = 0;

      this.audioEl = null;
      this.useSynthFallback = false;

      // Swaras around C4 / Sa = 261.63 Hz (fallback synth)
      this.swara = {
        Pa_low: 196.00,
        Dha_low: 220.00,
        Ni_low: 246.94,
        Sa: 261.63,
        Re: 293.66,
        Ga: 329.63,
        Ma_sharp: 369.99,
        Pa: 392.00,
        Dha: 440.00,
        Ni: 493.88,
        Sa_high: 523.25,
        Re_high: 587.33,
        Ga_high: 659.25
      };

      this.fallbackMelody = [
        ['Ga', 1.2, true], ['Re', 0.8, false], ['Sa', 1.5, true], ['Dha_low', 1.0, false],
        ['Sa', 1.0, true], ['Re', 0.8, false], ['Ga', 1.2, true], ['Pa', 1.8, true],
        ['Ga', 0.8, false], ['Pa', 0.8, false], ['Dha', 1.2, true], ['Sa_high', 2.0, true],
        ['Dha', 0.8, false], ['Pa', 1.0, false], ['Ga', 1.0, true], ['Re', 0.8, false],
        ['Sa', 2.2, true], [null, 0.8, false]
      ];
    }

    initAudioElement() {
      if (this.audioEl) return;
      const el = document.getElementById('wedding-audio-el');
      this.audioEl = el || new Audio();
      this.audioEl.loop = true;
      if (WEDDING_AUDIO_CONFIG.audioFile) {
        const currentSrc = this.audioEl.getAttribute('src');
        if (!currentSrc || currentSrc === 'audio/shehnai-mangalam.wav') {
          this.audioEl.src = WEDDING_AUDIO_CONFIG.audioFile;
        }
      }
      this.audioEl.addEventListener('error', () => {
        this.useSynthFallback = true;
      });
    }

    initContext() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.45;
      this.masterGain.connect(this.ctx.destination);

      // Warm hall echo / temple reverb feel
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.28;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.28;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1600;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(this.delayNode);
      delayFilter.connect(this.masterGain);
    }

    startDrone() {
      this.stopDrone();
      const now = this.ctx.currentTime;
      const droneFreqs = [130.81, 196.00, 261.63]; // Low Sa, Pa, Sa

      droneFreqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = idx === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.value = freq;

        filter.type = 'lowpass';
        filter.frequency.value = 520;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(idx === 2 ? 0.045 : 0.065, now + 1.5);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);

        this.droneNodes.push({ osc, gain });
      });
    }

    stopDrone() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.droneNodes.forEach(({ osc, gain }) => {
        try {
          gain.gain.setTargetAtTime(0.0001, now, 0.15);
          osc.stop(now + 0.6);
        } catch (_) {
          // Ignore already-stopped oscillators
        }
      });
      this.droneNodes = [];
    }

    playShehnaiNote(freq, durationSec) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;

      // Dual-oscillator warm reed timbre
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';

      // Gentle Indian meend (slide) into note
      osc1.frequency.setValueAtTime(freq * 0.975, now);
      osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
      osc2.frequency.setValueAtTime(freq * 0.975, now);
      osc2.frequency.exponentialRampToValueAtTime(freq, now + 0.09);

      // Vibrato LFO for expressive Shehnai feel
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = freq * 0.007;
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfoGain.connect(osc2.frequency);

      // Bandpass + lowpass shaping for nasal reed warmth without harshness
      const formant = this.ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.value = Math.min(freq * 2.2, 1900);
      formant.Q.value = 1.6;

      const warmth = this.ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 2100;

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.16, now + 0.09);
      env.gain.setValueAtTime(0.13, now + Math.max(0.12, durationSec - 0.16));
      env.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

      osc1.connect(formant);
      osc2.connect(formant);
      formant.connect(warmth);
      warmth.connect(env);

      env.connect(this.masterGain);
      env.connect(this.delayNode);

      osc1.start(now);
      osc2.start(now);
      lfo.start(now);

      osc1.stop(now + durationSec + 0.05);
      osc2.stop(now + durationSec + 0.05);
      lfo.stop(now + durationSec + 0.05);
    }

    playSantoorBell(freq) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 2, now);

      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.055, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 0.9);

      osc.connect(env);
      env.connect(this.masterGain);
      env.connect(this.delayNode);

      osc.start(now);
      osc.stop(now + 0.95);
    }

    playDholakPulse(isStrong) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(isStrong ? 130 : 195, now);
      osc.frequency.exponentialRampToValueAtTime(isStrong ? 58 : 90, now + 0.14);

      env.gain.setValueAtTime(isStrong ? 0.14 : 0.07, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    scheduleNextNote() {
      if (!this.isPlaying || !this.useSynthFallback) return;

      const [noteKey, beats, accent] = this.fallbackMelody[this.stepIndex];
      const durMs = beats * 460;

      if (noteKey && this.swara[noteKey]) {
        const freq = this.swara[noteKey];
        this.playShehnaiNote(freq, (durMs / 1000) * 0.95);
        if (accent) {
          this.playSantoorBell(freq);
          this.playDholakPulse(this.stepIndex % 2 === 0);
        }
      }

      this.stepIndex = (this.stepIndex + 1) % this.fallbackMelody.length;
      this.stepTimer = setTimeout(() => this.scheduleNextNote(), durMs);
    }

    async start() {
      this.initAudioElement();
      if (!this.useSynthFallback && this.audioEl) {
        this.audioEl.muted = this.isMuted;
        try {
          await this.audioEl.play();
          this.isPlaying = true;
          this.updateUI();
          return;
        } catch (_) {
          this.useSynthFallback = true;
        }
      }

      this.initContext();
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.startDrone();
      this.scheduleNextNote();
      this.updateUI();
    }

    stopSynth() {
      if (this.stepTimer) {
        clearTimeout(this.stepTimer);
        this.stepTimer = null;
      }
      this.stopDrone();
    }

    pause() {
      this.isPlaying = false;
      this.stopSynth();
      if (this.audioEl && !this.audioEl.paused) {
        this.audioEl.pause();
      }
      this.updateUI();
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.start();
      }
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.audioEl) {
        this.audioEl.muted = this.isMuted;
      }
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(
          this.isMuted ? 0 : 0.45,
          this.ctx.currentTime,
          0.08
        );
      }
      this.updateUI();
    }

    updateUI() {
      const player = document.getElementById('audio-player');
      const titleEl = document.getElementById('audio-title');
      const status = document.getElementById('audio-status');
      const muteBtn = document.getElementById('audio-mute-btn');
      const icon = document.getElementById('audio-icon');

      if (!player) return;
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      const displayTitle = currentLang === 'hi' ? dict.audio_title : WEDDING_AUDIO_CONFIG.title;
      const displaySub = currentLang === 'hi' ? dict.audio_subtitle : WEDDING_AUDIO_CONFIG.subtitle;

      player.classList.toggle('playing', this.isPlaying);
      if (icon) icon.textContent = this.isPlaying ? '❚❚' : '▶';
      if (titleEl) titleEl.textContent = displayTitle;
      if (status) {
        status.textContent = this.isPlaying
          ? (this.isMuted ? `${dict.audio_muted} (${displaySub})` : `${dict.audio_playing} • ${displaySub}`)
          : dict.audio_paused;
      }
      if (muteBtn) {
        muteBtn.textContent = this.isMuted ? '🔇' : '🔊';
      }
    }
  }

  const weddingAudio = new IndianWeddingAudio();

  // -------------------------------------------------------
  // 2. FLOATING MARIGOLD & ROSE PETALS + CELEBRATION BURST
  // -------------------------------------------------------
  const canvas = document.getElementById('petals-canvas');
  const ctx2d = canvas ? canvas.getContext('2d') : null;
  const petals = [];
  const petalColors = [
    'rgba(246, 239, 224, 0.78)', // Cream ivory blossom
    'rgba(245, 221, 144, 0.78)', // Champagne gold
    'rgba(212, 175, 55, 0.74)',  // Antique gold
    'rgba(243, 182, 72, 0.72)'   // Warm marigold glow
  ];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetal(burst = false) {
    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : window.innerHeight;
    return {
      x: burst ? w / 2 + (Math.random() - 0.5) * 180 : Math.random() * w,
      y: burst ? h * 0.45 + (Math.random() - 0.5) * 100 : -20 - Math.random() * h,
      vx: burst ? (Math.random() - 0.5) * 7 : (Math.random() - 0.5) * 0.8,
      vy: burst ? -Math.random() * 5 - 1 : Math.random() * 1.1 + 0.65,
      size: Math.random() * 6 + 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.05,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      burst
    };
  }

  function launchPetalBurst(count = 45) {
    for (let i = 0; i < count; i++) {
      petals.push(createPetal(true));
    }
  }

  function initPetals() {
    if (!canvas || !ctx2d) return;
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const baseCount = window.innerWidth < 640 ? 22 : 38;
    for (let i = 0; i < baseCount; i++) {
      const p = createPetal(false);
      p.y = Math.random() * canvas.height;
      petals.push(p);
    }

    function animate() {
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.35;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.burst) {
          p.vy += 0.11; // gentle gravity for burst petals
          p.vx *= 0.99;
        }

        ctx2d.save();
        ctx2d.translate(p.x, p.y);
        ctx2d.rotate(p.angle);
        ctx2d.fillStyle = p.color;
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();

        if (p.y > canvas.height + 30 || p.x < -40 || p.x > canvas.width + 40) {
          if (p.burst) {
            petals.splice(i, 1);
          } else {
            p.y = -20;
            p.x = Math.random() * canvas.width;
          }
        }
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  // -------------------------------------------------------
  // 3. ROYAL PALACE JHAROKHA — TAP THE DEEPAK LIGHT-UP GATE
  // -------------------------------------------------------
  function setupInvitationGate() {
    const gate = document.getElementById('invitation-gate');
    const lampBtn = document.getElementById('open-invitation-btn');
    const enterBtn = document.getElementById('enter-invite-btn');

    if (!gate || !lampBtn) return;

    let isLit = false;
    let isEntered = false;
    let autoEnterTimer = null;

    function enterMainInvitation() {
      if (isEntered) return;
      isEntered = true;
      clearTimeout(autoEnterTimer);

      gate.classList.add('opening');
      document.body.classList.remove('locked');
      launchPetalBurst(70);

      setTimeout(() => {
        gate.classList.add('opened');
        revealHeroImmediately();
      }, 900);
    }

    lampBtn.addEventListener('click', () => {
      if (isLit) return;
      isLit = true;

      // Stage 1: Ignite Deepak flame, light up all palace pillars/dome, reveal welcome
      gate.classList.add('lit');
      weddingAudio.start();
      launchPetalBurst(36);

      // Stage 2: Smoothly transition into full invitation after showcasing all lights
      autoEnterTimer = setTimeout(enterMainInvitation, 4200);
    });

    if (enterBtn) {
      enterBtn.addEventListener('click', enterMainInvitation);
    }
  }

  function revealHeroImmediately() {
    document.querySelectorAll('.hero-section .reveal-up').forEach((el, idx) => {
      setTimeout(() => el.classList.add('in-view'), idx * 120);
    });
  }

  // -------------------------------------------------------
  // 4. COUNTDOWN TO UPCOMING 10 MARCH
  // -------------------------------------------------------
  function getNextMarch10() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 2, 10, 19, 0, 0); // Month 2 = March, 7:00 PM
    if (now > target) {
      year += 1;
      target = new Date(year, 2, 10, 19, 0, 0);
    }
    return target;
  }

  function startCountdown() {
    const targetDate = getNextMarch10();
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');
    const headingEl = document.getElementById('countdown-heading');

    if (headingEl) {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.hi;
      headingEl.textContent = `${dict.countdown_prefix} ${targetDate.getFullYear()})`;
    }

    function update() {
      const now = new Date();
      const diff = Math.max(0, targetDate - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  // -------------------------------------------------------
  // 5. SCROLL REVEAL & NAVIGATION
  // -------------------------------------------------------
  function setupScrollReveal() {
    const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in-view'));
      return;
    }

    // Ensure horizontal mobile carousel cards are immediately visible when swiped or resized
    const revealMobileCarouselCards = () => {
      if (window.innerWidth <= 768) {
        document.querySelectorAll('#events-timeline .timeline-item').forEach((el) => {
          el.classList.add('in-view');
        });
      }
    };
    revealMobileCarouselCards();
    window.addEventListener('resize', revealMobileCarouselCards);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setupMobileExperience() {
    // 1. Mobile Bottom Dock active section tracking
    const dockItems = document.querySelectorAll('#mobile-dock .dock-item');
    const sections = ['hero', 'couple', 'events', 'venues', 'blessings']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function setActiveDock(sectionId) {
      dockItems.forEach((item) => {
        item.classList.toggle('active', item.dataset.section === sectionId);
      });
    }

    dockItems.forEach((item) => {
      item.addEventListener('click', () => {
        setActiveDock(item.dataset.section);
      });
    });

    if ('IntersectionObserver' in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveDock(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // 2. Mobile Events Date Tabs <-> Horizontal Swipe Carousel sync
    const tabsWrap = document.getElementById('mobile-event-tabs');
    const timeline = document.getElementById('events-timeline');
    if (!tabsWrap || !timeline) return;

    const tabs = Array.from(tabsWrap.querySelectorAll('.m-tab'));
    const cards = Array.from(timeline.querySelectorAll('.timeline-item'));

    function setActiveTab(idx) {
      tabs.forEach((tab, i) => tab.classList.toggle('active', i === idx));
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.dataset.index, 10);
        const card = cards[idx];
        if (!card) return;
        setActiveTab(idx);
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    });

    let scrollDebounce = null;
    timeline.addEventListener(
      'scroll',
      () => {
        if (window.innerWidth > 768) return;
        clearTimeout(scrollDebounce);
        scrollDebounce = setTimeout(() => {
          const centerX = timeline.scrollLeft + timeline.clientWidth / 2;
          let closestIdx = 0;
          let closestDist = Infinity;

          cards.forEach((card, idx) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2;
            const dist = Math.abs(cardCenter - centerX);
            if (dist < closestDist) {
              closestDist = dist;
              closestIdx = idx;
            }
          });
          setActiveTab(closestIdx);
        }, 60);
      },
      { passive: true }
    );
  }

  // -------------------------------------------------------
  // 6. SAVE THE DATE (.ICS CALENDAR DOWNLOAD)
  // -------------------------------------------------------
  function setupCalendarDownload() {
    const btn = document.getElementById('download-ics-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const year = getNextMarch10().getFullYear();
      const events = [
        {
          summary: 'Lagun Ceremony — Naina & Deepak',
          start: `${year}0306T110000`,
          end: `${year}0306T160000`,
          location: '15 Bn PAC, Tajganj, Agra',
          desc: 'Lagun ceremony of Naina Sharma and Deepak Sharma.'
        },
        {
          summary: 'Haldi & Mehendi — Naina & Deepak',
          start: `${year}0308T100000`,
          end: `${year}0308T170000`,
          location: '15 Bn PAC, Tajganj, Agra',
          desc: 'Haldi & Mehendi celebration.'
        },
        {
          summary: 'Mandap Ceremony — Naina & Deepak',
          start: `${year}0309T110000`,
          end: `${year}0309T180000`,
          location: '15 Bn PAC, Tajganj, Agra',
          desc: 'Sacred Mandap Poojan ceremony.'
        },
        {
          summary: 'Shubh Vivah (Wedding) — Naina Sharma & Deepak Sharma',
          start: `${year}0310T180000`,
          end: `${year}0311T020000`,
          location: 'Laaj Garden (https://share.google/5sEbpS3nL5nE9DMcY)',
          desc: 'Wedding ceremony of Naina Sharma (D/o Shri Gajendra Dutt Sharma & Smt. Manju Devi) and Deepak Sharma (S/o Shri Grish Sharma & Shrimati Sunita Sharma) at Laaj Garden.'
        },
        {
          summary: 'Bhegi Palake (Vidaai) — Naina & Deepak',
          start: `${year}0311T080000`,
          end: `${year}0311T110000`,
          location: '15 Bn PAC, Tajganj, Agra',
          desc: 'Bhegi Palake / Vidaai ceremony.'
        }
      ];

      const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//NainaAndDeepakWedding//EN'
      ];

      events.forEach((ev, i) => {
        lines.push(
          'BEGIN:VEVENT',
          `UID:naina-deepak-${year}-${i}@wedding`,
          `DTSTART:${ev.start}`,
          `DTEND:${ev.end}`,
          `SUMMARY:${ev.summary}`,
          `LOCATION:${ev.location}`,
          `DESCRIPTION:${ev.desc}`,
          'END:VEVENT'
        );
      });

      lines.push('END:VCALENDAR');

      const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Naina-Deepak-Wedding-${year}.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // -------------------------------------------------------
  // 7. WALL OF BLESSINGS
  // -------------------------------------------------------
  const STORAGE_KEY = 'naina_deepak_blessings_v1';

  const defaultBlessings = [
    {
      name: 'Sharma Parivaar (Agra & Aligarh)',
      side: 'Both Families',
      guests: 10,
      events: ['6 Mar Lagun', '8 Mar Haldi & Mehendi', '9 Mar Mandap', '10 Mar Wedding', '11 Mar Bhegi Palake'],
      message: 'May Lord Ganesha shower eternal love, harmony, and prosperity upon Naina & Deepak.'
    }
  ];

  function loadBlessings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultBlessings;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : defaultBlessings;
    } catch (_) {
      return defaultBlessings;
    }
  }

  function renderBlessings() {
    const list = document.getElementById('blessings-list');
    if (!list) return;

    const items = loadBlessings();
    list.innerHTML = '';

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'blessing-item';

      const head = document.createElement('div');
      head.className = 'blessing-head';

      const author = document.createElement('span');
      author.className = 'blessing-author';
      author.textContent = item.name;

      const side = document.createElement('span');
      side.className = 'blessing-side';
      const guestCount = Number(item.guests) || 1;
      side.textContent = `${item.side} • ${guestCount} Guest${guestCount > 1 ? 's' : ''}`;

      head.appendChild(author);
      head.appendChild(side);

      const msg = document.createElement('p');
      msg.className = 'blessing-msg';
      msg.textContent = item.message;

      const ev = document.createElement('p');
      ev.className = 'blessing-events';
      const evList = Array.isArray(item.events) ? item.events : [];
      ev.textContent = evList.length ? `Attending: ${evList.join(', ')}` : 'Sending warm blessings from afar';

      card.appendChild(head);
      card.appendChild(msg);
      card.appendChild(ev);
      list.appendChild(card);
    });
  }

  function setupBlessingsForm() {
    const form = document.getElementById('blessing-form');
    const feedback = document.getElementById('blessing-feedback');
    if (!form) return;

    renderBlessings();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('guest-name');
      const sideSelect = document.getElementById('guest-side');
      const countInput = document.getElementById('guest-count');
      const msgInput = document.getElementById('guest-blessing');

      const name = nameInput.value.trim();
      if (!name) return;

      const selectedEvents = Array.from(
        form.querySelectorAll('input[type="checkbox"]:checked')
      ).map((cb) => cb.value);

      const message =
        msgInput.value.trim() ||
        'Heartfelt congratulations and endless blessings to Naina & Deepak!';

      const entry = {
        name,
        side: sideSelect.value,
        guests: Math.max(1, parseInt(countInput.value, 10) || 1),
        events: selectedEvents,
        message
      };

      const existing = loadBlessings();
      existing.unshift(entry);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 30)));
      } catch (_) {
        // Ignore storage quota errors
      }

      renderBlessings();
      launchPetalBurst(48);
      form.reset();
      const weddingCheckbox = form.querySelector('input[value="10 Mar Wedding"]');
      if (weddingCheckbox) weddingCheckbox.checked = true;

      if (feedback) {
        feedback.textContent =
          currentLang === 'hi'
            ? `धन्यवाद, ${name}! आपका आशीर्वाद सफलतापूर्वक जोड़ दिया गया है।`
            : `Dhanyavaad, ${name}! Your blessings have been added.`;
      }
    });
  }

  // -------------------------------------------------------
  // 8. GARDEN LOCATION QR BARCODE (ISO 18004 Version 3-M)
  //    Encodes: https://share.google/5sEbpS3nL5nE9DMcY
  // -------------------------------------------------------
  function setupGardenQR() {
    const canvasEl = document.getElementById('garden-qr-canvas');
    const downloadBtn = document.getElementById('download-qr-btn');
    if (!canvasEl) return;

    const qrRows = [
      '11111110010010001001101111111',
      '10000010000011011110101000001',
      '10111010110010111000101011101',
      '10111010101100100000101011101',
      '10111010100011111011001011101',
      '10000010110000010000101000001',
      '11111110101010101010101111111',
      '00000000101100111001100000000',
      '10111110010110010101001111100',
      '00011000111101011011011110001',
      '00001011000001111110100000000',
      '01011000000101010010100011010',
      '11110010011100101100010101100',
      '11101101101010000001111110001',
      '00110011010010011010001111100',
      '00100101001000111010111010010',
      '01101011111110010001000001100',
      '10110000101011111001111110101',
      '10001111011011110110100010100',
      '10110001111011001001101000010',
      '10010111001000100110111110111',
      '00000000101100001000100011111',
      '11111110011000011111101011100',
      '10000010100000111001100010011',
      '10111010110100011100111110100',
      '10111010111111100111100001111',
      '10111010110011010101111111110',
      '10000010011101011010101101010',
      '11111110110110000001001011100'
    ];

    const size = qrRows.length;
    const quiet = 2;
    const totalModules = size + quiet * 2; // 33 modules
    const scale = 8; // 33 * 8 = 264px crisp output
    canvasEl.width = totalModules * scale;
    canvasEl.height = totalModules * scale;

    const c = canvasEl.getContext('2d');
    if (!c) return;

    // Pure white quiet-zone background for instant camera scanning
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, canvasEl.width, canvasEl.height);

    // Royal ruby-maroon modules matching Sheesh Mahal palace theme
    c.fillStyle = '#3b121b';
    for (let r = 0; r < size; r++) {
      const row = qrRows[r];
      for (let col = 0; col < size; col++) {
        if (row[col] === '1') {
          c.fillRect((col + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = 440;
        exportCanvas.height = 540;
        const ec = exportCanvas.getContext('2d');
        if (!ec) return;

        ec.fillStyle = '#faf3e6';
        ec.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

        ec.strokeStyle = '#c99b35';
        ec.lineWidth = 6;
        ec.strokeRect(14, 14, exportCanvas.width - 28, exportCanvas.height - 28);

        ec.fillStyle = '#3b121b';
        ec.textAlign = 'center';
        ec.font = 'bold 22px Georgia, serif';
        ec.fillText('Naina & Deepak • 10 March', 220, 56);

        ec.fillStyle = '#8b6318';
        ec.font = '600 15px sans-serif';
        ec.fillText('LAAJ GARDEN • WEDDING VENUE', 220, 84);

        ec.drawImage(canvasEl, 68, 108, 304, 304);

        ec.fillStyle = '#3b121b';
        ec.font = '600 14px sans-serif';
        ec.fillText('Scan QR Code for Laaj Garden Map', 220, 448);

        ec.fillStyle = '#6f4b4b';
        ec.font = '12px monospace';
        ec.fillText('https://share.google/5sEbpS3nL5nE9DMcY', 220, 476);

        const link = document.createElement('a');
        link.href = exportCanvas.toDataURL('image/png');
        link.download = 'Laaj-Garden-Wedding-QR.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }
  }

  // -------------------------------------------------------
  // 9. INTERACTIVE 3D COVERFLOW WEDDING GALLERY & LIGHTBOX
  // -------------------------------------------------------
  let updateGalleryCaption = null;

  function setupRoyalGallery() {
    const stage = document.getElementById('coverflow-stage');
    const ambientBg = document.getElementById('gallery-ambient-bg');
    const prevBtn = document.getElementById('cf-prev');
    const nextBtn = document.getElementById('cf-next');
    const dotsWrap = document.getElementById('cf-dots');
    const titleEl = document.getElementById('cf-active-title');
    const descEl = document.getElementById('cf-active-desc');

    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCap = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    if (!stage) return;
    const cards = Array.from(stage.querySelectorAll('.cf-card'));
    const total = cards.length;
    let activeIdx = 0;
    let autoTimer = null;

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      cards.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'cf-dot';
        dot.setAttribute('aria-label', `Slide ${idx + 1}`);
        dot.addEventListener('click', () => {
          goTo(idx);
          resetAuto();
        });
        dotsWrap.appendChild(dot);
      });
    }

    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.cf-dot')) : [];

    updateGalleryCaption = () => {
      const card = cards[activeIdx];
      if (!card) return;
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.hi;
      const tKey = card.dataset.i18nTitle;
      const dKey = card.dataset.i18nDesc;
      if (titleEl && tKey) titleEl.textContent = dict[tKey] || '';
      if (descEl && dKey) descEl.textContent = dict[dKey] || '';
    };

    function render() {
      cards.forEach((card, idx) => {
        let diff = idx - activeIdx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        card.dataset.pos = String(diff);
      });

      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeIdx);
      });

      const activeImg = cards[activeIdx]?.querySelector('img');
      if (ambientBg && activeImg) {
        ambientBg.style.backgroundImage = `url('${activeImg.getAttribute('src')}')`;
      }

      updateGalleryCaption();
    }

    function goTo(idx) {
      activeIdx = ((idx % total) + total) % total;
      render();
    }

    function openLightbox(idx) {
      if (!lightbox || !lightboxImg) return;
      const card = cards[idx];
      const img = card?.querySelector('img');
      if (!img) return;

      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.hi;
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.alt;
      if (lightboxCap) {
        const t = dict[card.dataset.i18nTitle] || '';
        const d = dict[card.dataset.i18nDesc] || '';
        lightboxCap.textContent = d ? `${t} — ${d}` : t;
      }
      lightbox.hidden = false;
      clearInterval(autoTimer);
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      resetAuto();
    }

    cards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (idx === activeIdx) {
          openLightbox(idx);
        } else {
          goTo(idx);
          resetAuto();
        }
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(activeIdx - 1);
        resetAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(activeIdx + 1);
        resetAuto();
      });
    }

    // Touch swipe support on mobile
    let touchStartX = 0;
    stage.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
          goTo(dx < 0 ? activeIdx + 1 : activeIdx - 1);
          resetAuto();
        }
      },
      { passive: true }
    );

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
        closeLightbox();
      }
    });

    function resetAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (!lightbox || lightbox.hidden) {
          goTo(activeIdx + 1);
        }
      }, 4600);
    }

    stage.addEventListener('mouseenter', () => clearInterval(autoTimer));
    stage.addEventListener('mouseleave', resetAuto);

    render();
    resetAuto();
  }

  // -------------------------------------------------------
  // 10. AUDIO CONTROLS BINDING
  // -------------------------------------------------------
  function setupAudioControls() {
    const toggleBtn = document.getElementById('audio-toggle-btn');
    const muteBtn = document.getElementById('audio-mute-btn');

    weddingAudio.initAudioElement();
    weddingAudio.updateUI();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => weddingAudio.toggle());
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', () => weddingAudio.toggleMute());
    }
  }

  // Initialize everything
  document.addEventListener('DOMContentLoaded', () => {
    initPetals();
    setupInvitationGate();
    startCountdown();
    setupScrollReveal();
    setupMobileExperience();
    setupCalendarDownload();
    setupBlessingsForm();
    setupGardenQR();
    setupRoyalGallery();
    setupAudioControls();
    setupLanguageToggle();
  });
})();
