"use client";
import { useState, useContext, Suspense } from "react";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import {Search, ShoppingBag, Menu, X, ChevronRight, UserRound} from "lucide-react";
import {useRouter} from "next/navigation";
import { UserContext } from "../context/UserContext";
import { playfair } from "../fonts";
import {useCart} from "../context/CartContext";
import CartItem from "./CartItem";


import {
    NavigationMenu, 
    NavigationMenuContent, 
    NavigationMenuItem, 
    NavigationMenuList, 
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import SearchBar from "./SearchBar";
const productList =[
    {title: "Knitted Clothing", href: "/products?category=Clothing"},
    {title: "Christmas Ornaments", href: "/products?category=Home%20decor"},
    {title: "Painting", href: "/products?category=Painting"},
    {title: "Ceramic", href:"/products?category=Home%20decor"},
];
export default function Navbar() {

    const {cart, totalItems, removeFromCart} = useCart();
    const [isOpen, setIsOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

  
    const context = useContext(UserContext);
    const router = useRouter();
    if(!context) {
        throw new Error("Navbar must be used inside UserProvider");
    }
    const {user, loggedIn, loading, logout} = context;

    async function  logoutUser () {
        try {
            const response = await fetch("/api/logout", {
            method: "DELETE",
            credentials: "include",
        })
        if(!response.ok){
            throw new Error("Logout failed");
        }
            logout();
            setMobileOpen(false);
            router.push("/");
            router.refresh();
        } catch(error){
            console.error("Could not log out", error);
        }

    }
    const closeMobileMenu = () => setMobileOpen(false);
    
    

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-[#E8E5DE] bg-[#FDFCFA]/95 backdrop-blur-md">
            <div className="mx-auto grid h-[76px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
                <div className="flex items-center">
                    <Link href="/" className={`${playfair.className} text-3xl font-medium tracking-tight text-[#303A32] transition-opacity hover:opacity-70`}>
                        SofiKa
                    </Link>
                </div>
                <div className="hidden md:flex items-center justify-center">
                    <NavigationMenu>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="bg-transparent text-[13px] font-medium tracking-wide text-[#41483F]hover:bg-[#F1F0E9] focus:bg-[#F1F0E9] data-[state=open]:bg-[#F1F0E9]">
                                    Shop
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="w-[280px] bg-[#FDFCFA] p-5">
                                        <Link href="/products" className="mb-4 flex items-center justify-between border-b border-[#E8E5DE]pb-3 text-sm font-semibold text-[#303A32] hover:text-[#81958A]">Shop All Products <ChevronRight size={15}/></Link>
                                        <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#899481]">Explore our collections</p>
                                        <ul className="space-y01">
                                            {productList.map((product) =>(
                                                <li key={product.title}>
                                                    <Link  href={product.href} className="block rounded-md px-3 py-2.5 text-sm text-[#555B52] transition hover:bg-[#F1F3ED] hover:text-[#303A32]">
                                                        {product.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <Link href="/our-story" className="px-4 py-2 text-[13px] font-medium tracking-wide text-[#41483F] transition hover:text-[#81958A]">Our story</Link>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                <div className="flex items-center justify-end gap-2 md:gap-4">
                    <div className="hidden w-[190px] lg:block">
                        <Suspense fallback={null}>
                            <SearchBar/>
                        </Suspense>
                    </div>
                    <div className="relative"
                        onMouseEnter={()=> setIsOpen(true)}
                        onMouseLeave={()=> setIsOpen(false)}
                    >
                        <Button variant="ghost" size="icon" aria-label="Shopping cart"  aria-expanded={isOpen} onClick={()=> setIsOpen(!isOpen)} className="relative h-19 w-10 rounded-full text-[#41493F] hover:bg-[#F0F1EA]">
                            <ShoppingBag size={19} strokeWidth={1.5} />
                            {totalItems > 0 && (
                                <span className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#81958A] px-1 text-[10px] font-medium text-white">
                                    {totalItems}
                                </span>
                            )}
                        </Button>
                        {isOpen && (<CartItem onClose={() => setIsOpen(false)} />)}
                    </div>
                    {!loading && (
                        <>
                            {!loggedIn ? (
                                <Button onClick={()=> router.push("/login")} className="hidden sm:flex h-9 rounded-md bg-[#303A32] px-5 text-xs font-medium text-white hover:bg-[#52665A]">Login</Button>

                            ) : (
                                <>
                                    <Button variant="ghost" size="icon" aria-label="My account" onClick={() => router.push(user?.admin ? "/admin" : "/account" )} className="hidden sm:flex rounded-full text-[#41483F] hover:bg-[#F0F1EA]">
                                        <UserRound size={19} strokeWidth={1.5} />
                                    </Button>
                                    <button onClick={logoutUser} className="hidden lg:block text-xs text-[#62685F] transition hover:text-[#303A32]">Logout</button>
                                </>
                            )}
                        </>
                    )}
                    <button onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu:"} aria-expanded={mobileOpen} className="flex md:hidden h-10 w-10 items-center justify-center rounded-full text-[#303A32] hover:bg-[#F0F1EA]">{mobileOpen ? <X size={21} /> : <Menu size={21}/>}</button>
                                    {/* <Button variant="outline" onClick={()=> router.push("/account")}>My Account</Button>
                                    <Button variant="outline" onClick={logoutUser}>Logout</Button>
                                </>
                        )}
                    </>
                    )} */}
                </div>
            </div>
            {mobileOpen && (
                <div className="border-t morder-[#E8E5DE] bg-[#FDFCFA] px-6 py-6 md:hidden" >
                    <div className="mb-5">
                        <Suspense fallback={null}>
                            <SearchBar/>
                        </Suspense>
                    </div>
                    <div className="space-y-1">
                        <Link href="/products" onClick={closeMobileMenu} className="flex items-center justify-between py-3 text-sm font-medium text-[#303A32]">Shop all Products <ChevronRight size={16} /></Link>
                        {productList.map((product) => (
                            <Link key={product.title} href={product.href} onClick={closeMobileMenu} className="block py-2 pl-4 text-sm text=[#777D72] hover:text-[#303A32]">{product.title}</Link>
                        ))}
                        <div className="my-3 border-t border-[#E8E5DE]" />
                            <Link href="/our-story" onClick={closeMobileMenu} className="block py-3 text-sm font-medium text-[#303A32]">Our Story</Link>
                            {loggedIn ? (
                                <>
                                    <Link href={user?.admin ? "/admin" : "/account"} onClick={closeMobileMenu} className="block py-3 text-sm font-medium text-[#303A32]">{user?.admin ? "My Dashboard" : "My Account"}</Link>
                                    <button onClick={logoutUser} className="block py-3 text-sm text-[#777D72]">Logout</button>
                                </>
                            ) : (
                                <Link href="/login" onClick={closeMobileMenu} className="block py-3 text-sm font-medium text-[#303A32]">
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
            )}
        </nav>
    ) 
    
}
