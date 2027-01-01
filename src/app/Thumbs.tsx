// Illustrations of what each project does. They are drawings, not screenshots.
import type { CSSProperties, ReactElement } from "react";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const wait = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

// A venue filling up, then one ticket issued.
function Venue() {
  const seats = range(5).flatMap((row) => range(11 + row * 2).map((i) => {
    const n = 11 + row * 2;
    const angle = ((i / (n - 1)) * 130 + 25) * (Math.PI / 180);
    const r = 48 + row * 15.5;
    return { x: 116 - Math.cos(angle) * r, y: 30 + Math.sin(angle) * r, order: (i * 7 + row * 5) % 8 };
  }));
  return (
    <>
      <path className="t-line" d="M84 26 Q116 50 148 26" />
      <rect className="t-main" x="86" y="12" width="60" height="9" rx="3" />
      {seats.map((s, i) => <circle key={i} className="t-soft" cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r="4.6" />)}
      {range(7).map((batch) => (
        <g key={batch} className="t-main a-in" style={wait(0.5 + batch * 0.25)}>
          {seats.filter((s) => s.order === batch).map((s, i) => <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r="4.6" />)}
        </g>
      ))}
      <g className="a-right" style={wait(2.3)}>
        <path className="t-card" d="M234 48 h66 a5 5 0 0 1 5 5 v26 a8 8 0 0 0 0 16 v32 a5 5 0 0 1 -5 5 h-66 a5 5 0 0 1 -5 -5 v-32 a8 8 0 0 0 0 -16 v-26 a5 5 0 0 1 5 -5 z" />
        <rect className="t-main" x="240" y="60" width="36" height="6" rx="3" />
        <path className="t-dash" d="M240 87 H294" />
        <path className="t-bars" d="M242 102 v18 M248 102 v18 M256 102 v18 M260 102 v18 M268 102 v18 M276 102 v18 M280 102 v18 M290 102 v18" />
      </g>
    </>
  );
}

// A scanned document fills in the form beside it.
function Scan() {
  return (
    <>
      <rect className="t-card" x="28" y="20" width="104" height="140" rx="5" />
      {[36, 50, 78, 92, 120, 134].map((y, i) => <rect key={y} className="t-soft" x="40" y={y} width={[52, 78, 70, 40, 80, 58][i]} height="6" rx="3" />)}
      {[62, 104, 146].map((y, i) => <rect key={y} className="t-main a-in" style={wait(0.8 + i * 0.55)} x="40" y={y} width={[44, 60, 36][i]} height="7" rx="3" />)}
      <g className="a-scan"><rect className="t-main" x="20" y="18" width="120" height="3" rx="1.5" /></g>
      {[34, 80, 126].map((y, i) => (
        <g key={y}>
          <path className="t-dash" d={`M140 ${65 + i * 42} C164 ${65 + i * 42} 160 ${y + 14} 182 ${y + 14}`} />
          <rect className="t-field" x="184" y={y} width="112" height="28" rx="5" />
          <rect className="t-main a-grow" style={wait(1.1 + i * 0.55)} x="194" y={y + 10} width={[52, 74, 44][i]} height="8" rx="4" />
          <path className="t-check a-in" style={wait(1.5 + i * 0.55)} d={`M276 ${y + 14} l4 4 l8 -9`} />
        </g>
      ))}
    </>
  );
}

// Products flow through queue lanes while the results climb.
function Pipeline() {
  return (
    <>
      <path className="t-line" d="M0 44 H320 M0 74 H320" />
      {range(2).map((lane) => (
        <g key={lane} className="a-flow" style={wait(0.2 + lane * 0.25)}>
          {range(22).map((i) => <rect key={i} className={(i + lane) % 4 ? "t-soft" : "t-main"} x={i * 30 + lane * 12 - 320} y={lane * 30 + 23} width="19" height="19" rx="3" />)}
        </g>
      ))}
      {[16, 24, 21, 34, 40, 37, 50, 58].map((h, i) => (
        <rect key={i} className={`a-rise ${i > 5 ? "t-main" : "t-soft"}`} style={wait(0.8 + i * 0.14)} x={28 + i * 34} y={164 - h} width="22" height={h} rx="3" />
      ))}
      <path className="t-line" d="M20 165 H300" />
    </>
  );
}

