
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type DeleteProductButtonProps = {
  productId: number;
};

export default function DeleteProductButton({
  productId,
}: DeleteProductButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Could not delete product");
      }

      // Reload the product list after successful deletion
      window.location.reload();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
      );
      setLoading(false);
    }
  }

  return (
    <div>
      <Button
        type="button"
        variant="destructive"
        disabled={loading}
        onClick={(e) => {
          e.stopPropagation();
          handleDelete();
        }}
      >
        {loading ? "Deleting..." : "Delete"}
      </Button>

      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
