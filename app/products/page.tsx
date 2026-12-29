"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import {useSearchParams} from "next/navigation";
import Image from "next/image";
import { SlidersHorizontal } from "lucide-react";

import ProductCard from "../components/ProductCard";
import ProductSort from "../components/ProductSort";
import ProductFilters from "../components/ProductFilters";

import { useCart } from "../context/CartContext";
import type { Product } from "@/types/product";
import { getProducts } from "@/lib/api/products";



 function ProductsContent(){
    const searchParams =  useSearchParams();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [sortBy, setSortBy] = useState("featured");
    // const [query, setQuery] = useState("");
    const [selectedColors, setSelectedColors]= useState<string[]>([]);
    const [selectedCategories, setSelectedCategories]= useState<string[]>([]);
    const [selectedMaterials, setSelectedMaterials]= useState<string[]>([]);

    const [filtersOpen, setFiltersOpen] = useState(false);

    const query = searchParams.get("q") ?? "";
    const categoryFromUrl = searchParams.get("category");
    
    // const searchKeys = ['name', 'color', 'material', 'description'] as const;
    const normalize = (value: string | null |undefined) => (value ?? "").trim().toLowerCase();
    

    // const handleSearch = products.filter((product) => {
    //     return searchKeys.some((key) => product[key].toLowerCase().includes(query.toLowerCase()))
    // });

    useEffect(()=>{
        getProducts()
            .then((data) => setProducts(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    useEffect (() => {
        setSelectedCategories(
            categoryFromUrl ? [categoryFromUrl] : []
        )
    }, [categoryFromUrl]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const colorOk = selectedColors.length === 0 || selectedColors.some((c) => normalize(c) === normalize(product.color));
            const materialOk = selectedMaterials.length === 0 || selectedMaterials.some((m) => normalize(m) === normalize(product.material));
            const categoryOk = selectedCategories.length === 0 || selectedCategories.some((category) => normalize(category) === normalize(product.category));
            const searchOk = 
                !query || 
                [
                    product.name,
                    product.color,
                    product.material,
                    product.description,
                    product.category,
                ].some((value)=> normalize(value).includes(normalize(query))
                );
            return colorOk && materialOk && categoryOk && searchOk;
        });
    }, [
        products,
        selectedColors, 
        selectedMaterials,
        selectedCategories,
        query
    ]);
    const productsListed = useMemo(()=> {
        const result = [...filteredProducts]
        if(sortBy === "price-low") {
            result.sort((a,b) => Number(a.price) - Number(b.price));
        } 
        if(sortBy === "price-high") {
            result.sort((a,b) => Number(b.price) - Number(a.price));
        }
        return result;
    },[filteredProducts, sortBy]);
    const clearFilters = () => {
        setSelectedColors([]);
        setSelectedCategories([]);
        setSelectedMaterials([]);
    }
    const hasFilters = 
        selectedCategories.length > 0 ||
        selectedColors.length > 0 ||
        selectedMaterials.length > 0;
    console.log("ticked:", selectedColors, selectedMaterials, selectedCategories);
    console.log("filtered:", filteredProducts.length, "final:", productsListed.length);
    return (
        <main className="min-h-screen bg-[#F7F6F2] text-[#303A32]">
            {/* EDITORIAL INTRO */}
            <section className="mx-auto max-w-[1600px] px-6  pt-20 md:px-12 md:pb-16 md:pt-8">
            </section>

            {/* COLLECTION IMAGE BANNER */}
            <section className="mx-auto max-w-[1600px] px-4 pb-14 md:px-12 md:pb-20">
                <div className="relative h-[230px] overflow-hidden bg-[#E6E6DE] md:h-[360px]">

                    <Image
                        src="/banner.jpg"
                        alt="SofiKa handmade collection"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-black/20" />

                    <div className="absolute inset-0 flex flex-col justify-center px-7 text-white md:px-16">

                        <p className="mb-4 text-[10px] uppercase tracking-[0.3em]">
                            Made to be discovered
                        </p>

                        <h2 className="max-w-lg font-serif text-3xl leading-tight md:text-5xl">
                            A collection of unique creations.
                        </h2>

                        <p className="mt-4 max-w-sm text-sm leading-6 text-white/90">
                            Thoughtfully made. Individually imagined.
                            Beautifully yours.
                        </p>

                    </div>

                </div>
            </section>


            {/* FILTER AND SORT BAR */}
            <section className="mx-auto max-w-[1600px] px-5 md:px-12">

                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#DCDDD5] py-5">

                    <button
                        type="button"
                        onClick={() => setFiltersOpen(!filtersOpen)}
                        className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] transition hover:text-[#899481]"
                    >
                        <SlidersHorizontal size={16} strokeWidth={1.5} />

                        Filters

                        {hasFilters && (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#303A32] text-[10px] text-white">
                                {selectedColors.length +
                                    selectedCategories.length +
                                    selectedMaterials.length}
                            </span>
                        )}
                    </button>

                    <div className="flex items-center gap-5">
                        {/* <span className="text-xs text-[#92948B]">
                            {productsListed.length} results
                        </span> */}

                        <ProductSort
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                        />
                    </div>

                </div>


                {/* FILTER COMPONENT */}
                {filtersOpen && (
                    <div className="border-b border-[#DCDDD5] py-6">

                        <ProductFilters
                            selectedColors={selectedColors}
                            onColorsChange={setSelectedColors}

                            selectedCategories={selectedCategories}
                            onCategoriesChange={setSelectedCategories}

                            selectedMaterials={selectedMaterials}
                            onMaterialsChange={setSelectedMaterials}
                            onClose ={()=> setFiltersOpen(false)}
                            onClear={clearFilters}
                        />

                    </div>
                )}


                {/* ACTIVE FILTERS */}
                {hasFilters && (
                    <div className="flex flex-wrap items-center gap-3 py-4">

                        {[
                            ...selectedCategories,
                            ...selectedMaterials,
                            ...selectedColors,
                        ].map((filter) => (
                            <span
                                key={filter}
                                className="border border-[#DCDDD5] px-3 py-1.5 text-xs"
                            >
                                {filter}
                            </span>
                        ))}

                        <button
                            onClick={clearFilters}
                            className="text-[10px] uppercase tracking-widest text-[#899481] underline underline-offset-4"
                        >
                            Clear all
                        </button>

                    </div>
                )}


                {/* PRODUCT GRID */}
                <div className="py-10">

                    {loading && (
                        <div className="py-32 text-center">
                            <p className="font-serif text-2xl italic text-[#899481]">
                                Discovering the collection...
                            </p>
                        </div>
                    )}

                    {!loading && error && (
                        <div className="py-24 text-center">
                            <p className="font-serif text-2xl">
                                {error}
                            </p>

                            <p className="mt-3 text-sm text-[#899481]">
                                Please try again later.
                            </p>
                        </div>
                    )}

                    {!loading && !error && productsListed.length === 0 && (
                        <div className="py-32 text-center">

                            <p className="font-serif text-3xl italic">
                                Nothing found.
                            </p>

                            <p className="mt-3 text-sm text-[#899481]">
                                Try adjusting your search or filters.
                            </p>

                            <button
                                onClick={clearFilters}
                                className="mt-6 border-b border-[#303A32] pb-1 text-xs uppercase tracking-widest"
                            >
                                View all creations
                            </button>

                        </div>
                    )}

                    {!loading && !error && productsListed.length > 0 && (
                        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 md:gap-y-16 xl:grid-cols-4 xl:gap-x-8">

                            {productsListed.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    productItem={product}
                                    isAdmin={false}
                                />
                            ))}

                        </div>
                    )}

                </div>

            </section>


            {/* FOOTER STATEMENT */}
            <section className="mt-12 bg-[#303A32] px-6 py-20 text-center text-[#F7F6F2] md:py-28">

                <p className="text-[10px] uppercase tracking-[0.3em] text-[#B5BEAE]">
                    SOFIKA — HANDMADE COLLECTION
                </p>

                <h2 className="mt-6 font-serif text-3xl italic md:text-5xl">
                    Unique things.
                    <br />
                    Meaningful details.
                </h2>

            </section>

        </main>
    );
}


export default function ProductsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#F7F6F2]" />}>
            <ProductsContent />
        </Suspense>
    );
}