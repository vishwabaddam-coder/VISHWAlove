import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Memory } from "../../content/types";
import { cleanText, isPlaceholder } from "../../utils";
import { Lightbox } from "./Lightbox";
import { Photo } from "./Photo";
import "./MemoryGallery.css";

/** Reveals an item once, the first time it scrolls into view. */
function Reveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <figure ref={ref} className={`${className} ${shown ? "is-in" : ""}`}>
      {children}
    </figure>
  );
}

/**
 * A single vertical story rather than a grid: each photograph keeps its own
 * proportion, and the column drifts left and right like a printed spread.
 */
export function MemoryGallery({ memories }: { memories: Memory[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ol className="mem">
        {memories.map((m, i) => (
          <li key={m.id} className={`mem__item mem__item--${i % 2 === 0 ? "a" : "b"}`}>
            <Reveal className="mem__fig">
              <button
                type="button"
                className={`mem__open mem__open--${m.shape}`}
                onClick={() => setOpen(i)}
                aria-label={`Open memory ${i + 1}: ${cleanText(m.caption)}`}
              >
                <Photo memory={m} mode="strip" />
              </button>
              <figcaption>
                <span className="mem__date">
                  {cleanText(m.date)}
                  {isPlaceholder(m.caption) && <span className="tag">placeholder</span>}
                </span>
                <span className="mem__caption">{cleanText(m.caption)}</span>
              </figcaption>
            </Reveal>
          </li>
        ))}
      </ol>

      {open !== null && (
        <Lightbox
          memories={memories}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
