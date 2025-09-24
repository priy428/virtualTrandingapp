import React from 'react'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Trade from './pages/Trade'

function App() {
  return (
    <>
    <h3 className="text-6xl font-bold text-red-500 text-center mt-10">Virtual Trading APP</h3>
     <Register/>
    <Login/>
    <Dashboard/>
    <Trade/>  
    </>  
  )
}

export default App
