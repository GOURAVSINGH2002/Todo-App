import React, { useEffect, useRef, useState } from 'react'
import { useLogin } from '../contexts/LoginContext';
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'

const Signup = () => {
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [name,setName] =useState("");
  const {setIsloggedIn} = useLogin()
  const inputref=useRef([]);
  const navigate = useNavigate();
  const handlesubmit = async(e)=>{
    e.preventDefault();
    try {
      const response= await fetch('http://localhost:3000/api/auth/signup',{
      method:'POST',
      headers: {'Content-Type':'application/json'},
      body:JSON.stringify({
        username:username,
        name:name,
        password:password
      })
        
      
    })

    const data = await response.json();
    if(response.ok){
      localStorage.setItem('Token',data.token);
      toast.success("Signup Successfully");
      setIsloggedIn(true);
      navigate('/todos');
    }
    else{
      toast.error(data.message)
    }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(()=>{
    if(inputref.current[0]){
      inputref.current[0].focus();
    }
  },[])

  function handlekeydown(e,index) {
    if (e.key === 'Enter' ) {
      if((index===0 ||index===1 )&& inputref.current[index+1]){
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
        <h1>Signup</h1>
        <label>Username</label>
        <input
        type='text'
        value={username}
        ref={(input)=>inputref.current[0]=input}
        placeholder='eq. xyz@gmail.com'
        onChange={(e)=>{setUsername(e.target.value)}}
        onKeyDown={(e)=>{handlekeydown(e,0)}}
        />
        <label>Name</label>
        <input
        type='text'
        value={name}
        placeholder='Enter your name'
        ref={(input)=>inputref.current[1]=input}
        onChange={(e)=>{setName(e.target.value)}}
        onKeyDown={(e)=>{handlekeydown(e,1)}}
        />
        <label>Password</label>
        <input
        type='text'
        value={password}
        placeholder='min of length 6'
        ref={(input)=>inputref.current[2]=input}
        onChange={(e)=>{setPassword(e.target.value)}}
        onKeyDown={(e)=>{handlekeydown(e,2)}}
        />
        <button type='submit' className='btn' style={{marginTop:'20px', alignSelf:'center', color:'white'}}>Submit</button>
        <p>Already a User? <a href='/login'>Login</a></p>
      </form>
    </div>
  )
}

export default Signup;