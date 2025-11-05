import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlices/theme-slice";
import toggleSideBarReducer from "./toggle-sidebar/toggle-sidebar"


export const store = configureStore({
    reducer : {
         theme : themeReducer ,
         toggleSidebar : toggleSideBarReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

