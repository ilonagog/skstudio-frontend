"use client";

import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext"; 
import { useEffect, useState } from "react";
import { getProduct } from "@/lib/api/products";
import type { Product } from "@/types/product";
import ReviewForm from "@/app/components/reviews/ReviewForm";

import ReviewList from "@/app/components/reviews/ReviewList";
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
//         price: 10, 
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
//         price: 5,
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
//         price: 10, 
//         color:"Cream", 
//         category: "Home Decor", 
//         material:"Clay", 
//         description: "Christmas Toy",
//         image: "/christmas.jpeg",
//         rating: 4.5,
//         reviewCount: 14,
//     },
// ];


export default function ProductPage(){
    const params = useParams<{ id: string }>();
    // const productId = Number(params.id);
    // const product= products.find((item)=> item.id === productId);
    const [product, setProduct]= useState<Product | null>(null);
    const [error, setError]= useState("");
    const {addToCart} = useCart();
    useEffect(()=>{
        getProduct(params.id)
            .then((data)=> {
                setProduct(data);
            })
            .catch((error)=> {
                setError(error.message);
            })
    }, [params.id])
    if (error) return <p>{error}</p>
    if(!product) {
        return <p>Product not found</p>
    }
    return (
        <main className="mx-auto max-w-6xl px-6 py-12">
            <div className="grid gap-10 md:grid-cols-2">
                {product.image_url ? (
                    <img src={product.image_url} alt={product.name}  className="w-full rounded-xl object-cover"/>
                ) : (
                    <div> No image available</div>
                )}
                <div>
                    {/* <p className="mb-3 text-sm uppercase tracking-widest text-black-900">
                        {product.category}
                    </p> */}
                    <h1 className="mb-3 text-sm uppercase tracking-widest text-black-500">{product.name}</h1>
                    <p className="mb-4 text-xl">${Number(product.price).toFixed(2)}</p>
                    <p className="mb-6 text-gray-600">Description: {product.description}</p>
                    <p className="mb-6 text-sm text-gray-600">Material: {product.material ?? "Not specified"}</p>
                    <Button onClick={()=> addToCart(product)}>Add to cart</Button>
                    <section className="mt-12 space-y-6">
                        <ReviewList productId={product.id}/>
                        <ReviewForm productId={product.id}/>
                        {/* <h2 className="mb-3 text-xl font-semibold">Customer Reviews:</h2>
                        <p className="text-gray-500">{product.rating ?? "Not rated yet"}/5 ({product.reviewCount ?? 0} reviews)</p> */}
                    </section>
                </div>
            </div>
        </main>
    )
}
