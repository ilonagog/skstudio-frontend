import type { LucideIcon } from "lucide-react";
type StatCardProps = {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
};

export default function StatCard({
    title,
    value,
    description,
    icon: Icon,
}: StatCardProps){
    return (
        <div className="rounded-xl border border-[#E3E8E3] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <Icon size={20} className="text-[#97A89C]"/>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-gray-800">{value}</h2>
            <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>
    );
}