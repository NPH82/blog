import React from 'react'
import SiteHead from '../components/SiteHead'
import { Link } from 'gatsby'

const SecondPage = () => (
  <div>
    <h1>Hi from the second page</h1>
    <p>Welcome to page 2</p>
    <Link to="/">Go back to the homepage</Link>
  </div>
)

export default SecondPage

export const Head = () => <SiteHead title="Page 2 | Becoming a Web Developer" />
