import { Link, useParams } from "react-router-dom";
import { Chip, Reveal, Section } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { ARTICLES, ARTICLE_BY_SLUG } from "../data/resources.js";
import { fmtDate } from "./Resources.jsx";
import NotFound from "./NotFound.jsx";

export default function Article() {
  const { slug } = useParams();
  const a = ARTICLE_BY_SLUG[slug];
  if (!a) return <NotFound />;
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources", to: "/resources" }, { label: a.category }]}
        eyebrow={a.category}
        title={a.title}
        lead={a.excerpt}
      />
      <Section tight>
        <div className="article">
          <p className="article__meta">By Encode Campus · {fmtDate(a.date)} · {a.readMinutes} min read</p>
          <div className="prose">
            {a.body.map((b, i) =>
              b.h ? <h2 key={i}>{b.h}</h2> :
              b.ul ? <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul> :
              <p key={i}>{b.p}</p>,
            )}
          </div>
        </div>
      </Section>
      <Section tone="soft" tight>
        <h2 className="h3-lg">Keep reading</h2>
        <div className="grid cols-3 mt-24">
          {more.map((x) => (
            <Reveal key={x.slug}>
              <Link to={`/resources/${x.slug}`} className="card acard">
                <Chip tone="blue">{x.category}</Chip>
                <h3>{x.title}</h3>
                <span className="acard__meta">{x.readMinutes} min read <Icon name="arrow-up-right" size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTABand />
    </>
  );
}
