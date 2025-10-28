// import { useSelector, useDispatch } from "react-redux";
// import { removeFromCart, updateQuantity } from "../../store/Slice/CartSlice";

// const CartPage = () => {
//   const dispatch = useDispatch();
//   const cartItems = useSelector((state) => state.cart.items);

//   const total = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Cart</h2>
//       {cartItems.length === 0 ? (
//         <p>Your cart is empty ............</p>
//       ) : (
//         <>
//           {cartItems.map((item) => (
//             <div
//               key={item.id}
//               style={{
//                 border: "1px solid #ddd",
//                 padding: "10px",
//                 marginBottom: "10px",
//               }}
//             >
//               <h3>{item.title}</h3>
//               <p>Price: ${item.price}</p>
//               <p>
//                 Quantity:
//                 <input
//                   type="number"
//                   value={item.quantity}
//                   onChange={(e) =>
//                     dispatch(
//                       updateQuantity({
//                         id: item.id,
//                         quantity: parseInt(e.target.value),
//                       })
//                     )
//                   }
//                   min="1"
//                 />
//               </p>
//               <button onClick={() => dispatch(removeFromCart(item.id))}>
//                 Remove
//               </button>
//             </div>
//           ))}
//           <h3>Total: ${total.toFixed(2)}</h3>
//         </>
//       )}
//     </div>
//   );
// };

// export default CartPage;
//////////////////////////////////////////////////////////////////////////////

// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   fetchCart,
//   removeFromCartBackend,
//   addToCartBackend,
// } from "../../store/Slice/CartSlice"; // Import new thunks

// const CartPage = () => {
//   const dispatch = useDispatch();
//   const cartItems = useSelector((state) => state.cart.items);
//   const cartStatus = useSelector((state) => state.cart.status);
//   const cartError = useSelector((state) => state.cart.error);

//   useEffect(() => {
//     if (cartStatus === "idle") {
//       dispatch(fetchCart());
//     }
//   }, [cartStatus, dispatch]);

//   const handleRemoveFromCart = (productId) => {
//     dispatch(removeFromCartBackend(productId)).then(() => {
//       dispatch(fetchCart()); // Re-fetch cart after removal
//     });
//   };

//   const handleAddToCart = (productId) => {
//     dispatch(addToCartBackend(productId)).then(() => {
//       dispatch(fetchCart()); // Re-fetch cart after adding
//     });
//   };

//   // Note: updateQuantity will need a backend endpoint to update quantity for a specific item
//   // For now, we'll keep the local updateQuantity, but a backend call would be ideal.
//   // You'll need to implement a backend endpoint for updating quantity if you want to persist it.
//   const handleUpdateQuantity = (productId, quantity) => {
//     // This part would ideally call a backend API to update quantity
//     // For now, we'll just re-fetch the cart, assuming backend handles quantity updates
//     // based on add/remove operations, or you'd need a dedicated updateQuantityBackend thunk.
//     console.log(`Updating quantity for ${productId} to ${quantity}`);
//     // If you implement a backend update quantity, it would look something like:
//     // dispatch(updateQuantityBackend({ productId, quantity })).then(() => {
//     //   dispatch(fetchCart());
//     // });
//   };

//   const total = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   if (cartStatus === "loading") {
//     return <div>Loading cart...</div>;
//   }

//   if (cartStatus === "failed") {
//     return <div>Error: {cartError}</div>;
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Cart</h2>
//       {cartItems.length === 0 ? (
//         <p>Your cart is empty ............</p>
//       ) : (
//         <>
//           {cartItems.map((item) => (
//             <div
//               key={item.productId}
//               style={{
//                 border: "1px solid #ddd",
//                 padding: "10px",
//                 marginBottom: "10px",
//               }}
//             >
//               <h3>{item.title}</h3>
//               <p>Price: ${item.price}</p>
//               <p>
//                 Quantity:
//                 <input
//                   type="number"
//                   value={item.quantity}
//                   onChange={(e) =>
//                     handleUpdateQuantity(
//                       item.productId,
//                       parseInt(e.target.value)
//                     )
//                   }
//                   min="1"
//                 />
//               </p>
//               <button onClick={() => handleRemoveFromCart(item.productId)}>
//                 Remove
//               </button>
//               {/* Add button to increase quantity if needed, calling handleAddToCart */}
//               <button onClick={() => handleAddToCart(item.productId)}>
//                 Add One
//               </button>
//             </div>
//           ))}
//           <h3>Total: ${total.toFixed(2)}</h3>
//         </>
//       )}
//     </div>
//   );
// };

