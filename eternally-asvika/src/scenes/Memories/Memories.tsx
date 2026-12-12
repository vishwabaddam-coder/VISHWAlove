import { ArrowRight } from "../../components/Icons";
import { MemoryGallery } from "../../components/MemoryGallery/MemoryGallery";
import { content } from "../../content/personalContent";
import type { SceneProps } from "../types";

/** Chapter 06 — her photographs, her captions. */
export function Memories({ onNext }: SceneProps) {
  const { chapters, memories } = content;
  return (
    <section className="scene" aria-labelledby="m-title">
      <header className="scene__head">
        <p className="eyebrow">Chapter 06</p>
        <h2 id="m-title" className="title">
          {chapters.memories.title}
        </h2>
      </header>

      <div className="scene__body">
        <MemoryGallery memories={memories} />
      </div>

      <footer className="scene__foot">
        <span className="hint">{chapters.memories.hint}</span>
        <button type="button" className="link" onClick={onNext}>
          Continue <ArrowRight />
        </button>
      </footer>
    </section>
  );
}
