import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

export default function AdminLayout({children}: {children: React.ReactNode}){
    return (
        <div className="min-h-screen bg-[#FAFBF9]">
            <AdminSidebar/>
            <div className="ml-64">
                <AdminHeader/>
                <main className="p-8">{children}</main>
            </div>
        </div>
    );
}
