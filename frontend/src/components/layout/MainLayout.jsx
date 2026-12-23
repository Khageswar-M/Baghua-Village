import React from 'react'
import { Navbar } from './navbar'
import { Footer } from './footer'

import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div className='min-h-screen flex flex-col'>
        
        {/* Common Navbar */}
        <Navbar />

        {/* Dynamic page content */}
        <main className='flex-1'>
            <Outlet />
        </main>

        {/* Common footer */}
        <Footer />

    </div>
  )
}

export default MainLayout