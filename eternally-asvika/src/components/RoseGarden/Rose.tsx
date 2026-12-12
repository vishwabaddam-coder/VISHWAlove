/**
 * One hand-built SVG rose, seen from above: rounded petals in four
 * overlapping rings around a tight spiral heart. Each ring is its own <g>,
 * so the bloom opens ring by ring (transform + opacity only). Depth comes
 * from palette steps and fine edge lines, not from gradients.
 */
const PETAL = "M50 52 C28 48 22 26 36 15 C44 9 56 9 64 15 C78 26 72 48 50 52 Z";
const EDGE = "M37 17 C45 11.5 55 11.5 63 17";

function ring(
  count: number,
  offset: number,
  scale: number,
  fill: string,
  stroke: string,
  edge: string | null,
) {
  return Array.from({ length: count }, (_, i) => {
    const t = `rotate(${offset + (360 / count) * i} 50 50) translate(50 50) scale(${scale}) translate(-50 -50)`;
    return (
      <g key={i} transform={t}>
        <path d={PETAL} fill={fill} stroke={stroke} strokeWidth={0.9} />
        {edge && (
          <path d={EDGE} fill="none" stroke={edge} strokeWidth={1.1} strokeLinecap="round" opacity={0.55} />
        )}
      </g>
    );
  });
}

export function Rose() {
  return (
    <svg className="rose" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g className="rose__layer rose__layer--1">{ring(5, 0, 1, "#6e3156", "#431a35", null)}</g>
      <g className="rose__layer rose__layer--2">{ring(5, 36, 0.8, "#8c456d", "#52243f", "#c47aa0")}</g>
      <g className="rose__layer rose__layer--3">{ring(4, 18, 0.6, "#b8688f", "#6e3156", "#e8a9c6")}</g>
      <g className="rose__layer rose__layer--4">
        {ring(3, 52, 0.4, "#d88daf", "#8c456d", "#f5d3e2")}
        <path
          d="M50 43 C57 43 59 51 53 54 C47 56.5 42.5 52 44.5 47.5 C46.5 44 51.5 45 51.5 48.5"
          fill="none"
          stroke="#6e3156"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
