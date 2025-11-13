import { configureStore } from "@reduxjs/toolkit";
import playerReducer from "./slice"
import contactReducer from "./contactslice"

const store=configureStore({
    reducer :{
        player: playerReducer,
        contact: contactReducer,

    }
});
export default store;
