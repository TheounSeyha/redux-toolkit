import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/api/productsApi";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProductByIdQuery(id);

  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product details</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 underline text-blue-600"
      >
        &larr; Back
      </button>
      <h1 className="text-3xl font-bold mb-4">{product.make}</h1>
      <img
        src={product.image || "/placeholder.jpg"}
        alt={product.make}
        className="mb-4 rounded w-full max-h-80 object-cover"
      />
      <p>
        <strong>Color:</strong> {product.color}
      </p>
      <p>
        <strong>Year:</strong> {product.year}
      </p>
      <p>
        <strong>Price:</strong> ${product.price?.toLocaleString()}
      </p>
    </div>
  );
}
