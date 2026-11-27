import { graphql } from 'gatsby';
import BlogPage, { Head } from './articles';

export default BlogPage;
export { Head };

export const query = graphql`
  query ArticleIndexPage {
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
