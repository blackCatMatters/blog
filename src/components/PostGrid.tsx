import { graphql } from 'gatsby';
import React from 'react';
import { ArticleCard, type ArticleCardProps } from './ArticleCard';

export type PostCardNode = {
  id: string;
  excerpt?: string | null;
  fields?: { readingTime?: number | null } | null;
  frontmatter?: {
    title?: string | null;
    description?: string | null;
    author?: string | null;
    date?: string | null;
    isoDate?: string | null;
    slug?: string | null;
    tags?: ArticleCardProps['tags'];
    featuredImage?: ArticleCardProps['featuredImage'];
  } | null;
};

export const postCardFragment = graphql`
  fragment PostCard on Mdx {
    id
    excerpt(pruneLength: 160)
    fields {
      readingTime
    }
    frontmatter {
      title
      description
      author
      date(formatString: "MMMM DD, YYYY")
      isoDate: date
      slug
      tags
      featuredImage {
        childImageSharp {
          gatsbyImageData(
            layout: CONSTRAINED
            width: 800
            quality: 75
            aspectRatio: 1.6
            placeholder: BLURRED
            backgroundColor: "transparent"
            sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          )
        }
      }
    }
  }
`;

export const PostGrid: React.FC<{ posts: readonly PostCardNode[] }> = ({
  posts,
}) => {
  const visiblePosts = posts.filter((post) => post.frontmatter?.slug);

  if (visiblePosts.length === 0) {
    return (
      <p className="text-center text-stone-500 dark:text-stone-400">
        No articles yet.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {visiblePosts.map((post) => (
        <li key={post.id}>
          <ArticleCard
            slug={post.frontmatter?.slug || ''}
            title={post.frontmatter?.title || 'Untitled'}
            author={post.frontmatter?.author}
            date={post.frontmatter?.date}
            isoDate={post.frontmatter?.isoDate}
            readingTime={post.fields?.readingTime}
            description={post.frontmatter?.description}
            excerpt={post.excerpt}
            tags={post.frontmatter?.tags}
            featuredImage={post.frontmatter?.featuredImage}
          />
        </li>
      ))}
    </ul>
  );
};
