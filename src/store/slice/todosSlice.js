import {createSlice} from '@reduxjs/toolkit'

const todosSlice=createSlice({
    name: 'todos',
    initialState: {
        todos: [],
        categories: [
            {title:"Робота", icon: "../assets/icons/bag.png", id:"Робота", count: 0, color: "blue"},
            {title:"Навчання", icon: "../assets/icons/book.png", id:"Навчання", count: 0,  color: "green"},
            {title:"Особисте", icon: "../assets/icons/person.png", id:"Особисте", count:0,  color: "orange"},
            {title:"Здоров'я", icon: "../assets/icons/heart.png", id:"Здоров'я", count:0, color: "red"},],
    },
    reducers:{
        addTodo: (state, action) => {
            state.todos.push(action.payload)
        },
        toggleTodo:(state, action) => {
            const todo=state.todos.find(elem => elem.id === action.payload)
            if(todo){
                todo.completed=!todo.completed
            }
        },
        addCategories(state, action){
          const isCategory= state.categories.some(el=>el.title===action.payload.title);
          if(!isCategory){
              state.categories.push(action.payload)
          }
        },
        changeCountCategories(state, action){
            state.categories=state.categories.map(elem=> elem.title===action.payload
            ? {...elem, count: elem.count+1}
            : elem)
        }



    }
})
export const {addTodo, toggleTodo, addCategories, changeCountCategories} = todosSlice.actions;
export default todosSlice.reducer;