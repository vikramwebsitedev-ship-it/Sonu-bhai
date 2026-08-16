import { BirthdayConfig } from './types';

/**
 * ============================================================================
 * 🎂 BROTHER'S BIRTHDAY CONFIGURATION
 * ============================================================================
 * You can easily customize this entire website right here!
 *
 * - Change the brother's name, birthday countdown date, and messages.
 * - Replace photo paths (e.g., "assets/brother-1.jpg" or uploaded image URLs).
 * - You can also upload photos live using the "Customize & Photos" button in the website.
 * ============================================================================
 */

export const DEFAULT_CONFIG: BirthdayConfig = {
  // 1. Brother's Name & Details
  brotherName: "Bhai",
  
  // 2. Birthday Date for Countdown (Format: "YYYY-MM-DD" or "YYYY-MM-DDTHH:MM:SS")
  // Automatically defaults to upcoming special day
  birthdayDate: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1).toISOString(),

  subTitle: "Today is all about you.",

  // 3. Main Photos Used in Key Cinematic Sections
  // Place your photos in public/assets/ (e.g. brother-1.jpg)
  heroPhoto: "assets/brother-1.jpg",
  starPhoto: "assets/brother-1.jpg",
  finalPhoto: "assets/brother-1.jpg",

  // 4. List of Photos for the Memories Gallery
  photos: [
    "assets/brother-1.jpg",
    "assets/brother-2.jpg",
    "assets/brother-3.jpg",
    "assets/brother-4.jpg",
    "assets/brother-5.jpg",
  ],

  // 5. Background Music Path
  // Website includes an automatic acoustic synth fallback if the MP3 file is not found!
  musicFile: "assets/birthday-music.mp3",

  // 6. Special Emotional Letter / Message
  mainMessage: {
    salutation: "Dear Bhai,",
    paragraphs: [
      "Life becomes a little more fun, a little more crazy, and a lot more meaningful when you have a brother like you.",
      "No matter how much we fight, laugh, argue or make memories, you will always be someone special in my life.",
      "Happy Birthday, Bhai. Keep smiling, keep growing and keep shining."
    ],
    closing: "Always rooting for you,",
    signature: "Your Loving Family ❤️"
  },

  // 7. Surprise Gift Box Hidden Message
  giftMessage: "You're not just my brother. You're one of my favorite people in this world. ❤️",

  // 8. Photo Memories Gallery Data
  memories: [
    {
      id: "mem-1",
      title: "The Golden Days",
      date: "Everyday Moments",
      description: "From endless conversations to crazy adventures, every memory with you is pure gold.",
      image: "assets/brother-1.jpg",
      category: "Portraits"
    },
    {
      id: "mem-2",
      title: "Laughter & Chaos",
      date: "Unforgettable Days",
      description: "Those hilarious moments where we couldn't stop laughing at the smallest silly things.",
      image: "assets/brother-2.jpg",
      category: "Adventures"
    },
    {
      id: "mem-3",
      title: "Partners in Crime",
      date: "Forever Bond",
      description: "No team is stronger than brothers facing the world together with courage and smiles.",
      image: "assets/brother-3.jpg",
      category: "Milestones"
    },
    {
      id: "mem-4",
      title: "Unstoppable Energy",
      date: "Big Dreams",
      description: "Watching you grow, chase your ambitions, and stay true to who you are is inspiring.",
      image: "assets/brother-4.jpg",
      category: "Celebrations"
    },
    {
      id: "mem-5",
      title: "Celebrating You",
      date: "Today & Always",
      description: "Here's to another extraordinary chapter filled with joy, success, and endless happiness.",
      image: "assets/brother-5.jpg",
      category: "Today"
    }
  ],

  // 9. Timeline: From Then to Now
  timeline: [
    {
      id: "time-1",
      era: "THE BEGINNING",
      year: "Chapter 1",
      title: "A Star Was Born",
      story: "The day you arrived into our lives, bringing boundless smiles and endless light to our family.",
      image: "assets/brother-1.jpg"
    },
    {
      id: "time-2",
      era: "CHILDHOOD",
      year: "Chapter 2",
      title: "Innocence & Endless Games",
      story: "Running around without a care in the world, sharing toys, secret snacks, and silly childhood dreams.",
      image: "assets/brother-2.jpg"
    },
    {
      id: "time-3",
      era: "THE CRAZY YEARS",
      year: "Chapter 3",
      title: "Unfiltered Chaos & Fun",
      story: "The teenage mischief, secret jokes only we understand, and the unbreakable bond forged through it all.",
      image: "assets/brother-3.jpg"
    },
    {
      id: "time-4",
      era: "UNFORGETTABLE MOMENTS",
      year: "Chapter 4",
      title: "Standing By Each Other",
      story: "Through every high and every challenge, knowing that whatever happens, we always have each other's back.",
      image: "assets/brother-4.jpg"
    },
    {
      id: "time-5",
      era: "TODAY",
      year: "Now & Beyond",
      title: "A Brother to Be Proud Of",
      story: "Celebrating the wonderful person you are today and all the incredible milestones yet to come.",
      image: "assets/brother-5.jpg"
    }
  ],

  // 10. Appreciation Cards
  appreciation: [
    {
      id: "app-1",
      title: "THE FUNNY ONE",
      emoji: "😂",
      highlight: "Master of Timing",
      description: "You have a natural gift for turning ordinary moments into uncontrollable laughter with your one-liners and witty remarks.",
      badge: "Pure Entertainment"
    },
    {
      id: "app-2",
      title: "THE CRAZY ONE",
      emoji: "🤣",
      highlight: "Full of Life",
      description: "Always ready for spontaneous plans, crazy ideas, and making life anything but boring. There is never a dull day around you.",
      badge: "Wild Energy"
    },
    {
      id: "app-3",
      title: "THE ONE WHO ALWAYS MATTERS",
      emoji: "❤️",
      highlight: "Always There",
      description: "Beyond the banter and laughter, you are a pillar of strength, warmth, and genuine loyalty. A brother who truly means the world.",
      badge: "Forever Bond"
    }
  ]
};
