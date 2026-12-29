"use client";
import {Button} from "@/components/ui/button";
import  {useCart} from "../context/CartContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Lock, Plus, Minus } from "lucide-react";

export default function CartPage (){
    const {cart, removeFromCart, updatedQuantity, totalPrice} = useCart();
    const router = useRouter(); 
    // const subtotal = cart.reduce((sum, item)=> sum +item.price * item.quantity, 0)
    return (
        <main className="min-h-screen bg-[#F7F6F2] text-[#303A32]">
            <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 lg:px-12 lg:py-16">
                <div className="mb-12">
                    <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#899481]">SofiKa /Shopping bag</p>
                    <h1 className="font-serif text-4xl md:text-5xl">Your bag</h1>
                    <p className="mt-3 text-sm text-[#85877E]">Thoughtfully made, ready to be yours.</p>
                </div>
                {cart.length === 0 ? (
                    <div className="border-y border-[#DCDDD5] py-20 text-center">
                        <h2 className="font-serif text-2xl">Your cart is empty.</h2>
                        <p className="mt-3 text-sm text-[#85877E]">Discover something special in our handmade collection.</p>
                        <Link href="/products" className="mt-8 inline-flex items-center gap-2 border-b border-[#303A32] pb-2 text-xs uppercase tracking-[0.15em] hover:text-[#899481]">Explore the collection
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
                        <section>
                            <div className="mb-5 flex items-center justify-between border-b border-[#DCDDD5] pb-4">
                                <h2 className="text-xs uppercase tracking-[0.17em]">Your items</h2>
                                <span className="text-xs text-[#85877E]">{cart.length} {cart.length === 1 ? "item" : "items"}</span>
                            </div>
                            <div>
                                {cart.map((item) => (
                                    <div key={item.id} className="grid grid-cols-[100px_minmax(0,1fr)] gap-4 border-b border-[#DCDDD5] py-7 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:gap-6">
                                            <div className="overflow-hidden bg-[#EEECE5]">
                                                {item.image_url ? (
                                                    <img src={item.image_url} alt={item.name} className="aspect-[4/5] w-full object-cover"/>
                                                ) : (
                                                    <div className="flex aspect-[4/5] items-center justify-center text-xs text-[#92948B]">No image
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex min-w-0 flex-col items-start py-1">
                                                <h3 className="font-serif text-lg md:text-xl">{item.name}</h3>
                                                <p className="mt-1 text-xs text-[#85877E]">Handmade collection</p>
                                                <p className="mt-3 font-serif text-base">${Number(item.price).toFixed(2)}</p>
                                                <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
                                                    <div className="flex items-center border border-[#DCDDD5]">
                                                        <button type="button" onClick={()=>updatedQuantity(item.id, item.quantity -1)} disabled={item.quantity <=1} aria-label="Decrease quantity" className="p-2.5 transition hover:bg-[#EEECE5] disabled:cursor-not-allowed disabled:opacity-30"><Minus size={13} /></button>
                                                        <span className="min-w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                                                        <button type="button" onClick={()=> updatedQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" className="p-2.5 transition hover:bg-[#EEECE5]"><Plus size={13} /></button>
                                                    </div>
                                                    <button type="button" onClick={()=> removeFromCart(item.id)} className="text-xs text-[#85877E] underline underline-offset-4 transition hover:text-[#303A32]">Remove</button>
                                                </div>
                                            </div>
                                            <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:block sm:pt-2 sm:text-right">
                                                <span className="text-xs text-[#85877E] sm:hidden">
                                                    Item total
                                                </span>
                                                <p className="font-serif text-base">${(Number(item.price) * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <Link href="/products" className="mt-8 inline-flex items-center gap-2 text-xs text-[#686D62] transition hover:text-[#303A32]"><ArrowLeft size={14} /> Continue shopping</Link>    
                        </section>
                        <aside className="bg-[#EFEEE8] p-6 md:p-8 lg:sticky lg:top-8">
                            <h2 className="font-serif text-2xl">
                                Order summary
                            </h2>
                            <div className="mt-6 border-t border-[#DCDDD5] py-5">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-[#686D62]">
                                        Subtotal
                                    </span>
                                    <span className="font-medium tabular-nums">
                                        ${totalPrice.toFixed(2)}
                                    </span>
                                </div>
                                <div className="mt-4 flex items-center justify-between text-sm">
                                    <span className="text-[#686D62]">Shipping</span>
                                    <span className="text-xs text-[#85877E]">Calculated at checkout</span>
                                </div>
                            </div>
                            <div className="mt-6 border-t border-[#DCDDD5] pt-5">
                                <div className="flex items-center justify-between">
                                    <span className="font-serif text-lg">
                                        Total
                                    </span>

                                    <span className="font-serif text-xl tabular-nums">
                                        ${totalPrice.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <Button
                                onClick={() => router.push("/checkout")}
                                className="mt-7 h-13 w-full rounded-none bg-[#303A32] font-serif text-base font-normal text-white transition hover:bg-[#465344]"
                            >
                                Proceed to checkout
                                <ArrowRight size={16} className="ml-2" />
                            </Button>

                            <div className="mt-5 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.12em] text-[#85877E]">
                                <Lock size={12} />
                                Secure checkout
                            </div>

                            <p className="mt-8 text-center font-serif text-sm italic text-[#899481]">
                                Thank you for supporting handmade.
                            </p>
                        </aside>
                    </div>
                )}
            </div>
        </main>
    );
}