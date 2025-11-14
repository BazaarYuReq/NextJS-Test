"use client";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  const removeFavorite = (product) => {
    const updated = favorites.filter((p) => p.id !== product.id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (favorites.length === 0)
    return <p className="p-6 text-center">No favorites yet 😢</p>;

  return (
    <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-[100vw] h-[100vh]">
      {favorites.map((p) => (
        <ProductCard
          className="w-[100vw] h-[100vh]"
          key={p.id}
          product={p}
          toggleFavorite={removeFavorite}
          isFavorite={true}
        />
      ))}
    </main>
  );
}
