import React from 'react'
import NewHead from '../components/NewHead'
import { Route, Routes } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import LunchApp from '../pages/LunchApp'
import NewFoot from '../components/NewFoot'

function Layout() {
  return (
    <>
    

    <NewHead />

    <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/lunch" element={<LunchApp />} />                                                     
    </Routes>    
    
    <NewFoot /> 
    </>
  )
}

export default Layout
