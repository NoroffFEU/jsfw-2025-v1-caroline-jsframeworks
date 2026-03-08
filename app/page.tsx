"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Product = {
  id: string;
  title: string;
  price: number;
  discountedPrice?: number;
  rating?: number;
  image?: {
    url: string;
    alt?: string;
  };
};

type SortOption = "default" | "price-low" | "price-high" | "title-az";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("default");

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://v2.api.noroff.dev/online-shop");
      const data = await res.json();
      setProducts(data.data);
    }

    fetchProducts();
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

    const sorted = [...filtered];

    if (sort === "price-low") {
      sorted.sort(
        (a, b) =>
          (a.discountedPrice ?? a.price) - (b.discountedPrice ?? b.price)
      );
    }

    if (sort === "price-high") {
      sorted.sort(
        (a, b) =>
          (b.discountedPrice ?? b.price) - (a.discountedPrice ?? a.price)
      );
    }

    if (sort === "title-az") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [products, search, sort]);

  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "32px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "40px",
        }}
      >
        Our Products
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "white",
          }}
        >
          <option value='default'>Sort by</option>
          <option value='price-low'>Price: Low to High</option>
          <option value='price-high'>Price: High to Low</option>
          <option value='title-az'>Title: A to Z</option>
        </select>

        <input
          type='text'
          placeholder='Search products...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "260px",
            maxWidth: "100%",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(275px, 275px))",
          gap: "33px",
          justifyContent: "center",
        }}
      >
        {filteredAndSortedProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "8px",
              padding: "14px",
              backgroundColor: "white",
            }}
          >
            <Link
              href={`/product/${product.id}`}
              style={{
                textDecoration: "none",
                color: "black",
                display: "block",
              }}
            >
              {product.image?.url && (
                <img
                  src={product.image.url}
                  alt={product.image.alt || product.title}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                    borderRadius: "6px",
                    marginBottom: "12px",
                  }}
                />
              )}

              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                {product.title}
              </h3>
            </Link>

            <p style={{ margin: 0, fontWeight: 600 }}>
              {product.discountedPrice ?? product.price} kr
            </p>

            <Link
              href={`/product/${product.id}`}
              style={{
                display: "block",
                textAlign: "center",
                marginTop: "12px",
                backgroundColor: "#D9BEBF",
                color: "white",
                padding: "10px",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Buy
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
