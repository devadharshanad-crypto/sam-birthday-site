# 🎁 Happy Birthday, Den! — Interactive Birthday Surprise Website

A premium, immersive, and cinematic interactive birthday experience built specifically for **Den**.

Instead of a basic birthday card, Den receives a digital gift that must be **physically unwrapped with a virtual cutter** across **five interactive cuts**, triggering a **cinematic 3D gift-opening explosion** that reveals a digital scrapbook of memories, secret wax-sealed letters from friends, and a personalized **Flappy Bird mini-game featuring Den's face**!

---

## 🌟 Key Highlights & Features

### 1. 🎁 The Wrapped Gift Opening Screen
- **Physical Gift Box Aesthetic**: Deep crimson foil wrapping paper with golden damask foil patterns, 3D lighting vignette, satin gold cross ribbons, and an ornate tied bow.
- **Personalized Hanging Tag**: "To: Den", "From: Everyone who loves you ❤️", and "A little surprise has been waiting for you...".
- **Ambient Magic**: Floating golden sparkles, gentle ribbon sway, and glowing highlights.

### 2. ✂️ The Five-Cut Unwrapping Experience
- **Stylized Decorative Cutter**: A virtual jewel-handled golden blade following the cursor/finger with a sparkling glitter trail.
- **Interactive Gesture Cutting**: Mouse dragging or touch swiping slices realistic jagged tears across the wrapping paper.
- **Dynamic Feedback**: Real-time progress tracker (`1/5` to `5/5`), unique paper-tearing audio synthesis on every cut, flying paper confetti, and glowing light beaming through the cracks.
- **Cinematic Reveal Transition**: On the 5th cut, the wrapping peels outward in 3D, the box lid lifts, golden light bursts from within, and a multi-cannon celebration confetti storm erupts before smoothly transitioning into the scrapbook.

### 3. 📸 Photo Gallery — "Three Little Moments, One Special Person ❤️"
- **Scrapbook Polaroid Aesthetic**: Distinct tilted polaroid photos (`IMG 1`, `IMG 2`, `IMG 3`) with colored masking tape, date stamps, and location tags.
- **Interactive Lightbox Modal**: Click any photo to expand into high-res view with full-story captions, heart reaction counters, and next/previous controls.

### 4. 💌 Secret Birthday Messages from Friends
- **Wax-Sealed Envelopes**: Individually styled physical envelopes with unique color palettes, postage stamps, and custom wax seals.
- **Unfolding Letter Modal**: Clicking an envelope cracks the wax seal, unfolds an authentic parchment letter with handwritten script (`Caveat` font), and bursts floating hearts.
- **Secret Letter Counter**: Tracks how many letters Den has opened with an animated progress bar.

### 5. 🐦 The Final Surprise — Flappy Bird Using Den's Face!
- **Playable Canvas Mini-Game**: Den's circular-masked portrait flies through the sky wearing a jaunty red-and-gold birthday party hat and flapping wings!
- **Birthday Obstacles**: Giant lit birthday candles and stacked gift columns.
- **Custom Milestone Commentary**:
  - `0–5`: *"Den, are you even trying? 😭"*
  - `6–15`: *"Not bad! You have some survival skills! 😉"*
  - `16–30`: *"Okay, someone is actually good at this! 🔥"*
  - `30+`: *"LEGENDARY DEN! 🏆 UNSTOPPABLE!"*
  - Game Over: *"Happy Birthday, Den! You are still the best, even if you can't fly! 😂"*

### 6. 🎵 Audio Design (Zero External Dependencies)
- Built with the **Web Audio API**: 100% reliable, zero broken CDN audio links, works completely offline.
- Features synthesized paper-slicing noise, box fanfare, wax crack, balloon pops, flappy jump boings, and a sweet music-box rendition of the *Happy Birthday* melody with a global mute toggle.

---

## 🛠️ How to Customize Den's Content

Everything is centralized in a single file:
👉 **`src/config/birthdayData.ts`**

### 1. Replacing Den's Photo for the Flappy Bird Game
Open `src/config/birthdayData.ts` and update `recipient.avatarUrl`:
```typescript
avatarUrl: "https://your-domain.com/den-photo.jpg", // Or put a file in public/den.jpg and use "/den.jpg"
```

### 2. Replacing the Three Special Moments (Photos)
In `src/config/birthdayData.ts`, find the `gallery.photos` array:
```typescript
photos: [
  {
    id: "img-1",
    placeholderName: "IMG 1",
    url: "/my-photo-1.jpg", // Drop photos into public/ or use any image URL
    caption: "Golden hour celebrations & unforgettable laughter ✨",
    date: "Last Summer Adventure",
    location: "Sunset Pier",
    rotation: -3.5,
    tapeColor: "rgba(251, 191, 36, 0.7)",
    note: "Your personal story here...",
  },
  // img-2, img-3 ...
]
```

### 3. Customizing Friends' Messages
In `src/config/birthdayData.ts`, find `messagesSection.friends`:
```typescript
friends: [
  {
    id: "msg-1",
    senderName: "Maya",
    relationship: "Your Partner in Crime",
    previewHint: "Something sweet for your journey ahead...",
    message: "Happy Birthday, Den! ...",
    signature: "With hugs & love, Maya",
    date: "Today, 10:00 AM",
  },
  // Add as many friends as you want!
]
```

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:5173/` in your browser.
Enjoy celebrating Den's birthday! 🎂🎉
