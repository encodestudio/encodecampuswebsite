import { Link } from "react-router-dom";

/** Official Encode Campus logo lockup. `light` uses the white (reversed) artwork for dark backgrounds. */
export default function Logo({ light = false, height = 38, to = "/", className = "" }) {
  const src = light ? "/brand/logo-white.png" : "/brand/logo.png";
  const width = Math.round(height * (760 / 148));
  return (
    <Link to={to} className={`logo ${className}`.trim()} aria-label="Encode Campus — home">
      <img src={src} alt="Encode Campus — Mentoring progress, managing excellence." width={width} height={height} decoding="async" />
    </Link>
  );
}
