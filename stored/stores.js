import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./CartSlicer";

// ...existing code...
export const store = configureStore({
    reducer: {
        cartslice: CartReducer
    }
});

// ...existing code...
export default store;