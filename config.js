// ============================================================
//  ✨ NEW YEAR 2027 SURPRISE FOR SANDHYA (SAN) ✨
// ============================================================

const GIFT_CONFIG = {
  // Her name & cute nickname
  herFullName: "Sandhya",
  herName: "San",

  // Your sign-off at the bottom of the letter
  yourName: "Meet 💕",

  // The day your story started
  anniversaryDate: "2026-09-06",

  // Exact unlock time: January 1, 2027 at 12:00:00 AM (local time)
  unlockDate: "2027-01-01T00:00:00",
  newYear: "2027",

  // Cute teaser lines shown on the lock screen before midnight
  lockTeasers: [
    "Shhh San... no peeking before 12:00 AM! 🤫🎀",
    "Counting every second until 2027 with you, Sandhya 💕",
    "Pink skies, lilies, and a little love letter waiting inside 💌",
    "Grab a Mogu Mogu & wait for midnight, cutu 🧃✨",
    "Best things are worth waiting for, San 🌙"
  ],

  // Hero subtitle after unlocking
  heroSubtitle:
    "Ever since 6th September 2026, you've painted my whole world in the prettiest shade of pink. Here's to stepping into 2027 with you, my favorite person.",

  // Waiting / Lock screen song (before 12:00 AM)
  waitingSong: {
    title: "Cigarettes out the Window",
    artist: "TV Girl",
    src: "audio/waiting-song.mp3"
  },

  // Unlocked page song (at & after 12:00 AM)
  song: {
    title: "20191009 I Like Her",
    artist: "Mac DeMarco",
    src: "audio/i-like-her.mp3",
    note: "Your favorite song — playing just for you, San 🎧🎀"
  },

  // Little scrapbook stickers of her favorite things
  favoriteStickers: [
    "🎀 Pink Everything",
    "🌸 Fresh Lilies",
    "🎨 Art & Craft",
    "🍜 Wai Wai & Noodles",
    "🧃 Mogu Mogu",
    "🎸 Mac DeMarco"
  ],

  // Your Love Letter for Sandhya (San)
  letter: {
    date: "January 1, 2027 — 12:00 AM",
    salutation: "My Dearest San,",
    paragraphs: [
      "Happy New Year, Sandhya! As the clock finally strikes twelve and 2027 begins, I wanted the very first thing you open this year to be a reminder of how much you mean to me.",
      "Ever since 6th September 2026, life has felt warmer, softer, and honestly just a whole lot pinker. You have this magical, art-and-craft kind of way of turning the simplest days into my favorite memories — like everything you touch becomes prettier just because it's yours.",
      "I adore every little thing that makes you, YOU — the way your eyes light up over fresh lilies, your love for noodles and late-night Wai Wai, a cold bottle of Mogu Mogu in your hand, and the cozy vibe of Mac DeMarco playing in the background.",
      "Every time \"20191009 I Like Her\" comes on, I can't help smiling like an idiot — except \"I like her\" isn't even close to enough for what I feel for you. I adore you, San. I love your laugh, your creativity, your cuteness, and the peace I feel whenever I'm with you.",
      "Thank you for making the last months of 2026 the best chapter of my year. I can't wait for all the noodle dates, Mogu Mogu runs, art & craft sessions, fresh lilies, and a thousand more memories with you in 2027."
    ],
    closing: "Always & completely yours,",
    ps: "P.S. Scroll down to see my favorite little gallery of you — photos & videos that make my heart melt every single time 📸🎬💕"
  },

  // All 9 Photos + 5 Videos of San!
  media: [
    {
      type: "image",
      src: "photos/san-1.jpeg",
      caption: "My favorite smile in the entire world 🎀",
      tag: "Always radiant"
    },
    {
      type: "video",
      src: "photos/san-video-1.mp4",
      caption: "Could replay this little clip forever 🎬💕",
      tag: "Video memory"
    },
    {
      type: "image",
      src: "photos/san-2.jpeg",
      caption: "How are you even this cute, San?? 🥺🌸",
      tag: "Cutest ever"
    },
    {
      type: "image",
      src: "photos/san-3.jpeg",
      caption: "Prettier than a whole bouquet of lilies 🤍",
      tag: "My lily"
    },
    {
      type: "video",
      src: "photos/san-video-2.mp4",
      caption: "My favorite person in motion ✨",
      tag: "Video memory"
    },
    {
      type: "image",
      src: "photos/san-4.jpeg",
      caption: "Main character energy, always 🎀✨",
      tag: "Pink vibes"
    },
    {
      type: "image",
      src: "photos/san-5.jpeg",
      caption: "One of my all-time favorite pictures of you 💕",
      tag: "Core memory"
    },
    {
      type: "video",
      src: "photos/san-video-3.mp4",
      caption: "Instant mood booster every single time 💗",
      tag: "Video memory"
    },
    {
      type: "image",
      src: "photos/san-6.jpeg",
      caption: "Mac DeMarco should write a whole album about you 🎸",
      tag: "I like her"
    },
    {
      type: "image",
      src: "photos/san-7.jpeg",
      caption: "Softest heart & prettiest soul 🌸",
      tag: "My San"
    },
    {
      type: "video",
      src: "photos/san-video-4.mp4",
      caption: "Certified cutest human alive 🥹🎀",
      tag: "Video memory"
    },
    {
      type: "image",
      src: "photos/san-8.jpeg",
      caption: "Saving this one in my heart forever 💌",
      tag: "Since 6 Sep"
    },
    {
      type: "video",
      src: "photos/san-video-5.mp4",
      caption: "Here's to a million more moments in 2027 🎆",
      tag: "Video memory"
    },
    {
      type: "image",
      src: "photos/san-9.jpeg",
      caption: "My favorite view, today and all of 2027 🥂💕",
      tag: "Happy 2027"
    }
  ],

  // Little tap-to-flip cards ("My 2027 Promises for San")
  loveNotes: [
    {
      frontEmoji: "🌸",
      frontTitle: "For My Lily",
      backText: "I promise to surprise you with fresh lilies just because — no special occasion needed, only because you deserve them."
    },
    {
      frontEmoji: "🍜",
      frontTitle: "Snack Dates",
      backText: "Unlimited Wai Wai, hot noodles, and cold Mogu Mogu runs together in 2027 — my treat, always!"
    },
    {
      frontEmoji: "🎨",
      frontTitle: "Art & Craft",
      backText: "I love your creative heart, San. I'll always be your #1 fan for every little craft and masterpiece you make."
    },
    {
      frontEmoji: "🎸",
      frontTitle: "Our Song",
      backText: "\"20191009 I Like Her\" — except I don't just like you, Sandhya. I'm completely, hopelessly crazy about you."
    }
  ]
};
