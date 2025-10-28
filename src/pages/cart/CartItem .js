import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateCartItem, removeFromCart } from "../../store/Slice/CartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.cart);

  return (
    <div className="flex items-center justify-between border-b py-2">
      <div>
        <h2 className="text-lg font-semibold">{item.product.name}</h2>
        <p>Price: ${item.product.price.toFixed(2)}</p>
        <p>Quantity: {item.quantity}</p>
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) =>
            dispatch(
              updateCartItem({
                productId: item.product._id,
                quantity: Number(e.target.value),
              })
            )
          }
          className="w-16 p-1 border rounded"
          disabled={status === "loading"}
        />
        <button
          onClick={() => dispatch(removeFromCart(item.product._id))}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
          disabled={status === "loading"}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
