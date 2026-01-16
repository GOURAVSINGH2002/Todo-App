import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../contexts/LoginContext'
import Logo from './Logo'


const Navbar = () => {

  const navigate = useNavigate();

  const {isloggedin,setIsloggedIn} = useLogin();

  const handlelogout=()=>{
    localStorage.removeItem('Token');
    setIsloggedIn(false);
    navigate('/');
  }
  
  return (
    <div id='navbar'>
        <Logo />
        <div id='navbox'>
            <button onClick={()=> {navigate('/todos')}} className='btn' id='mytodos-btn'>MyTodos</button>
            {isloggedin ? <> <button onClick={handlelogout}className='btn' id='logout-btn'>Logout</button></>:
            <><button onClick={()=> {navigate('/login')}} className='btn' id='login-btn'>Login</button>
            <button onClick={()=> {navigate('/signup')}} className='btn' id='signup-btn'>Signup</button></>}
        </div>
    </div>
  )
}

export default Navbar