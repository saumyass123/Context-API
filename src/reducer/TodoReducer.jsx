
  export const initialState = {
    todos : []
}

const todoReducer = (state,action) => {
switch(action.type){
    case  "Add_Todo":
    return {
       ...state, todos: 
       [...state.todos, {id: Date.now(),
        text: action.payload, completed: false}]
    }
    case "Toggle_Todo" :
        return {
            ...state, todos:
            state.todos.map(todo => 
                todo.id === action.payload ? 
            {...todo, completed: !todo.completed}: todo)
            
        }

        case "Delete_Todo" :
            return {
                ...state, todos:
                state.todos.filter(todo => 
                    todo.id !== action.payload)
            }
            default: 
            return state;
}
}
export default  todoReducer;