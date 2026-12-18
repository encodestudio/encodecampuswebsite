import { useId, useState } from "react";
import { useReveal } from "../lib/hooks.jsx";

/* Lightweight, dependency-free SVG/HTML charts. Server-rendered in their final
   state; CSS animates them in (only when scripting is enabled) once they scroll
   into view, so there are no layout shifts and no hydration mismatches. */

/** Wrapper that gets `.is-visible` when scrolled into view and drives the CSS animations. */
export function ChartFrame({ className = "", children, ...rest }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`rc ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

/** Catmull-Rom spline -> cubic Bézier path through the points. */
export function smoothPath(pts, tension = 0.5) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) * tension) / 3;
    const c1y = p1[1] + ((p2[1] - p0[1]) * tension) / 3;
    const c2x = p2[0] - ((p3[0] - p1[0]) * tension) / 3;
    const c2y = p2[1] - ((p3[1] - p1[1]) * tension) / 3;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/* ---------------------------------------------------------------- line / area */
export function LineChart({
  data, labels, w = 520, h = 220, min, max, unit = "", color = "var(--blue)",
  area = true, interactive = false, ticks = 4, dots = true, format = (v) => v, name = "Value", className = "",
}) {
  const id = useId().replace(/:/g, "");
  const [hover, setHover] = useState(null);
  const pad = { l: 40, r: 12, t: 14, b: 26 };
  const lo = min ?? Math.floor(Math.min(...data) - 1);
  const hi = max ?? Math.ceil(Math.max(...data) + 1);
  const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, data.length - 1);
  const y = (v) => pad.t + (1 - (v - lo) / (hi - lo || 1)) * (h - pad.t - pad.b);
  const pts = data.map((v, i) => [x(i), y(v)]);
  const line = smoothPath(pts);
  const areaPath = `${line} L ${x(data.length - 1)} ${h - pad.b} L ${x(0)} ${h - pad.b} Z`;
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => lo + ((hi - lo) * i) / ticks);

  const onMove = (e) => {
    if (!interactive) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * w;
    const i = Math.round(((px - pad.l) / (w - pad.l - pad.r)) * (data.length - 1));
    setHover(Math.min(data.length - 1, Math.max(0, i)));
  };

  return (
    <ChartFrame className={`linechart ${className}`.trim()}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${name} chart`} onPointerMove={onMove} onPointerLeave={() => setHover(null)} style={{ "--c": color }}>
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--c)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--c)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} className="grid-line" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="axis">{Math.round(t * 10) / 10}{unit}</text>
          </g>
        ))}
        {labels?.map((l, i) => (
          <text key={l + i} x={x(i)} y={h - 6} textAnchor="middle" className="axis">{l}</text>
        ))}
        {area && <path d={areaPath} fill={`url(#g${id})`} className="area" />}
        <path d={line} pathLength="1" className="draw line" />
        {dots && data.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 5 : 3.2} className="dot" />)}
        {hover != null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={h - pad.b} className="cross" />}
      </svg>
      {hover != null && (
        <div className="tip" style={{ left: `${(x(hover) / w) * 100}%` }}>
          <span>{labels?.[hover]}</span>
          <strong>{format(data[hover])}{unit}</strong>
        </div>
      )}
    </ChartFrame>
  );
}

