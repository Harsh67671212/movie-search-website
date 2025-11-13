import { createSlice } from "@reduxjs/toolkit";

const Slice=createSlice({
    name:"player",
    initialState: {
    playerData:null,
    },
    reducers:{
      setplayerData:(state,action)=>
      {
        state.playerData=action.payload
      }
    }

})
export const { setplayerData }=Slice.actions;
export default Slice.reducer;