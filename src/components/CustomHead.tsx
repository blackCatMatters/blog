import { useLocation } from '@reach/router';
import React from 'react';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { absoluteUrl, assetUrl } from '../utils/url';
import { JsonLd } from './JsonLd';

interface CustomHeadProps {
  description?: string;
  locale?: string;
  title?: string;
  image?: string;
  article?: boolean;
  canonicalUrl?: string;
  nonCanonical?: boolean;
  author?: string;
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: readonly (string | null)[] | null;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const CustomHead: React.FC<React.PropsWithChildren<CustomHeadProps>> = ({
  description: propDescription,
  locale: propLocale,
  title: propTitle,
  image,
  article,
  canonicalUrl: propCanonicalUrl,
  nonCanonical = false,
  author: propAuthor,
  noindex = false,
  publishedTime,
  modifiedTime,
  tags,
  jsonLd,
  children,
}) => {
  const {
    title: siteTitle,
    description: siteDescription,
    image: siteImage,
    siteUrl,
    author: siteAuthor,
  } = useSiteMetadata();

  const { pathname } = useLocation();
  const canonicalUrl = propCanonicalUrl || absoluteUrl(siteUrl, pathname);
  const pageTitle = propTitle || siteTitle || 'BlackCatMatters';
  const description = propDescription || siteDescription || '';
  const locale = propLocale || 'en_US';
  const author = propAuthor || siteAuthor || '';
  const ogImage = assetUrl(siteUrl, image || siteImage);
  const visibleTags = tags?.filter((tag): tag is string => Boolean(tag));

  return (
    <>
      <title>{pageTitle}</title>
      {!nonCanonical && <link rel="canonical" href={canonicalUrl} />}
      <meta name="description" content={description} />
      {author && <meta name="author" content={author} />}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteTitle || 'BlackCatMatters'} />
      <meta property="og:locale" content={locale} />
      {ogImage && (
        <>
          <meta property="og:image" content={ogImage} />
          <meta name="twitter:image" content={ogImage} />
          <meta name="twitter:card" content="summary_large_image" />
        </>
      )}
      {!ogImage && <meta name="twitter:card" content="summary" />}
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      {article && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {article && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {article &&
        visibleTags?.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
      {article && author && <meta property="article:author" content={author} />}
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {jsonLd && <JsonLd data={jsonLd} />}
      {children}
    </>
  );
};
