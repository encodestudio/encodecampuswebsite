import { Button } from "../components/ui.jsx";
import { PageHero } from "../components/sections/Common.jsx";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This page isn't part of the platform."
      lead="The link may be old or mistyped. Let's get you back on track."
      actions={<><Button to="/" size="lg" arrow>Back to home</Button><Button to="/features" size="lg" variant="secondary">Browse modules</Button></>}
    />
  );
}
