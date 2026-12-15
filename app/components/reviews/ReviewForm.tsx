
"use client";

import { useState, useContext, type FormEvent } from "react";
import { Star } from "lucide-react";
import Link from "next/link";

import { UserContext } from "@/app/context/UserContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type ReviewFormProps = {
    productId: number;
};

export default function ReviewForm({ productId }: ReviewFormProps) {
    const context = useContext(UserContext);

    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    if (!context) {
        throw new Error("ReviewForm must be inside UserProvider");
    }

    const { user, fetchReviews } = context;

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!user) {
            setError("Please sign in to write a review.");
            return;
        }

        if (rating === 0) {
            setError("Please select a star rating.");
            return;
        }

        if (!comment.trim()) {
            setError("Please write a comment.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/reviews", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    review: {
                        product_id: productId,
                        rating: rating,
                        comment: comment.trim(),
                    },
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(
                    data.errors
                        ? data.errors.join(", ")
                        : data.error || "Could not submit review."
                );
                return;
            }

            // Clear the form
            setRating(0);
            setComment("");

            // Refresh reviews from Rails
            await fetchReviews();

            setSuccess("Thank you! Your review has been submitted.");

        } catch {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (!user) {
        return (
            <div className="rounded-xl border border-[#E6EAE5] bg-white p-6">
                <p className="text-sm text-gray-600">
                    Please sign in to share your experience.
                </p>

                <Link
                    href="/login"
                    className="mt-3 inline-block font-medium text-[#718579] hover:underline"
                >
                    Sign in →
                </Link>
            </div>
        );
    }
    return (
        <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6">
                <h2 className="text-xl font-semibold text-[#303B34]">
                    Write a review
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Share your expirience with this handmade product.
                </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <Label>How would you rate this product?</Label>
                    <div className="mt-3 flex items-center gap-2">
                        {[1,2,3,4,5].map((star) => (
                            <button 
                                key={star}
                                type="button"
                                aria-label={`Rate ${star} out of % stars`}
                                aria-pressed = {rating === star}
                                onMouseEnter={()=>setHoverRating(star)}
                                onMouseLeave={()=> setHoverRating(0)}
                                onClick={()=> setRating(star)}
                                className="transition-transform hover:scale-110"
                                >
                                <Star size={30} className={star<= (hoverRating || rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}/>
                            </button>

                        ))}
                    </div>
                    <p className="mt-2 text-xs text-gray-500">{rating > 0 ? `You selected${rating} out of 5 starts` : "Select a rating"}</p>
                </div>
                <div>
                    <Label htmlFor="comment">Your review</Label>
                    <Textarea id="comment" name="comment" value={comment} onChange={(e)=>setComment(e.target.value)} placeholder="Tell us what you liked about this product" className="mt-2 min-h-32 resize-none"/>
                    {/* <p className="mt-2 tet-xs text-gray-400">{comment.length}</p> */}
                </div>
                {/* <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p> */}
                <div className="flex justify-end">
                    <Button className="h-11 bg-[#81958A] px-7 text-white hover:bg-[#6F8377]" type="submit">Submit review</Button>
                </div>
            </form>
        </section>
    )
}