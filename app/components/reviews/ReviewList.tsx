"use client";
import ReviewCard from './ReviewCard';
import { useContext } from 'react';
import { UserContext } from '@/app/context/UserContext';

type ReviewCardProps = {
    productId: number;
}
export default function ReviewList({productId}: ReviewCardProps){
    const context = useContext(UserContext)
    if(!context){
        return <p>Not rated</p>
    }
    const {reviews} = context;
    const productReviews  =  reviews.filter(review => 
        review.product_id === productId);
        // console.log("Review:", review)
    return (
        <section>
            <h2>Customer Reviews({productReviews.length})</h2>
            {productReviews.length === 0  ? (
                <p> No reviews</p>
            ) : ( productReviews.map((review) => (
                    <ReviewCard key={review.id} review={review}/>
                ))
            )}
        </section>
    );
}