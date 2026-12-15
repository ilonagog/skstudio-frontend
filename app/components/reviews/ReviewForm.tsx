"use client";
import { useState, type FormEvent, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";

type ReviewFormProps = {
    productId: number;
}
export default function ReviewForm ({productId} : ReviewFormProps) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("")
    const [hoverRating, setHoverRating] =useState(0);
    function handleCommentChange(e: ChangeEvent<HTMLTextAreaElement>){
        setComment(e.target.value);

    }
    function handleSubmit(e: FormEvent<HTMLFormElement>){
        e.preventDefault();
        setError();
        if(rating === 0 ){
            setError("Please select a star rating");
            return;
        }
        if(!comment.trim()){
            setError("Prease write a review.")
            return;
        }
        console.log("Review",{
            product_id: productId,
            rating,
            comment: comment.trim(),
        });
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
                    <Textarea id="comment" name="comment" value={comment} onChange={handleCommentChange} placeholder="Tell us what you liked about this product" className="mt-2 min-h-32 resize-none"/>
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