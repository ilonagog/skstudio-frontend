import {
    ShoppingBag,
    DollarSign,
    Package,
    Users,
} from "lucide-react";
import StatCard from "@/components/admin/StatCard";
const stats = [
    {
        title: "Total Orders",
        value: "24",
        description: "Orders received",
        icon: ShoppingBag,
    },
    {
        title: "Total Revenue",
        value: "$840.00",
        description: "Sample revenue",
        icon: DollarSign,
    },
    {
        title: "Active listings",
        value: "18",
        description: "Products in your shop",
        icon: Package,
    },
    {
        title: "Customers",
        value: "32",
        description: "Registered customers",
        icon: Users,
    }
];
const recentOrders = [
    {id: "1001", customer: "Anna", product: "Clay House", status: "Pending", total: "$25.00"}
]
export default function AdminDashboard(){
    return (
        <div className="space-y-8">
            <div>
                <h1>Dashboard</h1>
                <p className="mt-1 text-sm text-gray-500">Welcome to SofiKa shop overView</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat)=>(
                    <StatCard key={stat.title}{...stat} />
                ))}
                </div>
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-5 text-lg font-semibold">Recent Orders</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b text-gray-500">
                                    <th className="pb-4">Order</th>
                                    <th className="pb-4">Customer</th>
                                    <th className="pb-4">Product</th>
                                    <th className="pb-4">Status</th>
                                    <th className="pb-4">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order)=>(
                                    <tr key={order.id} className="border-b last:border-0">
                                        <td className="py-4">{order.id}</td>
                                        <td>{order.customer}</td>
                                        <td>{order.product}</td>
                                        <td>{order.status}</td>
                                        <td className="font-medium">{order.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
        </div>
    )
}