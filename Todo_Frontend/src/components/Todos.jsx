import React, { useContext, useEffect, useState } from 'react'
import { TodoContext } from '../contexts/TodoContext'
import { useLogin } from '../contexts/LoginContext';
import Todoform from './Todoform';
import Todolist from './Todolist';
import {toast} from 'react-toastify'

const Todos = () => {
    const [todos,setTodos] = useState([]);
    const {isloggedin} = useLogin();

    useEffect(()=>{
        (async() =>{
            try{
            const response=await fetch('http://localhost:3000/api/todos',{
                method:'GET',
                headers:{'Content-Type':'application/json','authorization':localStorage.getItem('Token')}
            });
                const data=await response.json();
                
                if(response.ok){
                    setTodos(data.todos);
                }
                else(
                    toast.error("Couldn't fetch Todos")
                )
            }
            catch(error){
                console.log("Error",error);
            }  
        })()
    },[])

    const addtodo = async ({title, description})=>{
        try{
            const response =  await fetch('http://localhost:3000/api/todo',{
                method:'POST',
                headers:{'Content-Type':'application/json','authorization':localStorage.getItem('Token')},
                body:JSON.stringify({
                    title:title,
                    description:description
                })
            });

            const data =await response.json();

            if(response.ok){
                const todo = data.todo;
                setTodos([todo,...todos]);
                
                
            }
            toast(data.message);
        }
        catch(error){
            console.log("Error :",error)
        }
    }

    const deletetodo = async ({todoid})=>{
        const response = await fetch(`http://localhost:3000/api/todo/${todoid}`,{
            method:'DELETE',
            headers:{'Content-Type':'application/json','authorization':localStorage.getItem('Token')}

        })
        const data= await response.json();
        if(response.ok){
            const todo=data.todo;
            setTodos((prev) => prev.filter((prevTodo) => (todo._id != prevTodo._id)))
        }
        toast(data.message);
    }

    const updatetodo = async(todo)=>{
        console.log(todo)
        const response = await fetch(`http://localhost:3000/api/todo/${todo._id}`,{
            method:'PUT',
            headers:{'Content-Type':'application/json','authorization':localStorage.getItem('Token')},
            body:JSON.stringify(todo)
        })


        const data = await response.json();
        if(response.ok){
            const todo=data.todo;
            setTodos((prev)=>prev.map((prevtodo)=>(
                prevtodo._id===todo._id? todo : prevtodo 
            )))
        }
        toast(data.message);
    }



    return (
        <TodoContext value={{todos,addtodo,deletetodo,updatetodo}}>

            {isloggedin ? 
            <div className='todo'>
                <Todoform />
                <Todolist />
            </div>
            :
            <div className='todo'>
                <h1>401</h1>
                <h2>Unauthorized access </h2>
                <a href = '/signup'>Signup first</a>
            </div>
            }
        </TodoContext>  
    )
}

export default Todos



// {...prevTodo, isCompleted: todo.isCompleted};