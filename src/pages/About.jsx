

// import React, { useReducer } from 'react'


// function About() {

// const  initialState = {
//   count : 0
// }

// const reducer = (state, action) => {
//   switch (action.type) {
//     case "Increment":
//     return {count : state.count + 1}
//     case "Decrement":
//       return {count : state.count -1}
//       case "Reset":
//         return {count : 0}
//         default :
//         return state
//   }
// }

// const [state, dispatch] = useReducer(reducer, initialState)

//   return (
//     <div className='min-h-screen text-xl text-center bg-gray-200'>
//       <button onClick={()=>dispatch({type: 'Increment'})}>Increment</button>
//       <br/>
//       <button onClick={()=>dispatch({type: "Decrement"})}>Decrement</button>
//       <br/>
//       <button onClick={()=>dispatch({type: "Reset"})}>Reset</button>
//       <br/>
//       {state.count}
//     </div>
//   )
// }

// export default About



import React, { useReducer } from 'react'
import { FaG } from 'react-icons/fa6'

function About() {


const initialState = {
  name: "",
  email: "",
  password: ""     
  
}

const reducer = (state, action)=>{
  switch (action.type){
   case "Update-Form" :
    return {
      ...state,
      [action.payload.field] : 
      action.payload.value
    }
    case "Reset_Form" :
      return initialState
      default :
      return state
  }
}

const [state, dispatch] = useReducer(reducer, initialState)

const handleChange = (e)=> {
    dispatch({
      type: "Update-Form",
      payload: {
        field: e.target.name,
        value: e.target.value
      }
    })
}

const handleReset = () => {
     dispatch({
      type: "Reset_Form"
     })
}

  return (
    <div>
      <input
       type='text'
        placeholder='name' 
        name='name'
        value={state.name}
        onChange={handleChange}
        />
        <br/>
         <input
       type='email'
        placeholder='email' 
        name='email'
        value={state.email}
        onChange={handleChange}
        />
        <br/>
         <input
       type='password'
        placeholder='password' 
        name='password'
        value={state.password}
        onChange={handleChange}
        />
        <br/>
        <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default About
