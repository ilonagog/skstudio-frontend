"use client";
// import { UserContext } from "@/app/context/UserContext"

import { useContext } from "react";

type Review = {
    id: number;
    comment: string;
    rating:number;
    product_id: number;
    user: {
        id: number;
        first_name: string;
        last_name: string;
    }

}

type ReviewCardProps= {
    review: Review;
}
export default function ReviewCard ({review}: ReviewCardProps){
    console.log(review)
    // const {user} =useContext(UserContext)
    // const {username, }
    return (
        <div className="rounded-xl border border-[#E6EAE5] bg-white p-5">
            <h3 className="font-semibold text-[#303B34]">{review.user.first_name} {review.user.last_name}</h3>
            <h3 className="mt-2 text-sm text-gray-600">Review: {review.comment}</h3>
            <p className="mt-2 text-amber-500">Rating: {"★".repeat(review.rating)}{"☆".repeat(5- review.rating)}</p>
        </div>
    )

}