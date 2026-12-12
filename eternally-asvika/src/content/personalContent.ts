/**
 * ALL personal content lives in this one file.
 *
 * Anything that starts with "[Placeholder" is a stand-in. It is shown to the
 * visitor with a small "placeholder" tag, so you can never forget to replace it.
 * Replace the text, and the tag disappears automatically.
 *
 * Nothing here is a fact about your relationship. Every memory, date and
 * promise has to come from you.
 */
import type { PersonalContent } from "./types";

export const content: PersonalContent = {
  recipient: "Asvika",

  motto: "Some stories are not written. They are felt.",

  opening: {
    line: "In a universe filled with endless possibilities, one story became special.",
    enterLabel: "Enter Our Universe",
    hint: "For the best experience, use earphones from the start.",
  },

  chapters: {
    universe: {
      title: "A Universe of Ours",
      hint: "Touch a star.",
    },
    garden: {
      title: "The Garden of Feelings",
      hint: "Touch a rose.",
    },
    soundtrack: {
      title: "Our Soundtrack",
      hint: "Your message starts as you enter. If needed, press play.",
    },
    letter: {
      title: "Words from the Heart",
      hint: "Break the seal.",
    },
    memories: {
      title: "Little Moments, Forever",
      hint: "Touch a photograph to open it.",
    },
    finale: {
      title: "Eternally",
    },
  },

  /* Chapter 2 — stars are joined in this order. x / y are percentages. */
  stars: [
    {
      id: "s1",
      x: 22,
      y: 18,
      label: "ASVIKA",
      message:
        "THE ONE WHO MAKES MY HEART BEAT FASTER. THE ONE WHO MAKES ME FEEL ALIVE. THE ONE WHO MAKES ME FEEL COMPLETE.",
    },
    {
      id: "s2",
      x: 66,
      y: 12,
      label: "From friendship to love",
      message:
        "From friendship to love. The way you smile and laugh makes me feel like I am the only one in the world.",
    },
    {
      id: "s3",
      x: 82,
      y: 34,
      label: "Your laugh",
      message:
        "When I see you laugh, I feel like I am in heaven. Your laugh is contagious and makes everything feel right.",
    },
    {
      id: "s4",
      x: 52,
      y: 46,
      label: "A little thing I love",
      message: "There are so many little things about you that make every day feel like ours.",
    },
    {
      id: "s5",
      x: 20,
      y: 62,
      label: "When I need you",
      message:
        "You never give up on me, let me fall, or leave me alone. You make me feel safe and loved.",
    },
    {
      id: "s6",
      x: 60,
      y: 76,
      label: "A little place together",
      message:
        "I hope we can keep making a little place in each other's lives, filled with care, laughter, and love.",
    },
  ],

  /* Chapter 3 — the biggest rose is the "hero". Keep roses few. */
  roses: [
    {
      id: "r1",
      x: 50,
      y: 62,
      size: 1.35,
      label: "The one that matters most",
      message:
        "Even when I am not at my best, you stay beside me and remind me I am not alone.",
    },
    {
      id: "r2",
      x: 21,
      y: 74,
      size: 0.85,
      label: "Something you remind me",
      message:
        "You remind me to find happiness in the little things.",
    },
    {
      id: "r3",
      x: 79,
      y: 76,
      size: 0.9,
      label: "A night I will remember",
      message:
        "That night-bus trip on 7 September: the way you held my hand, smiled, and made me feel alive.",
    },
    {
      id: "r4",
      x: 33,
      y: 50,
      size: 0.7,
      label: "What I am grateful for",
      message:
        "I am grateful to have you in my life and for the love we share.",
    },
  ],

  /* Chapter 4 — drop your MP3 into public/audio/ with this file name. */
  track: {
    src: "audio/asvika-voice-note.mp3",
    title: "A voice note for you",
    artist: "Vishwa Teja Reddy",
    artwork: "photos/cover.webp",
    note: "A little message, just for you.",
  },

  /* Chapter 5 — one string per paragraph. */
  letter: {
    salutation: "Dear Asvika,",
    paragraphs: [
      "From friendship to love, you came to mean more to me than I ever expected. You make me feel alive, safe, and understood.",
      "I will keep our little moments close, especially that night-bus trip and the way you held my hand. Even the simplest memory with you stays with me.",
      "Please keep a small place for me by your side. I love you, and I want us to keep making a life full of kindness, laughter, and love.",
    ],
    signoff: "With all my love,",
    signature: "Vishwa Teja Reddy",
  },

  /* Chapter 6 — photographs supplied for this story. */
  memories: [
    {
      id: "m1",
      src: "photos/memory-01.png",
      alt: "The two of you outdoors on a sunny day",
      caption: "Our first photo together.",
      date: "",
      shape: "portrait",
    },
    {
      id: "m2",
      src: "photos/memory-02.png",
      alt: "The two of you smiling with playful dog filters",
      caption: "Our first event together.",
      date: "",
      shape: "landscape",
    },
    {
      id: "m3",
      src: "photos/memory-03.png",
      alt: "The two of you sharing a playful moment",
      caption: "Our first kiss.",
      date: "",
      shape: "portrait",
    },
    {
      id: "m4",
      src: "photos/memory-04.png",
      alt: "The two of you posing together",
      caption: "Our first trip together.",
      date: "",
      shape: "portrait",
    },
    {
      id: "m5",
      src: "photos/memory-05.png",
      alt: "A close-up of the two of you sitting beside one another",
      caption: "The moment I fell for you.",
      date: "",
      shape: "landscape",
    },
    {
      id: "m6",
      src: "photos/memory-06.png",
      alt: "A black-and-white photo with a playful Spider-Man filter",
      caption: "Our Spider-Man moment.",
      date: "",
      shape: "portrait",
    },
    {
      id: "m7",
      src: "photos/memory-07.png",
      alt: "The two of you smiling together",
      caption: "A smile worth keeping.",
      date: "",
      shape: "portrait",
    },
  ],

  /* Chapter 7 */
  finale: {
    message: "You are my life. Please keep a small place for me by your side. I love you, ma.",
    signature: "Vishwa Teja Reddy",
    // Leave the date empty until you choose a real date to display.
    since: { date: "", label: "days together" },
    surprise: {
      enabled: true,
      buttonLabel: "One more thing",
      title: "A small place in your heart",
      message: "If I could ask for one thing, it would be a little place by your side. I love you, ma.",
    },
    replayLabel: "Begin again",
  },
};
