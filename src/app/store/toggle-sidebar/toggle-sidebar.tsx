import { createSlice } from "@reduxjs/toolkit";

interface ISidebarToggleType {
    isSideBarCollapsed : boolean
}
const initialState : ISidebarToggleType = {
   isSideBarCollapsed : false
}

const toggleSideBar = createSlice({
     name : "sidebar",
     initialState,
     reducers : {
          toggleSidebar : (state) => {
            state.isSideBarCollapsed = !state.isSideBarCollapsed
          }
     }
})

export const {toggleSidebar } = toggleSideBar.actions
export default toggleSideBar.reducer