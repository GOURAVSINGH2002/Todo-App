import React from 'react'
import { useTodo } from '../contexts/TodoContext';
import Todoitem from './Todoitem';

const Todolist = () => {
  const {todos} = useTodo();
  console.log(todos);
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'10px'}}>
      {todos.map((todo)=>(
        <Todoitem key={todo._id} todo={todo}/>
      ))}
    </div>
  )
}

export default Todolist;