// Passages from company documents become a drafted reply that a person approves.
function Answer() {
  return (
    <>
      {[22, 72, 122].map((y, i) => (
        <g key={y}>
          <rect className="t-card" x="24" y={y} width="78" height="38" rx="5" />
          <rect className="t-soft" x="34" y={y + 9} width="54" height="5" rx="2.5" />
          <rect className={i === 1 ? "t-soft" : "t-main a-in"} style={wait(0.6 + i * 0.3)} x="34" y={y + 20} width={[46, 38, 52][i]} height="6" rx="3" />
        </g>
      ))}
      <path className="t-link a-draw" pathLength="1" style={wait(0.9)} d="M102 44 C134 44 128 70 156 70" />
      <path className="t-link a-draw" pathLength="1" style={wait(1.3)} d="M102 144 C134 144 128 92 156 92" />
      <path className="t-card" d="M164 34 h126 a6 6 0 0 1 6 6 v80 a6 6 0 0 1 -6 6 h-104 l-14 14 v-14 h-8 a6 6 0 0 1 -6 -6 v-80 a6 6 0 0 1 6 -6 z" />
      {[50, 66, 82].map((y, i) => <rect key={y} className="t-text a-grow" style={wait(1.7 + i * 0.35)} x="170" y={y} width={[108, 94, 64][i]} height="6" rx="3" />)}
      {[170, 196].map((x, i) => <rect key={x} className="t-main a-in" style={wait(2.7 + i * 0.15)} x={x} y="102" width="20" height="10" rx="5" />)}
      <g className="a-in" style={wait(3.2)}>
        <circle className="t-main" cx="288" cy="126" r="16" />
        <path className="t-tick" d="M280 126 l6 6 l10 -11" />
      </g>
    </>
  );
}

// A chat message becomes an expense card, which counts in the chart once approved.
function Expense() {
  return (
    <>
      <g className="a-in" style={wait(0.3)}>
        <path className="t-soft" d="M30 20 h104 a8 8 0 0 1 8 8 v18 a8 8 0 0 1 -8 8 h-88 l-12 10 v-10 h-4 a8 8 0 0 1 -8 -8 v-18 a8 8 0 0 1 8 -8 z" />
        <rect className="t-text" x="34" y="34" width="52" height="6" rx="3" />
        <rect className="t-main" x="92" y="34" width="34" height="6" rx="3" />
      </g>
      <g className="a-in" style={wait(0.9)}>
        <rect className="t-card" x="22" y="78" width="136" height="80" rx="6" />
        <circle className="t-soft" cx="42" cy="99" r="10" />
        <rect className="t-text" x="60" y="92" width="40" height="5" rx="2.5" />
        <rect className="t-soft" x="60" y="102" width="28" height="5" rx="2.5" />
        <rect className="t-main" x="114" y="94" width="34" height="9" rx="3" />
        <rect className="t-field" x="32" y="124" width="56" height="22" rx="5" />
        <rect className="t-field" x="96" y="124" width="52" height="22" rx="5" />
      </g>
      <g className="a-in" style={wait(1.7)}>
        <rect className="t-main" x="32" y="124" width="56" height="22" rx="5" />
        <path className="t-tick" d="M53 135 l5 5 l10 -11" />
      </g>
      <path className="t-link a-draw" pathLength="1" style={wait(2)} d="M158 118 H184" />
      <rect className="t-card" x="188" y="20" width="110" height="138" rx="6" />
      <rect className="t-soft" x="200" y="32" width="46" height="6" rx="3" />
      {[34, 52, 42, 78].map((h, i) => (
        <rect key={i} className={`a-rise ${i === 3 ? "t-main" : "t-soft"}`} style={wait(i === 3 ? 2.4 : 0.5 + i * 0.15)} x={202 + i * 22} y={144 - h} width="15" height={h} rx="3" />
      ))}
      <path className="t-line" d="M198 145 H288" />
    </>
  );
}

