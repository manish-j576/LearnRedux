import { configureStore } from "@reduxjs/toolkit";
import { totalReducer } from "./totalValue/totalVal";
export const store = configureStore({
    reducer : {
        total : totalReducer
    }
})

export type RootState = ReturnType<typeof store.getState>

export type AppDisptch = typeof store.dispatch