import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps the current chapter. It fades the chapter out while the next is
 * being prepared, and moves keyboard / screen-reader focus to the new
 * chapter when it appears.
 */
export function SceneHost({
  leaving,
  moveFocus,
  children,
}: {
  leaving: boolean;
  moveFocus: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (moveFocus) ref.current?.focus({ preventScroll: true });
  }, [moveFocus]);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className={`scene-host ${leaving ? "is-leaving" : ""}`}
    >
      {children}
    </div>
  );
}
