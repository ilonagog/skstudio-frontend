
"use client";

import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useEffect, useState } from "react";
import { getProduct } from "@/lib/api/products";
import type { Product } from "@/types/product";
import ReviewForm from "@/app/components/reviews/ReviewForm";
import ReviewList from "@/app/components/reviews/ReviewList";
import { Check, ChevronDown } from "lucide-react";

export default function ProductPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState("");

    const { addToCart } = useCart();

    useEffect(() => {
        getProduct(params.id)
            .then((data) => {
                setProduct(data);
                setSelectedImage(
                    data.image_urls?.[0] || data.image_url || ""
                );
                setError("");
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [params.id]);

    if (loading) {
        return (
            <main className="min-h-screen bg-[#F7F6F2] px-6 py-20 text-center">
                <p className="font-serif text-lg text-[#555D52]">
                    Loading product...
                </p>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="min-h-screen bg-[#F7F6F2] px-6 py-20 text-center">
                <p className="font-serif text-xl text-[#303A32]">
                    {error || "Product not found"}
                </p>
                <Link href="/products" className="mt-5 inline-block border-b border-[#303A32] pb-1 text-sm">
                    Back to shop
                </Link>
            </main>
        );
    }

    const isSoldOut = product.stock_quantity <= 0;

    // Use all images, with image_url as a fallback for older products.
    const productImages = product.image_urls?.length
        ? product.image_urls
        : product.image_url
            ? [product.image_url]
            : [];

    return (
        <main className="min-h-screen bg-[#F7F6F2] text-[#303A32]">
            <div className="mx-auto max-w-[1240px] px-6 py-8 md:px-10 lg:px-12">

                {/* BREADCRUMB */}
                <nav className="mb-7 flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#85877E]">
                    <Link href="/" className="hover:text-[#303A32]">Home</Link>
                    <span>/</span>
                    <Link href="/products" className="hover:text-[#303A32]">Shop</Link>
                    <span>/</span>
                    <span className="text-[#303A32]">{product.name}</span>
                </nav>

                {/* PRODUCT SECTION */}
                <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-16 xl:gap-20">

                    {/* PRODUCT IMAGE GALLERY */}
                    <div className="min-w-0 w-full max-w-[520px]">

                        {/* MAIN IMAGE */}
                        <div className="overflow-hidden rounded-sm bg-[#EEECE5]">
                            {selectedImage ? (
                                <img
                                    src={selectedImage}
                                    alt={product.name}
                                    className="aspect-[4/5] w-full object-cover"
                                />
                            ) : (
                                <div className="flex aspect-[4/5] items-center justify-center text-sm text-[#92948B]">
                                    No image available
                                </div>
                            )}
                        </div>

                        {/* IMAGE THUMBNAILS */}
                        {productImages.length > 1 && (
                            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                                {productImages.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        onClick={() => setSelectedImage(image)}
                                        aria-label={`View product image ${index + 1}`}
                                        aria-pressed={selectedImage === image}
                                        className={`w-20 shrink-0 overflow-hidden border transition md:w-24 ${
                                            selectedImage === image
                                                ? "border-[#303A32] opacity-100"
                                                : "border-transparent opacity-65 hover:opacity-100"
                                        }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${product.name} - view ${index + 1}`}
                                            className="aspect-square w-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {productImages.length > 1 && (
                            <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[#899481]">
                                {productImages.length} photographs
                            </p>
                        )}
                    </div>

                    {/* PRODUCT INFORMATION */}
                    <div className="flex flex-col pt-1 lg:pt-5">

                        <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#899481]">
                            {product.category || "Handmade collection"}
                        </p>

                        <h1 className="font-serif text-4xl leading-tight text-[#303A32] md:text-5xl">
                            {product.name}
                        </h1>

                        <p className="mt-4 font-serif text-2xl">
                            ${Number(product.price).toFixed(2)}
                        </p>

                        <p className="mt-6 max-w-xl text-sm leading-7 text-[#686D62]">
                            {product.description || "A unique handmade piece, thoughtfully created with care."}
                        </p>

                        <div className="my-7 border-t border-[#DCDDD5]" />

                        {/* PRODUCT DETAILS */}
                        <div className="space-y-3 text-sm">
                            <p>
                                <span className="text-[#899481]">Material:</span>{" "}
                                {product.material || "Not specified"}
                            </p>
                            <p>
                                <span className="text-[#899481]">Color:</span>{" "}
                                {product.color || "Not specified"}
                            </p>
                        </div>

                        {/* ADD TO CART */}
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <Button
                                disabled={isSoldOut}
                                onClick={() => addToCart(product)}
                                className="h-13 flex-1 rounded-none bg-[#303A32] px-8 font-serif text-base font-normal text-white transition hover:bg-[#465344] disabled:opacity-40"
                            >
                                {isSoldOut ? "Sold out" : "Add to bag +"}
                            </Button>
                        </div>

                        <div className="mt-5 flex items-center gap-2 text-xs text-[#687263]">
                            {isSoldOut ? (
                                <span>Currently unavailable</span>
                            ) : (
                                <>
                                    <Check size={15} />
                                    <span>In stock</span>
                                </>
                            )}
                        </div>

                        {/* COLLAPSIBLE INFORMATION */}
                        <div className="mt-8 border-t border-[#DCDDD5]">

                            <details className="group border-b border-[#DCDDD5]">
                                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xs uppercase tracking-[0.15em]">
                                    Description
                                    <ChevronDown size={17} className="transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="pb-5 text-sm leading-7 text-[#686D62]">
                                    {product.description || "A unique handmade piece from our collection."}
                                </p>
                            </details>

                            <details className="group border-b border-[#DCDDD5]">
                                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xs uppercase tracking-[0.15em]">
                                    Materials & Care
                                    <ChevronDown size={17} className="transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="pb-5 text-sm leading-7 text-[#686D62]">
                                    Material: {product.material || "Not specified"}.
                                    <br />
                                    Each handmade piece should be handled with care.
                                </p>
                            </details>

                            <details className="group border-b border-[#DCDDD5]">
                                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xs uppercase tracking-[0.15em]">
                                    Shipping
                                    <ChevronDown size={17} className="transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="pb-5 text-sm leading-7 text-[#686D62]">
                                    Shipping information will be provided at checkout.
                                </p>
                            </details>

                        </div>
                    </div>
                </section>

                {/* CUSTOMER REVIEWS */}
                <section className="mt-20 border-t border-[#DCDDD5] pt-10">
                    <h2 className="mb-8 font-serif text-3xl text-[#303A32]">
                        Customer Reviews
                    </h2>
                    <ReviewList productId={product.id} />
                </section>

                {/* WRITE A REVIEW */}
                <section className="mt-10 border border-[#DCDDD5] p-6 md:p-10">
                    <h2 className="mb-2 font-serif text-2xl text-[#303A32]">
                        Share your experience
                    </h2>
                    <p className="mb-7 text-sm text-[#85877E]">
                        We would love to hear what you think about this piece.
                    </p>
                    <ReviewForm productId={product.id} />
                </section>

                {/* BACK TO SHOP */}
                <div className="mt-12 text-center">
                    <button
                        onClick={() => router.push("/products")}
                        className="border-b border-[#899481] pb-1 text-xs uppercase tracking-[0.15em] transition hover:border-[#303A32]"
                    >
                        Continue shopping
                    </button>
                </div>

            </div>
        </main>
    );
}
