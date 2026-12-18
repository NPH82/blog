import React from 'react';
import { graphql } from 'gatsby';
import SiteHead from '../components/SiteHead';

import '../styles/blog-listing.css';

export default function Template({
  data,
}) {
  const { markdownRemark } = data;
  const { frontmatter, html } = markdownRemark;
  return (
    <div className="blog-post-container">
        <div className="blog-post">
          <h1>{frontmatter.title}</h1>
          <h2>{frontmatter.date}</h2>
          <div
            className="blog-post-content"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
    </div>
  );
}

export const pageQuery = graphql`
  query BlogPostByPath($postPath: String!) {
    markdownRemark(frontmatter: { path: { eq: $postPath } }) {
      html
      frontmatter {
        date(formatString: "MMMM DD, YYYY")
        path
        title
      }
    }
  }
`

export const Head = ({ data }) => (
  <SiteHead title={`Becoming a Web Developer - ${data.markdownRemark.frontmatter.title}`} />
);
