import { createSlice } from "@reduxjs/toolkit";

export const auth = createSlice({
    initialState: {
        user: null,
        isAuthenticated: false,
        accesstoken: null,

    },
    name: "auth",
    reducers: {
        login: (state, action) => {
            state.user = action.payload.user
            state.isAuthenticated = action.payload.isAuthenticated
            state.accesstoken = action.payload.accessToken
            state.refreshToken = action.payload.refreshToken
        },
        logout: (state) => {
            state.user = null
            state.isAuthenticated = false
            state.refreshToken = null
            state.accesstoken = null
        }
    }
})
export const { login, logout } = auth.actions
export default auth.reducer