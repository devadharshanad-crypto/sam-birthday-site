/**
 * =====================================================================
 * DEN'S BIRTHDAY CONFIGURATION & CONTENT FILE
 * =====================================================================
 * You can easily customize any text, photos, friend messages, or Den's
 * face avatar in this single file.
 */

export interface BirthdayPhoto {
  id: string;
  placeholderName: string; // 'IMG 1', 'IMG 2', 'IMG 3'
  url: string;
  caption: string;
  date: string;
  location: string;
  rotation: number; // Subtle scrapbook tilt in degrees
  tapeColor: string;
  note: string;
}

export interface FriendMessage {
  id: string;
  senderName: string;
  relationship: string;
  previewHint: string;
  message: string;
  envelopeColor: {
    bg: string;
    border: string;
    accent: string;
    flap: string;
    seal: string;
    sealIcon: string;
  };
  signature: string;
  date: string;
}

export interface BirthdayData {
  recipient: {
    name: string;
    title: string;
    heroSubtitle: string;
    personalTagline: string;
    avatarUrl: string; // Used for Flappy Bird character & avatar badges
    portraitUrl: string;
  };
  giftScreen: {
    tagTo: string;
    tagFrom: string;
    introHint: string;
    headline: string;
    buttonText: string;
    maxCuts: number;
    cutPrompts: string[];
  };
  gallery: {
    heading: string;
    subheading: string;
    photos: BirthdayPhoto[];
  };
  messagesSection: {
    heading: string;
    subheading: string;
    friends: FriendMessage[];
  };
  gameSection: {
    heading: string;
    subheading: string;
    birdName: string;
    gameOverTitle: string;
    gameOverSubtitle: string;
    scoreTiers: {
      min: number;
      max: number;
      message: string;
      emoji: string;
    }[];
  };
}

