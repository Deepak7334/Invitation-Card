// ============================================================
// WEDDING INVITATION CONFIGURATION
// Edit the values below to customize names, dates, and details.
// ============================================================

const INVITATION_CONFIG = {
  // Couple Details
  brideName: "Meera",
  groomName: "Aarav",
  monogram: "A & M",

  // Hero Text
  heroKicker: "TOGETHER WITH THEIR FAMILIES",
  heroSubtitle: "Request the honour of your presence at the celebration of their marriage",
  heroDateTeaser: "DECEMBER 14, 2026 • UDAIPUR",

  // Story / Welcome Section (Step 2)
  welcomeTitle: "With Joyful Hearts",
  welcomeMessage:
    "Two souls, one journey. Surrounded by the love of our families and closest friends, we are beginning our forever. We would be truly honoured to have you bless us with your presence.",
  familiesLine: "Sharma & Kapoor Families",

  // Scratch to Reveal (Step 2)
  scratchTitle: "Scratch to Reveal!",
  scratchHint: "Gently scratch the heart to uncover our wedding date",
  unionBadgeLabel: "OUR AUSPICIOUS UNION",
  weddingDateDisplay: "14 • 12 • 2026",
  weddingDayTime: "Monday, 7:00 PM Onwards",
  weddingCity: "The Oberoi Udaivilas, Udaipur",

  // Calendar Event (.ics) Details
  calendarEvent: {
    title: "Aarav & Meera's Wedding",
    description: "Join us in celebrating the wedding of Aarav & Meera!",
    location: "The Oberoi Udaivilas, Udaipur, Rajasthan",
    startISO: "20261214T190000",
    endISO: "20261214T233000",
  },

  // Optional custom MP3 path (leave empty "" to use built-in gentle chime melody)
  musicUrl: "",

  // Countdown Target (Step 3)
  countdownTargetISO: "2026-12-14T19:00:00+05:30",

  // Wedding Events / Itinerary (Step 3)
  events: [
    {
      name: "Mehndi & Haldi",
      date: "Sunday, Dec 13, 2026",
      time: "11:00 AM – 3:30 PM",
      venue: "Courtyard Lawns",
      attire: "Floral & Pastels",
    },
    {
      name: "Sangeet Night",
      date: "Sunday, Dec 13, 2026",
      time: "7:30 PM Onwards",
      venue: "Darbar Hall",
      attire: "Indo-Western Glam",
    },
    {
      name: "The Wedding",
      date: "Monday, Dec 14, 2026",
      time: "7:00 PM Onwards",
      venue: "Lakeside Mandap",
      attire: "Traditional Festive",
    },
    {
      name: "Grand Reception",
      date: "Tuesday, Dec 15, 2026",
      time: "8:00 PM Onwards",
      venue: "Crystal Ballroom",
      attire: "Black Tie / Ethnic",
    },
  ],

  // Venue & Map (Step 3)
  venue: {
    name: "The Oberoi Udaivilas",
    address: "Haridasji Ki Magri, Mulla Talai, Udaipur, Rajasthan 313001",
    mapUrl: "https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur",
  },
};
