import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    auth: {
      accessToken: null,
      name: null,
      email: null,
    },
    isRefreshing: false,
    // isAuthenticated: false, // NEW: Track auth status
    error: null,
  },
  reducers: {
    setAuth: (state, action) => {
      // state.auth = action.payload;
      state.auth = { ...state.auth, ...action.payload };
      state.isAuthenticated = true; // NEW: Mark as authenticated
      state.error = null;
    },
    clearAuth: (state) => {
      state.auth = { accessToken: null, name: null, email: null };
      state.isAuthenticated = false; // NEW: Mark as unauthenticated
      state.error = null;
    },
    setRefreshing: (state, action) => {
      state.isRefreshing = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setAuth, clearAuth, setRefreshing, setError } =
  authSlice.actions;
export default authSlice.reducer;
