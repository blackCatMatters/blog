import { graphql, type HeadFC, type PageProps, Link } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import * as React from 'react';
import { CustomHead } from '../components/CustomHead';
import { PageLayout } from '../components/PageLayout';
import { PostGrid, type PostCardNode } from '../components/PostGrid';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { absoluteUrl } from '../utils/url';

const IndexPage: React.FC<PageProps<Queries.IndexPageQuery>> = ({ data }) => {
  const headerImage = data.headerImage?.childImageSharp
    ? getImage(data.headerImage.childImageSharp)
    : null;

  return (
    <PageLayout image={headerImage} heroSize="compact">
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">
          A blog by a woman in tech
        </p>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
          Writing about code, careers, and building things that matter.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
          I&apos;m Aude — a web developer sharing lessons from freelancing,
          technical interviews, productivity setups, and life in tech. Practical
          notes from the field, not corporate fluff.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/articles" className="btn-primary">
            Read all articles
          </Link>
          <Link to="/about" className="btn-secondary">
            About me
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-50">
              Latest writing
            </h2>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              Recent posts on development, freelancing, and tech life.
            </p>
          </div>
          <Link
            to="/articles"
            className="hidden text-sm font-medium text-accent-700 hover:text-accent-800 dark:text-accent-300 dark:hover:text-accent-200 sm:inline"
          >
            View all →
          </Link>
        </div>

        <PostGrid posts={data.allMdx.nodes as PostCardNode[]} />
      </section>
    </PageLayout>
  );
};

export default IndexPage;

export const query = graphql`
  query IndexPage {
    headerImage: file(relativePath: { eq: "header.jpg" }) {
      ...HeaderImage
    }
    allMdx(sort: { frontmatter: { date: DESC } }, limit: 3) {
      nodes {
        ...PostCard
      }
    }
  }
`;

export const Head: HeadFC = () => {
  const { siteUrl, description, author, title } = useSiteMetadata();
  const homeUrl = absoluteUrl(siteUrl, '/');

  return (
    <CustomHead
      title={`${title || 'BlackCatMatters'} | A blog by a woman in tech`}
      description={description || ''}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: title,
        url: homeUrl,
        description,
        author: {
          '@type': 'Person',
          name: author,
        },
      }}
    />
  );
};
