import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import type { Memory } from "../../content/types";
import { cleanText, isPlaceholder } from "../../utils";
import { ChevronLeft, ChevronRight, Close } from "../Icons";
import { Photo } from "./Photo";

interface Props {
  memories: Memory[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

/** Full-screen memory: photograph, caption, date. Swipe, arrows, Esc and buttons all work. */
export function Lightbox({ memories, index, onIndex, onClose }: Props) {
  const m = memories[index];
  const root = useRef<HTMLDivElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);
  const startX = useRef<number | null>(null);

  const prev = () => onIndex((index - 1 + memories.length) % memories.length);
  const next = () => onIndex((index + 1) % memories.length);

  // Focus management: move focus in, give it back on close.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    return () => before?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab" && root.current) {
        // Keep Tab inside the dialog.
        const f = root.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onPointerUp = (e: ReactPointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50 && memories.length > 1) (dx < 0 ? next : prev)();
  };

  const placeholder = isPlaceholder(m.caption) || isPlaceholder(m.date);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Memory ${index + 1} of ${memories.length}`}
      ref={root}
    >
      <button
        type="button"
        ref={closeBtn}
        className="lightbox__close"
        aria-label="Close"
        onClick={onClose}
      >
        <Close />
      </button>

      <div
        className="lightbox__stage"
        tabIndex={-1}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
      >
        <div className="lightbox__photo" key={m.id}>
          <Photo memory={m} mode="full" />
        </div>
      </div>

      <div className="lightbox__caption" key={`c-${m.id}`} aria-live="polite">
        <p className="lightbox__date">
          {cleanText(m.date)}
          {placeholder && <span className="tag">placeholder</span>}
        </p>
        <p className="lightbox__text">{cleanText(m.caption)}</p>
      </div>

      {memories.length > 1 && (
        <div className="lightbox__nav">
          <button type="button" aria-label="Previous memory" onClick={prev}>
            <ChevronLeft />
          </button>
          <span>
            {index + 1} / {memories.length}
          </span>
          <button type="button" aria-label="Next memory" onClick={next}>
            <ChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}
