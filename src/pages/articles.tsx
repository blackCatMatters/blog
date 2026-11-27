import { graphql, HeadFC, Link, PageProps } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import React from 'react';
import { CustomHead } from '../components/CustomHead';
import { PageLayout } from '../components/PageLayout';
import { PostGrid, type PostCardNode } from '../components/PostGrid';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { tagPath } from '../utils/tags';
import { absoluteUrl } from '../utils/url';

const BlogPage: React.FC<PageProps<Queries.BlogPageQuery>> = ({ data }) => {
  const headerImage = data.headerImage?.childImageSharp
    ? getImage(data.headerImage.childImageSharp)
    : null;
  const tags = [...data.tags.group]
    .filter((tag) => tag.fieldValue)
    .sort((a, b) => a.fieldValue!.localeCompare(b.fieldValue!));

  return (
    <PageLayout image={headerImage} title="Articles">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">
          Archive
        </p>
        <p className="mt-3 text-lg text-stone-600 dark:text-stone-300">
          Essays on development, freelancing, interviews, and the tools I use to
          stay productive.
        </p>
        {tags.length > 0 && (
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <li key={tag.fieldValue}>
                <Link
                  to={tagPath(tag.fieldValue!)}
                  className="rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-700 transition hover:border-accent-300 hover:text-accent-800 dark:border-stone-700 dark:text-stone-200 dark:hover:border-accent-700 dark:hover:text-accent-200"
                >
                  {tag.fieldValue}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-12">
        <PostGrid posts={data.allMdx.nodes as PostCardNode[]} />
      </div>
    </PageLayout>
  );
};

export default BlogPage;

export const query = graphql`
  query BlogPage {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        ...PostCard
      }
    }
    tags: allMdx {
      group(field: { frontmatter: { tags: SELECT } }) {
        fieldValue
        totalCount
      }
    }
    headerImage: file(relativePath: { eq: "header.jpg" }) {
      ...HeaderImage
    }
  }
`;

export const Head: HeadFC = () => {
  const { siteUrl } = useSiteMetadata();

  return (
    <CustomHead
      title="Articles | BlackCatMatters"
      description="Browse all articles on web development, freelancing, career growth, and tech life."
      canonicalUrl={absoluteUrl(siteUrl, '/articles')}
    />
  );
};
