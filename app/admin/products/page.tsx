"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts } from "@/lib/api/products";
import type {Product} from "@/types/product"

import ProductForm from "../_components/ProductForm";
import DeleteProductButton from "../_components/DeleteProductButton";


export default function AdminProducts(){
    const [products, setProducts] = useState<Product[]>([]);
    const [error, setError] = useState("");

    useEffect(()=>{
        getProducts()
            .then((data) => setProducts(data))
            .catch((error)=> setError(error.message))
    },[]);
    if(error) return <p className="text-red-600">{error}</p>
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl fnt-semibold text-gray-800">Products & Listings</h1>
                    <p className="mt-1 text-sm text-gray-500">Manage your Handmade products.</p>
                </div>
                <Link href="/admin/products/new" className="rounded-lg bg-[#97A89C] px-5 py-3 text-sm font-medium text-white hover:bg-[#82988A]"> Add Product</Link>
            </div>
            <div className="overflow-x-auto rounded-xl border bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="border-b bg-gray-50 text-gray-500">
                        <tr>
                            <th className="p-4">Product</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product)=>(
                            <tr key={product.id} className="border-b last:border-0">
                                <td className="p-4 font-medium text-gray-800">{product.name}</td>
                                <td className="p-4 text-gray-600">{product.category ?? "-"}</td>
                                <td>{product.stock_quantity}</td>
                                <td>${Number(product.price).toFixed(2)}</td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Link href={`/admin/products/${product.id}/edit`} className="text-[#718C7B] hover:underline">Edit</Link>
                                        <span className="text-gray-300">|</span>
                                        <span className="text-gray-400">Delete</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {products.length === 0 && (
                    <p className="p-8 text-center text-gray-500">No products found. </p>
                )}
            </div>
        </div>
    )
}
