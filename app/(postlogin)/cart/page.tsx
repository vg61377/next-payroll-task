"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/store/slices/cartSlice";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { getFullImageUrl } from "@/utils/constants";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Empty View
  if (cartItems.length === 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <ShoppingCartIcon className="text-gray-400" style={{ fontSize: 80 }} />
        <h2 className="text-2xl font-bold text-gray-700">Your Cart is Empty</h2>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LEFT SIDE - ITEMS LIST */}
        <div className="md:col-span-2">
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow flex items-center justify-between"
              >
                {/* Product details */}
                <div className="flex items-center gap-4">
                  {item?.images?.[0]?.imageDetails?.path && (
                    <img
                      src={getFullImageUrl(
                        item?.images?.[0]?.imageDetails?.path
                      )}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                  )}
                  <div>
                    <h2 className="text-gray-900 font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-blue-600 font-semibold">
                      ₹{item.price} × {item.quantity} ={" "}
                      <span className="font-bold">
                        ₹{item.price * item.quantity}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Quantity + Remove */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    disabled={item.quantity === 1}
                    className={`w-8 h-8 flex items-center justify-center rounded border text-lg font-semibold ${
                      item.quantity === 1
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-white text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    −
                  </button>

                  <span className="w-8 text-center text-gray-900 font-medium">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="w-8 h-8 flex items-center justify-center rounded border bg-white text-gray-900 hover:bg-gray-100 text-lg font-semibold"
                  >
                    +
                  </button>

                  <IconButton
                    onClick={() => dispatch(removeFromCart(item.id))}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </div>
              </div>
            ))}
          </div>

          {/* CLEAR CART BUTTON AT BOTTOM */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => dispatch(clearCart())}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - CHECKOUT SUMMARY */}
        <div className="bg-white p-6 rounded-lg shadow h-fit">
          <h2 className="text-xl font-bold text-gray-900 border-b pb-3">
            Checkout Summary
          </h2>

          <div className="mt-4">
            <div className="flex justify-between text-gray-700 text-md mb-2">
              <span>Total Items:</span>
              <span>
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>

            <div className="flex justify-between text-gray-900 font-semibold text-lg">
              <span>Total Amount:</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button className="w-full mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
