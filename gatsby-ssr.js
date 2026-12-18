/**
 * Implement Gatsby's Server Rendering APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-ssr/
 */

import React from 'react'
import Layout from './src/components/Layout'

// Gatsby v1 wrapped every page in src/layouts/index.js automatically;
// since v2 the layout has to be applied here and in gatsby-ssr.js.
export const wrapPageElement = ({ element }) => <Layout>{element}</Layout>
