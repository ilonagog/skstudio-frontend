"use client"
// import { useState } from "react";

// type Product= {
//     id: number;
//     name: string;
//     price: number;
    
// };
type ProductSortProps = {
    sortBy: string;
    onSortChange: (value: string) => void;
}
export default function ProductSort({sortBy, onSortChange,}: ProductSortProps){
//     const [sortBy, setSortBy] = useState("featured");
   
//     function handleSort(value: string){
//         setSortBy(value);
//         const sortedProducts = [...products].sort((a,b) => {
//         if(value === "price-low"){
//             return a.price -b.price;
//         } 
//         if(value  === "price-high"){
//            return  b.price - a.price;
//         }
//         return 0;
//     });
//     onSort(sortedProducts);
// }
    return (
        <select aria-label ="Sort products" value={sortBy} onChange={(e) => onSortChange(e.target.value)} className="max-w-[150px] cursor-pointer border-0 bg-transparent py-2 text-[10px] uppercase tracking-[0.12em] text-[#555D53] outline-none">
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
        </select>
    )
}