"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CartItem = {
  id: string;
  title: string;
  price: number;
};

export default function Header() {
  const [cartCount, setCartCount] = useState(0);

  function updateCartCount() {
    const storedCart = localStorage.getItem("cart");
    const cart: CartItem[] = storedCart ? JSON.parse(storedCart) : [];
    setCartCount(cart.length);
  }

  useEffect(() => {
    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header
      style={{
        backgroundColor: "#D9BEBF",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}
    >
      <Link
        href='/'
        style={{
          color: "white",
          fontSize: "28px",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        Online Shop
      </Link>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link
          href='/contact'
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Contact
        </Link>

        <Link
          href='/cart'
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Cart ({cartCount})
        </Link>
      </div>
    </header>
  );
}
