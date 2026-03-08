import AddToCart from "@/app/components/AddToCart";
import Link from "next/link";

type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  discountedPrice?: number;
  image?: {
    url: string;
    alt?: string;
  };
};

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://v2.api.noroff.dev/online-shop/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  const data = await res.json();
  return data.data;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <main
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      <Link
        href='/'
        style={{
          display: "inline-block",
          marginBottom: "30px",
          backgroundColor: "#D9BEBF",
          color: "white",
          padding: "10px 16px",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Back
      </Link>

      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >
        {product.image?.url && (
          <img
            src={product.image.url}
            alt={product.image.alt || product.title}
            style={{
              width: "420px",
              maxWidth: "100%",
              borderRadius: "8px",
              objectFit: "cover",
            }}
          />
        )}

        <div style={{ maxWidth: "450px" }}>
          <h1 style={{ marginBottom: "10px" }}>{product.title}</h1>

          <div style={{ marginBottom: "20px" }}>
            {product.discountedPrice ? (
              <>
                <p
                  style={{
                    textDecoration: "line-through",
                    color: "#777",
                    margin: 0,
                  }}
                >
                  {product.price} kr
                </p>

                <p
                  style={{
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#000",
                    margin: 0,
                  }}
                >
                  {product.discountedPrice} kr
                </p>
              </>
            ) : (
              <p
                style={{
                  fontSize: "22px",
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {product.price} kr
              </p>
            )}
          </div>

          <p style={{ marginBottom: "30px", lineHeight: "1.6" }}>
            {product.description}
          </p>

          <AddToCart
            product={{
              id: product.id,
              title: product.title,
              price: product.discountedPrice ?? product.price,
              image: product.image,
            }}
          />
        </div>
      </div>
    </main>
  );
}
