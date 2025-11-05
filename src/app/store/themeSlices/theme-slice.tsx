import { createSlice } from "@reduxjs/toolkit";


interface IThemeType {
    mode : string;
}

const initialState : IThemeType = {
    mode : "dark"
}

const themeSlice = createSlice({
    name : "theme",
    initialState ,
    reducers : {
         toggleTheme : (state) => {
           state.mode = state.mode === "light" ? "dark" : "light";
            localStorage.setItem("theme", state.mode);
         }
    }
})


export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer