"use client";

import ProductCard from "../components/ProductCard";
import {useSearchParams} from "next/navigation";

import ProductSort from "../components/ProductSort";
import ProductFilters from "../components/ProductFilters";
import { useState, useEffect } from "react";
import type { Product } from "@/types/product";
import { getProducts } from "@/lib/api/products";


// const searchParams =  useSearchParams();
// const query = searchParams.get("q") ?? "";
// const products=[
//     {
//         id:1, 
//         name:"Painting", 
//         price: 5, 
//         color:"Cream", 
//         category: "Painting", 
//         material:"Canvas", 
//         description: "Painting of colors", 
//         image: "/painting.jpeg",
//         rating: 3.5,
//         reviewCount: 10,
//     }
//         ,
//     {
//         id:2, 
//         name:"Clay House", 
//         price: 8, 
//         color:"Cream", 
//         category: "Home Decor",
//         material:"Clay",  
//         description: "House from the clay",
//         image: "/clayhouse.jpeg",
//         rating: 2,
//         reviewCount: 16,
//     },
//             {
//         id:3, 
//         name:"Knitted scarf", 
//         price: 7,
//         color:"White", 
//         category: "Clothing", 
//         material:"Wool",  
//         description: "Purple scarf", 
//         image: "/scarf.jpeg",
//         rating: 4,
//         reviewCount: 9,
//     },
        
//     {
//         id:4, 
//         name:"Christmas ornament", 
//         price: 16, 
//         color:"Cream", 
//         category: "Home Decor", 
//         material:"Clay", 
//         description: "Christmas Toy",
//         image: "/christmas.jpeg",
//         rating: 4.5,
//         reviewCount: 14,
//     },
// ];

export default function ProductsPage(){
    const [products, setProducts] = useState<Product[]>([]);
    const [error, setError] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    // const [query, setQuery] = useState("");
    const [selectedColors, setSelectedColors]= useState<string[]>([]);
    const [selectedCategories, setSelectedCategories]= useState<string[]>([]);
    const [selectedMaterials, setSelectedMaterials]= useState<string[]>([]);
    const searchParams =  useSearchParams();
    const query = searchParams.get("q") ?? "";

    const searchKeys = ['name', 'color', 'material', 'description'] as const;
    const normalize = (value: string | null |undefined) => {
        return (value ?? "").trim().toLowerCase();
    }

    // const handleSearch = products.filter((product) => {
    //     return searchKeys.some((key) => product[key].toLowerCase().includes(query.toLowerCase()))
    // });

    useEffect(()=>{
        getProducts()
        .then((data) => {
            setProducts(data);
        })
        .catch((error) =>{
            setError(error.message);
        })
    }, []);
    const filteredProducts = products.filter((product)=>{
        const colorOk = selectedColors.length === 0 || selectedColors.includes(product.color ?? "");
        const materialOk = selectedMaterials.length === 0 || selectedMaterials.includes(product.material ?? "");
        const categoryOk = selectedCategories.length === 0 || selectedCategories.some((category) => normalize(category) === normalize(product.category));
        const searchOk = query.length === 0 || searchKeys.some((key) => (product[key] ?? "").toLowerCase().includes(query.toLowerCase()));
            return colorOk && materialOk && categoryOk && searchOk
    });
    const productsListed = [...filteredProducts].sort((a,b)=>{
        if(sortBy === "price-low") return a.price - b.price;
        if(sortBy === "price-high") return b.price - a.price;
        return 0;
    });
    console.log("ticked:", selectedColors, selectedMaterials, selectedCategories);
    console.log("filtered:", filteredProducts.length, "final:", productsListed.length);
  return (
    <main className="min-h-screen bg-[#] px-5 py-10 text-gray-900 sm:px-8">      <div className="mx-auto max-w-7xl">
            {/* Page heading */}
            <div className="mb-10 border-b border-neutral-800 pb-6">
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-black-400">
                SKStudio Collection
            </p>
            </div>

            {/* Sidebar + products */}
            {/* <div className="grid grid-cols-1 gap-10 md:grid-cols-[220px_minmax(0,1fr)]"> */}
            {/* Left sidebar */}
                <div className="mb-6 flex items-center justify-between gap-4">
                <ProductFilters 
                    selectedColors={selectedColors} onColorsChange={setSelectedColors} 
                    selectedCategories={selectedCategories} onCategoriesChange={setSelectedCategories}
                    selectedMaterials={selectedMaterials} onMaterialsChange={setSelectedMaterials}
                />
                <div>

                <ProductSort sortBy={sortBy} onSortChange={setSortBy}/>
                </div>
                </div>
            {/* Right side */}
            <section className="min-w-0">
                <div className="mb-6 flex items-center justify-between gap-4">
                <p className="mx-auto max-w-md text-center text-black-400">
                    Explore our collection
                </p>

                </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {productsListed.map((product)=> (
                    <ProductCard 
                        key={product.id}
                        productItem={product}
                        isAdmin={false}
                    />
                ))}
            </div>
                {/* Product cards */}
                {/* <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {productsListed.map((product) => (
                    <article key={product.id} className="group min-w-0">
                    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
                        <img
                        src={product.image}
                        alt={product.name}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>

                    <div className="pt-3">
                        <h2 className="text-sm font-medium text-black-100">
                        {product.name}
                        </h2>
                        <h2>{product.rating}</h2>
                        <p className="mt-1 text-sm text-black-400">
                        ${product.price.toFixed(2)}
                        </p>
                    </div>
                    </article>
                ))}
                </div> */}
            </section>
            {/* </div> */}
        </div>
        </main>
  );
}