import { useCallback, useState } from "react";
import { Constellation } from "../../components/Constellation/Constellation";
import { ArrowRight } from "../../components/Icons";
import { Note } from "../../components/Note";
import { content } from "../../content/personalContent";
import type { SceneProps } from "../types";

/** Chapter 02 — tap a star, read what it holds. */
export function Universe({ onNext }: SceneProps) {
  const { stars, chapters } = content;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set());

  const select = useCallback((id: string) => {
    setActiveId(id);
    setSeen((prev) => new Set(prev).add(id));
  }, []);

  const active = stars.find((s) => s.id === activeId);

  return (
    <section className="scene" aria-labelledby="u-title">
      <header className="scene__head">
        <p className="eyebrow">Chapter 02</p>
        <h2 id="u-title" className="title">
          {chapters.universe.title}
        </h2>
      </header>

      <div className="scene__body">
        <Constellation stars={stars} activeId={activeId} seen={seen} onSelect={select} />
      </div>

      <Note
        idle={chapters.universe.hint}
        label={active?.label}
        message={active?.message}
        messageKey={active?.id}
      />

      <footer className="scene__foot">
        <span className="hint" aria-label={`${seen.size} of ${stars.length} stars opened`}>
          {seen.size} / {stars.length}
        </span>
        <button type="button" className="link" onClick={onNext}>
          Continue <ArrowRight />
        </button>
      </footer>
    </section>
  );
}
