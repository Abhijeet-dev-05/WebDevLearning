import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Home from './pages/Home'
import { dataContext } from './context/UserContext'

function App() {
  let {userData,setUserData}=useContext(dataContext)
  return (
    <Routes>
      <Route path='/' element={userData?<Home/>:<Navigate to={"/login"}/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default App
