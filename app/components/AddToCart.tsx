"use client";

type Product = {
  id: string;
  title: string;
  price: number;
  image?: {
    url: string;
    alt?: string;
  };
};

export default function AddToCart({ product }: { product: Product }) {
  function handleAddToCart() {
    const existingCart = localStorage.getItem("cart");
    const cart: Product[] = existingCart ? JSON.parse(existingCart) : [];

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));
    alert("Product added to cart");
  }

  return (
    <button
      onClick={handleAddToCart}
      style={{
        backgroundColor: "#D9BEBF",
        color: "white",
        padding: "12px 24px",
        border: "none",
        borderRadius: "6px",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      Add to Cart
    </button>
  );
}
