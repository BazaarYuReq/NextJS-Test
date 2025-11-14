"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);

    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, [id]);

  const toggleFavorite = () => {
    let updatedFavs;
    if (favorites.find((p) => p.id === product.id)) {
      updatedFavs = favorites.filter((p) => p.id !== product.id);
    } else {
      updatedFavs = [...favorites, product];
    }
    setFavorites(updatedFavs);
    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
  };

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 bg-white flex flex-col justify-center items-center">
      <img src={product.image} alt={product.title} className="h-60 mx-auto" />
      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="text-black-600 mt-2">{product.description}</p>
      <p className="mt-2 text-lg font-semibold">${product.price}</p>
      <button onClick={toggleFavorite} className="mt-4 text-2xl">
        {favorites.find((p) => p.id === product.id) ? "★" : "☆"}
      </button>
    </div>
  );
}
