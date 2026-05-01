import React from 'react'
import { BrowserRouter ,Routes,Route } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import Login from './Components/Login'
import Layout from './Components/Layout'
import Dashboard from './Components/Dashboard'
import User from './Components/User'
import "./App.css"
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
       <Route path="/" element={<Login/>}/>
      <Route path="/dashboard" element={<Layout><Dashboard/></Layout>}/>
      <Route path="/user" element={<Layout><User/></Layout>}/>
     
    </Routes>
    </BrowserRouter>
  )
}

export default App