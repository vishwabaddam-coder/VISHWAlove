export interface Star {
  id: string;
  /** Position inside the sky, 0-100 (percent of width / height). */
  x: number;
  y: number;
  /** Short heading shown above the message. */
  label: string;
  message: string;
}

export interface GardenRose {
  id: string;
  x: number;
  y: number;
  /** 1 = normal size. Use a larger one for a single "hero" rose. */
  size: number;
  label: string;
  message: string;
}

export interface Track {
  /** Path inside public/, e.g. "audio/asvika-voice-note.mp3". */
  src: string;
  title: string;
  artist: string;
  /** Optional cover image inside public/. If missing, a drawn label is used. */
  artwork?: string;
  /** A line shown under the title. Optional. */
  note?: string;
}

export interface Memory {
  id: string;
  /** Path inside public/, e.g. "photos/memory-01.png". */
  src: string;
  alt: string;
  caption: string;
  date: string;
  /** Controls the editorial rhythm of the gallery strip. */
  shape: "portrait" | "landscape" | "square";
}

export interface Letter {
  salutation: string;
  /** One string per paragraph. Blank strings are ignored. */
  paragraphs: string[];
  signoff: string;
  signature: string;
}

export interface PersonalContent {
  recipient: string;
  motto: string;
  opening: { line: string; enterLabel: string; hint: string };
  chapters: {
    universe: { title: string; hint: string };
    garden: { title: string; hint: string };
    soundtrack: { title: string; hint: string };
    letter: { title: string; hint: string };
    memories: { title: string; hint: string };
    finale: { title: string };
  };
  stars: Star[];
  roses: GardenRose[];
  track: Track;
  letter: Letter;
  memories: Memory[];
  finale: {
    message: string;
    signature: string;
    /** Optional. Leave `date` empty ("") to hide the day counter. Format: YYYY-MM-DD. */
    since: { date: string; label: string };
    surprise: {
      enabled: boolean;
      buttonLabel: string;
      title: string;
      message: string;
    };
    replayLabel: string;
  };
}
