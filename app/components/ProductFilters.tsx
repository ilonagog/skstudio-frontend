
"use client"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";   


const colors= [
  { name: "Sage", hex: "#9CAF88" },
  { name: "Cream", hex: "#F3EBDD" },
  { name: "Red", hex: "#B84A45" },
  { name: "Blue", hex: "#7396B6" },
  { name: "Black", hex: "#242424" },
  {name: "White", hex: "#ffffffff" }
];

const materials =[
 "Wool",
 "Cotton",
 "Mohair",
 "Clay",
 "Canvas",
];
const categories = [
 "Toys",
 "Clothing",
 "Painting",
 "Accessories",
 "Home decor"
];
type ProductFiltersProps = {

  selectedColors: string[];
  onColorsChange: (colors: string[]) => void;
  selectedCategories: string[];
  onCategoriesChange: (categories: string[]) => void;
  selectedMaterials: string[];
  onMaterialsChange: (materials: string[]) => void;
  onClose?: () => void;
  onClear?: () => void;
}

export default function ProductFilters({selectedColors, onColorsChange, selectedCategories, onCategoriesChange, selectedMaterials, onMaterialsChange, onClose, onClear}: ProductFiltersProps){
  const toggle = (
    value: string,
    selected: string[],
    update: (value: string[]) => void
  ) => {
    update (
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    )
  };
    return (
    <>
      <div
        className="fixed inset-0 z-40 bg-[#202820]/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="fixed inset-y-0 left-0 z-50 w-[360px] max-w-[90vw] overflow-y-auto bg-[#F7F6F2] px-7 py-8 text-[#303A32] shadow-2xl">

        <div className="mb-12 flex items-center justify-between border-b border-[#DCDDD5] pb-6">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#899481]">
              SOFIKA / COLLECTION
            </p>
            <h2 className="mt-2 font-serif text-3xl">Filters</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="p-2 transition hover:opacity-50"
          >
            <X size={21} strokeWidth={1.4} />
          </button>
        </div>

        <details open className="border-b border-[#DCDDD5] py-5">
          <summary className="cursor-pointer list-none font-serif text-xl">
            Categories
          </summary>

          <div className="mt-5 space-y-4">
            {categories.map((item) => (
              <label key={item} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox
                  checked={selectedCategories.includes(item)}
                  onCheckedChange={() =>
                    toggle(item, selectedCategories, onCategoriesChange)
                  }
                />
                {item}
              </label>
            ))}
          </div>
        </details>

        <details open className="border-b border-[#DCDDD5] py-5">
          <summary className="cursor-pointer list-none font-serif text-xl">
            Materials
          </summary>

          <div className="mt-5 space-y-4">
            {materials.map((item) => (
              <label key={item} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox
                  checked={selectedMaterials.includes(item)}
                  onCheckedChange={() =>
                    toggle(item, selectedMaterials, onMaterialsChange)
                  }
                />
                {item}
              </label>
            ))}
          </div>
        </details>

        <details open className="border-b border-[#DCDDD5] py-5">
          <summary className="cursor-pointer list-none font-serif text-xl">
            Colors
          </summary>

          <div className="mt-5 space-y-4">
            {colors.map((item) => (
              <label key={item.name} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox
                  checked={selectedColors.includes(item.name)}
                  onCheckedChange={() =>
                    toggle(item.name, selectedColors, onColorsChange)
                  }
                />

                <span
                  className="h-5 w-5 rounded-full border border-black/10"
                  style={{ backgroundColor: item.hex }}
                />

                {item.name}
              </label>
            ))}
          </div>
        </details>

        <div className="mt-10 flex gap-3">
          <button
            type="button"
            onClick={onClear}
            className="flex-1 border border-[#303A32] py-3 text-[10px] uppercase tracking-widest"
          >
            Clear all
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-[#303A32] py-3 text-[10px] uppercase tracking-widest text-white transition hover:bg-[#52665A]"
          >
            View results
          </button>
        </div>

      </aside>
    </>
  );
}
  // const [isOpen, setIsOpen] = useState(false);
  // const [selectedColors, setSelectedColors]= useState<string[]>([]);

  // const handleColorChange = (color: string) =>{
  //   if(selectedColors.includes(color)){
  //     onColorsChange(selectedColors.filter((c)=>c !== color));
  //   }else{
  //      onColorsChange([...selectedColors, color])}
  // }
  // const handleCategoriesChange = (category: string) => {
  //   if(selectedCategories.includes(category)){
  //     onCategoriesChange(selectedCategories.filter((ct)=> ct !== category))
  //   }else{
  //     onCategoriesChange([...selectedCategories, category])
  //   }
  // }
  // const handleMaterialsChange = (material: string) => {
  //   if(selectedMaterials.includes(material)){
  //     onMaterialsChange(selectedMaterials.filter((m)=> m !== material))
  //   }else{
  //     onMaterialsChange([...selectedMaterials, material])
  //   }
  // }


//   return (
//     <div>
//       <Button
//         onClick={() => setIsOpen(true)}
//         className="text-lg font-semibold"
//       >
//         Filters
//       </Button>

//       {isOpen && (
//         <>
//           {/* Background overlay */}
//           <div
//             className="fixed inset-0 z-40 bg-black/40"
//             onClick={() => setIsOpen(false)}
//           />

//           {/* Filter panel */}
//           <div className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto bg-white p-5 text-stone-900 shadow-xl">

//             {/* Header: title left, X right */}
//             <div className="mb-6 flex items-center justify-between pt-2">
//               <h2 className="text-lg font-semibold text-stone-800">
//                 Filters
//               </h2>

//               <button
//                 type="button"
//                 onClick={() => setIsOpen(false)}
//                 aria-label="Close filters"
//                 className="flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-100"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             {/* Categories */}
//             <details open className="border-b pb-4">
//               <summary className="cursor-pointer font-medium">
//                 Categories
//               </summary>

//               <div>
//                 {categories.map((category) => {
//                   const isActive = selectedCategories.includes(category);

//                   return (
//                     <label key={category}>
//                       <Checkbox
//                         checked={isActive}
//                         onCheckedChange={() =>
//                           handleCategoriesChange(category)
//                         }
//                       />
//                       {category}
//                     </label>
//                   );
//                 })}
//               </div>
//             </details>

//             {/* Materials */}
//             <details open className="border-b pb-4">
//               <summary className="cursor-pointer font-medium">
//                 Material
//               </summary>

//               <div>
//                 {materials.map((material) => {
//                   const isActive = selectedMaterials.includes(material);

//                   return (
//                     <label key={material}>
//                       <Checkbox
//                         checked={isActive}
//                         onCheckedChange={() =>
//                           handleMaterialsChange(material)
//                         }
//                       />
//                       {material}
//                     </label>
//                   );
//                 })}
//               </div>
//             </details>

//             {/* Colors */}
//             <details open className="border-b pb-4">
//               <summary className="cursor-pointer font-medium">
//                 Color
//               </summary>

//               <div className="mt-3 space-y-3">
//                 {colors.map((color) => (
//                   <label
//                     key={color.name}
//                     className="flex cursor-pointer items-center gap-3 text-sm"
//                   >
//                     <input
//                       type="checkbox"
//                       checked={selectedColors.includes(color.name)}
//                       onChange={() => handleColorChange(color.name)}
//                       className="size-4 accent-stone-800"
//                     />

//                     <span
//                       className="size-5 rounded-full border"
//                       style={{ backgroundColor: color.hex }}
//                     />

//                     {color.name}
//                   </label>
//                 ))}
//               </div>
//             </details>

//             <button
//               type="button"
//               onClick={() => setIsOpen(false)}
//               className="mt-5 rounded-md bg-black px-4 py-2 text-white"
//             >
//               Cancel
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

  //   <div className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85w] overflow-y-auto bg-white p-5 text-stone-900 shadow-xl">
  //     <div>
  //       <h2 className="text-lg font-semibold text-stone-800">Filters</h2>
  //       <button type="button" onClick={()=> setIsOpen(false)} aria-label="Close filters" className="flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-100">
  //         <X className="h-5 w-5" />
  //       </button>
  //     </div>

  //   {/* // <div >
  //   //   <Button onClick={()=>setIsOpen(true)} className="text-lg font-semibold">Filters</Button>
  //   //   {isOpen && ( */}
  //   {/* //     <>
  //   //       <div */}
  //   {/* //         className="fixed inset-0 z-40 bg-black/40"
  //   //         onClick={()=> setIsOpen(false)}
  //   //       />
  //   //         <div className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85w] overflow-y-auto bg-white p-5 text-stone-900 shadow-xl">
  //   //               <button type="button" onClick={()=>setIsOpen(false)} aria-label="Close filters" className="flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover::bg-stone-100">
  //   //                 <X className="h-5 w-5"/>
  //   //               </button>
  //            */}
  //           <details open className="border-b pb-4">
  //             <summary className="cursor-pointer font-medium">
  //               Categories
  //             </summary>
  //             <div>
  //               {categories.map((category)=>{
  //                 const isActive =selectedCategories.includes(category);
  //                 return(
  //                   <label key={category}>
  //                     <Checkbox checked={isActive} onCheckedChange={()=>handleCategoriesChange(category)}/>{category}
  //                   </label>
  //                 )
  //               })}
  //             </div>
  //           </details>
      
  //           <details open className="border-b pb-4">
  //             <summary className="cursor-pointer font-medium">
  //               Material
  //             </summary>
  //             <div>
  //               {materials.map((material)=>{
  //                 const isActive = selectedMaterials.includes(material);
  //                 return (
  //                   <label key={material}>
  //                     <Checkbox checked={isActive} onCheckedChange={()=>handleMaterialsChange(material)}/>{material}
  //                   </label>
  //                 )
  //               })}
  //             </div>
  //           </details>
  //           <details open className="border-b pb-4">
  //             <summary className="cursor-pointer font-medium">
  //               Color
  //             </summary>
  //             <div className="mt-3 space-y-3">
  //               {colors.map((color) => (
  //                 <label key={color.name} className="flex cursor-pointer items-center gap-3 text-sm">
  //                   <input
  //                     type="checkbox"
  //                     checked={selectedColors.includes(color.name)}
  //                     onChange={() => handleColorChange(color.name)}
  //                     className="size-4 accent-stone-800"
  //                   />
  //                   <span
  //                     className="size-5 rounded-full border"
  //                     style={{ backgroundColor: color.hex }}
  //                   />
  //                   {color.name}
  //                 </label>
  //               ))}
  //             </div>
  //           </details>
  //           <button type="button" onClick={()=>setIsOpen(false)} className="mt-5 rounded-md bg-black px-4 py-2 text-white">Cancel</button>
  //         </div>
  //       </>
  //     )}
  //   </div>
  // )}

