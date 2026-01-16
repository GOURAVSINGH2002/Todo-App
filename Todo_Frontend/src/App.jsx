import React, { useContext, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './components/Navbar'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Home from './components/Home'
import {LoginContext,useLogin} from'./contexts/LoginContext'
import { TodoContext } from './contexts/TodoContext'
import Todos from './components/Todos'


const App = () => {
  const {isloggedin} = useLogin();
  const [isLoggedIn, setIsLoggedIn] = useState(isloggedin);
  useEffect(()=>{
    const token=localStorage.getItem('Token');
    if(token){
      setIsLoggedIn(true);
    }
  },[isLoggedIn])
  return (
    <LoginContext value={{isloggedin: isLoggedIn, setIsloggedIn:setIsLoggedIn}}>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/todos' element={<Todos />} />

        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </BrowserRouter>
    </LoginContext>
  )
}

export default App