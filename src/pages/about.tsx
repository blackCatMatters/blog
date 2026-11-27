import { graphql, HeadFC, PageProps } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import * as React from 'react';
import { CustomHead } from '../components/CustomHead';
import { PageLayout } from '../components/PageLayout';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { absoluteUrl } from '../utils/url';

const AboutPage: React.FC<PageProps<Queries.AboutPageQuery>> = ({ data }) => {
  const headerImage = data.headerImage
    ? getImage(data.headerImage.childImageSharp)
    : null;

  return (
    <PageLayout
      image={headerImage}
      imageAlt="A quiet table by a window"
      imagePosition="center 62%"
      heroContent={
        <div className="relative flex min-h-[40rem] items-end sm:min-h-[36rem] sm:items-center lg:min-h-[44rem]">
          <div className="w-full bg-gradient-to-t from-stone-50/92 via-stone-50/78 to-transparent px-4 pb-10 pt-28 text-black sm:w-auto sm:max-w-xl sm:bg-gradient-to-r sm:from-stone-50/90 sm:via-stone-50/62 sm:to-transparent sm:px-8 sm:py-12 lg:max-w-2xl lg:px-12">
            <div className="mx-auto max-w-lg sm:mx-0">
              <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
                About
              </h1>
              <p className="mt-5 text-lg leading-relaxed">
                Hi, I&apos;m Aude — a web developer, freelancer, and the person
                behind BlackCatMatters. I write about the parts of tech work
                that textbooks skip: changing careers, preparing for
                interviews, choosing tools, and building a sustainable practice
                as a woman in tech.
              </p>
              <div className="mt-5 space-y-4 text-base leading-relaxed">
                <p>
                  I&apos;ve spent years building web applications across
                  frontend and backend, working with teams and clients, and
                  learning what it takes to grow as an engineer without burning
                  out.
                </p>
                <p>
                  This blog is where I share those lessons openly — the wins,
                  the pivots, and the practical details that helped me move
                  forward.
                </p>
                <p>
                  When I&apos;m not writing, I&apos;m usually building
                  software, refining my workflow, or exploring better ways to
                  work remotely from France with clients around the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default AboutPage;

export const query = graphql`
  query AboutPage {
    headerImage: file(relativePath: { eq: "about.jpg" }) {
      ...HeaderImage
    }
  }
`;

export const Head: HeadFC = () => {
  const { siteUrl, author } = useSiteMetadata();

  return (
    <CustomHead
      title="About | BlackCatMatters"
      description="Meet Aude Falco — web developer, freelancer, and author of BlackCatMatters, writing about tech careers and software craft."
      canonicalUrl={absoluteUrl(siteUrl, '/about')}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: author || 'Aude Falco',
        url: absoluteUrl(siteUrl, '/about'),
        jobTitle: 'Web Developer',
      }}
    />
  );
};
