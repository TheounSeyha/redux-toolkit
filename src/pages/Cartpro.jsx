// pages/Cartpro.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../cart/cartSlice";

export default function Cartpro() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cartItems.map((item) => (
              <li key={item.id} className="border p-4 rounded-md">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p>Price: ${item.price}</p>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
            <button
              onClick={() => dispatch(clearCart())}
              className="mt-4 bg-gray-800 text-white px-4 py-2 rounded"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
