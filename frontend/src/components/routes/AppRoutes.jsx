import React from 'react'

import Home from '../pages/Home';
import Village from '../pages/Village';
import Puja from '../pages/Puja';
import Events from '../pages/Events';
import Notices from '../pages/Notices';
import People from '../pages/People';
import Contact from '../pages/Contact';
import Notfound from '../pages/Notfound';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';

const AppRoutes = () => {
  return (
    <Routes>

        {/* Common Application Layout */}
        <Route element={<MainLayout/>}>
        
            <Route path='/' element={<Home />} />
            
            <Route path='/village' element={<Village />} />
            
            <Route path='/events' element={<Events />} />

            <Route path='/puja' element={<Puja />} />
            
            <Route path='/notices' element={<Notices />} />
            
            <Route path='/people' element={<People />} />
            
            <Route path='/contact' element={<Contact />} />
            
            <Route path='/*' element={<Notfound />} />
        
        </Route>

    </Routes>
  )
}

export default AppRoutes