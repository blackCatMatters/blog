import type { GatsbyConfig } from 'gatsby';

const siteUrl = 'https://blog.blackcatmatters.com';

const config: GatsbyConfig = {
  trailingSlash: 'always',
  siteMetadata: {
    title: 'BlackCatMatters',
    siteUrl,
    author: 'Aude Falco',
    description:
      'Stories from a woman in tech — web development, freelancing, career growth, and building software with clarity.',
    image: '/icons/icon-512x512.png',
    navigation: [
      { name: 'About', path: '/about' },
      { name: 'Articles', path: '/articles' },
      { name: 'Tags', path: '/tags' },
    ],
  },
  graphqlTypegen: {
    generateOnBuild: true,
    typesOutputPath: './src/gatsby-types.d.ts',
  },
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-postcss',
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'BlackCatMatters Blog',
        short_name: 'BCM Blog',
        start_url: '/',
        background_color: '#fafaf9',
        theme_color: '#0f766e',
        display: 'minimal-ui',
        icon: 'src/images/cat.jpg',
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: './src/images/',
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'content',
        path: './src/content',
      },
    },
    {
      resolve: 'gatsby-plugin-mdx',
      options: {
        extensions: ['.md', '.mdx'],
        gatsbyRemarkPlugins: [
          {
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 1200,
              quality: 75,
              linkImagesToOriginal: false,
              backgroundColor: 'transparent',
            },
          },
          'gatsby-remark-copy-linked-files',
        ],
      },
    },
    {
      resolve: 'gatsby-plugin-sharp',
      options: {
        defaults: {
          formats: ['auto', 'webp'],
          quality: 75,
          placeholder: 'blurred',
          backgroundColor: 'transparent',
        },
      },
    },
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-plugin-robots-txt',
      options: {
        host: siteUrl,
        sitemap: `${siteUrl}/sitemap-index.xml`,
        policy: [{ userAgent: '*', allow: '/' }],
      },
    },
    {
      resolve: 'gatsby-plugin-feed',
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
                author
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({
              query: { site, allMdx },
            }: {
              query: {
                site: {
                  siteMetadata: {
                    siteUrl: string;
                  };
                };
                allMdx: {
                  edges: Array<{
                    node: {
                      excerpt: string;
                      body: string;
                      frontmatter: {
                        title: string;
                        description?: string;
                        slug: string;
                        date: string;
                      };
                    };
                  }>;
                };
              };
            }) =>
              allMdx.edges.map(({ node }) => {
                const url = `${site.siteMetadata.siteUrl}/article/${node.frontmatter.slug}/`;

                return {
                  title: node.frontmatter.title,
                  description: node.frontmatter.description || node.excerpt,
                  date: node.frontmatter.date,
                  url,
                  guid: url,
                  custom_elements: [{ 'content:encoded': node.body }],
                };
              }),
            query: `
              {
                allMdx(sort: { frontmatter: { date: DESC } }, limit: 100) {
                  edges {
                    node {
                      excerpt(pruneLength: 280)
                      body
                      frontmatter {
                        title
                        description
                        slug
                        date
                      }
                    }
                  }
                }
              }
            `,
            output: '/rss.xml',
            title: 'BlackCatMatters Blog',
          },
        ],
      },
    },
    {
      resolve: 'gatsby-plugin-offline',
      options: {
        precachePages: ['/', '/about', '/articles', '/tags'],
      },
    },
  ],
};

export default config;
