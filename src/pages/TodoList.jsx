import React, { useReducer, useState } from 'react'
import todoReducer, { initialState } from '../reducer/TodoReducer'

function TodoList() {

const [state, dispatch] = useReducer(todoReducer, initialState)
const [input, setInput] = useState('');


const handleTodo = (e) => {
    e.preventDefault()
     if(input){
        dispatch({type: "Add_Todo", payload:input})
        setInput("")
     }
}

  return (
    <div className='text-center py-10'>
      <h1 className='text-2xl text-center py-3'>Add TodoList</h1>
      
      <form>
        <input  
        type='text'
        placeholder='Add Todo'
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        className='border-gray px-4 py-2 rounded-lg border-2'
        />
        <button 
        type='submit'
        className='border-2 px-3 bg-blue-600 py-2 rounded-lg'
        onClick={handleTodo}
        >Add Todo</button>
      </form>
   <ul>
    {state.todos &&  
     state.todos.map((todo)=>(
    <li 
    key={todo.id}>
    <span style={{textDecoration: todo.completed ? "line-through": "none"}}
    onClick={()=>
     dispatch({type: "Toggle_Todo",payload: todo.id})}>
        {todo.text}
    </span>

    <button  
    onClick={()=>
    dispatch({type: "Delete_Todo",payload: todo.id})
    }
    >
    Remove
    </button>
    </li>
))}

   
</ul>

    </div>
  )
}

export default TodoList
