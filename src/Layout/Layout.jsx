import React from 'react'
import Header from './Header'
import RoleList from '../pages/roles/RoleList'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    
    <Header/>
        
        <div className="container">
        
           <Outlet/>
        </div>
    
     <Footer/>
    
    
    
    </>
  )
}

export default Layout