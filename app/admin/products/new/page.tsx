"use client";

import { Button } from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {useState, type ChangeEvent, type FormEvent} from "react";
import { useRouter } from "next/navigation";

type NewProductForm = {
    name: string;
    price: string;
    description: string;
    color: string;
    category: string;
    image: File | null;
    stock_quantity: string;
    material: string;  
}

// type Product = {
//     id: number;
//     name: string;
//     price: number;
//     description: string;
// };


export default function NewProduct(){
    const [errors, setErrors] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<NewProductForm>({
        name: "",
        price: "",
        description: "",
        color: "",
        category: "",
        image: null,
        stock_quantity: "",
        material: "",

    });
    const router = useRouter();

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){
        const {name, value} = e.target;
        setFormData((previous)=>({...previous,[name]: value}))

    }
    function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
        const file =e.target.files?.[0] ?? null;
        setFormData((previous)=>({
            ...previous, image: file,
        }));
    }
    async function handleSubmit (e: FormEvent<HTMLFormElement>){
        e.preventDefault();
        // if(!image){
        //     setErrors(['Please upload an image']);
        // } else {
        //     const formData = new FormData();
        //     formData.append('title', title);
        //     formData.append('image', image);
        // }
        setErrors([]);
        
        const price = Number(formData.price);
        const stock = Number(formData.stock_quantity);
        if (!formData.name.trim()) {
            setErrors(["Product name is required"]);
            return;
        }
        if (formData.price.trim() === "" ||
            !Number.isFinite(price) || price <0) 
        {
            setErrors(["Price enter a valid price"]);
            return;
        }
        if (formData.stock_quantity.trim() === "" ||
            !Number.isInteger(stock) || stock < 0){
            setErrors(["Stock must be a whole number"]);
            return;
        }
        const body = new FormData();
        body.append("product[name]", formData.name.trim());
        body.append("product[description]", formData.description.trim());
        body.append("product[price]", String(price));
        body.append("product[color]", formData.color);
        body.append("product[material]", formData.material);
        body.append("product[category]", formData.category);
        body.append("product[stock_quantity]", String(stock));

        if(formData.image){
            body.append("product[images][]",formData.image);
        }
        setLoading(true);
        try {
            const response = await fetch("/api/products",{
                method: "POST",
                // headers: {"Content-Type": "application/json"},
                body,
            });
        
            const data = await response.json();
            if(!response.ok) {
                setErrors(
                    data.errors 
                    ? Array.isArray(data.errors)
                        ? data.errors
                        : (Object.values(data.errors).flat() as string[])
                    : [data.error || "Could not save the product"]
                );
                return;
            }
            router.push("/admin/products");
            router.refresh();
        } catch {
            setErrors(["Network error"])
        } finally {
                setLoading(false)
        }
        }
    return (
        <div className="min-h-screen bg-[#F7f8f5] p-6 md:p-10">
            <div className="mx-auto max-w-5xl space-y-8">
                <div className="text-sm font-medium text-[#81958A]">
                    <p>SOFIKA / INVENTORY</p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#303B34]"> Add a new Prodcut</h1>         
                </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                {errors.length > 0 && (
                    <div>{errors.map((error, index)=>(
                        <p key={index}>{error}</p> ))}</div>
                )}
                <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-[#303B34]">
                        Product information
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                        Add the basic details of your product.
                        </p>
                    </div>
                    <div>
                        <div>
                            <Label >Name</Label>
                            <Input id="name" name="name" value={formData.name} onChange={handleChange} className="mt-2 h-11"/>
                        </div>
                        <div>
                            <Label>Description</Label>
                            <Textarea id="description" name="description" value={formData.description} onChange={handleChange} className="mt-2 min-h-32"/>
                        </div>
                    </div>
                </section>
           <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Pricing & inventory
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Set your product price and available quantity.
            </p>
          </div>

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
                placeholder="0.00"
                className="mt-2 h-11"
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
                placeholder="e.g. 10"
                className="mt-2 h-11"
              />
            </div>
          </div>
        </section>

        {/* Product attributes */}
        <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Product details
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Help customers discover and understand your product.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Home decor"
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label htmlFor="material">Material</Label>
              <Input
                id="material"
                name="material"
                value={formData.material}
                onChange={handleChange}
                placeholder="e.g. Natural clay"
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label htmlFor="color">Color</Label>
              <Input
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Cream"
                className="mt-2 h-11"
              />
            </div>
          </div>
        </section>

        {/* Image upload */}
        <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#303B34]">
              Product photography
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Upload beautiful photos of your handmade product.
            </p>
          </div>

          <label
            htmlFor="image"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#C9D4CB] bg-[#F8FAF7] px-6 py-12 text-center transition hover:border-[#97A89C] hover:bg-[#F1F5F0]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEE8] text-[#718579]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </div>

            <span className="text-sm font-semibold text-[#39473D]">
              {formData.image ? "Change image" : "Click to upload an image"}
            </span>

            <span className="mt-1 text-xs text-gray-500">
              PNG, JPG or WEBP
            </span>

            {formData.image && (
              <span className="mt-3 text-sm text-[#718579]">
                {formData.image.name}
              </span>
            )}

            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/products")}
            className="h-11 px-6"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={loading}
            className="h-11 bg-[#81958A] px-8 text-white hover:bg-[#6F8377]"
          >
            {loading ? "Saving product..." : "Save product"}
          </Button>
        </div>

      </form>
    </div>
);
}