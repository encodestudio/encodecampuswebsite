import { useState } from "react";
import Icon from "../Icon.jsx";
import { TextLink } from "../ui.jsx";
import { DashboardMock, MockWindow, ParentApp, Phone, TeacherApp } from "../mocks/index.jsx";
import { PEOPLE_VIEWS } from "../../data/product.js";

const ORDER = ["management", "teacher", "parent"];

/** "One platform, every role": pick a role and see their experience. */
export default function Roles() {
  const [role, setRole] = useState("management");
  const v = PEOPLE_VIEWS[role];
  return (
    <div className="roles">
      <div className="roles__tabs" role="tablist" aria-label="Role">
        {ORDER.map((r) => (
          <button key={r} role="tab" type="button" aria-selected={role === r} className={role === r ? "is-active" : ""} onClick={() => setRole(r)}>
            {PEOPLE_VIEWS[r].label}
          </button>
        ))}
      </div>
      <div className="roles__body" role="tabpanel">
        <div className="roles__copy">
          <h3>{v.line}</h3>
          <ul className="checks">
            {v.items.map((it) => <li key={it} className="check"><Icon name="tick" size={16} stroke={2.2} /><span>{it}</span></li>)}
          </ul>
          <TextLink to="/product-tour">Take the product tour</TextLink>
        </div>
        <div className="roles__device">
          {role === "management" && <MockWindow title="Encode Campus · Overview"><DashboardMock compact /></MockWindow>}
          {role === "teacher" && <Phone><TeacherApp /></Phone>}
          {role === "parent" && <Phone><ParentApp /></Phone>}
        </div>
      </div>
    </div>
  );
}
