import React from 'react'
import { useState } from 'react'

function TodoList() {
    const [todos, setTodos] = useState([])
    const[task, setTask] = useState("")

    const addTodo = () =>{


        if(task===''){
            alert("enter any task")
        }

         if(task !==''){
           setTodos([...todos, task])
           setTask("")
        }

    }

    const removeTodos = () =>{
      setTodos([])
    }

    const RemomoveIndividual = (index) =>{

      const newTodosList = [...todos];
      newTodosList.splice(index, 1)
      setTodos(newTodosList)
            
    }
  return (
    <div className='p-5'>
        <h2> Task List</h2>
        <input type="text"
        value={task}

        onChange={(e)=>{
            setTask(e.target.value)
        }}
        
        
        />
        <button onClick={addTodo}>Add Task</button>

         <button onClick={removeTodos}>Remove All Task</button>

        <ul>
           {todos.map((todo, index)=>(
             <li key={index}>{todo} <button onClick={()=> {
              RemomoveIndividual(index)
             }}>Remove individual</button>  </li>
           ))}
        </ul>
    </div>
  )
}

export default TodoList