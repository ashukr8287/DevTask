import React from 'react'
import LoginSingup from './Pages/LoginSingup'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Profile from './Pages/Profile'
import PageRoutes from './Routes/PageRoutes'

function App() {
  return (
    <div className='h-screen w-full bg-white'>
      <div className='h-full w-[400px] bg-[#f7f8f9] mx-auto  shadow-sm'>
      <PageRoutes/>
      </div>
    </div>
  )
}

export default App