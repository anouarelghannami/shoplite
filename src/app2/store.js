import  {configureStore} from '@reduxjs/toolkit' 
import NomReducer from './slicenom' 
import LoginReducer from './slicelogin'

export const store = configureStore({
    reducer : {
        nom : NomReducer ,
        login : LoginReducer
    }
})