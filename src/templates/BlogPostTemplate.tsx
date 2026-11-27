import { MDXProvider } from '@mdx-js/react';
import { graphql, HeadFC, PageProps } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import React from 'react';
import { CustomHead } from '../components/CustomHead';
import { mdxComponents, ProseContent } from '../components/mdx-components';
import { PageLayout } from '../components/PageLayout';
import { TagList } from '../components/TagList';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { absoluteUrl, assetUrl } from '../utils/url';

const BlogPostTemplate: React.FC<PageProps<Queries.BlogPostQuery>> = ({
  data,
  children,
}) => {
  const post = data.mdx;
  const frontmatter = post?.frontmatter;
  const featuredImage = frontmatter?.featuredImage?.childImageSharp
    ? getImage(frontmatter.featuredImage.childImageSharp)
    : null;

  return (
    <PageLayout image={featuredImage} imageAlt="" heroSize="frame">
      <ProseContent>
        <header className="not-prose mb-10 border-b border-stone-200 pb-8 dark:border-stone-800">
          <TagList tags={frontmatter?.tags} linked />
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
            {frontmatter?.title}
          </h1>
          <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
            {frontmatter?.author && <span>By {frontmatter.author}</span>}
            {frontmatter?.date && (
              <span>
                {frontmatter.author ? ' · ' : null}
                <time dateTime={frontmatter.isoDate ?? undefined}>
                  {frontmatter.date}
                </time>
              </span>
            )}
            {post?.fields?.readingTime ? (
              <span>
                {frontmatter?.author || frontmatter?.date ? ' · ' : null}
                {post.fields.readingTime} min read
              </span>
            ) : null}
          </p>
          {frontmatter?.description && (
            <p className="mt-4 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
              {frontmatter.description}
            </p>
          )}
        </header>
        <MDXProvider components={mdxComponents}>{children}</MDXProvider>
      </ProseContent>
    </PageLayout>
  );
};

export default BlogPostTemplate;

export const query = graphql`
  query BlogPost($id: String!) {
    mdx(id: { eq: $id }) {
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
        featuredImage {
          publicURL
          childImageSharp {
            gatsbyImageData(
              layout: FULL_WIDTH
              quality: 75
              placeholder: BLURRED
              backgroundColor: "transparent"
            )
          }
        }
        tags
      }
    }
  }
`;

export const Head: HeadFC<Queries.BlogPostQuery> = ({ data }) => {
  const { siteUrl, author: siteAuthor } = useSiteMetadata();
  const post = data.mdx;
  const frontmatter = post?.frontmatter;
  const slug = frontmatter?.slug;
  const canonicalUrl = slug
    ? absoluteUrl(siteUrl, `/article/${slug}`)
    : absoluteUrl(siteUrl, '/');
  const publishedTime = frontmatter?.isoDate
    ? new Date(frontmatter.isoDate).toISOString()
    : undefined;
  const description = frontmatter?.description || post?.excerpt || '';
  const authorName = frontmatter?.author || siteAuthor || 'Aude Falco';
  const image = assetUrl(siteUrl, frontmatter?.featuredImage?.publicURL);
  const keywords = frontmatter?.tags?.filter(Boolean).join(', ') || undefined;

  return (
    <CustomHead
      title={`${frontmatter?.title || 'Article'} | BlackCatMatters`}
      description={description}
      image={frontmatter?.featuredImage?.publicURL || undefined}
      article
      author={authorName}
      publishedTime={publishedTime}
      tags={frontmatter?.tags}
      canonicalUrl={canonicalUrl}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: frontmatter?.title,
        description,
        datePublished: publishedTime,
        author: {
          '@type': 'Person',
          name: authorName,
        },
        image,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        keywords,
      }}
    />
  );
};
