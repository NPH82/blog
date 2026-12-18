import React from 'react'
import SiteHead from '../components/SiteHead'

const NotFoundPage = () => (
  <div>
    <h1>NOT FOUND</h1>
    <p>You just hit a route that doesn&#39;t exist... the sadness.</p>
  </div>
)

export default NotFoundPage

export const Head = () => <SiteHead title="Not found | Becoming a Web Developer" />
