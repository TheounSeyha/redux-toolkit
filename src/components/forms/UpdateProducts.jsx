import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
} from "../features/api/productsApi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const carSchema = z.object({
  make: z.string().min(2, "Make is required"),
  color: z.string().min(2, "Color is required"),
  year: z
    .number({ invalid_type_error: "Year is required" })
    .min(1886, "Year must be after 1885")
    .max(new Date().getFullYear(), "Year can't be in the future"),
  price: z
    .number({ invalid_type_error: "Price is required" })
    .positive("Price must be positive"),
  image: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

export default function EditCarForm() {
  const { id } = useParams();
  const { data: product, isLoading } = useGetProductByIdQuery(id);
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(carSchema),
  });

  useEffect(() => {
    if (product) {
      reset({
        make: product.make,
        color: product.color,
        year: product.year,
        price: product.price,
        image: product.image || "",
      });
    }
  }, [product, reset]);

  const onSubmit = async (data) => {
    try {
      await updateProduct({ id, ...data }).unwrap();
      toast.success("✅ Car updated successfully!");
      navigate("/");
    } catch {
      toast.error("❌ Failed to update car.");
    }
  };

  if (isLoading) return <p>Loading car data...</p>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Car</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          {...register("make")}
          placeholder="Make (e.g., Toyota)"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.make && <p className="text-red-500">{errors.make.message}</p>}

        <input
          type="text"
          {...register("color")}
          placeholder="Color (e.g., Red)"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.color && <p className="text-red-500">{errors.color.message}</p>}

        <input
          type="number"
          {...register("year", { valueAsNumber: true })}
          placeholder="Year (e.g., 2020)"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.year && <p className="text-red-500">{errors.year.message}</p>}

        <input
          type="number"
          {...register("price", { valueAsNumber: true })}
          placeholder="Price (e.g., 25000)"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.price && <p className="text-red-500">{errors.price.message}</p>}

        <input
          type="text"
          {...register("image")}
          placeholder="Image URL"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        <button
          type="submit"
          disabled={isUpdating}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          {isUpdating ? "Updating..." : "Update Car"}
        </button>
      </form>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}
