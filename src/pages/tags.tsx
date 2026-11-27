import { graphql, HeadFC, Link, PageProps } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import React from 'react';
import { CustomHead } from '../components/CustomHead';
import { PageLayout } from '../components/PageLayout';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { tagPath } from '../utils/tags';
import { absoluteUrl } from '../utils/url';

const TagsPage: React.FC<PageProps<Queries.TagsPageQuery>> = ({ data }) => {
  const headerImage = data.headerImage?.childImageSharp
    ? getImage(data.headerImage.childImageSharp)
    : null;
  const tags = [...data.allMdx.group]
    .filter((tag) => tag.fieldValue)
    .sort((a, b) => a.fieldValue!.localeCompare(b.fieldValue!));

  return (
    <PageLayout image={headerImage} title="Tags">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">
          Topics
        </p>
        <p className="mt-3 text-lg text-stone-600 dark:text-stone-300">
          Browse writing by subject.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tags.map((tag) => (
          <li key={tag.fieldValue}>
            <Link
              to={tagPath(tag.fieldValue!)}
              className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 transition hover:border-accent-200 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900 dark:hover:border-accent-800"
            >
              <span className="font-medium text-stone-900 dark:text-stone-50">
                {tag.fieldValue}
              </span>
              <span className="text-sm text-stone-500 dark:text-stone-400">
                {tag.totalCount} {tag.totalCount === 1 ? 'article' : 'articles'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
};

export default TagsPage;

export const query = graphql`
  query TagsPage {
    allMdx {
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
      title="Tags | BlackCatMatters"
      description="Browse BlackCatMatters articles by topic."
      canonicalUrl={absoluteUrl(siteUrl, '/tags')}
    />
  );
};
