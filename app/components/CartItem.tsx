
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCart } from "../context/CartContext";

export default function CartItem({ onClose }: { onClose: () => void }) {
  const { cart, removeFromCart, totalItems, totalPrice } = useCart();

  return (
    <div className="absolute right-0 top-12 z-50 w-80 rounded-lg border bg-white p-4 shadow-lg">
      <h2 className="mb-4 font-semibold">
        Shopping Cart ({totalItems})
      </h2>

      {cart.length === 0 ? (
        <p className="py-4 text-sm text-gray-500">
          Your cart is empty
        </p>
      ) : (
        <>
          <div className="max-h-64 space-y-4 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-3 border-b pb-3"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <div className="text-right">
                  <p>
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-gray-500 underline hover:text-[#303A32]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between font-medium">
            <span>Subtotal</span>
            <span>${Number(totalPrice).toFixed(2)}</span>
          </div>
        </>
      )}

      <Link href="/cart" onClick={onClose}>
        <Button className="mt-4 w-full">
          View Cart & Checkout
        </Button>
      </Link>
    </div>
  );
}