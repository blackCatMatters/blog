import { graphql } from 'gatsby';
import { GatsbyImage, IGatsbyImageData } from 'gatsby-plugin-image';
import React from 'react';
import { PageFooter } from './PageFooter';
import { PageHeader } from './PageHeader';

interface PageLayoutProps {
  image?: IGatsbyImageData | null;
  imageAlt?: string;
  imagePosition?: string;
  title?: string;
  heroSize?: 'default' | 'compact' | 'frame' | 'none';
  heroContent?: React.ReactNode;
}

const heroHeights = {
  default: 'h-64 sm:h-72 lg:h-80',
  compact: 'h-40 sm:h-52',
};

export const headerImageFragment = graphql`
  fragment HeaderImage on File {
    childImageSharp {
      gatsbyImageData(
        quality: 75
        width: 1600
        layout: CONSTRAINED
        placeholder: BLURRED
        backgroundColor: "transparent"
        sizes: "100vw"
      )
    }
  }
`;

export const PageLayout: React.FC<React.PropsWithChildren<PageLayoutProps>> = ({
  children,
  image,
  imageAlt = '',
  imagePosition = '50% 50%',
  title,
  heroSize = 'default',
  heroContent,
}) => {
  const showHero = heroSize !== 'none' && Boolean(image);
  const coverImage = heroSize === 'frame' || Boolean(heroContent);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
      >
        Skip to content
      </a>
      <PageHeader />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 scroll-mt-24 outline-none"
      >
        {showHero && image && (
          <div
            className={
              heroContent
                ? 'relative min-h-[40rem] w-full overflow-hidden bg-stone-100 sm:min-h-[36rem] lg:min-h-[44rem]'
                : heroSize === 'frame'
                  ? 'relative aspect-video w-full overflow-hidden bg-stone-950'
                  : `relative w-full overflow-hidden ${
                      heroHeights[heroSize === 'compact' ? 'compact' : 'default']
                    }`
            }
          >
            <GatsbyImage
              image={image}
              alt={imageAlt}
              className={
                coverImage ? '!absolute inset-0 h-full w-full' : 'h-full w-full'
              }
              objectFit="cover"
              objectPosition={imagePosition}
              loading="eager"
            />
            {heroContent ? (
              heroContent
            ) : title ? (
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-stone-950/80 via-stone-950/35 to-stone-950/10">
                <div className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
                  <h1 className="max-w-3xl font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                    {title}
                  </h1>
                </div>
              </div>
            ) : (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent dark:from-surface-dark" />
            )}
          </div>
        )}
        {children ? (
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            {!showHero && title ? (
              <h1 className="mb-8 font-serif text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
                {title}
              </h1>
            ) : null}
            {children}
          </div>
        ) : null}
      </main>
      <PageFooter />
    </div>
  );
};
