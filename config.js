// ============================================================
// ROYAL BIHAR / UP WEDDING INVITATION CONFIGURATION
// Edit the values below to customize names, families, & dates.
// ============================================================

const INVITATION_CONFIG = {
  // Auspicious Header
  invocationText: "॥ श्री गणेशाय नमः ॥",
  cardTitle: "शुभ विवाह",
  monogram: "A & A",

  // Couple & Family Lineage (Bihar / UP Style)
  groomName: "Aarav",
  groomFullInfo: "सुपुत्र: श्रीमती मीरा देवी एवं श्री महेन्द्र सिंह\n(पटना, बिहार)",
  groomPhotoUrl: "", // e.g. "photos/groom.jpg" (leave "" for royal illustrated portrait)
  brideName: "Ananya",
  brideFullInfo: "सुपुत्री: श्रीमती सुनीता देवी एवं श्री राजेश्वर प्रसाद\n(वाराणसी, उत्तर प्रदेश)",
  bridePhotoUrl: "", // e.g. "photos/bride.jpg" (leave "" for royal illustrated portrait)

  // Hero Text
  heroKicker: "सस्नेह निमंत्रण • SHUBH VIVAH",
  heroSubtitle:
    "With the heavenly blessings of Maa Vindhyavasini & elders, we cordially invite you to grace the auspicious wedding ceremony of",
  heroDateTeaser: "14 DECEMBER 2026 • PATNA, BIHAR",

  // Story / Welcome Section
  welcomeTitle: "Mangal Parinay",
  welcomeMessage:
    "मांगलिक अवसर पर आपकी स्नेहमयी उपस्थिति एवं आशीर्वाद हमारे परिवार के लिए परम सौभाग्य का विषय होगा। कृपया सपरिवार पधारकर नवदम्पति को शुभाशीष प्रदान करें।",
  familiesLine: "निवेदक: सिंह एवं प्रसाद परिवार",

  // Cute Kids' Invite (बाल मनुहार - Classic Bihar / UP Touch)
  baalManuharTitle: "बाल मनुहार",
  baalManuharText:
    "\"मेरी बुआ और भैया की शादी में जलूल-जलूल आइएगा!\" — गोलू, पीहू, आरव एवं समस्त नन्हे मुन्ने",

  // Scratch to Reveal
  scratchTitle: "Scratch to Reveal!",
  scratchHint: "Gently scratch the golden heart to uncover the Shubh Muhurat",
  unionBadgeLabel: "शुभ विवाह • MUHURAT",
  weddingDateDisplay: "14 • 12 • 2026",
  weddingDayTime: "Monday • Baraat 7:00 PM",
  weddingCity: "Maurya Banquet & Lawns, Patna",

  // Calendar Event (.ics) Details
  calendarEvent: {
    title: "Shubh Vivah: Aarav & Ananya",
    description: "Cordial invitation to the auspicious wedding of Aarav & Ananya.",
    location: "Hotel Maurya & Royal Lawns, Fraser Road, Patna, Bihar",
    startISO: "20261214T190000",
    endISO: "20261214T235900",
  },

  // Optional custom MP3 path (e.g. "shehnai.mp3"; leave "" for gentle chime)
  musicUrl: "",

  // Countdown Target
  countdownTargetISO: "2026-12-14T19:00:00+05:30",

  // Authentic Bihar / UP Wedding Ceremonies (मांगलिक कार्यक्रम)
  events: [
    {
      name: "तिलक एवं हल्दी (Tilak & Haldi)",
      date: "Saturday, Dec 12, 2026",
      time: "11:00 AM Onwards",
      venue: "Niwas Sthan, Boring Road, Patna",
      attire: "Yellow & Marigold Traditional",
    },
    {
      name: "मटकोर एवं संगीत (Matkor & Sangeet)",
      date: "Sunday, Dec 13, 2026",
      time: "6:30 PM Onwards",
      venue: "Royal Courtyard, Patna",
      attire: "Festive Ethnic / Lehenga & Kurta",
    },
    {
      name: "शुभ विवाह (Baraat & Paani Grahan)",
      date: "Monday, Dec 14, 2026",
      time: "Baraat 7:00 PM • Phere 10:30 PM",
      venue: "Hotel Maurya & Royal Lawns, Patna",
      attire: "Royal Banarasi / Sherwani",
    },
    {
      name: "प्रीतिभोज (Grand Reception)",
      date: "Tuesday, Dec 15, 2026",
      time: "7:30 PM Onwards",
      venue: "Ganga Heritage Lawn, Patna",
      attire: "Traditional & Indo-Western",
    },
  ],

  // Venue & Map
  venue: {
    name: "Hotel Maurya & Royal Lawns",
    address: "South Gandhi Maidan, Fraser Road, Patna, Bihar 800001",
    mapUrl: "https://maps.google.com/?q=Hotel+Maurya+Patna+Bihar",
    embedQuery: "Hotel Maurya, Fraser Road, Patna, Bihar",
  },

  // Darshanabhilashi Footer
  darshanabhilashi: "दर्शनाभिलाषी: समस्त सिंह एवं प्रसाद परिवार, सगे-संबंधी एवं मित्रगण",

  // 3D Photo Gallery (Replace src with your own photo paths like "photos/1.jpg")
  galleryYear: "2026",
  galleryTitle: "Photo Gallery",
  galleryPhotos: [
    { caption: "Engagement • सगाई", theme: "crimson", src: "" },
    { caption: "Haldi • हल्दी की रस्म", theme: "marigold", src: "" },
    { caption: "Mehndi • मेहंदी", theme: "emerald", src: "" },
    { caption: "Sangeet • संगीत संध्या", theme: "royal", src: "" },
    { caption: "Jaimala • जयमाला", theme: "gold", src: "" },
    { caption: "Shubh Vivah • शुभ विवाह", theme: "maroon", src: "" },
  ],
};
