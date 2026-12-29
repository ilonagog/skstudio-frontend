

"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";
import type { Product } from "@/types/product";
import DeleteProductButton from "../admin/_components/DeleteProductButton";

type ProductCardProps = {
    productItem: Product;
    isAdmin: boolean;
};

export default function ProductCard({
    productItem,
    isAdmin,
}: ProductCardProps) {
    const { addToCart } = useCart();
    const [isFavorite, setIsFavorite] = useState(false);
    const {
        name,
        price,
        description,
        image_url,
        rating,
        reviewCount,
        stock_quantity,
    } = productItem;

    const router = useRouter();
    const isSoldOut = stock_quantity <= 0;

    return (
        <Card
            className="relative w-full cursor-pointer overflow-hidden rounded-none border-0 bg-transparent p-0 shadow-none"
            onClick={() => router.push(`/products/${productItem.id}`)}
        >
            {!isAdmin && (
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsFavorite(!isFavorite);
                    }}
                    aria-label={
                        isFavorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                    }
                    className="absolute right-3 top-3 z-10 rounded-full bg-[#F7F6F2]/90 p-2 transition hover:bg-white"
                >
                    <Heart
                        className={`h-4 w-4 ${
                            isFavorite
                                ? "fill-rose-500 text-rose-500"
                                : "text-[#555D52]"
                        }`}
                        strokeWidth={1.5}
                    />
                </button>
            )}

            {/* PRODUCT IMAGE */}
            {image_url ? (
                <img
                    src={image_url}
                    alt={name}
                    className="aspect-[4/5] w-full bg-[#F1F1EB] object-cover transition duration-700 hover:scale-[1.02]"
                />
            ) : (
                <div className="flex aspect-[4/5] w-full items-center justify-center bg-[#F1F1EB] text-xs text-[#92948B]">
                    No image available
                </div>
            )}

            {/* PRODUCT DETAILS */}
            <div className="pt-4">
                <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif text-base text-[#303A32] md:text-lg">
                        {name}
                    </h2>

                    <p className="shrink-0 pt-1 text-xs text-[#555D52]">
                        ${Number(price).toFixed(2)}
                    </p>
                </div>

                {rating !== undefined && (
                    <div className="mt-2 flex items-center gap-2">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => {
                                const fillPercentage = Math.max(
                                    0,
                                    Math.min(100, (rating - star + 1) * 100)
                                );

                                return (
                                    <span
                                        key={star}
                                        className="relative inline-block"
                                    >
                                        <Star className="h-3.5 w-3.5 text-gray-300" />

                                        <span
                                            className="absolute left-0 top-0 overflow-hidden"
                                            style={{
                                                width: `${fillPercentage}%`,
                                            }}
                                        >
                                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                        </span>
                                    </span>
                                );
                            })}
                        </div>

                        <span className="text-[10px] text-[#92948B]">
                            {rating.toFixed(1)} ({reviewCount ?? 0})
                        </span>
                    </div>
                )}

                {description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#85877E]">
                        {description}
                    </p>
                )}

                {/* ADMIN ACTIONS */}
                {isAdmin ? (
                    <div
                        className="mt-4 flex gap-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Button
                            onClick={() =>
                                router.push(
                                    `/admin/products/${productItem.id}/edit`
                                )
                            }
                        >
                            Edit
                        </Button>

                        <DeleteProductButton
                            productId={productItem.id}
                        />
                    </div>
                ) : (
                    /* ADD TO BAG */
                    <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={(e) => {
                            e.stopPropagation();

                            if (!isSoldOut) {
                                addToCart(productItem);
                            }
                        }}
                        className="mt-3 border-b border-[#A9B0A3] pb-1 text-[10px] uppercase tracking-[0.17em] text-[#303A32] transition hover:border-[#303A32] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {isSoldOut ? "Sold out" : "Add to bag +"}
                    </button>
                )}
            </div>
        </Card>
    );
}


// "use client";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {Heart, Star} from "lucide-react";
// import { useState } from "react";
// import {useCart} from "../context/CartContext";
// import {useRouter} from "next/navigation";
// import type { Product } from "@/types/product";
// import DeleteProductButton from "../admin/_components/DeleteProductButton";

// // type Product = {
// //     id: number;
// //     name: string;
// //     price: number;
// //     description: string;
// //     image: string;
// //     rating?: number;
// //     reviewCount?: number;
// // };
// type ProductCardProps = {
//     productItem: Product;
//     isAdmin: boolean;
// };


// export default function ProductCard({productItem, isAdmin,}: ProductCardProps){
//     const {addToCart} = useCart();
//     const [isFavorite, setIsFavorite] = useState(false);
//     const {name, price, description, image_url, rating, reviewCount} = productItem;
//     const router = useRouter();
  
//     return (
//         <Card className="relative w-full overflow-hidden p-3" onClick={() => router.push(`/products/${productItem.id}`)}>
//             {!isAdmin && (
//                 <button
//                     type="button"
//                     onClick={()=> setIsFavorite(!isFavorite)}
//                     aria-label={isFavorite ? " Remove from favorites" : "Add to favorites"}
//                     className="absolute right-5 top-5 z-10 rounded-full bg-white/90 p-2"
//                 >
//                     <Heart
//                     className={`h-5 w-5 ${isFavorite ? "fill-rose-500 text-rose-500" : "text-gray-600"}`}/>
//                 </button>
//             )}
//             {image_url ? (
//                 <img src={image_url} alt={name} className="aspect-[4/5] w-full rounded-lg object-cover"/>

//             ) : (
//                 <div className="flex aspect-[4/5] w-full items-center justify-center rounded-lg bg-[#F1F4F0]">No image available</div>
//             )}
//             <div className="pt-3">
//                 <h2 className="font-medium">{name}</h2>
//                 <p className="mt-1 text-xs">${Number(productItem.price).toFixed(2)}</p>
//                 {rating !== undefined && (
//                     <div className="mt-2 flex items-center gap-2">
//                         <div className="flex">
//                             {[1,2,3,4,5].map((star) => {
//                                 const fillPercentage = Math.max(0, Math.min(100, (rating - star +1) * 100) );
//                                 return (
//                                     <span key={star} className="relative inline-block">
//                                         <Star className="h-4 w-4 text-gray-300"/>
//                                         <span className="absolute left-0 top-0 overflow-hidden"
//                                          style={{width: `${fillPercentage}%`}}>
//                                             <Star className="h-4 w-4 fill-amber-400 text-amber-400"/>
//                                         </span>
//                                     </span>
//                                 );
//                             })}
//                         </div>
//                         <span className="text-sx text-gray-500">{rating.toFixed(1)} ({reviewCount ?? 0})</span>
//                     </div>
//                 )}

//                 <p className="mt-2 text-sm text-gray-500">{description}</p>
//                 {isAdmin ? (
//                     <div className="mt-3 flex gap-2">
//                         <Button onClick={()=> router.push(`/admin/products/${productItem.id}/edit`)}>Edit</Button>
//                         <DeleteProductButton productId={productItem.id} />
//                     </div>
//                 ) : (
//                     <Button className="mt-3 w-full" onClick={(e)=>{ e.stopPropagation();
//                         console.log("button clicked", productItem); addToCart(productItem)}}>Add to the Cart</Button>
//                 )}
//             </div>
//         </Card>
//     );
// }