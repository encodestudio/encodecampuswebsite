import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { useReveal } from "../lib/hooks.jsx";

export function Button({ to, href, variant = "primary", size, arrow = false, icon, children, className = "", ...rest }) {
  const cls = ["btn", `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(" ");
  const content = (
    <>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {arrow && <Icon name="arrow-right" size={18} className="btn__arrow" />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}

export function TextLink({ to, children, className = "" }) {
  return (
    <Link to={to} className={`text-link ${className}`.trim()}>
      <span>{children}</span>
      <Icon name="arrow-right" size={16} />
    </Link>
  );
}

/** Scroll-reveal wrapper. Keep `className` static — the hook mutates the DOM class list. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} style={{ "--d": `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

export function Section({ tone = "light", id, className = "", tight = false, children }) {
  return (
    <section id={id} className={`section section--${tone} ${tight ? "section--tight" : ""} ${className}`.trim()}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, align = "left", as: H = "h2", className = "", children }) {
  return (
    <Reveal className={`shead shead--${align} ${className}`.trim()}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <H className="shead__title">{title}</H>
      {lead && <p className="shead__lead">{lead}</p>}
      {children}
    </Reveal>
  );
}

export function Chip({ children, tone = "blue", icon, className = "" }) {
  return (
    <span className={`chip chip--${tone} ${className}`.trim()}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

export function IconTile({ name, tone = "blue", size = 22 }) {
  return (
    <span className={`icontile icontile--${tone}`}>
      <Icon name={name} size={size} />
    </span>
  );
}

export function Check({ children }) {
  return (
    <li className="check">
      <Icon name="tick" size={16} stroke={2.2} />
      <span>{children}</span>
    </li>
  );
}

export function StatusDot({ tone = "ok", label }) {
  return (
    <span className={`status status--${tone}`}>
      <i aria-hidden="true" />
      {label}
    </span>
  );
}
