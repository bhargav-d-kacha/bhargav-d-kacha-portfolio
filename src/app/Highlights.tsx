import { useState, type CSSProperties } from "react";
import { highlights } from "./resume";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// Two requests reach the idempotency check; only the first is charged.
const Payments = () => (
  <>
    <path className="f-line" d="M24 22 L100 42 M24 62 L100 42 M100 42 H176" />
    <circle className="f-soft" cx="24" cy="22" r="8" />
    <circle className="f-soft" cx="24" cy="62" r="8" />
    <circle className="f-main f-first" cx="24" cy="22" r="6" />
    <circle className="f-main f-retry" cx="24" cy="62" r="6" />
    <rect className="f-main f-gate" x="94" y="22" width="12" height="40" rx="2" />
    <g className="f-paid">
      <circle className="f-main" cx="176" cy="42" r="17" />
      <path className="f-tick" d="M168 42 l6 6 l11 -12" />
    </g>
  </>
);

// Products stream through three queue lanes.
const Products = () => (
  <>
    <path className="f-line" d="M0 26 H200 M0 52 H200 M0 78 H200" />
    {range(3).map((lane) => (
      <g key={lane} className="f-queue" style={{ animationDelay: `${0.4 + lane * 0.2}s` }}>
        {range(26).map((i) => (
          <rect key={i} className={(i + lane) % 3 ? "f-main" : "f-soft"} x={i * 23 + lane * 7 + 2} y={lane * 26 + 9} width="15" height="15" rx="2" />
        ))}
      </g>
    ))}
  </>
);

// Seats sell in scattered order, in batches to keep the animation light.
const seat = (i: number) => ({ x: (i % 12) * 16.6 + 2, y: Math.floor(i / 12) * 20 + 4, width: 12, height: 14, rx: 3 });
const Bookings = () => (
  <>
    {range(48).map((i) => <rect key={i} className="f-soft" {...seat(i)} />)}
    {range(9).map((batch) => (
      <g key={batch} className="f-main f-seat" style={{ animationDelay: `${0.4 + batch * 0.26}s` }}>
        {range(48).filter((i) => Math.floor(((i * 29) % 48) / 5) === batch).map((i) => <rect key={i} {...seat(i)} />)}
      </g>
    ))}
  </>
);

// Response times shrink. Illustrative only, so no figures are shown.
const Apis = () => (
  <>
    {[[190, 44], [150, 30], [172, 52], [120, 24]].map(([before, after], i) => (
      <g key={i} transform={`translate(4 ${i * 20 + 5})`}>
        <rect className="f-soft" width={before} height="12" rx="2" />
        <rect className="f-main f-bar" style={{ "--from": before / after, animationDelay: `${0.7 + i * 0.25}s` } as CSSProperties} width={after} height="12" rx="2" />
      </g>
    ))}
  </>
);

const figures = [Payments, Products, Bookings, Apis];

function Card({ value, note, index }: { value: string; note: string; index: number }) {
  const [run, setRun] = useState(0); // a new key restarts the figure's animation
  const Figure = figures[index];
  return (
    <li onPointerEnter={() => setRun((n) => n + 1)}>
      <svg key={run} viewBox="0 0 200 84" aria-hidden="true"><Figure /></svg>
      <strong>{value}</strong> <span>{note}</span>
    </li>
  );
}

export function Highlights() {
  return (
    <ul className="highlights" aria-label="Highlights">
      {highlights.map(([value, note], i) => <Card key={value} value={value} note={note} index={i} />)}
    </ul>
  );
}
