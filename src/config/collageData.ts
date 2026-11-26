/**
 * ============================================================================
 * 10 x 10 PHOTO COLLAGE CONFIGURATION (EXACTLY 100 PHOTOGRAPHS)
 * ============================================================================
 * 
 * HOW TO REPLACE WITH YOUR ORIGINAL PHOTOS:
 * 1. Place your photo files into the public/ directory (e.g. /my-photo-1.jpg)
 *    OR paste external image URLs.
 * 2. Update the url property for each item (id: 1 through 100) below.
 * 3. The 10x10 interactive grid, 3D hover engine, and lightbox will automatically
 *    use your images without modifying any code or interaction logic!
 * ============================================================================
 */

export interface CollagePhoto {
  id: number; // 1 to 100
  row: number; // 1 to 10
  col: number; // 1 to 10
  url: string;
  title: string;
  caption: string;
  tag?: 'sam' | 'celebration' | 'friends' | 'joy' | string;
}

export const COLLAGE_PHOTOS: CollagePhoto[] = [
  {
    "id": 1,
    "row": 1,
    "col": 1,
    "url": "/den.jpg",
    "title": "Royal Grace",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 2,
    "row": 1,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Midnight Spark",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 3,
    "row": 1,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Golden Hour Smiles",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 4,
    "row": 1,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Laughter In The Air",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 5,
    "row": 1,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Party Vibrance",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 6,
    "row": 1,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sweet Treats",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 7,
    "row": 1,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Friendship Circle",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 8,
    "row": 1,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Dancing Shadows",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 9,
    "row": 1,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Endless Confetti",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 10,
    "row": 1,
    "col": 10,
    "url": "/den.jpg",
    "title": "Starry Night Vision",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 11,
    "row": 2,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sunshine Glow",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 12,
    "row": 2,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Carefree Days",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 13,
    "row": 2,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Magic Wand Glow",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 14,
    "row": 2,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Rooftop Memories",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 15,
    "row": 2,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Toast to Tomorrow",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 16,
    "row": 2,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Cake Cutting Fun",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 17,
    "row": 2,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Blowing Candles",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 18,
    "row": 2,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Balloons Overhead",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 19,
    "row": 2,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Warm Hugs & Bumps",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 20,
    "row": 2,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sparkler Dreams",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 21,
    "row": 3,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Festival of Lights",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 22,
    "row": 3,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Cafe Afternoon",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 23,
    "row": 3,
    "col": 3,
    "url": "/den.jpg",
    "title": "Road Trip Antics",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 24,
    "row": 3,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Under The Stars",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 25,
    "row": 3,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Laughing Tears",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 26,
    "row": 3,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sweet Chaos",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 27,
    "row": 3,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Birthday Queen",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 28,
    "row": 3,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Unfiltered Joy",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 29,
    "row": 3,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Cherished Moment",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 30,
    "row": 3,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "City Lights & Beats",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 31,
    "row": 4,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sweetest Slice",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 32,
    "row": 4,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Champagne Pop",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 33,
    "row": 4,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Gift Box Surprise",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 34,
    "row": 4,
    "col": 4,
    "url": "/den.jpg",
    "title": "Bestie Stories",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 35,
    "row": 4,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Warmth & Good Vibes",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 36,
    "row": 4,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Golden Crown Moment",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 37,
    "row": 4,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Infinite Smiles",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 38,
    "row": 4,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Cozy Nights",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 39,
    "row": 4,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Music in the Heart",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 40,
    "row": 4,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Silly Face Selfie",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 41,
    "row": 5,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Aesthetic Glow",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 42,
    "row": 5,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Pure Happiness",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 43,
    "row": 5,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sunset Silhouette",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 44,
    "row": 5,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Ocean Breeze",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 45,
    "row": 5,
    "col": 5,
    "url": "/den.jpg",
    "title": "Candid Spark",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 46,
    "row": 5,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Birthday Glow Up",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 47,
    "row": 5,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Heart of the Party",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 48,
    "row": 5,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Late Night Talk",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 49,
    "row": 5,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Secret Giggles",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 50,
    "row": 5,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Joyful Spirit",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 51,
    "row": 6,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Crown of Joy",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 52,
    "row": 6,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Unstoppable Energy",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 53,
    "row": 6,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Timeless Memory",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 54,
    "row": 6,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sparkle & Shimmer",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 55,
    "row": 6,
    "col": 5,
    "url": "/den.jpg",
    "title": "Party Anthem",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 56,
    "row": 6,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Radiant Smile",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 57,
    "row": 6,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sweet Celebration",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 58,
    "row": 6,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Laughter Therapy",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 59,
    "row": 6,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Golden Memories",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 60,
    "row": 6,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Special Milestone",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 61,
    "row": 7,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Chasing Sunsets",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 62,
    "row": 7,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Friendship Bond",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 63,
    "row": 7,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Joy Overflow",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 64,
    "row": 7,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Magic in the Air",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 65,
    "row": 7,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Happy Heartbeat",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 66,
    "row": 7,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Dream Big",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 67,
    "row": 7,
    "col": 7,
    "url": "/den.jpg",
    "title": "Midnight Wish",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 68,
    "row": 7,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Festival Vibes",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 69,
    "row": 7,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sweetest Chapter",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 70,
    "row": 7,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Celebration Peak",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 71,
    "row": 8,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Starry Eyes",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 72,
    "row": 8,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Golden Daydream",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 73,
    "row": 8,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Pure Sunshine",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 74,
    "row": 8,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Cake Rush",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 75,
    "row": 8,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Confetti Rain",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 76,
    "row": 8,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Unforgettable Day",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 77,
    "row": 8,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Living in Color",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 78,
    "row": 8,
    "col": 8,
    "url": "/den.jpg",
    "title": "Smiles All Around",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 79,
    "row": 8,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Birthday Bliss",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 80,
    "row": 8,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Queen of Hearts",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 81,
    "row": 9,
    "col": 1,
    "url": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Heartfelt Hugs",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 82,
    "row": 9,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Good Times Only",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 83,
    "row": 9,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Laughter Lines",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 84,
    "row": 9,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Brightest Star",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 85,
    "row": 9,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Timeless Smile",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 86,
    "row": 9,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Toast to Life",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 87,
    "row": 9,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Party Glow",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 88,
    "row": 9,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Golden Chapter",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 89,
    "row": 9,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Endless Love",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 90,
    "row": 9,
    "col": 10,
    "url": "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Epic Celebration",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 91,
    "row": 10,
    "col": 1,
    "url": "/den.jpg",
    "title": "Vibrant Spirit",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 92,
    "row": 10,
    "col": 2,
    "url": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "True Friendship",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 93,
    "row": 10,
    "col": 3,
    "url": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Joyful Journey",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 94,
    "row": 10,
    "col": 4,
    "url": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Making Memories",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 95,
    "row": 10,
    "col": 5,
    "url": "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Crown Jewel",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 96,
    "row": 10,
    "col": 6,
    "url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Shining Bright",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 97,
    "row": 10,
    "col": 7,
    "url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Sweetest Smiles",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "friends"
  },
  {
    "id": 98,
    "row": 10,
    "col": 8,
    "url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Birthday Cheers",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "joy"
  },
  {
    "id": 99,
    "row": 10,
    "col": 9,
    "url": "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=400&h=400&q=80",
    "title": "Treasured Moment",
    "caption": "A snapshot of pure laughter, joy, and celebration with Samyuktha.",
    "tag": "celebration"
  },
  {
    "id": 100,
    "row": 10,
    "col": 10,
    "url": "/den.jpg",
    "title": "Forever Young",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  }
];
