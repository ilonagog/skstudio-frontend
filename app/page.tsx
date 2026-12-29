"use client";

import {Button} from "@/components/ui/button";
import {useRouter} from "next/navigation";
import InteractiveYarn from "./components/home/InteractiveYarn";
import Link from "next/link";


export default function Home() {
  const router  = useRouter();

  const handleShop = () => {
    router.push("/products")

  }
  return (
      <main className="bg-[#F5F3ED]">
        <section className="px-3 pt-3 md:px-6 md:pt-5">
          <div className="relative h-[82svh] min-h-[570px] max-h0[900px] overflow-hidden rounded-sm">
            {/* <img 
            src="/home.JPG" 
            alt="home" 
            className="w-full h-full object-cover"
            /> */}
            <InteractiveYarn />
            {/* <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-4">
              <h1 className="text-4xl font-semibold">
                Welcome to my store!
              </h1>
              <Button onClick={handleShop}>Shop Now</Button>            
            </div> */}
          </div>

        </section>
        <section className="px-6 py-20 text-center md:py-28">
          <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#899481]">Welcome to SofiKa</p>
          <h1 className="font-serif text-4xl loading-tight text-[#303A32] md:text-6xl">A world made by hand.
          <br/>
          <span className="italic text-[#899481]">A life made beautiful.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-lg text-sm leading-7 text-[#777S72]">Discover thoughtfully created pieces, inspired by imagination, craftsmanship and the beauty of everyday life.</p>
        </section>
        <section className="bg-[#899481] px-6 py-16 text-center md:py-20">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#899481]">Explore the collection</p>
          <h2 className="mt-4 font-serif text-3xl text-[#303A32] md:text-4xl">Find something that speaks to you.</h2>
          <Link href="/products" className="mt-8 inline-flex items-center border-b border-[#81958A] pb-2 text-sm text-[#52665A] transition hover:text-[#303A32]">Discover all creations</Link>
        </section>
      </main>
  );
}
