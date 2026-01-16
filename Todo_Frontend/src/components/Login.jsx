import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../contexts/LoginContext';
import {toast} from 'react-toastify';


const Login = () => {
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const inputref=useRef([]);
    const navigate = useNavigate();
    const {setIsloggedIn} = useLogin()
    const handlesubmit= async(e)=>{
      e.preventDefault()
      const response =  await fetch("http://localhost:3000/api/auth/login",{
        method :'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          username,password
        })
      })

      const data = await response.json();
      if((response.ok)){
        localStorage.setItem('Token',data.token);
        toast.success("login successfully");
        setIsloggedIn(true);
        navigate('/todos')
      }
      else{
        toast.error(data.message);
      }
    }

    useEffect(()=>{
      if(inputref.current[0]){
        inputref.current[0].focus();
      }
    },[])

  function handlekeydown(e,index) {
    if (e.key === 'Enter' ) {
      if(index===0 && inputref.current[index+1]){
        inputref.current[index+1].focus();
      }
      else{
        handlesubmit(e);
      }
      
    }
  }
  return (
    <div className='form'>
        <form onSubmit={handlesubmit}>
            <h1>Login</h1>
            <label style={{display:'flex'}}>Username</label>
            <input
             ref={(input)=>{inputref.current[0]=input}} 
             type='text' 
             placeholder='eg. yourname@gmail.com'
            onChange={(e)=>{setUsername(e.target.value)}}
            onKeyDown={(e)=>{handlekeydown(e,0)}}
            />
            <label>Password</label>
            <input 
            ref={(input)=>{inputref.current[1]=input}} 
            type="text" 
            placeholder='Minimum of length 6'
            onChange={(e)=>{setPassword(e.target.value)}}
            onKeyDown={(e)=>{handlekeydown(e,1)}}
            />
            <button  className='btn' style={{marginTop:'20px', alignSelf:'center', color:'white'}} type='submit'>Submit</button>
            <p>New User? <a href='/signup'>signup</a></p>
        </form>
    </div>
  )
}

export default Login