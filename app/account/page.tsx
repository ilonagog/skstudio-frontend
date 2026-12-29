"use client";
import Link from "next/link";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import {
    Package, UserRound, ShoppingBag,ArrowRight, PackageOpen, ShoppingCart, LogOut
} from "lucide-react";


export default function Account(){
    const userContext = useContext(UserContext);

    if(userContext?.loading){
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F7F8F5]">
                <p className="text-sm text-gray-500">Loading account</p></div>
        )
    }
    const user = userContext?.user;
    if(!user){
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F7F8F5] p-6">
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                    <h1 className="text-2xl font-semibold text-[#303B34]">Please sign in</h1>
                    <p className="mt-2 text-sm text-gray-500">Sign in to access your account</p>
                    <Link href="/login" className="mt-5 inline-block rounded-lg bg-[#81958A] px-6 px-3 text-sm text-white">Sign In </Link>
                </div>
            </div>
        );
    }
    return (
        <main className="min-h-screen bg-[#F7F8F5] px-5 py-10 md:px-10">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <p className="text-xs font-medium tracking-[0.2em] text-[#81958A]">SOFIKA / MY ACCOUNT</p>
                    <h1 className="mt-2 text-3xl font-semibold text-[#303B34]">My Account</h1>
                </div>
                <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
                    <aside className="h-fit rounded-2xl border border-[#E6EAE5] bg-white p-5"> 
                        <div className="mb-6 border-b border-[#E6EAE5] pb-5">
                            <div className="flex h-12 w-12 item-center justify-center rounded-full bg-[#E8EEE8]">
                                <UserRound className="text-[#718579]"/>
                            </div>
                            <h2 className="mt-3 font-semibold text-[#303B34]">{user.first_name}{user.last_name}</h2>
                            <p className="mt-1 break-all text-xs text-gray-500">{user.email}</p>
                        </div>
                        <nav className="space-y-2">
                            <Link href="/account" className="flex items-center gap-3 rounded-lg bg-[#EEF2ED] px-3 py-3 text-sm font-medium text-[#52665A]">
                                <UserRound size={18} />
                                Overview
                            </Link>
                            <Link href="/account/orders" className="flex items-center gap-3 rounded-lg px-3 text-sm text-gray-600 transition hover:bg-[#F7F8F5]">
                                <Package size={18} />
                                My orders
                            </Link>
                            <Link href="/account/profile" className="flex-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 transition hover:bg-[#F7F8F5]">
                                <UserRound size={18} />
                                Personal Information
                            </Link>
                            <Link href="/cart" className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 transition hover:bg-[#F7F8F5]">
                                <ShoppingCart size={18} />
                                Shopping cart
                            </Link>
                            <Link href="/products" className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 transition hover:bg-[#F7F8F5]">
                                <ShoppingBag size={18} />
                                Continue shopping
                            </Link>
                        </nav>
                    </aside>
                    <div className="min-w-0 space-y-6">
                        <section className="rounded-2xl bg-[#81958A] p-7 text-white md:p-10">
                            <p className="text-xs font-medium tracking-[0.2em] text-white/80">YOUR SOFIKA ACCOUNT</p>
                            <h2 className="mt-3 text-3xl font-semibold">Welcome back, {user.first_name}</h2>
                            <p className="mt-3 max-w-lg text-sm leading-6 text-white/85"> We&apos;re happy to have you here. Manage your purchases, update your details, and discover something beautiful.</p>
                            <Link href="/products" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-[#52665A] transition hover:bg-[#F1F4F0]">Explore collection
                             <ArrowRight size={16} />
                            </Link>
                        </section>
                        <section className="grid pag-4 sm:grid-cols-2">
                            <Link href="/account/orders" className="group rounded-2xl border border-[#E6EAE5] bg-white p-6 transition hover:shadow-sm">
                                <Package className="text-[#819585A" size={25}/>
                                <h3 className="mt-4 font-semibold text-[#303B34]"> My orders</h3>
                                <p className="mt-2 text-sm text-gray-500"> View your order history and track purchases.</p>
                                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#718579]">
                                    View orders
                                    <ArrowRight size={16}/>
                                </div>
                            </Link>
                            <Link href="/account/profile" className="group rounded-2xl border border-[#E6EAE5] bg-white p-6 transition hover:shadow-sm">
                                <UserRound className="text-[#81958A] size={25}"/>
                                <h3 className="mt-4 font-semibold text-[#303B34]">Personal information</h3>
                                <p className="mt-2 text-sm text-gray-500">Update your name, email, and pawword.</p>
                                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#718579]">
                                    Edit profile
                                    <ArrowRight size={16}/>
                                </div>
                            </Link>
                        </section>
                        <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6 md:p-8">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-[#303B34]">
                                    Recent orders
                                </h2>
                                <Link href="/account/orders" className="text-sm text-[#718579] hover:underline">
                                View All
                                </Link>
                            </div>
                            <div className="mt-7 flex flex-col items-center justify-center rounded-xl bg-[#F7F8F5]">
                                <PackageOpen size={38} className="text-[#97A89C]"/>
                                <h3 className="mt-4 font-medium text-[#303B34]"> No orders yet</h3>
                                <p className="mt-2 max-w-sm text-sm text-gray-500">
                                    Once you place an order, you can follow its status and view its details here.

                                </p>
                                <Link href="/products" className="mt-5 text-sm font-semibold text-[#718579] hover:underline">
                                Explore our collection 
                                </Link>
                            </div>
                        </section>
                        <section className="rounded-2xl border border-[#E6EAE5] bg-white p-6">
                            <h2 className="font-semibold text-[#303B34]">Account Information</h2>
                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs text-gray-500"> First name</p>
                                    <p className="mt-1 text-sm font-medium text-gray-800">{user.first_name}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Last name</p>
                                    <p className="mt-1 text-sm font-medim text-gray-800">{user.last_name}</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p className="text-xs text-gray-500">Email address</p>
                                    <p className="mt-1 break-all text-sm font-medium text-gray-800">{user.email}</p>
                                </div>
                            </div>
                            <Link href="/account/profile" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#718579] hover:underline">
                                Edit information
                                <ArrowRight size={16}/>
                            </Link>
                        </section>

                    </div>

                </div>
                <footer className="mt-10 border-t border-[#E6EAE5] py-6 text-center">
                    <p className="text--xs text-gray-500"></p>
                </footer>
            </div>
        </main>
    )
}