export const BIRTHDAY_DATA: BirthdayData = {
  recipient: {
    name: "Den",
    title: "HAPPY BIRTHDAY, DEN! 🎂",
    heroSubtitle:
      "Today is all about you. A little collection of memories, love, and surprises from everyone who makes your life special.",
    personalTagline: "The one and only legend, joy-spreader, and master of unforgettable moments.",
    // Den's face used for the Flappy Bird game character & avatar badges!
    avatarUrl: "/den.jpg",
    portraitUrl: "/den.jpg",
  },

  giftScreen: {
    tagTo: "To: Den",
    tagFrom: "With endless love from your favorite humans ❤️",
    introHint: "A little surprise has been waiting for you...",
    headline: "Ready to unwrap your birthday surprise?",
    buttonText: "Let's unwrap! ✨",
    maxCuts: 2,
    cutPrompts: [
      "Cut 1/2: Snip the golden ribbon...",
      "Cut 2/2: Final slice! Stand back for the big reveal! 🎁",
    ],
  },

  gallery: {
    heading: "Three Little Moments, One Special Person ❤️",
    subheading: "A snapshot of joy, laughter, and everything that makes you extraordinary.",
    photos: [
      {
        id: "img-1",
        placeholderName: "IMG 1",
        url: "/den.jpg",
        caption: "The Birthday Queen in Royal Greens & Gold ✨",
        date: "Special Birthday Edition",
        location: "The Spotlight",
        rotation: -3.0,
        tapeColor: "rgba(251, 191, 36, 0.8)", // Gold tape
        note: "Looking absolutely radiant! May your year ahead be as bright, joyful, and stunning as this smile.",
      },
      {
        id: "img-2",
        placeholderName: "IMG 2",
        // Replace with your real photo URL or local file path in /public
        url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
        caption: "Confetti, cakes, and all the sweet chaos 🎉",
        date: "Midnight Surprise",
        location: "The Rooftop Lounge",
        rotation: 2.2,
        tapeColor: "rgba(244, 114, 182, 0.7)", // Rose pink tape
        note: "We tried so hard to keep it a secret. Seeing your shocked expression was worth every single minute of planning!",
      },
      {
        id: "img-3",
        placeholderName: "IMG 3",
        // Replace with your real photo URL or local file path in /public
        url: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85",
        caption: "Late night road trips & midnight conversations 🌟",
        date: "Under The Stars",
        location: "Mountain View Lookout",
        rotation: -2.0,
        tapeColor: "rgba(167, 139, 250, 0.7)", // Lavender tape
        note: "Here's to the long drives, bad singing at the top of our lungs, and the friend who makes every detour worthwhile.",
      },
    ],
  },

  messagesSection: {
    heading: "Little Messages, A Lot of Love",
    subheading: "Personal birthday messages from everyone celebrating you today...",
    friends: [
      {
        id: "msg-1",
        senderName: "Deva",
        relationship: "",
        previewHint: "Birthday message inside ✨",
        message:
          "Happy Birthday, Den! Hope this year brings you endless happiness, good health, great success, and unforgettable memories. Stay the wonderful and genuine person you are. Have a fantastic celebration!",
        envelopeColor: {
          bg: "from-rose-100 to-pink-200",
          border: "border-rose-300",
          accent: "text-rose-700",
          flap: "bg-rose-200",
          seal: "bg-rose-600",
          sealIcon: "❤️",
        },
        signature: "— Deva",
        date: "Today, 10:00 AM",
      },
      {
        id: "msg-2",
        senderName: "Harshini",
        relationship: "",
        previewHint: "Birthday message inside ✨",
        message:
          "Happiest Birthday, Den! Wishing you another wonderful year filled with joy, laughter, and everything your heart desires. Hope you have the most special day and enjoy every moment!",
        envelopeColor: {
          bg: "from-purple-100 to-indigo-200",
          border: "border-purple-300",
          accent: "text-purple-800",
          flap: "bg-purple-200",
          seal: "bg-purple-600",
          sealIcon: "👑",
        },
        signature: "— Harshini",
        date: "Today, 11:15 AM",
      },
      {
        id: "msg-3",
        senderName: "Friend 3",
        relationship: "",
        previewHint: "Birthday message inside ✨",
        message:
          "Happy Birthday, Den! Wishing you a year full of new opportunities, great adventures, and constant happiness. Have a truly wonderful birthday celebration!",
        envelopeColor: {
          bg: "from-amber-100 to-yellow-200",
          border: "border-amber-300",
          accent: "text-amber-800",
          flap: "bg-amber-200",
          seal: "bg-amber-600",
          sealIcon: "✨",
        },
        signature: "— Friend 3",
        date: "Today, 12:30 PM",
      },
      {
        id: "msg-4",
        senderName: "Friend 4",
        relationship: "",
        previewHint: "Birthday message inside ✨",
        message:
          "Happy Birthday, Den! May this year be your happiest and most successful yet. Keep shining bright and enjoying life to the fullest!",
        envelopeColor: {
          bg: "from-emerald-100 to-teal-200",
          border: "border-emerald-300",
          accent: "text-emerald-800",
          flap: "bg-emerald-200",
          seal: "bg-emerald-600",
          sealIcon: "🍀",
        },
        signature: "— Friend 4",
        date: "Today, 1:45 PM",
      },
    ],
  },

  gameSection: {
    heading: "Okay, Enough Emotions... TIME TO PLAY! 😂",
    subheading: "Let's see how long you can survive!",
    birdName: "Flying Den",
    gameOverTitle: "Happy Birthday, Den! 😂",
    gameOverSubtitle: "You are still the best, even if you can't fly!",
    scoreTiers: [
      { min: 0, max: 5, message: "Den, are you even trying? 😭", emoji: "💀" },
      { min: 6, max: 15, message: "Not bad! You have some survival skills! 😉", emoji: "⚡" },
      { min: 16, max: 30, message: "Okay, someone is actually good at this! 🔥", emoji: "🚀" },
      { min: 31, max: 9999, message: "LEGENDARY DEN! 🏆 UNSTOPPABLE!", emoji: "👑" },
    ],
  },
};
