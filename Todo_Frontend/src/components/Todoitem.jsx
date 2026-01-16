import { use, useState } from "react"
import { useTodo } from "../contexts/TodoContext";

const Todoitem = ({todo}) => {
  const [editing,setEditing] = useState(false);
  const [markasdone , setmarkasdone] = useState(false)
  const {updatetodo, deletetodo} = useTodo()
  const [updatedTitle, setUpdatedTitle] = useState(todo.title);
  const [updatedDescription, setUpdatedDescription] = useState(todo.description);

  const handleEdit = async() => {
    await updatetodo({_id:todo._id, title:updatedTitle , description: updatedDescription, completed: todo.completed});

    setEditing(false);
  }

  const handlemarkasdone = async() => {
    await updatetodo({...todo, completed: !todo.completed});
    setmarkasdone((c)=>!c);

  }
  return (
    <div style={{display:'flex', flexDirection:'column', gap:'5px' , justifyContent:'center' , alignItems: 'center', margin:'5px', border:'1px solid', paddingTop:'5px', paddingBottom:'5px'}}>
        {editing ? 
          <>
            <input  onChange={(e) => setUpdatedTitle(e.target.value)} value={updatedTitle} />
            <input onChange={(e) => setUpdatedDescription(e.target.value)} value={updatedDescription}/>
          </> :
          <>
            <div>{todo.title}</div>
            <div>{todo.description}</div>
          </>
        }
        <div style={{display:'flex', gap: '5px'}}>
          <button onClick={handlemarkasdone} className="btn">{markasdone? <>Done</>: <>Mark as Done</>}</button>
          {editing?<button className="btn" onClick={handleEdit}>Editing</button>  :<button className="btn" onClick={()=> setEditing(true)} >Edit</button>}
          <button onClick={()=>deletetodo({todoid: todo._id})} className="btn">Delete</button>
        </div>
    </div>
  )
}

export default Todoitem