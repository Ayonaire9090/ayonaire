import fs from "node:fs";
import path from "node:path";
import { designRoutes } from "@/lib/design-routes";
import { DesignScripts } from "./design-scripts";

/**
 * Renders a page converted from an approved HTML design, exactly as designed.
 *
 * Each page lives in content/<page>/:
 *   - NN-*.html   one file per section (header, hero, …, footer), joined in page.json "order"
 *   - page.json   section order, stylesheet, scripts and the CSS scope class
 * and public/<page>/:
 *   - page.css    the design's CSS, scoped to the page's wrapper class so it can't affect other pages
 *   - js/*.js     the design's scripts, run in their original order by <DesignScripts />
 *
 * Text and images are edited in the section files. Links are mapped in lib/design-routes.ts.
 */
type PageConfig = {
  /** External stylesheets the design loads (e.g. Google Fonts). */
  links?: string[];
  order: string[];
  scripts: string[];
  css: string;
  scope: string;
  title: string;
  description: string;
  lang: string;
};

export function readDesignPage(contentDir: string) {
  const dir = path.join(process.cwd(), contentDir);
  const config: PageConfig = JSON.parse(fs.readFileSync(path.join(dir, "page.json"), "utf8"));
  const markup = config.order.map((file) => fs.readFileSync(path.join(dir, file), "utf8")).join("\n");
  return { config, markup };
}

type DesignPageProps = {
  /** Folder under the repo root, e.g. "content/programmes/fs-aiml". */
  contentDir: string;
  /** Fonts to preload, e.g. "/programmes/assets/fonts/jakarta.woff2". */
  preloadFonts?: string[];
};

export function DesignPage({ contentDir, preloadFonts = [] }: DesignPageProps) {
  const { config, markup } = readDesignPage(contentDir);

  return (
    <>
      {(config.links ?? []).map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      <link rel="stylesheet" href={config.css} precedence="default" />
      {/* Shared main menu: same links and sliding hover highlight on every page */}
      <link rel="stylesheet" href="/design-shared/site-nav.css" precedence="default" />
      {preloadFonts.map((href) => (
        <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
      ))}
      {/* The design's elements sit directly inside this wrapper (in the design they sit directly inside <body>). */}
      <div className={config.scope} data-design-root="" lang={config.lang} dangerouslySetInnerHTML={{ __html: markup }} />
      <DesignScripts scripts={[...config.scripts, "/design-shared/site-nav.js"]} routes={designRoutes} />
    </>
  );
}
