interface Props {
  titles: string[];
  current: number;
  furthest: number;
  onGo: (index: number) => void;
}

/**
 * Seven hairline segments. Visited chapters can be revisited; chapters not yet
 * reached stay inert so the story keeps its order.
 */
export function ProgressIndicator({ titles, current, furthest, onGo }: Props) {
  return (
    <nav aria-label="Chapters">
      <ol className="progress">
        {titles.map((title, i) => {
          const reachable = i <= furthest;
          return (
            <li key={title}>
              <button
                type="button"
                className={i <= furthest ? "is-visited" : undefined}
                aria-current={i === current ? "step" : undefined}
                aria-label={`Chapter ${i + 1}: ${title}`}
                disabled={!reachable}
                onClick={() => onGo(i)}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
