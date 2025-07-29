import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAddProductMutation } from "../../features/api/productsApi";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Validation schema with Zod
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
  image: z
    .string()
    .url("Image must be a valid URL")
    .or(z.literal("")) // allow empty string
    .optional(),
});

export default function AddCarForm() {
  const [addProduct, { isLoading }] = useAddProductMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(carSchema),
    defaultValues: {
      make: "",
      color: "",
      year: undefined,
      price: undefined,
      image: "",
    },
  });

  const imageUrl = watch("image");

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        year: Number(data.year),
        price: Number(data.price),
      };

      console.log("Sending payload:", payload); // For debugging

      await addProduct(payload).unwrap();
      toast.success("✅ Car added successfully!");
      reset();
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error("Add Car Error:", err);
      toast.error(
        err?.data?.message || err?.message || "❌ Failed to add car."
      );
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Add New Car</h2>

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
          placeholder="Image URL (optional)"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        {imageUrl && imageUrl !== "" && (
          <img
            src={imageUrl}
            alt="Preview"
            className="w-full h-40 object-cover rounded border"
          />
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 w-full"
        >
          {isLoading ? "Adding..." : "Add Car"}
        </button>
      </form>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}
