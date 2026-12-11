"use client";

import Link from "next/link";
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    Users,
    ChartNoAxesCombined,
    Star,
    Settings, 
    Store
} from "lucide-react";
import { usePathname } from "next/navigation";

const menuItems = [
    {name: "Dashboard", href: "/admin", icon: LayoutDashboard},
    {name: "Orders", href: "/admin/orders", icon: ShoppingBag},
    {name: "Products & Listings", href: "/admin/products", icon: Package},
    {name: "Customers", href: "/admin/customers", icon: Users},

]

export default function AdminSidebar(){
    const pathname = usePathname();

    return(
        <aside className="fixed left-0 flex h-screen w-64 flex-col border-r bg-[#F3F5F2] px-5 py-6">
            <Link href="/admin" className="mb-10 flex items-center gap-2">
            <Store size={23} />
            <span className="text-2xl font-semibold tracking-wide">
                SofiKa
            </span>
            </Link>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                Shop Manager
            </p>
            <nav className="space-y-2">
                {menuItems.map((item)=> {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                        <Link 
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                                active
                                    ? "bg-[#97A89C] text-white font-medium"
                                    : "text-gray-600 hover:bg-white"
                            }`}
                        >
                            <Icon size={19} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div>
                <Link href="/products" className="text-sm text-gray-500 hover:text-gray-900">
                     Back to storefront 
                </Link>
            </div>
        </aside>
    )
}