import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    registerUser: (state, action) => {
      state.users.push(action.payload);
    },

    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { registerUser, login, logout } = authSlice.actions;
export default authSlice.reducer;
