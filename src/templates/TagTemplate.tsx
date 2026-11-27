import { graphql, HeadFC, PageProps } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import React from 'react';
import { CustomHead } from '../components/CustomHead';
import { PageLayout } from '../components/PageLayout';
import { PostGrid, type PostCardNode } from '../components/PostGrid';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { tagPath } from '../utils/tags';
import { absoluteUrl } from '../utils/url';

type TagPageContext = {
  tag: string;
};

const TagTemplate: React.FC<
  PageProps<Queries.TagPageQuery, TagPageContext>
> = ({ data, pageContext }) => {
  const headerImage = data.headerImage?.childImageSharp
    ? getImage(data.headerImage.childImageSharp)
    : null;
  const count = data.allMdx.nodes.length;

  return (
    <PageLayout image={headerImage} title={pageContext.tag}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">
          Topic
        </p>
        <p className="mt-3 text-lg text-stone-600 dark:text-stone-300">
          {count} {count === 1 ? 'article' : 'articles'} tagged{' '}
          {pageContext.tag}.
        </p>
      </div>
      <div className="mt-12">
        <PostGrid posts={data.allMdx.nodes as PostCardNode[]} />
      </div>
    </PageLayout>
  );
};

export default TagTemplate;

export const query = graphql`
  query TagPage($tag: String!) {
    allMdx(
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { tags: { in: [$tag] } } }
    ) {
      nodes {
        ...PostCard
      }
    }
    headerImage: file(relativePath: { eq: "header.jpg" }) {
      ...HeaderImage
    }
  }
`;

export const Head: HeadFC<Queries.TagPageQuery, TagPageContext> = ({
  pageContext,
}) => {
  const { siteUrl } = useSiteMetadata();
  const tag = pageContext.tag;

  return (
    <CustomHead
      title={`${tag} | BlackCatMatters`}
      description={`Articles tagged ${tag} on BlackCatMatters.`}
      canonicalUrl={absoluteUrl(siteUrl, tagPath(tag))}
    />
  );
};
