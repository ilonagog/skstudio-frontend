"use client"
import { Bell, Search } from "lucide-react";
export default function AdminHeader(){
    return (
        <header className="sticky top-0 z-10 flex h-20 items-center fustify-between border-b bg-white px-8">
            <div>
                <h1 className="text-lg font-semibold">Shop Manager</h1>
                <p className="text-xs text-gray-500">Manager your SofiKa store</p>
            </div>
            <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py02">
                    <Search size={17} className="text-gray-gray-400"/>
                    <input 
                        placeholder="Search "
                        className="w-40 bg-transparent text-sm outline-none"/>
                </div>
                <button  aria-label="Notifications">
                    <Bell size={20} className="text-gray-600"/>
                </button>
                <div className="flex h-9 x-9 items-center justify-center rounded-full bg-[#97A89C] text-white">
                    S
                </div>
            </div>
        </header>
    )
}