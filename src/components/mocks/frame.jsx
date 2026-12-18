import Icon from "../Icon.jsx";

/** Browser-style window chrome. Deliberately neutral label — never a fake customer URL. */
export function MockWindow({ title = "Encode Campus", children, className = "", note = true }) {
  return (
    <figure className={`mkwin ${className}`.trim()}>
      <div className="mkwin__bar">
        <i /><i /><i />
        <span>{title}</span>
      </div>
      <div className="mkwin__body">{children}</div>
      {note && <figcaption className="mkwin__note">Illustrative data</figcaption>}
    </figure>
  );
}

/** Phone frame for parent / teacher app mock-ups. */
export function Phone({ children, className = "", label = "Illustrative app screen" }) {
  return (
    <figure className={`phone ${className}`.trim()} aria-label={label}>
      <div className="phone__notch" />
      <div className="phone__screen">{children}</div>
    </figure>
  );
}

export function Avatar({ name, tone = "blue", size = 36 }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return (
    <span className={`avatar avatar--${tone}`} style={{ "--s": `${size}px` }} aria-hidden="true">{initials}</span>
  );
}

export function MockTitle({ icon, children, right }) {
  return (
    <div className="mk-title">
      <h5>{icon && <Icon name={icon} size={16} />}{children}</h5>
      {right}
    </div>
  );
}
