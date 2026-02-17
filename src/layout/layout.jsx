import React from 'react'
import Navbar from './navbar'
import Footer from './footer'
import { Outlet, useLocation } from 'react-router'

function Layout() {

  const location = useLocation();

  const pagesWithFooter = ['/', '/about', '/contact'];
  const shouldShowFooter = pagesWithFooter.includes(location.pathname);



  return (
    <div>
      
      <Navbar />

      <main>
        <Outlet />
      </main>

      
      {shouldShowFooter && <Footer />}
    </div>
  )
}

export default Layout










