"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function CheckoutSuccessPage() {
  useEffect(() => {
    localStorage.removeItem("cart");
    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "150px 20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "40px" }}>Thank you for your order!</h1>

      <p style={{ marginBottom: "40px", fontSize: "18px" }}>
        Your checkout was successful.
      </p>

      <Link
        href='/'
        style={{
          display: "inline-block",
          backgroundColor: "#D9BEBF",
          color: "white",
          padding: "12px 20px",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Back to shop
      </Link>
    </main>
  );
}
