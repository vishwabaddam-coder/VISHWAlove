import { useCallback, useState } from "react";
import { ArrowRight } from "../../components/Icons";
import { Note } from "../../components/Note";
import { RoseGarden } from "../../components/RoseGarden/RoseGarden";
import { content } from "../../content/personalContent";
import type { SceneProps } from "../types";

/** Chapter 03 — a dark garden; a few roses open, each holds a message. */
export function Garden({ onNext }: SceneProps) {
  const { roses, chapters } = content;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set());

  const select = useCallback((id: string) => {
    setActiveId(id);
    setSeen((prev) => new Set(prev).add(id));
  }, []);

  const active = roses.find((r) => r.id === activeId);

  return (
    <section className="scene" aria-labelledby="g-title">
      <header className="scene__head">
        <p className="eyebrow">Chapter 03</p>
        <h2 id="g-title" className="title">
          {chapters.garden.title}
        </h2>
      </header>

      <div className="scene__body">
        <RoseGarden roses={roses} activeId={activeId} seen={seen} onSelect={select} />
      </div>

      <Note
        idle={chapters.garden.hint}
        label={active?.label}
        message={active?.message}
        messageKey={active?.id}
      />

      <footer className="scene__foot">
        <span className="hint" aria-label={`${seen.size} of ${roses.length} roses opened`}>
          {seen.size} / {roses.length}
        </span>
        <button type="button" className="link" onClick={onNext}>
          Continue <ArrowRight />
        </button>
      </footer>
    </section>
  );
}
