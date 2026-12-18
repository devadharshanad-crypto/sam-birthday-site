/**
 * ============================================================================
 * 10 x 10 PHOTO COLLAGE CONFIGURATION (EXACTLY 100 PHOTOGRAPHS)
 * ============================================================================
 *
 * Uses all 50 photographs from Sam folder + /den.jpg across the 10x10 mosaic.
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
    "url": "/sam-collage/sam-01.jpg",
    "title": "Golden Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 3,
    "row": 1,
    "col": 3,
    "url": "/sam-collage/sam-02.jpg",
    "title": "Sweet Memories",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 4,
    "row": 1,
    "col": 4,
    "url": "/sam-collage/sam-03.jpg",
    "title": "Pure Radiance",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 5,
    "row": 1,
    "col": 5,
    "url": "/sam-collage/sam-04.jpg",
    "title": "Timeless Joy",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 6,
    "row": 1,
    "col": 6,
    "url": "/sam-collage/sam-05.jpg",
    "title": "Birthday Glow",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 7,
    "row": 1,
    "col": 7,
    "url": "/sam-collage/sam-06.jpg",
    "title": "Unforgettable Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 8,
    "row": 1,
    "col": 8,
    "url": "/sam-collage/sam-07.jpg",
    "title": "Candid Laughter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 9,
    "row": 1,
    "col": 9,
    "url": "/sam-collage/sam-08.jpg",
    "title": "Warm Sunshine",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 10,
    "row": 1,
    "col": 10,
    "url": "/sam-collage/sam-09.jpg",
    "title": "Precious Moment",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 11,
    "row": 2,
    "col": 1,
    "url": "/sam-collage/sam-07.jpg",
    "title": "Star of the Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 12,
    "row": 2,
    "col": 2,
    "url": "/sam-collage/sam-08.jpg",
    "title": "Happy Vibes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 13,
    "row": 2,
    "col": 3,
    "url": "/sam-collage/sam-09.jpg",
    "title": "Sparkling Eyes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 14,
    "row": 2,
    "col": 4,
    "url": "/sam-collage/sam-10.jpg",
    "title": "Cherished Snapshot",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 15,
    "row": 2,
    "col": 5,
    "url": "/sam-collage/sam-11.jpg",
    "title": "Brightest Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 16,
    "row": 2,
    "col": 6,
    "url": "/sam-collage/sam-12.jpg",
    "title": "Endless Magic",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 17,
    "row": 2,
    "col": 7,
    "url": "/sam-collage/sam-13.jpg",
    "title": "Best Chapter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 18,
    "row": 2,
    "col": 8,
    "url": "/sam-collage/sam-14.jpg",
    "title": "Forever Young",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 19,
    "row": 2,
    "col": 9,
    "url": "/sam-collage/sam-15.jpg",
    "title": "Dreamy Frame",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 20,
    "row": 2,
    "col": 10,
    "url": "/sam-collage/sam-16.jpg",
    "title": "Joyful Spirit",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 21,
    "row": 3,
    "col": 1,
    "url": "/sam-collage/sam-14.jpg",
    "title": "Royal Grace",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 22,
    "row": 3,
    "col": 2,
    "url": "/sam-collage/sam-15.jpg",
    "title": "Golden Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 23,
    "row": 3,
    "col": 3,
    "url": "/sam-collage/sam-16.jpg",
    "title": "Sweet Memories",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 24,
    "row": 3,
    "col": 4,
    "url": "/sam-collage/sam-17.jpg",
    "title": "Pure Radiance",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 25,
    "row": 3,
    "col": 5,
    "url": "/sam-collage/sam-18.jpg",
    "title": "Timeless Joy",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 26,
    "row": 3,
    "col": 6,
    "url": "/sam-collage/sam-19.jpg",
    "title": "Birthday Glow",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 27,
    "row": 3,
    "col": 7,
    "url": "/sam-collage/sam-20.jpg",
    "title": "Unforgettable Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 28,
    "row": 3,
    "col": 8,
    "url": "/sam-collage/sam-21.jpg",
    "title": "Candid Laughter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 29,
    "row": 3,
    "col": 9,
    "url": "/sam-collage/sam-22.jpg",
    "title": "Warm Sunshine",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 30,
    "row": 3,
    "col": 10,
    "url": "/sam-collage/sam-23.jpg",
    "title": "Precious Moment",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 31,
    "row": 4,
    "col": 1,
    "url": "/sam-collage/sam-21.jpg",
    "title": "Star of the Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 32,
    "row": 4,
    "col": 2,
    "url": "/sam-collage/sam-22.jpg",
    "title": "Happy Vibes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 33,
    "row": 4,
    "col": 3,
    "url": "/sam-collage/sam-23.jpg",
    "title": "Sparkling Eyes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 34,
    "row": 4,
    "col": 4,
    "url": "/sam-collage/sam-24.jpg",
    "title": "Cherished Snapshot",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 35,
    "row": 4,
    "col": 5,
    "url": "/sam-collage/sam-25.jpg",
    "title": "Brightest Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 36,
    "row": 4,
    "col": 6,
    "url": "/sam-collage/sam-26.jpg",
    "title": "Endless Magic",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 37,
    "row": 4,
    "col": 7,
    "url": "/sam-collage/sam-27.jpg",
    "title": "Best Chapter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 38,
    "row": 4,
    "col": 8,
    "url": "/sam-collage/sam-28.jpg",
    "title": "Forever Young",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 39,
    "row": 4,
    "col": 9,
    "url": "/sam-collage/sam-29.jpg",
    "title": "Dreamy Frame",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 40,
    "row": 4,
    "col": 10,
    "url": "/sam-collage/sam-30.jpg",
    "title": "Joyful Spirit",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 41,
    "row": 5,
    "col": 1,
    "url": "/sam-collage/sam-28.jpg",
    "title": "Royal Grace",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 42,
    "row": 5,
    "col": 2,
    "url": "/sam-collage/sam-29.jpg",
    "title": "Golden Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 43,
    "row": 5,
    "col": 3,
    "url": "/sam-collage/sam-30.jpg",
    "title": "Sweet Memories",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 44,
    "row": 5,
    "col": 4,
    "url": "/sam-collage/sam-31.jpg",
    "title": "Pure Radiance",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 45,
    "row": 5,
    "col": 5,
    "url": "/sam-collage/sam-32.jpg",
    "title": "Timeless Joy",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 46,
    "row": 5,
    "col": 6,
    "url": "/sam-collage/sam-33.jpg",
    "title": "Birthday Glow",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 47,
    "row": 5,
    "col": 7,
    "url": "/sam-collage/sam-34.jpg",
    "title": "Unforgettable Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 48,
    "row": 5,
    "col": 8,
    "url": "/sam-collage/sam-35.jpg",
    "title": "Candid Laughter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 49,
    "row": 5,
    "col": 9,
    "url": "/sam-collage/sam-36.jpg",
    "title": "Warm Sunshine",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 50,
    "row": 5,
    "col": 10,
    "url": "/sam-collage/sam-37.jpg",
    "title": "Precious Moment",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 51,
    "row": 6,
    "col": 1,
    "url": "/sam-collage/sam-35.jpg",
    "title": "Star of the Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 52,
    "row": 6,
    "col": 2,
    "url": "/sam-collage/sam-36.jpg",
    "title": "Happy Vibes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 53,
    "row": 6,
    "col": 3,
    "url": "/sam-collage/sam-37.jpg",
    "title": "Sparkling Eyes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 54,
    "row": 6,
    "col": 4,
    "url": "/sam-collage/sam-38.jpg",
    "title": "Cherished Snapshot",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 55,
    "row": 6,
    "col": 5,
    "url": "/sam-collage/sam-39.jpg",
    "title": "Brightest Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 56,
    "row": 6,
    "col": 6,
    "url": "/sam-collage/sam-40.jpg",
    "title": "Endless Magic",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 57,
    "row": 6,
    "col": 7,
    "url": "/sam-collage/sam-41.jpg",
    "title": "Best Chapter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 58,
    "row": 6,
    "col": 8,
    "url": "/sam-collage/sam-42.jpg",
    "title": "Forever Young",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 59,
    "row": 6,
    "col": 9,
    "url": "/sam-collage/sam-43.jpg",
    "title": "Dreamy Frame",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 60,
    "row": 6,
    "col": 10,
    "url": "/sam-collage/sam-44.jpg",
    "title": "Joyful Spirit",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 61,
    "row": 7,
    "col": 1,
    "url": "/sam-collage/sam-42.jpg",
    "title": "Royal Grace",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 62,
    "row": 7,
    "col": 2,
    "url": "/sam-collage/sam-43.jpg",
    "title": "Golden Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 63,
    "row": 7,
    "col": 3,
    "url": "/sam-collage/sam-44.jpg",
    "title": "Sweet Memories",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 64,
    "row": 7,
    "col": 4,
    "url": "/sam-collage/sam-45.jpg",
    "title": "Pure Radiance",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 65,
    "row": 7,
    "col": 5,
    "url": "/sam-collage/sam-46.jpg",
    "title": "Timeless Joy",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 66,
    "row": 7,
    "col": 6,
    "url": "/sam-collage/sam-47.jpg",
    "title": "Birthday Glow",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 67,
    "row": 7,
    "col": 7,
    "url": "/sam-collage/sam-48.jpg",
    "title": "Unforgettable Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 68,
    "row": 7,
    "col": 8,
    "url": "/sam-collage/sam-49.jpg",
    "title": "Candid Laughter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 69,
    "row": 7,
    "col": 9,
    "url": "/sam-collage/sam-50.jpg",
    "title": "Warm Sunshine",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 70,
    "row": 7,
    "col": 10,
    "url": "/den.jpg",
    "title": "Precious Moment",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 71,
    "row": 8,
    "col": 1,
    "url": "/sam-collage/sam-49.jpg",
    "title": "Star of the Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 72,
    "row": 8,
    "col": 2,
    "url": "/sam-collage/sam-50.jpg",
    "title": "Happy Vibes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 73,
    "row": 8,
    "col": 3,
    "url": "/den.jpg",
    "title": "Sparkling Eyes",
    "caption": "Samyuktha in her dazzling birthday glow! ✨",
    "tag": "sam"
  },
  {
    "id": 74,
    "row": 8,
    "col": 4,
    "url": "/sam-collage/sam-01.jpg",
    "title": "Cherished Snapshot",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 75,
    "row": 8,
    "col": 5,
    "url": "/sam-collage/sam-02.jpg",
    "title": "Brightest Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 76,
    "row": 8,
    "col": 6,
    "url": "/sam-collage/sam-03.jpg",
    "title": "Endless Magic",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 77,
    "row": 8,
    "col": 7,
    "url": "/sam-collage/sam-04.jpg",
    "title": "Best Chapter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 78,
    "row": 8,
    "col": 8,
    "url": "/sam-collage/sam-05.jpg",
    "title": "Forever Young",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 79,
    "row": 8,
    "col": 9,
    "url": "/sam-collage/sam-06.jpg",
    "title": "Dreamy Frame",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 80,
    "row": 8,
    "col": 10,
    "url": "/sam-collage/sam-07.jpg",
    "title": "Joyful Spirit",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 81,
    "row": 9,
    "col": 1,
    "url": "/sam-collage/sam-05.jpg",
    "title": "Royal Grace",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 82,
    "row": 9,
    "col": 2,
    "url": "/sam-collage/sam-06.jpg",
    "title": "Golden Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 83,
    "row": 9,
    "col": 3,
    "url": "/sam-collage/sam-07.jpg",
    "title": "Sweet Memories",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 84,
    "row": 9,
    "col": 4,
    "url": "/sam-collage/sam-08.jpg",
    "title": "Pure Radiance",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 85,
    "row": 9,
    "col": 5,
    "url": "/sam-collage/sam-09.jpg",
    "title": "Timeless Joy",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 86,
    "row": 9,
    "col": 6,
    "url": "/sam-collage/sam-10.jpg",
    "title": "Birthday Glow",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 87,
    "row": 9,
    "col": 7,
    "url": "/sam-collage/sam-11.jpg",
    "title": "Unforgettable Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 88,
    "row": 9,
    "col": 8,
    "url": "/sam-collage/sam-12.jpg",
    "title": "Candid Laughter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 89,
    "row": 9,
    "col": 9,
    "url": "/sam-collage/sam-13.jpg",
    "title": "Warm Sunshine",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 90,
    "row": 9,
    "col": 10,
    "url": "/sam-collage/sam-14.jpg",
    "title": "Precious Moment",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 91,
    "row": 10,
    "col": 1,
    "url": "/sam-collage/sam-12.jpg",
    "title": "Star of the Day",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 92,
    "row": 10,
    "col": 2,
    "url": "/sam-collage/sam-13.jpg",
    "title": "Happy Vibes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 93,
    "row": 10,
    "col": 3,
    "url": "/sam-collage/sam-14.jpg",
    "title": "Sparkling Eyes",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 94,
    "row": 10,
    "col": 4,
    "url": "/sam-collage/sam-15.jpg",
    "title": "Cherished Snapshot",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 95,
    "row": 10,
    "col": 5,
    "url": "/sam-collage/sam-16.jpg",
    "title": "Brightest Smile",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "joy"
  },
  {
    "id": 96,
    "row": 10,
    "col": 6,
    "url": "/sam-collage/sam-17.jpg",
    "title": "Endless Magic",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 97,
    "row": 10,
    "col": 7,
    "url": "/sam-collage/sam-18.jpg",
    "title": "Best Chapter",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "celebration"
  },
  {
    "id": 98,
    "row": 10,
    "col": 8,
    "url": "/sam-collage/sam-19.jpg",
    "title": "Forever Young",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "friends"
  },
  {
    "id": 99,
    "row": 10,
    "col": 9,
    "url": "/sam-collage/sam-20.jpg",
    "title": "Dreamy Frame",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  },
  {
    "id": 100,
    "row": 10,
    "col": 10,
    "url": "/sam-collage/sam-21.jpg",
    "title": "Joyful Spirit",
    "caption": "A cherished snapshot celebrating Samyuktha and unforgettable memories together.",
    "tag": "sam"
  }
];
