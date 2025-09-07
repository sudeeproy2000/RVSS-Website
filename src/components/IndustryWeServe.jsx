// export default function IndustryWeServe() {
//   return (
//     <section className="bg-gray-50 py-20">
//       <div className="w-[85%] mx-auto">
//         {/* Heading + Subheading */}
//         <div className="text-center mb-12">
//           <h6 className="text-blue-500 uppercase tracking-widest font-semibold">
//             Industry We Serve
//           </h6>
//           <h2 className="text-3xl md:text-4xl font-bold mt-2">
//             Empowering Multiple Sectors with Smart Solutions
//           </h2>
//           <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//             From education to healthcare, we bring innovation to every corner.
//             Our solutions adapt seamlessly to diverse industries, helping them
//             transform and grow digitally.
//           </p>
//         </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {/* Education */}
//           <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
//             <figure className="px-6 pt-6">
//               <img
//                 src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
//                 alt="Education"
//                 className="rounded-xl h-40 object-cover"
//               />
//             </figure>
//             <div className="card-body items-center text-center">
//               <h2 className="card-title">Education</h2>
//             </div>
//           </div>

//           {/* Healthcare */}
//           <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
//             <figure className="px-6 pt-6">
//               <img
//                 src="https://img.daisyui.com/images/stock/photo-1503437313881-503a91226419.webp"
//                 alt="Healthcare"
//                 className="rounded-xl h-40 object-cover"
//               />
//             </figure>
//             <div className="card-body items-center text-center">
//               <h2 className="card-title">Healthcare</h2>
//             </div>
//           </div>

//           {/* Corporate */}
//           <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
//             <figure className="px-6 pt-6">
//               <img
//                 src="https://img.daisyui.com/images/stock/photo-1507206130644-1c7567132883.webp"
//                 alt="Corporate"
//                 className="rounded-xl h-40 object-cover"
//               />
//             </figure>
//             <div className="card-body items-center text-center">
//               <h2 className="card-title">Corporate</h2>
//             </div>
//           </div>

//           {/* Government */}
//           <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
//             <figure className="px-6 pt-6">
//               <img
//                 src="https://img.daisyui.com/images/stock/photo-1522206024047-9c925421675e.webp"
//                 alt="Government"
//                 className="rounded-xl h-40 object-cover"
//               />
//             </figure>
//             <div className="card-body items-center text-center">
//               <h2 className="card-title">Government</h2>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";

export default function IndustryWeServe() {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-indigo-700 to-violet-800 py-20 text-white">
      <div className="w-[85%] mx-auto">
        {/* Heading + Subheading */}
        <div className="text-center mb-12">
          <h6 className="uppercase tracking-widest font-semibold text-cyan-300">
            Industry We Serve
          </h6>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Empowering Multiple Sectors with Smart Solutions
          </h2>
          <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
            From education to healthcare, we bring innovation to every corner.
            Our solutions adapt seamlessly to diverse industries, helping them
            transform and grow digitally.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Education */}
          <div className="card bg-white text-gray-800 shadow-md hover:bg-blue-600 hover:text-white transition">
            <figure className="px-6 pt-6">
              <img
                src="educational.jpg"
                alt="Education"
                className="rounded-xl h-40 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Education</h2>
            </div>
          </div>

          {/* Healthcare */}
          <div className="card bg-white text-gray-800 shadow-md hover:bg-indigo-600 hover:text-white transition">
            <figure className="px-6 pt-6">
              <img
                src="healthcare.jpg"
                alt="Healthcare"
                className="rounded-xl h-40 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Healthcare</h2>
            </div>
          </div>

          {/* Corporate */}
          <div className="card bg-white text-gray-800 shadow-md hover:bg-violet-600 hover:text-white transition">
            <figure className="px-6 pt-6">
              <img
                src="corporate.jpg"
                alt="Corporate"
                className="rounded-xl h-40 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Corporate</h2>
            </div>
          </div>

          {/* Government */}
          <div className="card bg-white text-gray-800 shadow-md hover:bg-cyan-600 hover:text-white transition">
            <figure className="px-6 pt-6">
              <img
                src="government.jpg"
                alt="Government"
                className="rounded-xl h-40 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Government</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
