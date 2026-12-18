import React from 'react'
import PropTypes from 'prop-types'

import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'
import '../../styles/layout-overide.css';

// The page is laid out the same way during the static build and in the
// browser, and CSS media queries in layout-overide.css switch between the
// desktop and mobile layouts. Choosing the layout in JavaScript (react-media)
// made the built HTML always mobile, which React 18 reports as hydration
// error #418 on desktop.
const TemplateWrapper = ({ children }) => (
  <div>
    <Header />
    <div
      style={{
        margin: '0 auto',
        maxWidth: 980,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: '100%'
      }}
    >
      <div
        style={{
          margin: '0 auto',
          maxWidth: 980,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          height: '100%',
          padding: '25px'
        }}
      >
        <div className="layout-main">{children}</div>

        <div className="layout-sidebar">
          <Sidebar
            title='What is this?'
            description='My notes, research, and information gained through investigation of web development and current best practices.'
          />
          <Sidebar
            title='Who am I?'
            description='A full-stack web developer exploring new avenues to create and share my knowledge of web development technologies and practices.  I primarily use JavaScript and JavaScript Frameworks to build my applications.'
          />
        </div>
      </div>
    </div>
  </div>
);

TemplateWrapper.propTypes = {
  children: PropTypes.node,
}

export default TemplateWrapper
