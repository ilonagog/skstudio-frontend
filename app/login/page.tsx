"use client";

import { useState, type FormEvent , useContext} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserContext } from "../context/UserContext";

export default function LoginPage() {
  const router = useRouter();
  const userContext = useContext(UserContext);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Invalid email or password.");
        return;
      }
        userContext?.login(data);

      // const userResponse = await fetch ("/api/me", {
      //   credentials: "include",
      //   headers: {
      //     Accept: "application/json",
      //   },
      // });
      // if(!userResponse.ok) {
      //   throw new Error("Could not retrieve user information");
      // }
      // const currentUser = await userResponse.json();
      // const user = currentUser.user ?? currentUser;

      if(data.admin === true) {
        router.push("/admin");
      }else{
        router.push("/account");
      }
      router.refresh();
      // router.push("/account");
      // router.refresh();

    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

return (
  <main className="flex min-h-screen flex-col bg-[#F5F6F1]">

    {/* Logo */}
    <header className="border-b border-[#E9ECE6] bg-white px-6 py-5">
      <Link
        href="/"
        className="text-2xl font-semibold tracking-wide text-[#52665A]"
      >
        SofiKa
      </Link>
      <p className="mt-1 text-xs text-gray-500">
        Handmade with love.
      </p>
    </header>

    {/* Login card container */}
    <div className="flex flex-1 items-center justify-center px-5 py-14">

      {/* Login card */}
      <div className="
        w-full
        max-w-[400px]
        rounded-2xl
        border border-[#E8E5DE]
        bg-[#FDFCFA]
        p-7
        shadow-[0_8px_30px_rgba(45,55,45,0.06)]
        md:p-9
      ">

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#81958A]">
            Welcome back
          </p>

          <h1 className="mt-3 text-3xl font-semibold text-[#303B34]">
            Sign in
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to your SofiKa account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Error message */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <Label htmlFor="email">Email address</Label>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="mt-2 h-12"
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>

              <Link
                href="/forgot-password"
                className="
                  text-xs
                  font-medium
                  text-[#62685F]
                  transition-colors
                  duration-200
                  hover:text-[#303A32]
                  hover:underline
                  underline-offset-4
                "
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative mt-2">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
                className="h-12 pr-12"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-800"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="
              h-12
              w-full
              bg-[#81958A]
              text-white
              transition-colors
              duration-200
              hover:bg-[#6F8377]
            "
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>

        </form>

        {/* Signup link */}
        <div className="mt-8 border-t border-[#E8EBE5] pt-6 text-center">

          <p className="text-sm text-gray-500">
            New to SofiKa?
          </p>

          <Link
            href="/signup"
            className="
              mt-3
              inline-flex
              w-full
              items-center
              justify-center
              rounded-lg
              border border-[#97A89C]
              py-3
              text-sm
              font-semibold
              text-[#64796B]
              transition
              duration-200
              hover:bg-[#F1F5F0]
            "
          >
            Create an account
          </Link>

        </div>

        {/* Decorative botanical illustration */}
        <div className="mt-7 flex justify-center opacity-70">
          <svg
            viewBox="0 0 180 55"
            className="h-12 w-32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <g
              stroke="#899481"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 45 Q85 40 165 8" />

              <path d="M47 40 Q30 18 18 25 Q26 40 47 40Z" />

              <path d="M65 36 Q59 14 73 7 Q83 25 65 36Z" />

              <path d="M91 30 Q84 9 98 3 Q109 18 91 30Z" />

              <path d="M115 22 Q117 5 136 5 Q132 20 115 22Z" />

              <path d="M137 15 Q147 1 163 2 Q156 17 137 15Z" />

              <path d="M35 42 Q24 33 12 40 Q22 50 35 42Z" />
            </g>
          </svg>
        </div>

      </div>
    </div>

    {/* Footer */}
    <footer className="bg-[#E9EEE8] px-5 py-5 text-center">
      <p className="text-xs italic text-[#718579]">
        Unique creations. Made by hand. Made with care.
      </p>
    </footer>

  </main>
);
}

//   return (
//     <main className="flex min-h-screen flex-col bg-[#F5F6F1]">

//       {/* Logo */}
//       <header className="border-b border-[#E9ECE6] bg-white px-6 py-5">
//         <Link
//           href="/"
//           className="text-2xl font-semibold tracking-wide text-[#52665A]"
//         >
//           SofiKa
//         </Link>
//         <p className="mt-1 text-xs text-gray-500">
//           Handmade with love.
//         </p>
//       </header>

//       {/* Login card */}
//       <div className="bg-[#FDFCFA] rounded-2xl border border-[#E8E5DE] shadow-[0_8px_30px_rgba(45,55,45,0.06) p-8">

//         <div className="w-full max-w-[400px] rounded-2xl border border-[#E8EBE5] bg-white p-7 shadow-sm md:p-10">

//           <div className="mb-8 text-center">
//             <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#81958A]">
//               Welcome back
//             </p>

//             <h1 className="mt-3 text-3xl font-semibold text-[#303B34]">
//               Sign in
//             </h1>

//             <p className="mt-2 text-sm text-gray-500">
//               Sign in to your SofiKa account.
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">

//             {/* Error message */}
//             {error && (
//               <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
//                 {error}
//               </div>
//             )}

//             {/* Email */}
//             <div>
//               <Label htmlFor="email">Email address</Label>

//               <Input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 required
//                 className="mt-2 h-12"
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <div className="flex items-center justify-between">
//                 <Label htmlFor="password">Password</Label>

//                 <Link
//                   href="/forgot-password"
//                   className="text-xs text-[#718579] hover:underline"
//                 >
//                   Forgot password?
//                 </Link>
//               </div>

//               <div className="relative mt-2">
//                 <Input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   required
//                   className="h-12 pr-12"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   aria-label={showPassword ? "Hide password" : "Show password"}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
//                 >
//                   {showPassword ? (
//                     <EyeOff size={19} />
//                   ) : (
//                     <Eye size={19} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Submit */}
//             <Button
//               type="submit"
//               disabled={loading}
//               className="h-12 w-full bg-[#81958A] text-white hover:bg-[#6F8377]"
//             >
//               {loading ? "Signing in..." : "Sign in"}
//             </Button>

//           </form>

//           {/* Signup link */}
//           <div className="mt-8 border-t border-[#E8EBE5] pt-6 text-center">
//             <p className="text-sm text-gray-500">
//               New to SofiKa?
//             </p>

//             <Link
//               href="/signup"
//               className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-[#97A89C] py-3 text-sm font-semibold text-[#64796B] transition hover:bg-[#F1F5F0]"
//             >
//               Create an account
//             </Link>
//           </div>

//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-[#E9EEE8] px-5 py-5 text-center">
//         <p className="text-xs italic text-[#718579]">
//           Unique creations. Made by hand. Made with care.
//         </p>
//       </footer>

//     </main>
//   );
// }

