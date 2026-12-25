import { createSlice } from '@reduxjs/toolkit'

const NomSlice = createSlice({
    name : "nom" ,
    initialState : {value : 0} ,
    reducers : {
        modifier : (state,action)=>{
            state.value = action.payload
        }
    }
})

export const { modifier } = NomSlice.actions
export default NomSlice.reducer