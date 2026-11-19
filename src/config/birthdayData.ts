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
    // Den's face used for the Flappy Bird game character!
    // Replace this URL with any image path, e.g. "/den-face.png" or your real photo!
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
  },

  giftScreen: {
    tagTo: "To: Den",
    tagFrom: "With endless love from your favorite humans ❤️",
    introHint: "A little surprise has been waiting for you...",
    headline: "Ready to unwrap your birthday surprise?",
    buttonText: "Let's unwrap! ✨",
    maxCuts: 5,
    cutPrompts: [
      "Cut 1/5: Snip the golden ribbon...",
      "Cut 2/5: Slicing through the outer wrap...",
      "Cut 3/5: Tearing the paper — something's glowing inside!",
      "Cut 4/5: Peeling back the corners...",
      "Cut 5/5: Final cut! Stand back for the big reveal! 🎁",
    ],
  },

  gallery: {
    heading: "Three Little Moments, One Special Person ❤️",
    subheading: "A snapshot of joy, laughter, and everything that makes you extraordinary.",
    photos: [
      {
        id: "img-1",
        placeholderName: "IMG 1",
        // Replace with your real photo URL or local file path in /public
        url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",
        caption: "Golden hour celebrations & unforgettable laughter ✨",
        date: "Last Summer Adventure",
        location: "Sunset Pier",
        rotation: -3.5,
        tapeColor: "rgba(251, 191, 36, 0.7)", // Gold tape
        note: "Remember this day? The sun was warm, the music was loud, and your smile lit up the entire place.",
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
    subheading: "Some people have something special to tell you...",
    friends: [
      {
        id: "msg-1",
        senderName: "Maya",
        relationship: "Your Partner in Crime",
        previewHint: "Something sweet for your journey ahead...",
        message:
          "Happy Birthday, Den! Hope this year brings you endless happiness, success, laughter, and unforgettable memories. Stay the amazing, kind-hearted, and brilliant person you are! The world is so much brighter with you in it.",
        envelopeColor: {
          bg: "from-rose-100 to-pink-200",
          border: "border-rose-300",
          accent: "text-rose-700",
          flap: "bg-rose-200",
          seal: "bg-rose-600",
          sealIcon: "❤️",
        },
        signature: "With hugs & love, Maya",
        date: "Today, 10:00 AM",
      },
      {
        id: "msg-2",
        senderName: "Alex",
        relationship: "Chief Roast Officer",
        previewHint: "Handle with care: contains 99% sarcasm...",
        message:
          "Another year older, but definitely not wiser! 😂 Wishing you the happiest birthday, Den. Keep smiling, keep laughing at your own terrible jokes, and never stop being you. Drinks are on you tonight!",
        envelopeColor: {
          bg: "from-amber-100 to-yellow-200",
          border: "border-amber-300",
          accent: "text-amber-800",
          flap: "bg-amber-200",
          seal: "bg-amber-600",
          sealIcon: "👑",
        },
        signature: "Your cooler bestie, Alex",
        date: "Today, 11:15 AM",
      },
      {
        id: "msg-3",
        senderName: "Sam & Elena",
        relationship: "The Weekend Crew",
        previewHint: "A warm cup of nostalgia & excitement...",
        message:
          "Life is so much better with friends like you. Thank you for all the memories, madness, late-night food runs, and uncontrollable laughter. Have the best birthday ever, Den! Can't wait to celebrate properly this weekend!",
        envelopeColor: {
          bg: "from-purple-100 to-indigo-200",
          border: "border-purple-300",
          accent: "text-purple-800",
          flap: "bg-purple-200",
          seal: "bg-purple-600",
          sealIcon: "✨",
        },
        signature: "Always by your side, Sam & Elena",
        date: "Today, 12:30 PM",
      },
      {
        id: "msg-4",
        senderName: "Jordan",
        relationship: "Lifelong Cheerleader",
        previewHint: "Big dreams & heartfelt wishes inside...",
        message:
          "May all your wildest dreams come true! Keep chasing everything you want with that relentless passion of yours, and never stop being the wonderful, inspiring person you are. Happy Birthday, Den!",
        envelopeColor: {
          bg: "from-emerald-100 to-teal-200",
          border: "border-emerald-300",
          accent: "text-emerald-800",
          flap: "bg-emerald-200",
          seal: "bg-emerald-600",
          sealIcon: "🍀",
        },
        signature: "Rooting for you always, Jordan",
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
