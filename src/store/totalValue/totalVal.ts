import { createSlice } from "@reduxjs/toolkit";


interface totalVal {
    value : number
}

const initialState : totalVal  = {
    value : 0
}

const totalSlice = createSlice({
    name : "totalSlice",
    initialState,
    reducers:{
        AddToCart : (state , actions)=>{
            state.value += actions.payload
        },
        RemoveFromCart : (state , actions) =>{
            state.value -= actions.payload
        }
    }
})

export const totalReducer = totalSlice.reducer

export const {AddToCart , RemoveFromCart} = totalSlice.actions