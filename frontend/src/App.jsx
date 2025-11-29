import React from 'react'
import './App.css'
import {BrowserRouter,Route,Routes,Navigate} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute'

const Logout=()=>{
  localStorage.clear()
  return <Navigate to='/login'/>
}
const RegisterAndLogout=()=>{
  localStorage.clear()
  return <Register/>
}

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/logout' element={<Logout/>}/>
      <Route path='/register' element={<RegisterAndLogout/>}/>
      <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App