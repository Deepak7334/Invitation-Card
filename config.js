// ============================================================
// ROYAL BIHAR (ROHTAS) WEDDING INVITATION CONFIGURATION
// Edit the values below to customize names, families, & dates.
// ============================================================

const INVITATION_CONFIG = {
  // Opening Header (No religious / God names)
  invocationText: "॥ शुभ विवाह • सस्नेह निमंत्रण ॥",
  cardTitle: "शुभ विवाह",
  monogram: "A & A",

  // Couple & Family Lineage (Rohtas, Bihar)
  familyInviteTitle: "Singh & Prasad Family",
  familyInviteSubtitle: "Heartily Invites You",
  groomName: "Aarav",
  groomFullInfo: "सुपुत्र: श्रीमती मीरा देवी एवं श्री महेन्द्र सिंह\n(सासाराम, रोहतास, बिहार)",
  groomPhotoUrl: "", // e.g. "photos/groom.jpg"
  brideName: "Ananya",
  brideFullInfo: "सुपुत्री: श्रीमती सुनीता देवी एवं श्री राजेश्वर प्रसाद\n(डेहरी-ऑन-सोन, रोहतास, बिहार)",
  bridePhotoUrl: "", // e.g. "photos/bride.jpg"
  couplePhotoUrl: "", // e.g. "photos/couple.jpg"

  // Hero Text (Professional Hinglish + Hindi)
  heroKicker: "TOGETHER WITH OUR FAMILIES • सपरिवार आमंत्रण",
  heroSubtitle:
    "बड़ों के आशीर्वाद और अपनों के प्यार के साथ, हम आपको इस पावन और खुशियों भरे विवाह समारोह में सपरिवार पधारने का सादर निमंत्रण देते हैं।",
  heroDateTeaser: "14 DECEMBER 2026 • SASARAM, ROHTAS (BIHAR)",

  // Story / Welcome Section
  welcomeTitle: "Dil Se Aamantran",
  welcomeMessage:
    "शादी सिर्फ दो लोगों का नहीं, बल्कि दो परिवारों और अनगिनत खुशियों का मिलन है। आपकी मौजूदगी और शुभकामनाएं हमारे इस खास दिन को और भी यादगार बना देंगी। कृपया सपरिवार ज़रूर पधारें।",
  familiesLine: "निवेदक: सिंह एवं प्रसाद परिवार • रोहतास",

  // Kids' Special Invite (बाल मनुहार - Classic Bihar Touch)
  baalManuharTitle: "बाल मनुहार • Kids' Special Invite",
  baalManuharText:
    "\"हमारी दीदी और भैया की शादी में जलूल-जलूल आइएगा, हमें आपका इंतज़ार रहेगा!\" — गोलू, पीहू, आरव एवं समस्त नन्हे मुन्ने",

  // Scratch to Reveal
  scratchTitle: "Scratch to Reveal!",
  scratchHint: "Gently scratch the golden heart to see our Wedding Date & Venue",
  unionBadgeLabel: "SHUBH VIVAH • शुभ तिथि",
  weddingDateDisplay: "14 • 12 • 2026",
  weddingDayTime: "Monday • Baraat 7:00 PM",
  weddingCity: "Sasaram, Rohtas, Bihar",

  // Calendar Event (.ics) Details
  calendarEvent: {
    title: "Shubh Vivah: Aarav & Ananya",
    description: "Cordial invitation to the wedding celebration of Aarav & Ananya in Sasaram, Rohtas, Bihar.",
    location: "Royal Heritage Lawn, GT Road, Sasaram, Rohtas, Bihar 821115",
    startISO: "20261214T190000",
    endISO: "20261214T235900",
  },

  // Optional custom MP3 path (leave "" for gentle chime melody)
  musicUrl: "",

  // Countdown Target
  countdownTargetISO: "2026-12-14T19:00:00+05:30",

  // Wedding Ceremonies (Rohtas, Bihar Style — Hinglish + Hindi)
  events: [
    {
      name: "तिलक एवं हल्दी (Tilak & Haldi)",
      date: "Saturday, Dec 12, 2026",
      time: "11:00 AM Onwards",
      venue: "Niwas Sthan, Fazalganj, Sasaram",
      attire: "Yellow & Festive Traditional",
    },
    {
      name: "मटकोर एवं संगीत (Matkor & Sangeet Night)",
      date: "Sunday, Dec 13, 2026",
      time: "6:30 PM Onwards",
      venue: "Royal Courtyard, Sasaram, Rohtas",
      attire: "Ethnic Glam / Lehenga & Kurta",
    },
    {
      name: "बारात स्वागत एवं शुभ विवाह (Wedding)",
      date: "Monday, Dec 14, 2026",
      time: "Baraat 7:00 PM • Jaimala 9:00 PM",
      venue: "Royal Heritage Lawn, GT Road, Sasaram",
      attire: "Royal Sherwani / Banarasi Saree",
    },
    {
      name: "प्रीतिभोज (Grand Reception)",
      date: "Tuesday, Dec 15, 2026",
      time: "7:30 PM Onwards",
      venue: "Sher-e-Bihar Banquet, Dehri-on-Sone, Rohtas",
      attire: "Formal / Indo-Western",
    },
  ],

  // 3D Photo Gallery (Replace src with your own photo paths like "photos/1.jpg")
  galleryYear: "2026",
  galleryTitle: "Yaadon Ki Jhalak • Photo Gallery",
  galleryPhotos: [
    { caption: "Engagement • सगाई की शाम", theme: "crimson", src: "" },
    { caption: "Haldi • हल्दी की मस्ती", theme: "marigold", src: "" },
    { caption: "Mehndi • मेहंदी के रंग", theme: "emerald", src: "" },
    { caption: "Sangeet • संगीत और डांस", theme: "royal", src: "" },
    { caption: "Jaimala • वरमाला", theme: "gold", src: "" },
    { caption: "Shubh Vivah • खुशियों का सफर", theme: "maroon", src: "" },
  ],

  // Venue & Map (Rohtas, Bihar)
  venue: {
    name: "Royal Heritage Lawn & Banquet",
    address: "GT Road, Near Fazalganj, Sasaram, Rohtas, Bihar 821115",
    mapUrl: "https://maps.google.com/?q=Sasaram,Rohtas,Bihar",
    embedQuery: "Sasaram, Rohtas, Bihar 821115",
  },

  // Darshanabhilashi Footer
  darshanabhilashi: "दर्शनाभिलाषी: समस्त सिंह एवं प्रसाद परिवार, रिश्तेदार एवं प्रिय मित्रगण (रोहतास, बिहार)",
};
