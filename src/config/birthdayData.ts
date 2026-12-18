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

// Set to `false` when ready to let everyone open and read the sealed messages & scrapbook notes
export const MESSAGES_LOCKED = false;
export const SCRAPBOOK_NOTES_LOCKED = false;

export const BIRTHDAY_DATA: BirthdayData = {
  recipient: {
    name: "Samyuktha",
    title: "HAPPY BIRTHDAY, SAMYUKTHA! 🎂",
    heroSubtitle:
      "Today is all about you. A little collection of memories, love, and surprises from everyone who makes your life special.",
    personalTagline: "The one and only legend, joy-spreader, and master of unforgettable moments.",
    // Samyuktha's face used for the game characters & avatar badges!
    avatarUrl: "/den.jpg",
    portraitUrl: "/den.jpg",
  },

  giftScreen: {
    tagTo: "To: Samyuktha (Sam) ❤️",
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
    heading: "Favorite Memories with Sam ❤️",
    subheading: "A scrapbook of cherished moments with Samyuktha. Add your own favorite photo with Sam and write anything!",
    photos: [
      {
        id: "img-1",
        placeholderName: "IMG 1",
        url: "/den.jpg",
        caption: "The Birthday Queen Samyuktha in Royal Greens & Gold ✨",
        date: "Special Birthday Edition",
        location: "The Spotlight",
        rotation: -3.0,
        tapeColor: "rgba(251, 191, 36, 0.8)", // Gold tape
        note: "Looking absolutely radiant! May your year ahead be as bright, joyful, and stunning as this smile.",
      },
    ],
  },

  messagesSection: {
    heading: "Messages to Sam 💌",
    subheading: "Personal birthday messages from friends celebrating Sam. Tap any envelope to break the seal and read!",
    friends: [],
  },

  gameSection: {
    heading: "Okay, Enough Emotions... TIME TO PLAY! 😂",
    subheading: "Let's see how long you can survive!",
    birdName: "Flying Sam",
    gameOverTitle: "Happy Birthday, Sam! 😂",
    gameOverSubtitle: "You are still the best, even if you can't fly!",
    scoreTiers: [
      { min: 0, max: 5, message: "Sam, are you even trying? 😭", emoji: "💀" },
      { min: 6, max: 15, message: "Not bad! You have some survival skills! 😉", emoji: "⚡" },
      { min: 16, max: 30, message: "Okay, someone is actually good at this! 🔥", emoji: "🚀" },
      { min: 31, max: 9999, message: "LEGENDARY SAM! 🏆 UNSTOPPABLE!", emoji: "👑" },
    ],
  },
};
