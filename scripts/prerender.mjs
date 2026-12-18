// Build-time static site generation.
//   1. `vite build`                 -> dist/index.html (template) + hashed assets
//   2. `vite build --ssr`           -> dist-server/entry-server.js
//   3. this script                  -> dist/<route>.html for every route, 404.html,
//                                      sitemap.xml and robots.txt
// Cloudflare Pages then serves real HTML for each URL (good for SEO and first paint) and
// the client hydrates it.
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const SITE_URL = "https://encodecampus.encodestudio.in";

const server = await import(pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href);
const template = await fs.readFile(path.join(dist, "index.html"), "utf8");

if (!template.includes("<!--app-html-->") || !template.includes("<!--head-tags-->")) {
  throw new Error("dist/index.html is missing the <!--app-html--> / <!--head-tags--> placeholders");
}

const fill = (urlPath, htmlUrl = urlPath) => {
  const meta = server.metaFor(urlPath);
  const app = server.render(htmlUrl);
  return template.replace("<!--head-tags-->", server.headTags(meta)).replace("<!--app-html-->", app);
};

const write = async (rel, content) => {
  const file = path.join(dist, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
};

const paths = server.allPaths();
for (const p of paths) {
  // flat "<route>.html" so Cloudflare Pages serves it at the extensionless URL (/pricing, no trailing slash)
  await write(p === "/" ? "index.html" : `${p.slice(1)}.html`, fill(p));
}

// 404 page (Cloudflare Pages serves 404.html with a 404 status for unknown URLs)
await write("404.html", fill("/page-not-found"));

const today = new Date().toISOString().slice(0, 10);
const urls = paths
  .map((p) => {
    const loc = p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`;
    const priority = p === "/" ? "1.0" : p.split("/").length > 2 ? "0.6" : "0.8";
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join("\n");
await write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// dist-server is a build intermediate; nothing in it should ship.
await fs.rm(path.join(root, "dist-server"), { recursive: true, force: true });

console.log(`Prerendered ${paths.length} pages + 404, sitemap.xml, robots.txt`);
