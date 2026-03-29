import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const getInitialState = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

const taskSlice = createSlice({
    name: "tasks",
    initialState: getInitialState(),
    reducers: {
        addTask: (state,action) => {
            state.push({id: Date.now(), ...action.payload});
        },
        updateTask: (state,action) => {
            const index = state.findIndex(t => t.id === action.payload.id)
            if(index !== -1){
                state[index] = action.payload
            }
        },
        deleteTask: (state,action) => {
            return state.filter((task) => task.id !== action.payload)
        }
    }
})

export const {addTask, updateTask, deleteTask} = taskSlice.actions
export default taskSlice.reducer