/* ------------------------------------------------------------------ bar chart */
export function BarChart({ data, w = 520, h = 220, max, unit = "", color = "var(--blue)", highlight, ticks = 4, className = "", name = "Values" }) {
  const pad = { l: 40, r: 8, t: 14, b: 26 };
  const hi = max ?? Math.ceil(Math.max(...data.map((d) => d.value)) * 1.1);
  const bw = (w - pad.l - pad.r) / data.length;
  const y = (v) => pad.t + (1 - v / hi) * (h - pad.t - pad.b);
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => (hi * i) / ticks);
  return (
    <ChartFrame className={`barchart ${className}`.trim()}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${name} chart`} style={{ "--c": color }}>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} className="grid-line" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="axis">{Math.round(t)}{unit}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const bx = pad.l + i * bw + bw * 0.2;
          return (
            <g key={d.label}>
              <rect x={bx} y={y(d.value)} width={bw * 0.6} height={h - pad.b - y(d.value)} rx="5" className={`bar ${highlight === i ? "bar--hi" : ""}`} style={{ "--i": i }} />
              <text x={bx + bw * 0.3} y={h - 6} textAnchor="middle" className="axis">{d.label}</text>
            </g>
          );
        })}
      </svg>
    </ChartFrame>
  );
}

/* ---------------------------------------------------- horizontal progress bars */
export function HBars({ rows, unit = "%", max = 100, className = "" }) {
  return (
    <ChartFrame className={`hbars ${className}`.trim()}>
      {rows.map((r, i) => (
        <div className="hbar" key={r.label}>
          <div className="hbar__top">
            <span>{r.label}</span>
            <strong className="mono-num">{r.value}{unit}</strong>
          </div>
          <div className="hbar__track">
            <i className={`hbar__fill ${r.tone ? `hbar__fill--${r.tone}` : ""}`} style={{ "--w": `${(r.value / max) * 100}%`, "--i": i }} />
          </div>
        </div>
      ))}
    </ChartFrame>
  );
}

/* ------------------------------------------------------------------ gauge ring */
export function Gauge({ value, size = 150, label, sub, stroke = 10, color = "var(--cyan)", track = "rgba(255,255,255,0.12)", className = "" }) {
  const r = 50 - stroke / 2;
  return (
    <ChartFrame className={`gauge ${className}`.trim()} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" role="img" aria-label={`${label || "Score"} ${value} out of 100`}>
        <circle cx="50" cy="50" r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" pathLength="100"
          className="gauge__arc" style={{ "--v": value }} transform="rotate(-90 50 50)" />
      </svg>
      <div className="gauge__text">
        <strong className="mono-num">{value}</strong>
        {sub && <span>{sub}</span>}
      </div>
    </ChartFrame>
  );
}

/* -------------------------------------------------------------- donut segments */
export function Donut({ segments, size = 140, stroke = 14, center, className = "" }) {
  const r = 50 - stroke / 2;
  const total = segments.reduce((a, s) => a + s.value, 0);
  let acc = 0;
  return (
    <ChartFrame className={`donut ${className}`.trim()} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" role="img" aria-label="Distribution chart">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        {segments.map((s, i) => {
          const len = (s.value / total) * 100;
          const el = (
            <circle key={s.label} cx="50" cy="50" r={r} fill="none" stroke={s.color} strokeWidth={stroke} pathLength="100"
              strokeDasharray={`${Math.max(0, len - 1.2)} 100`} strokeDashoffset={-acc} className="donut__seg" style={{ "--i": i }}
              transform="rotate(-90 50 50)" />
          );
          acc += len;
          return el;
        })}
      </svg>
      {center && <div className="gauge__text">{center}</div>}
    </ChartFrame>
  );
}

/* ----------------------------------------------------------------- sparkline */
export function Sparkline({ data, w = 120, h = 36, color = "var(--blue)" }) {
  const lo = Math.min(...data), hi = Math.max(...data);
  const pts = data.map((v, i) => [(i * (w - 4)) / (data.length - 1) + 2, h - 3 - ((v - lo) / (hi - lo || 1)) * (h - 6)]);
  return (
    <ChartFrame className="spark">
      <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" style={{ "--c": color }}>
        <path d={smoothPath(pts)} pathLength="1" className="draw line" />
      </svg>
    </ChartFrame>
  );
}

/* -------------------------------------------------------------------- funnel */
export function Funnel({ stages, className = "" }) {
  const top = stages[0].value;
  return (
    <ChartFrame className={`funnel ${className}`.trim()}>
      {stages.map((s, i) => (
        <div className="funnel__row" key={s.label}>
          <span className="funnel__label">{s.label}</span>
          <div className="funnel__track">
            <i className="funnel__bar" style={{ "--w": `${Math.max(14, (s.value / top) * 100)}%`, "--i": i }}>
              <b className="mono-num">{s.value.toLocaleString("en-IN")}</b>
            </i>
          </div>
          <span className="funnel__pct mono-num">{i === 0 ? "" : `${Math.round((s.value / stages[i - 1].value) * 100)}%`}</span>
        </div>
      ))}
    </ChartFrame>
  );
}

/* ------------------------------------------------------------------- heatmap */
export function Heatmap({ rows, cols, values, className = "" }) {
  return (
    <ChartFrame className={`heatmap ${className}`.trim()}>
      <div className="heatmap__grid" style={{ "--cols": cols.length }}>
        <span />
        {cols.map((c) => <span key={c} className="heatmap__col">{c}</span>)}
        {rows.map((r, ri) => (
          <div className="heatmap__row" key={r}>
            <span className="heatmap__rowlabel">{r}</span>
            {values[ri].map((v, ci) => (
              <i key={ci} className="heatmap__cell" data-low={v < 90 ? "" : undefined} style={{ "--v": v, "--i": ri + ci }} title={`${r} · ${cols[ci]}: ${v}%`} />
            ))}
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}
