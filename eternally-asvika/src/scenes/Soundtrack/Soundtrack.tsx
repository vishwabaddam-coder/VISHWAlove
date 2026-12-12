import { ArrowRight } from "../../components/Icons";
import { MusicPlayer } from "../../components/MusicPlayer/MusicPlayer";
import { content } from "../../content/personalContent";
import type { SceneProps } from "../types";

/** Chapter 04 — a quiet room, a record, and a song that starts only when she chooses. */
export function Soundtrack({ onNext }: SceneProps) {
  const { chapters, track, recipient } = content;
  return (
    <section className="scene" aria-labelledby="t-title">
      <header className="scene__head">
        <p className="eyebrow">Chapter 04</p>
        <h2 id="t-title" className="title">
          {chapters.soundtrack.title}
        </h2>
      </header>

      <div className="scene__body">
        <MusicPlayer track={track} recipient={recipient} />
      </div>

      <footer className="scene__foot">
        <span className="hint">{chapters.soundtrack.hint}</span>
        <button type="button" className="link" onClick={onNext}>
          Continue <ArrowRight />
        </button>
      </footer>
    </section>
  );
}
