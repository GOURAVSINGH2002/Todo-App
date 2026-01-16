import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext';

const Todoform = () => {
    const [title , setTitle] = useState("");
    const [desc , setDesc] = useState("");
    const {addtodo} = useTodo();
    const handlesubmit = (e)=>{
      e.preventDefault();
      addtodo({title,description:desc});
    }
  return (
    <div className='form' style={{backgroundColor:'none'}}>
        <form onSubmit={(e)=>handlesubmit(e)} style={{paddingBottom:'20px' , paddingTop:'20px'}}>
            <input
            style={{paddingLeft:'10px' ,paddingRight:'10px'}}
            type='text'
            value={title}
            placeholder='Enter todo title'
            onChange={(e)=>setTitle(e.target.value)}
            />
            <input
            type='text'
            value={desc}
            placeholder='Enter todo description'
            onChange={(e)=>setDesc(e.target.value)}
            />
            <button type="submit"  style={{alignSelf:'center',marginTop:'20px'}} className='btn'>Add Todo</button>
            <p>Not Login ? <a href='/login'>Login</a></p>
        </form>
    </div>
  )
}

export default Todoform