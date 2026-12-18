import { useEffect } from "react";
import { Route, Routes, useLocation, useParams } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { NOT_FOUND, ROUTES } from "./routes.jsx";
import { fullTitle } from "./lib/seo.js";

/** Keeps <title> / description in sync during client-side navigation (prerendered HTML already has them). */
function useDocumentMeta({ title, description, noindex }) {
  useEffect(() => {
    document.title = fullTitle(title);
    const set = (sel, attr, val) => {
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", fullTitle(title));
    set('meta[property="og:description"]', "content", description);
    set('link[rel="canonical"]', "href", `${location.origin}${location.pathname === "/" ? "/" : location.pathname.replace(/\/$/, "")}`);
    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex && !robots) {
      const m = document.createElement("meta");
      m.name = "robots";
      m.content = "noindex, nofollow";
      document.head.appendChild(m);
    } else if (!noindex && robots) robots.remove();
  }, [title, description, noindex]);
}

function Page({ def }) {
  const params = useParams();
  useDocumentMeta(def.meta(params));
  const { Component } = def;
  return <Component />;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Routes>
          {ROUTES.map((def) => <Route key={def.pattern} path={def.pattern} element={<Page def={def} />} />)}
          <Route path="*" element={<Page def={NOT_FOUND} />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
