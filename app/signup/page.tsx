"use client";
import { Button } from "@/components/ui/button"
import {Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";


export default function SignUpPage (){
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        const formData = new FormData(e.currentTarget);
        const firstName = String(formData.get("first_name") ?? "").trim();
        const lastName = String(formData.get("last_name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const password = String(formData.get("password") ?? "");
        const passwordConfirmation = String(formData.get("password_confirmation") ?? "");

        if (password !== passwordConfirmation) {
            setError("Password do not match.");
            return;
        }
        setLoading(true);
        try {
            const response = await fetch("/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accenpt: "application/json",
                },
                body: JSON.stringify({
                    user: {
                        first_name: firstName,
                        last_name: lastName,
                        email,
                        password,
                        password_confirmation: passwordConfirmation,
                    },
                }),
            });
            const data = await response.json();

            if(!response.ok){
                setError(
                    Array.isArray(data.errors)
                    ? data.errors.json(",") 
                    : data.error || "Could not create your account."
                )
                return;
            }
            router.push("/login");
        } catch {
            setError("Network error.Please try again.");
        } finally {
            setLoading(false);
        }
    }
    return (
        <main className="min-h-screen bg-[#F5F6F1] px-5 py-10 md:flex md:items-center md:justify-center">

            <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2">

                {/* Left brand section */}
                <section className="flex flex-col justify-between bg-[#97A89C] p-8 text-white md:p-12">

                <div>
                    <Link href="/" className="text-3xl font-semibold tracking-wide">
                    SofiKa
                    </Link>

                    <p className="mt-2 text-sm text-white/80">
                    Handmade with love.
                    </p>
                </div>

                <div className="my-10">
                    <p className="text-xs font-medium uppercase tracking-[0.25em]">
                    Welcome to SofiKa
                    </p>

                    <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
                    A little place for beautiful things.
                    </h1>

                    <p className="mt-4 max-w-sm text-sm leading-6 text-white/85">
                    Discover handmade creations, thoughtful gifts,
                    and unique pieces made with care.
                    </p>
                </div>

                <p className="text-xs text-white/70">
                    Unique creations. Made by hand. Made with care.
                </p>

                </section>

                {/* Right signup form */}
                <section className="p-7 md:p-12">

                <div className="mb-8">
                    <p className="text-sm font-medium text-[#81958A]">
                    JOIN OUR COMMUNITY
                    </p>

                    <h2 className="mt-2 text-3xl font-semibold text-[#303B34]">
                    Create account
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                    Create an account to enjoy your SofiKa experience.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                        {error}
                    </div>
                    )}

                    {/* First and last name */}
                    <div className="grid gap-4 sm:grid-cols-2">

                    <div>
                        <Label htmlFor="first_name">First name</Label>
                        <Input
                        id="first_name"
                        name="first_name"
                        placeholder="First name"
                        required
                        className="mt-2 h-11"
                        />
                    </div>

                    <div>
                        <Label htmlFor="last_name">Last name</Label>
                        <Input
                        id="last_name"
                        name="last_name"
                        placeholder="Last name"
                        required
                        className="mt-2 h-11"
                        />
                    </div>

                    </div>

                    {/* Email */}
                    <div>
                    <Label htmlFor="email">Email address</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        className="mt-2 h-11"
                    />
                    </div>

                    {/* Password */}
                    <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        minLength={8}
                        required
                        className="mt-2 h-11"
                    />
                    <p className="mt-1 text-xs text-gray-400">
                        Use at least 8 characters.
                    </p>
                    </div>

                    {/* Confirm password */}
                    <div>
                    <Label htmlFor="password_confirmation">
                        Confirm password
                    </Label>
                    <Input
                        id="password_confirmation"
                        name="password_confirmation"
                        type="password"
                        placeholder="Enter your password again"
                        minLength={8}
                        required
                        className="mt-2 h-11"
                    />
                    </div>

                    {/* Terms */}
                    <label className="flex items-start gap-3 text-sm text-gray-600">
                    <input
                        type="checkbox"
                        required
                        className="mt-1 size-4 accent-[#81958A]"
                    />
                    <span>
                        I agree to the Terms of Service and Privacy Policy.
                    </span>
                    </label>

                    {/* Submit */}
                    <Button
                    type="submit"
                    disabled={loading}
                    className="h-12 w-full bg-[#81958A] text-white hover:bg-[#6F8377]"
                    >
                    {loading ? "Creating account..." : "Create account"}
                    </Button>

                </form>

                <div className="mt-7 text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link
                    href="/login"
                    className="font-semibold text-[#718579] hover:underline"
                    >
                    Sign in
                    </Link>
                </div>

                </section>
            </div>
        </main>
    );
}