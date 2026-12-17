import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
  canonicalUrl,
  getSiteOrigin,
  ogImageUrl,
  sitePageFromPathname,
} from "@/lib/site";
import { useLocale } from "@/i18n/locale";

export function SeoHead() {
  const { locale, messages } = useLocale();
  const { pathname } = useLocation();
  const page = sitePageFromPathname(pathname);
  const isWhoIs = page === "whoIs";

  const seo = isWhoIs ? messages.whoIs.seo : messages.seo;
  const canonical = canonicalUrl(locale, page);
  const origin = getSiteOrigin();
  const enUrl = canonicalUrl("en", page);
  const arUrl = canonicalUrl("ar", page);
  const enHome = canonicalUrl("en", "home");
  const arHome = canonicalUrl("ar", "home");
  const img = ogImageUrl();
  const ogLocalePrimary = seo.ogLocale;
  const ogLocaleAlternate = seo.ogLocaleAlternate;

  const absoluteImage =
    img.startsWith("http") ? img : origin ? `${origin}/profile.png` : "";

  const sameAs = [
    "https://linkedin.com/in/maladeeb",
    "https://github.com/mohammedabuain",
    "https://twitter.com/maladeeb",
  ];

  const personId = `${canonical || enUrl}#person`;

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: seo.personName,
    url: canonical || enUrl,
    jobTitle: seo.jsonLdJobTitle,
    description: seo.jsonLdDescription,
    ...(absoluteImage ? { image: absoluteImage } : {}),
    sameAs,
    ...(isWhoIs && "alternateNames" in seo
      ? { alternateName: seo.alternateNames }
      : {}),
    ...(isWhoIs && "homeLocation" in seo
      ? {
          homeLocation: {
            "@type": "Place",
            name: seo.homeLocation,
          },
        }
      : {}),
    ...(isWhoIs && "knowsAbout" in seo ? { knowsAbout: seo.knowsAbout } : {}),
  };

  const jsonLdGraph: object[] = [personLd];

  if (isWhoIs) {
    const pageUrl = canonical || enUrl;
    jsonLdGraph.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: locale === "ar" ? "ar" : "en",
      isPartOf: {
        "@type": "WebSite",
        name: messages.seo.personName,
        url: enHome || origin || "/",
      },
      about: { "@id": personId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    });

    jsonLdGraph.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: messages.whoIs.breadcrumb.home,
          item: locale === "ar" ? arHome : enHome,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: messages.whoIs.breadcrumb.current,
          item: pageUrl,
        },
      ],
    });

    jsonLdGraph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: messages.whoIs.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  const jsonLd =
    jsonLdGraph.length === 1
      ? jsonLdGraph[0]
      : { "@context": "https://schema.org", "@graph": jsonLdGraph };

  return (
    <Helmet
      prioritizeSeoTags
      htmlAttributes={{
        lang: locale === "ar" ? "ar" : "en",
        dir: locale === "ar" ? "rtl" : "ltr",
      }}
    >
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="author" content={seo.personName} />

      {canonical ? <link rel="canonical" href={canonical} /> : null}
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="ar" href={arUrl} />
      <link rel="alternate" hrefLang="x-default" href={enUrl} />

      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:type" content="website" />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      {absoluteImage ? (
        <meta property="og:image" content={absoluteImage} />
      ) : null}
      <meta property="og:locale" content={ogLocalePrimary} />
      <meta property="og:locale:alternate" content={ogLocaleAlternate} />

      <meta name="twitter:card" content={seo.twitterCard} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      {absoluteImage ? (
        <meta name="twitter:image" content={absoluteImage} />
      ) : null}

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
