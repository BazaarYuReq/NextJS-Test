"use client";
import Link from "next/link";

export default function ProductCard({ product, toggleFavorite, isFavorite }) {
  return (
    <div className="border p-4 rounded-xl bg-white shadow-md w-[100vw] h-[100vh]">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain"
      />
      <h3 className="font-semibold mt-2">{product.title}</h3>
      <p className="text-gray-600">${product.price}</p>
      <div className="flex justify-between items-center mt-2">
        <Link
          href={`/product/${product.id}`}
          className="text-blue-600 underline"
        >
          View
        </Link>
        <button onClick={() => toggleFavorite(product)} className="text-xl">
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
    </div>
  );
}
