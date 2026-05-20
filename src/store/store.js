import {configureStore} from "@reduxjs/toolkit";
import todosSlice from "./slice/todosSlice.js";

export const store=configureStore({
    reducer:{
        todos: todosSlice
    }
})
