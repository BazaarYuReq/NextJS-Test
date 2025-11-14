"use client";
import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts);

    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  const toggleFavorite = (product) => {
    let updatedFavs;
    if (favorites.find((p) => p.id === product.id)) {
      updatedFavs = favorites.filter((p) => p.id !== product.id);
    } else {
      updatedFavs = [...favorites, product];
    }
    setFavorites(updatedFavs);
    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
  };

  return (
    <main className="p-6 gap-4">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          toggleFavorite={toggleFavorite}
          isFavorite={favorites.some((f) => f.id === p.id)}
        />
      ))}
    </main>
  );
}
