// import { useEffect, useState } from "react";

// export default function getProducts(){
//     const [products, setProducts] = useState([]);
//     useEffect(()=>{
//         fetch("/products")
//             .then(response=>response.json())
//             .then(data =>{
//                 setProducts(data)
//             })
//     })

// }
import type { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
    const response = await fetch("/api/products");
    if(!response.ok) {
        throw new Error("Failed to fetch products");
    }
    return response.json();
}

export async function getProduct(id: string): Promise<Product> {
    const response = await fetch(`/api/products/${id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch product");
    }
    return response.json();
}
