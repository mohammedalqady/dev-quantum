// import { createSlice } from '@reduxjs/toolkit';

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState: {
//     items: [],
//   },
//   reducers: {
//     addToCart: (state, action) => {
//       const item = state.items.find((i) => i.id === action.payload.id);
//       if (item) {
//         item.quantity += 1;
//       } else {
//         state.items.push({ ...action.payload, quantity: 1 });
//       }
//     },
//     removeFromCart: (state, action) => {
//       state.items = state.items.filter((item) => item.id !== action.payload);
//     },
//     updateQuantity: (state, action) => {
//       const { id, quantity } = action.payload;
//       const item = state.items.find((i) => i.id === id);
//       if (item) {
//         item.quantity = quantity;
//       }
//     },
//   },
// });

// export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions;
// export default cartSlice.reducer;

//////////////////////////////////////////////////////////////////////////////////

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../context/axiosInstance";

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState(); // Access auth from Redux store
      // Use accesstoken to match backend response
      const accessToken = auth.auth.accesstoken || auth.auth.accessToken; // Fallback to accessToken if needed

      if (!accessToken) {
        // if (!auth.accessToken) {
        return rejectWithValue("Please log in to fetch cart");
      }
      const response = await axiosInstance.get(
        `/api/cart`,
        { headers: { Authorization: `Bearer ${auth.accessToken}` } }
        // { headers: { Authorization: `accessToken ${accessToken}` } }
      );
      // Transform backend response: { message, cart } to { items, totalPrice }
      const items = response.data.cart || [];
      const totalPrice = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      return { items, totalPrice };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch cart"
      );
    }
  }
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ productId, quantity }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const accessToken = auth.auth.accessToken;
      if (!accessToken) {
        return rejectWithValue("Please log in to add items to cart");
      }
      console.log("Adding to cart with accessToken:", accessToken);
      const response = await axiosInstance.post(
        `/api/cart`,
        { productId, quantity },
        // { headers: { Authorization: `Bearer ${accessToken}` } }
        { headers: { Authorization: `accessToken ${accessToken}` } }
      );
      console.log("Add to cart response:", response.data);
      const items = response.data.cart || [];
      const totalPrice = items.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.quantity,
        0
      );
      return { items, totalPrice };
    } catch (error) {
      console.error("Add to cart error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data?.message || "Failed to add item to cart"
      );
    }
  }
);

// export const addToCart = createAsyncThunk(
//   "cart/addItem",
//   async ({ productId, quantity }, { getState, rejectWithValue }) => {
//     try {
//       const { auth } = getState();
//       const token = auth.auth.accesstoken || auth.auth.accessToken;
//       if (!token) {
//         // if (!auth.accessToken) {
//         return rejectWithValue("Please log in to add items to cart");
//       }
//       const response = await axios.post(
//         `${baseURL}/api/cart/add`,
//         { productId, quantity },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       const items = response.data.cart || [];
//       const totalPrice = items.reduce(
//         (sum, item) => sum + item.product.price * item.quantity,
//         0
//       );
//       return { items, totalPrice };
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message || "Failed to add item"
//       );
//     }
//   }
// );

export const updateCartItem = createAsyncThunk(
  "cart/updateItem",
  async ({ productId, quantity }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      if (!auth.accessToken) {
        return rejectWithValue("Please log in to update cart");
      }
      const response = await axiosInstance.put(
        `/api/cart`,
        { productId, quantity },
        // { headers: { Authorization: `Bearer ${auth.accessToken}` } }
        { headers: { Authorization: `accessToken ${auth.accessToken}` } }
      );
      const items = response.data.cart || [];
      const totalPrice = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      return { items, totalPrice };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update item"
      );
    }
  }
);

export const removeFromCart = createAsyncThunk(
  "cart/removeItem",
  async (productId, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      if (!auth.accessToken) {
        return rejectWithValue("Please log in to remove items");
      }
      const response = await axiosInstance.delete(`/api/cart`, {
        // headers: { Authorization: `Bearer ${auth.accessToken}` },
        headers: { Authorization: `accessToken ${auth.accessToken}` },
        data: { productId }, // Backend expects productId in body
      });
      const items = response.data.cart || [];
      const totalPrice = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      return { items, totalPrice };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to remove item"
      );
    }
  }
);

export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      if (!auth.accessToken) {
        return rejectWithValue("Please log in to clear cart");
      }
      const response = await axiosInstance.delete(`/api/cart/clear`, {
        // headers: { Authorization: `Bearer ${auth.accessToken}` },
        headers: { Authorization: `accessToken ${auth.accessToken}` },
      });
      return { items: [], totalPrice: 0 }; // Backend returns empty cart
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to clear cart"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalPrice: 0,
    status: "idle",
    error: null,
  },
  reducers: {
    resetCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items || [];
        state.totalPrice = action.payload.totalPrice || 0;
        state.error = null;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Add Item
      .addCase(addToCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
        state.error = null;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Update Item
      .addCase(updateCartItem.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
        state.error = null;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Remove Item
      .addCase(removeFromCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
        state.error = null;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Clear Cart
      .addCase(clearCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
        state.error = null;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { resetCart } = cartSlice.actions;
export default cartSlice.reducer;

//

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: {
//     items: [],
//     status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
//     error: null,
//   },
//   reducers: {
//     // These reducers are for optimistic UI updates or if backend returns full cart
//     addToCart: (state, action) => {
//       const item = state.items.find(
//         (i) => i.productId === action.payload.productId
//       ); // Use productId
//       if (item) {
//         item.quantity += 1;
//       } else {
//         state.items.push({ ...action.payload, quantity: 1 });
//       }
//     },
//     removeFromCart: (state, action) => {
//       state.items = state.items.filter(
//         (item) => item.productId !== action.payload
//       ); // Use productId
//     },
//     updateQuantity: (state, action) => {
//       const { productId, quantity } = action.payload; // Use productId
//       const item = state.items.find((i) => i.productId === productId); // Use productId
//       if (item) {
//         item.quantity = quantity;
//       }
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchCart.pending, (state) => {
//         state.status = "loading";
//       })
//       .addCase(fetchCart.fulfilled, (state, action) => {
//         state.status = "succeeded";
//         // Assuming backend returns an array of cart items with product details
//         state.items = action.payload.items.map((item) => ({
//           productId: item.productId._id, // Assuming productId is populated
//           title: item.productId.name, // Assuming product name is 'name'
//           price: item.productId.price, // Assuming product price is 'price'
//           imageUrl: item.productId.imageUrl, // Assuming product image is 'imageUrl'
//           quantity: item.quantity,
//         }));
//       })
//       .addCase(fetchCart.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.payload;
//       })
//       .addCase(addItemToCart.fulfilled, (state, action) => {
//         // Optionally refetch cart or update state optimistically
//         // For simplicity, we might refetch the cart after a successful add/remove
//         // Or, if the backend returns the updated cart, we can update state directly
//       })
//       .addCase(updateCartItem.fulfilled, (state, action) => {
//         // Same as addToCartBackend.fulfilled
//       });
//   },
// });

// export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions;
// export default cartSlice.reducer;
