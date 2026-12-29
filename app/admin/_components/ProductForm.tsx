
"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  color: string;
  category: string;
  material: string;
  stock_quantity: string;
  images: File[];
};

type ProductFormProps = {
  productId?: string;
};

const initialFormData: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  color: "",
  category: "",
  material: "",
  stock_quantity: "",
  images: [],
};

export default function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();

  const [formData, setFormData] =
    useState<ProductFormValues>(initialFormData);

  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(Boolean(productId));
  const [saving, setSaving] = useState(false);

  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);

  // Fetch existing product when editing
  useEffect(() => {
    const urls = formData.images.map((image) =>
      URL.createObjectURL(image)
    );
    setPreviewImages(urls);
    return() =>{
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  },[formData.images])
  useEffect(() => {
    if (!productId) return;

    async function loadProduct() {
      try {
        const response = await fetch(`/api/products/${productId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Could not load product");
        }

        setFormData({
          name: data.name ?? "",
          description: data.description ?? "",
          price: String(data.price ?? ""),
          color: data.color ?? "",
          category: data.category ?? "",
          material: data.material ?? "",
          stock_quantity: String(data.stock_quantity ?? ""),
          images: [],
        });
        setExistingImages(data.image_urls ?? []);
      } catch (error) {
        setErrors([
          error instanceof Error ? error.message : "Could not load product",
        ]);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [productId]);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);

    setFormData((previous) => ({
      ...previous,
      images: [...previous.images, ...files],
    }));
    e.target.value = "";
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors([]);

    const price = Number(formData.price);
    const stock = Number(formData.stock_quantity);

    if (!formData.name.trim()) {
      setErrors(["Product name is required"]);
      return;
    }

    if (
      formData.price.trim() === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      setErrors(["Please enter a valid price"]);
      return;
    }

    if (
      formData.stock_quantity.trim() === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setErrors(["Stock must be a non-negative whole number"]);
      return;
    }

    const body = new FormData();

    body.append("product[name]", formData.name.trim());
    body.append("product[description]", formData.description.trim());
    body.append("product[price]", String(price));
    body.append("product[color]", formData.color);
    body.append("product[category]", formData.category);
    body.append("product[material]", formData.material);
    body.append("product[stock_quantity]", String(stock));

    formData.images.forEach((image) => {
      body.append("product[images][]", image);
    });

    setSaving(true);

    try {
      const response = await fetch(
        productId ? `/api/products/${productId}` : "/api/products",
        {
          method: productId ? "PATCH" : "POST",
          body,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrors(
          Array.isArray(data.errors)
            ? data.errors
            : data.errors
              ? Object.values(data.errors).flat() as string[]
              : [data.error || "Could not save product"]
        );
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } catch {
      setErrors(["Network error. Please try again."]);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="p-6">Loading product...</p>;
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5] p-6 md:p-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <p className="text-sm font-medium text-[#81958A]">
            SOFIKA / INVENTORY
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#303B34]">
            {productId ? "Edit product" : "Add a new product"}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {productId
              ? "Update your product information."
              : "Create a new listing for your handmade collection."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {errors.map((error, index) => (
                <p key={index}>{error}</p>
              ))}
            </div>
          )}

          <section className="space-y-5 rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Product information
            </h2>

            <div>
              <Label htmlFor="name">Product name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="mt-2 min-h-32"
              />
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Pricing & inventory
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="stock_quantity">Stock quantity</Label>
                <Input
                  id="stock_quantity"
                  name="stock_quantity"
                  type="number"
                  min="0"
                  step="1"
                  value={formData.stock_quantity}
                  onChange={handleChange}
                  className="mt-2"
                />
              </div>
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Product details
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="material">Material</Label>
                <Input
                  id="material"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  className="mt-2"
                />
              </div>
            </div>
          </section>
          <section className="space-y-5 rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
            <div>
                <h2 className="text-lg font-semibold text-[#303B34]">
                    Product photography
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Add multiple angles and details of your handmade product.
                </p>
            </div>

            {/* EXISTING IMAGES */}
            {existingImages.length > 0 && (
                <div>
                    <p className="mb-3 text-sm font-medium text-[#39473D]">
                        Current images ({existingImages.length})
                    </p>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                        {existingImages.map((image, index) => (
                            <div key={`${image}-${index}`} className="overflow-hidden rounded-lg border border-[#E6EAE5]">
                                <img
                                    src={image}
                                    alt={`Product image ${index + 1}`}
                                    className="aspect-square w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* NEW IMAGE PREVIEWS */}
            {previewImages.length > 0 && (
                <div>
                    <p className="mb-3 text-sm font-medium text-[#39473D]">
                        New images ({previewImages.length})
                    </p>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                        {previewImages.map((image, index) => (
                            <div key={`${image}-${index}`} className="relative overflow-hidden rounded-lg border border-[#C9D4CB]">
                                <img
                                    src={image}
                                    alt={`New product image ${index + 1}`}
                                    className="aspect-square w-full object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={() => {
                                        setFormData((previous) => ({
                                            ...previous,
                                            images: previous.images.filter(
                                                (_, i) => i !== index
                                            ),
                                        }));
                                    }}
                                    className="absolute right-2 top-2 rounded-full bg-white px-2 py-1 text-xs text-red-600 shadow"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* UPLOAD INPUT */}
            <label
                htmlFor="images"
                className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#C9D4CB] bg-[#F8FAF7] px-6 py-10 text-center transition hover:bg-[#F1F5F0]"
            >
                <span className="font-medium text-[#39473D]">
                    + Add more photos
                </span>

                <span className="mt-2 text-xs text-gray-500">
                    Select multiple PNG, JPG or WEBP images
                </span>

                <input
                    id="images"
                    name="images"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                />
            </label>
        </section>

          {/* <section className="space-y-4 rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Product photography
            </h2>

            <label
              htmlFor="images"
              className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#C9D4CB] bg-[#F8FAF7] px-6 py-10 text-center hover:bg-[#F1F5F0]"
            >
              <span className="font-medium text-[#39473D]">
                Click to upload images
              </span>
              <span className="mt-1 text-xs text-gray-500">
                PNG, JPG or WEBP
              </span>

              {formData.images.length > 0 && (
                <span className="mt-3 text-sm text-[#718579]">
                  {formData.images.length} image(s) selected
                </span>
              )}

              <input
                id="images"
                name="images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </section> */}

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/products")}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={saving}
              className="bg-[#81958A] text-white hover:bg-[#6F8377]"
            >
              {saving
                ? "Saving..."
                : productId
                  ? "Update product"
                  : "Save product"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}


// "use client";
// import { useState, type ChangeEvent, type FormEvent } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { useRouter } from "next/navigation";

// type ProductFormData = {
//     name: string;
//     description: string;
//     price: string;
//     color:string;
//     category: string;
//     material: string;
//     stock_quantity: string;
//     images: File[];

// };
// const initialFormData:  ProductFormData={
//     name: "",
//     description: "",
//     price: "",
//     color: "",
//     category: "",
//     material: "",
//     stock_quantity: "",
//     images: [],
// }
// export default function ProductForm(){
//     const router = useRouter();
//     const [formData, setFormData] = useState<ProductFormData>(initialFormData);
//     const [errors, setErrors] = useState<string[]>([]);
//     const [loading, setLoading] = useState(false);

//     function handleChange(e: ChangeEvent<HTMLInputElement | HTMLAreaElement>){
//         const {name, value} = e.target;
//         setFormData((previous) => ({
//             ...previous, [name]: value,
//         }));
//     }
//     function handleImageChange(e: ChangeEvent<HTMLInputElement>){
//         const files = Array.from(e.target.files ?? []);
//         setFormData((previous)=>({...previous, images: files}))
//     }
//     async function handleSubmit(e: FormEvent<HTMLFormElement>){
//         e.preventDefault();
//         setErrors([]);
//         const price= Number(formData.price);
//         const stock = Number(formData.stock_quantity);
//         if(!formData.name.trim()) {
//             setErrors(["Product name is required"]);
//             return;
//         }
//         if (
//             formData.price.trim() === "" || !Number.isFinite(price) || price<0
//         ) {
//             setErrors(["Enter a valid price"]);
//             return;
//         } 
//         if (
//             formData.stock_quantity.trim() === "" || !Number.isInteger(stock) || stock <0
//         ) {
//             setErrors(["Stock"]);
//             return;
//         }
//         const body = new FormData();
//         body.append("product[name]", formData.name.trim());
//         body.append("product[description]", formData.description.trim());
//         body.append("product[price]", formData.price);
//         body.append("product[color]", formData.color);
//         body.append("product[category]", formData.category);
//         body.append("product[material]", formData.material);
//         body.append("product[stock_quantity]", String(stock));

//         formData.images.forEach((image) => {
//             body.append("product[images][]", image)
//         });

//         setLoading(true);
//         try{
//             const response = await fetch("/api/products", {
//                 method: "POST",
//                 body,
//             });
//             const data = await response.json();

//         if (!response.ok) {
//             setErrors(
//             data.errors ?? [data.error ?? "Could not save product"]
//             );
//             return;
//         }

//         router.push("/admin/products");
//         router.refresh();
//         } catch {
//         setErrors(["Network error. Please try again."]);
//         } finally {
//         setLoading(false);
//         }
//     }
//   return (
//     <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">

//       {errors.length > 0 && (
//         <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
//           {errors.map((error, index) => (
//             <p key={index}>{error}</p>
//           ))}
//         </div>
//       )}

//       <div>
//         <Label htmlFor="name">Product name</Label>
//         <Input
//           id="name"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           placeholder="e.g. Handmade clay house"
//         />
//       </div>

//       <div>
//         <Label htmlFor="description">Description</Label>
//         <Textarea
//           id="description"
//           name="description"
//           value={formData.description}
//           onChange={handleChange}
//           placeholder="Describe your handmade product..."
//         />
//       </div>

//       <div>
//         <Label htmlFor="price">Price ($)</Label>
//         <Input
//           id="price"
//           name="price"
//           type="number"
//           min="0"
//           step="0.01"
//           value={formData.price}
//           onChange={handleChange}
//         />
//       </div>

//       <div>
//         <Label htmlFor="category">Category</Label>
//         <Input
//           id="category"
//           name="category"
//           value={formData.category}
//           onChange={handleChange}
//           placeholder="e.g. Decorations"
//         />
//       </div>

//       <div>
//         <Label htmlFor="color">Color</Label>
//         <Input
//           id="color"
//           name="color"
//           value={formData.color}
//           onChange={handleChange}
//           placeholder="e.g. Cream"
//         />
//       </div>

//       <div>
//         <Label htmlFor="material">Material</Label>
//         <Input
//           id="material"
//           name="material"
//           value={formData.material}
//           onChange={handleChange}
//           placeholder="e.g. Clay"
//         />
//       </div>

//       <div>
//         <Label htmlFor="stock_quantity">Stock quantity</Label>
//         <Input
//           id="stock_quantity"
//           name="stock_quantity"
//           type="number"
//           min="0"
//           step="1"
//           value={formData.stock_quantity}
//           onChange={handleChange}
//         />
//       </div>

//       <div>
//         <Label htmlFor="images">Product images</Label>
//         <Input
//           id="images"
//           name="images"
//           type="file"
//           accept="image/*"
//           multiple
//           onChange={handleImageChange}
//         />

//         <p className="mt-1 text-sm text-gray-500">
//           You can select multiple images. Images are optional.
//         </p>

//         {formData.images.length > 0 && (
//           <p className="mt-2 text-sm text-gray-600">
//             {formData.images.length} image(s) selected
//           </p>
//         )}
//       </div>

//       <Button type="submit" disabled={loading}>
//         {loading ? "Saving..." : "Save product"}
//       </Button>
//     </form>
//   );
// }
