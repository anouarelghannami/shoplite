import {createSlice} from '@reduxjs/toolkit' 
const slicelogin = createSlice({
    'name' : 'login' ,
    initialState : {value:{email : '@aelghannami18@gmail.com' , password : '12345678'}} ,
    reducers : {
        enrlogin : (state , action)=>{
            state.value.email = action.payload.email
            state.value.password = action.payload.password
        }
    }
})

export const {enrlogin} = slicelogin.actions 
export default slicelogin.reducer 
