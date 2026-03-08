"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type CartItem = {
  id: string;
  title: string;
  price: number;
  image?: {
    url: string;
    alt?: string;
  };
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  function removeFromCart(indexToRemove: number) {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #eee",
                padding: "16px 0",
                gap: "20px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "16px" }}
              >
                {item.image?.url && (
                  <img
                    src={item.image.url}
                    alt={item.image.alt || item.title}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                )}

                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{item.title}</p>
                  <p style={{ margin: 0 }}>{item.price} kr</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(index)}
                style={{
                  backgroundColor: "#D9BEBF",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h2 style={{ marginTop: "30px" }}>Total: {total} kr</h2>

          <Link
            href='/checkout-success'
            style={{
              display: "inline-block",
              marginTop: "20px",
              backgroundColor: "#D9BEBF",
              color: "white",
              padding: "12px 20px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: 600,
            }}
            onClick={() => {
              localStorage.removeItem("cart");
              window.dispatchEvent(new Event("cartUpdated"));
            }}
          >
            Checkout
          </Link>
        </>
      )}
    </main>
  );
}
