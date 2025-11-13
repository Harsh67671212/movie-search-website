import { createSlice } from "@reduxjs/toolkit";
import reducer from "./slice";

const contactslice=createSlice({
    name: "contact",
    initialState:{
    name:"",
    email:"",
    query:"",
},
    reducers: {
        setName:(state,action)=>{
            state.name=action.playload;
        },
        setEmail: (state,action)=>{
            state.email=action.playload;
        },
        setQuery:(state,action)=>{
            state.query=action.playload;
        },
        resetForm:(state)=>{
            state.name="";
            state.email="";
            state.query="";
        },
    },
});
export const{ setEmail, setName, setQuery, resetForm}=contactslice.actions;
export default contactslice.reducer;