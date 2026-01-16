import { createContext, useContext } from "react";

export const TodoContext=createContext({
    todos:[],
    addtodo:async()=>{},
    updatetodo:async()=>{},
    deletetodo:async()=>{}

})

export const useTodo =()=>{
    const{todos,addtodo,updatetodo,deletetodo} = useContext(TodoContext);
    return {todos,addtodo,updatetodo,deletetodo};
}