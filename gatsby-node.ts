import path from 'path';
import type { GatsbyNode } from 'gatsby';
import { readingTimeFromMarkdown } from './src/utils/reading-time';
import { tagToSlug } from './src/utils/tags';

type MdxNode = {
  body?: string;
};

export const onCreateNode: GatsbyNode['onCreateNode'] = ({ node, actions }) => {
  if (node.internal.type !== 'Mdx') {
    return;
  }

  actions.createNodeField({
    node,
    name: 'readingTime',
    value: readingTimeFromMarkdown((node as MdxNode).body),
  });
};

export const createPages: GatsbyNode['createPages'] = async ({
  graphql,
  actions,
  reporter,
}) => {
  const { createPage } = actions;
  const blogPostTemplate = path.resolve('./src/templates/BlogPostTemplate.tsx');
  const tagTemplate = path.resolve('./src/templates/TagTemplate.tsx');

  const result = await graphql<Queries.GatsbyNodeCreatePagesQuery>(`
    query GatsbyNodeCreatePages {
      allMdx {
        nodes {
          id
          frontmatter {
            slug
            tags
          }
          internal {
            contentFilePath
          }
        }
      }
    }
  `);

  if (result.errors || !result.data) {
    reporter.panicOnBuild(
      'There was an error loading the MDX result',
      result.errors,
    );
    return;
  }

  const tags = new Map<string, string>();

  result.data.allMdx.nodes.forEach((node) => {
    const slug = node.frontmatter?.slug?.trim();

    if (!slug) {
      reporter.warn(`Skipping "${node.id}" because it has no slug.`);
      return;
    }

    createPage({
      path: `/article/${slug}`,
      component: `${blogPostTemplate}?__contentFilePath=${node.internal.contentFilePath}`,
      context: { id: node.id },
    });

    node.frontmatter?.tags?.forEach((tag) => {
      const label = tag?.trim();
      if (!label) {
        return;
      }

      const tagSlug = tagToSlug(label);
      if (!tagSlug) {
        return;
      }

      tags.set(tagSlug, label);
    });
  });

  tags.forEach((label, tagSlug) => {
    createPage({
      path: `/tags/${tagSlug}`,
      component: tagTemplate,
      context: { tag: label },
    });
  });
};