// Products go into the cart, then the order is paid.
function Store() {
  const picked = [1, 3, 5];
  return (
    <>
      {range(6).map((i) => {
        const x = 24 + (i % 3) * 60;
        const y = 22 + Math.floor(i / 3) * 72;
        return (
          <g key={i}>
            <rect className="t-card" x={x} y={y} width="50" height="62" rx="5" />
            <rect className="t-soft" x={x + 7} y={y + 7} width="36" height="28" rx="3" />
            {picked.includes(i) && <rect className="t-main a-in" style={wait(0.6 + picked.indexOf(i) * 0.6)} x={x + 7} y={y + 7} width="36" height="28" rx="3" />}
            <rect className="t-soft" x={x + 7} y={y + 42} width="30" height="4" rx="2" />
            <rect className="t-soft" x={x + 7} y={y + 50} width="18" height="4" rx="2" />
          </g>
        );
      })}
      <rect className="t-card" x="212" y="22" width="86" height="134" rx="5" />
      {range(3).map((i) => (
        <g key={i} className="a-right" style={wait(0.8 + i * 0.6)}>
          <rect className="t-main" x="221" y={34 + i * 24} width="15" height="15" rx="3" />
          <rect className="t-text" x="243" y={39 + i * 24} width={[44, 34, 40][i]} height="5" rx="2.5" />
        </g>
      ))}
      <path className="t-line" d="M221 110 H289" />
      <rect className="t-field" x="221" y="121" width="68" height="24" rx="5" />
      <g className="a-in" style={wait(2.8)}>
        <rect className="t-main" x="221" y="121" width="68" height="24" rx="5" />
        <path className="t-tick" d="M247 133 l5 5 l10 -11" />
      </g>
    </>
  );
}

// A task moves across the board while others appear live.
function Board() {
  return (
    <>
      {range(3).map((col) => (
        <g key={col}>
          <rect className="t-card" x={22 + col * 95} y="16" width="86" height="148" rx="6" />
          <rect className={col === 2 ? "t-main" : "t-soft"} x={32 + col * 95} y="27" width={[34, 44, 30][col]} height="6" rx="3" />
        </g>
      ))}
      {[[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]].map(([col, row], i) => (
        <g key={i} className="a-in" style={wait(0.3 + i * 0.18)}>
          <rect className="t-soft" x={30 + col * 95} y={44 + row * 38} width="70" height="31" rx="4" />
          <rect className="t-text" x={37 + col * 95} y={52 + row * 38} width={[48, 38, 52, 42, 46][i]} height="4" rx="2" />
          <rect className="t-text" x={37 + col * 95} y={61 + row * 38} width={[28, 34, 22, 30, 26][i]} height="4" rx="2" />
        </g>
      ))}
      <g className="a-move">
        <rect className="t-main" x="220" y="82" width="70" height="31" rx="4" />
        <path className="t-tick" d="M247 98 l5 5 l11 -12" />
      </g>
    </>
  );
}

const thumbs: Record<string, [() => ReactElement, string]> = {
  "OnTour Tickets": [Venue, "#f2b84b"],
  "GW Electric": [Scan, "#52c5da"],
  Profitzon: [Pipeline, "#f58d56"],
  ResolveDesk: [Answer, "#a99bf5"],
  "SpendWise AI": [Expense, "#5fd0a5"],
  "E-commerce Platform": [Store, "#f28bb0"],
  "Task Management System": [Board, "#7fb0ff"],
};

export function Thumb({ name }: { name: string }) {
  const [Drawing, color] = thumbs[name];
  return (
    <svg className="thumb" viewBox="0 0 320 180" aria-hidden="true" style={{ "--t": color } as CSSProperties}><Drawing /></svg>
  );
}
