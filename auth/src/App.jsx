import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoute from './components/ProtectedRoute'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import ContextProvider from './context/ContextProvider'
import Dashboard from './pages/Dashboard'


function App() {
  return (
    <div>
      <ContextProvider>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/profile" element=
        // {<ProtectedRoute>
            {<Profile/>}
          /* </ProtectedRoute>} */
          />
          <Route path='/dashboard' element={<Dashboard/>}/>
      </Routes>
      
      </ContextProvider>
    </div>
  )
}

export default App