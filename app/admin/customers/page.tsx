
"use client";

import { useEffect, useState } from "react";
import { getCustomers, type Customer } from "@/lib/api/users";
import { Users, Mail, CalendarDays } from "lucide-react";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCustomers() {
      try {
        const data = await getCustomers();
        console.log(data[0], typeof data[0]?.admin);
        setCustomers(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    loadCustomers();
  }, []);

  const regularCustomers = customers.filter ((customer) => customer.admin !== true)

  return (
    <main className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#899481]">
          Store management
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#303A32]">
          Customers
        </h1>
        <p className="mt-2 text-sm text-[#85877E]">
          Manage and view your SofiKa customers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-[#DCDDD5] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#85877E]">Total accounts</p>
            <Users className="h-5 w-5 text-[#899481]" />
          </div>
          <p className="mt-3 text-3xl font-serif text-[#303A32]">
            {loading ? "—" : customers.length}
          </p>
        </div>

        <div className="border border-[#DCDDD5] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#85877E]">Customer accounts</p>
            <Users className="h-5 w-5 text-[#899481]" />
          </div>
          <p className="mt-3 text-3xl font-serif text-[#303A32]">
            {loading
              ? "—"
              : customers.filter((customer) => !customer.admin).length}
          </p>
        </div>
      </div>

      <div className="overflow-hidden border border-[#DCDDD5] bg-white">
        <div className="border-b border-[#DCDDD5] px-6 py-5">
          <h2 className="font-serif text-xl text-[#303A32]">
            All customers
          </h2>
          <p className="mt-1 text-xs text-[#85877E]">
            Registered accounts in your store
          </p>
        </div>

        {loading ? (
          <p className="p-8 text-sm text-[#85877E]">
            Loading customers...
          </p>
        ) : error ? (
          <p className="p-8 text-sm text-red-600">{error}</p>
        ) : customers.length === 0 ? (
          <p className="p-8 text-sm text-[#85877E]">
            No customers found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F7F6F2] text-xs uppercase tracking-wider text-[#85877E]">
                <tr>
                  <th className="px-6 py-4 font-medium">Customer</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Joined</th>
                  <th className="px-6 py-4 font-medium">Account type</th>
                </tr>
              </thead>

              <tbody>
                {regularCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-t border-[#E8E8E1] transition hover:bg-[#FAFAF7]"
                  >
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="font-medium text-[#303A32]">
                        {customer.first_name} {customer.last_name}
                      </div>
                      <div className="mt-1 text-xs text-[#92948B]">
                        ID: #{customer.id}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-[#686D62]">
                      <span className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-[#899481]" />
                        {customer.email}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-[#686D62]">
                      <span className="flex items-center gap-2">
                        <CalendarDays className="h-3.5 w-3.5 text-[#899481]" />
                        {customer.created_at
                            ? new Date(customer.created_at).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",

                        })
                    : "Date unavailable"}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="text-xs text-[#686D62]">
                        {customer.admin ? "Administrator" : "Customer"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
