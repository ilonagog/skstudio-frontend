"use client";
import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/app/context/UserContext";
import { UserContext } from "@/app/context/UserContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AccountProfile(){
    const { user, updateUser, loading } = useUser();
    const router = useRouter();

    const [userFormData, setUserFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",

    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    
    useEffect (() => {
        if(user) {
            setUserFormData({
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                email: user.email || "",
            });
        }
    }, [user]);
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setUserFormData((previous) => ({
            ...previous,
            [e.target.name]: e.target.value,
        }));
        setSuccess("");
        setError("");
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        if(!user) return;
        setSaving(true);
        setError("");
        setSuccess("");
        try {
            const response = await fetch(`/api/users/${user.id}`,{
                method: "PATCH",
                credentials: "include",
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({user: userFormData}),
            });
            if (!response.ok) {
                throw new Error("Unable to update your profile.");
            }
            const data = await response.json();
            const updatedUser = { ...user, ...(data.user ?? data),};
            updateUser(updatedUser);
            setSuccess("Your profile has been updated successfully!")
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong") ;
        } finally {
            setSaving(false);
        };
        if(!user) {
            return (
                <div className="py-20 text-center">
                    Please log in to view your profile.
                </div>
            )
        }
    }
    return (
        <main className="min-h-screen bg-[#F7F6F2] px-5 py-16 text-[#303A32] md:px-12">
            <div className="mx-auto max-w-2xl">

                <p className="text-[10px] uppercase tracking-[0.3em] text-[#899481]">
                    SOFIKA / MY ACCOUNT
                </p>

                <div className="mt-5 border-b border-[#DCDDD5] pb-8">
                    <h1 className="font-serif text-4xl md:text-5xl">
                        Personal information
                    </h1>

                    <p className="mt-3 text-sm text-[#85877E]">
                        Keep your account details up to date.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-10 space-y-7">

                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-[10px] uppercase tracking-[0.15em]">
                                First name
                            </label>

                            <Input
                                name="first_name"
                                value={userFormData.first_name}
                                onChange={handleChange}
                                required
                                className="h-12 rounded-none border-[#DCDDD5] bg-transparent focus-visible:ring-[#899481]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-[10px] uppercase tracking-[0.15em]">
                                Last name
                            </label>

                            <Input
                                name="last_name"
                                value={userFormData.last_name}
                                onChange={handleChange}
                                required
                                className="h-12 rounded-none border-[#DCDDD5] bg-transparent focus-visible:ring-[#899481]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-[10px] uppercase tracking-[0.15em]">
                            Email address
                        </label>

                        <Input
                            type="email"
                            name="email"
                            value={userFormData.email}
                            onChange={handleChange}
                            required
                            className="h-12 rounded-none border-[#DCDDD5] bg-transparent focus-visible:ring-[#899481]"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                    {success && (
                        <p className="text-sm text-[#687B61]">{success}</p>
                    )}

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button
                            type="submit"
                            disabled={saving}
                            className="h-12 rounded-none bg-[#303A32] px-8 text-[10px] uppercase tracking-[0.2em] text-white hover:bg-[#52665A]"
                        >
                            {saving ? "Saving..." : "Save changes"}
                        </Button>

                        <button
                            type="button"
                            onClick={() => router.push("/account")}
                            className="px-5 text-[10px] uppercase tracking-[0.2em] text-[#899481] underline underline-offset-4"
                        >
                            Cancel
                        </button>
                    </div>

                </form>

            </div>
        </main>
    );
}
