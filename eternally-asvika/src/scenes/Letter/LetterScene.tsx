import { ArrowRight } from "../../components/Icons";
import { Letter } from "../../components/Letter/Letter";
import { content } from "../../content/personalContent";
import type { SceneProps } from "../types";

/** Chapter 05 — a sealed letter. The words are hers, so the page stays quiet. */
export function LetterScene({ onNext, reducedMotion }: SceneProps) {
  const { chapters, letter, recipient } = content;
  return (
    <section className="scene" aria-labelledby="l-title">
      <header className="scene__head">
        <p className="eyebrow">Chapter 05</p>
        <h2 id="l-title" className="title">
          {chapters.letter.title}
        </h2>
      </header>

      <div className="scene__body">
        <Letter
          letter={letter}
          initial={recipient.charAt(0).toUpperCase()}
          reducedMotion={reducedMotion}
        />
      </div>

      <footer className="scene__foot">
        <span className="hint">{chapters.letter.hint}</span>
        <button type="button" className="link" onClick={onNext}>
          Continue <ArrowRight />
        </button>
      </footer>
    </section>
  );
}