// export default CartPage;
//////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////

// import React, { useContext, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// // import { fetchCart, updateCartItem, removeFromCart, clearCart } from '../redux/slices/cartSlice';
// import {
//   fetchCart,
//   updateCartItem,
//   removeFromCart,
//   clearCart,
// } from "../../store/Slice/CartSlice";
// import { Link } from "react-router-dom";
// import { User } from "../../context/UserContext";

// const CartPage = () => {
//   const dispatch = useDispatch();
//   const { items, totalPrice, status, error } = useSelector(
//     (state) => state.cart
//   );

//   const token = useContext(User);

//   useEffect(() => {
//     dispatch(fetchCart());
//   }, [dispatch]);

//   const handleUpdateQuantity = (productId, quantity) => {
//     if (quantity >= 1) {
//       dispatch(updateCartItem({ productId, quantity }));
//     }
//   };

//   const handleRemoveItem = (productId) => {
//     dispatch(removeFromCart(productId));
//   };

//   const handleClearCart = () => {
//     dispatch(clearCart());
//   };

//   if (status === "loading") return <div>Loading...</div>;
//   if (error) return <div>Error: {error}</div>;
//   if (!items.length)
//     return (
//       <div>
//         Your cart is empty. <Link to="/">Shop now</Link>
//       </div>
//     );

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Your Cart</h2>
//       <div>
//         {items.map((item) => (
//           <div
//             key={item.productId._id}
//             style={{
//               border: "1px solid #ccc",
//               padding: "10px",
//               marginBottom: "10px",
//             }}
//           >
//             <h3>{item.productId.name}</h3>
//             <p>Price: ${item.price}</p>
//             <p>
//               Quantity:
//               <button
//                 onClick={() =>
//                   handleUpdateQuantity(item.productId._id, item.quantity - 1)
//                 }
//               >
//                 -
//               </button>
//               <span> {item.quantity} </span>
//               <button
//                 onClick={() =>
//                   handleUpdateQuantity(item.productId._id, item.quantity + 1)
//                 }
//               >
//                 +
//               </button>
//             </p>
//             <p>Subtotal: ${(item.quantity * item.price).toFixed(2)}</p>
//             <button onClick={() => handleRemoveItem(item.productId._id)}>
//               Remove
//             </button>
//           </div>
//         ))}
//       </div>
//       <h3>Total: ${totalPrice.toFixed(2)}</h3>
//       <button onClick={handleClearCart}>Clear Cart</button>
//       <Link to="/checkout">Proceed to Checkout</Link>
//     </div>
//   );
// };

// export default CartPage;
/////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////
//

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart } from "../../store/Slice/CartSlice";
import { Navigate } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const accessToken = useSelector((state) => state.auth.auth.accesstoken);
  // const accessToken = useSelector((state) => state.auth.accesstoken);
  const { items, totalPrice, status, error } = useSelector(
    (state) => state.cart
  );

  useEffect(() => {
    if (accessToken && status === "idle") {
      dispatch(fetchCart());
    }
  }, [accessToken, status, dispatch]);

  if (!accessToken) {
    console.log("No access token, redirecting to login");
    return <Navigate to="/login" />;
  }

  return (
    <div>
      {status === "loading" && <p>Loading cart...</p>}
      {status === "failed" && error && (
        <p style={{ color: "red" }}>Error: {error}</p>
      )}
      {status === "succeeded" && items.length === 0 && (
        <p>Your cart is empty.</p>
      )}
      {status === "succeeded" && items.length > 0 && (
        <div>
          <h2>Your Cart</h2>
          <ul>
            {items.map((item) => (
              <li key={item.product._id}>
                {item.product.name} - ${item.product.price} x {item.quantity}
              </li>
            ))}
          </ul>
          <p>Total: ${totalPrice.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
};

export default CartPage;
