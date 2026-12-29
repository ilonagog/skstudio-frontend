"use client";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import {useRouter} from "next/navigation";
import { X } from "lucide-react";

export default function SearchBar(){
    const [search, setSearch] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const router = useRouter();
    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        const q = search.trim();
        router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
        setSearch("");
        setSearchOpen(false);
    }


    return (
        <div className="relative flex items-center">
            {!searchOpen ? (
                <button type="button" onClick={()=> setSearchOpen(true)}
                aria-label="Open search"
                className="p-2 text-[#303A32] transition-opacity hover:opacity-60"
                >
                    <Search size={21} strokeWidth={1.5} />
                </button>
            ) : (
                <form role="search" onSubmit={handleSubmit} className="absolute right-0 top-1/2 z-50 flex w-[260px] -translate-y-1/2 items-center gap-2 border-b border-[#303A32] bg-[#FDFCFA] py-1">             
                    <Input autoFocus type="search" value={search} onChange={(e)=> setSearch(e.target.value)} placeholder="Search our collection ... " aria-label="Search products" className="h-9 border-0 bg-transparent shadow-none focus-visible:ring-0"/>
                    <button type="submit" aria-label="Submit search" className="text-[#303A32] hover:opacity-60">
                        <Search size={19} strokeWidth={1.5}/>
                    </button>
                    <button type="button" onClick={()=>{setSearchOpen(false);setSearch("");}} aria-label="Close search" className="text-[#303A32] hover:opacity-60"><X size={17} /></button>
                </form>
            )}
        </div>

    );
}
