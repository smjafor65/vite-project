import React from 'react'
import Layout from './Layout/Layout'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RoleList from './pages/roles/RoleList'
import CreateRole from './pages/roles/CreateRole'
import Index from './pages/roles/Index'
import ProjectRole from './pages/roles/ProjectRole'

const App = () => {
  return (
    <>

    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} >
        <Route path="/rolelist" element={<RoleList />}/>
        <Route index element={<Index/>}/>
        <Route path="/createrole" element={<CreateRole />}/>
        <Route path="/project_role" element={<ProjectRole />}/>
        
         </Route>
      </Routes>
    </BrowserRouter>
    
    
    
    </>
  )
}

export default App
