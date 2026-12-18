import React from 'react'

// Replaces react-helmet: Gatsby's Head API renders these tags into <head>.
const SiteHead = ({ title = 'Becoming a Web Developer' }) => (
  <>
    <title>{title}</title>
    <meta name="description" content="Blog" />
    <meta name="keywords" content="Nic, blog, react, graphql, gatsby" />
  </>
)

export default SiteHead
