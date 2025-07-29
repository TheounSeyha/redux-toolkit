import React from "react";
import { useNavigate } from "react-router-dom";
import DataTableComponent from "../pages/TableProducts";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from "../features/api/productsApi";

export default function Home() {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      try {
        await deleteProduct(id).unwrap();
        alert("Car deleted");
      } catch {
        alert("Failed to delete car");
      }
    }
  };

  if (isLoading) return <p>Loading cars...</p>;
  if (error) return <p>Error loading cars</p>;

  return (
    <div>
      <button
        onClick={() => navigate("/addproducts")}
        className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded"
      >
        + Add New Car
      </button>

      <DataTableComponent
        cars={products}
        onView={(id) => navigate(`/product/${id}`)}
        onEdit={(id) => navigate(`/edit/${id}`)}
        onDelete={handleDelete}
      />
    </div>
  );
}
