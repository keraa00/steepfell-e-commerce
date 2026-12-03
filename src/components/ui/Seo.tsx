const DEFAULT_TITLE = "Steepfell | Brew anywhere. Be anywhere.";

interface SeoProps {
  /** Page title without the brand suffix. Omit for the home page. */
  title?: string;
  description: string;
  noindex?: boolean;
}

/** Per-route title and meta tags. React 19 hoists these into <head>. */
export default function Seo({ title, description, noindex }: SeoProps) {
  const fullTitle = title ? `${title} | Steepfell` : DEFAULT_TITLE;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Steepfell" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  );
}
