import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./Slice/ProductSlice";
import cartReducer from "./Slice/CartSlice";
import authReducer from "./Slice/AuthSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    // categories: categoriesReducer,
    // users: usersReducer,
    cart: cartReducer,
    auth: authReducer,
  },
  devTools: true, // enable the Redux DevTools extension for debugging
});

export default store;
