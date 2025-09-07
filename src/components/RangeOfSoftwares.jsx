// import React from "react";

// export default function RangeOfSoftwares() {
//   return (
//     <section className="bg-gray-50 py-20">
//       <div className="w-[85%] mx-auto text-center">
//         {/* Heading + Subheading */}
//         <h6 className="uppercase tracking-widest font-semibold text-indigo-600">
//           Range of Softwares
//         </h6>
//         <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900">
//           Innovative Solutions for Every Industry
//         </h2>
//         <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//           From enterprise applications to education platforms, our software
//           solutions are designed to boost efficiency, collaboration, and growth
//           in today’s digital-first world.
//         </p>

//         {/* Carousel */}
//         <div className="carousel w-full mt-12 rounded-xl shadow-lg overflow-hidden">
//           {/* Slide 1 */}
//           <div id="slide1" className="carousel-item relative w-full">
//             <img
//               src="software1.png"
//               className="w-full object-cover"
//               alt="Enterprise Software"
//             />
//             <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//               <a
//                 href="#slide4"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❮
//               </a>
//               <a
//                 href="#slide2"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❯
//               </a>
//             </div>
//           </div>

//           {/* Slide 2 */}
//           <div id="slide2" className="carousel-item relative w-full">
//             <img
//               src="software1.png"
//               className="w-full object-cover"
//               alt="Education Software"
//             />
//             <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//               <a
//                 href="#slide1"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❮
//               </a>
//               <a
//                 href="#slide3"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❯
//               </a>
//             </div>
//           </div>

//           {/* Slide 3 */}
//           <div id="slide3" className="carousel-item relative w-full">
//             <img
//               src="software1.png"
//               className="w-full object-cover"
//               alt="Healthcare Software"
//             />
//             <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//               <a
//                 href="#slide2"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❮
//               </a>
//               <a
//                 href="#slide4"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❯
//               </a>
//             </div>
//           </div>

//           {/* Slide 4 */}
//           <div id="slide4" className="carousel-item relative w-full">
//             <img
//               src="software1.png"
//               className="w-full object-cover"
//               alt="Retail Software"
//             />
//             <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//               <a
//                 href="#slide3"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❮
//               </a>
//               <a
//                 href="#slide1"
//                 className="btn btn-circle bg-indigo-600 text-white border-none hover:bg-indigo-700"
//               >
//                 ❯
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";

export default function RangeOfSoftwares() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="w-[85%] mx-auto text-center">
        {/* Heading */}
        <h6 className="uppercase tracking-widest font-semibold text-blue-600">
          Range of Softwares
        </h6>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">
          Powerful Digital Solutions for Every Industry
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          From enterprise management systems to AI-driven tools, our software
          suite covers a wide range of industries and business needs. Explore
          how our solutions can transform your operations.
        </p>
      </div>

      {/* Carousel */}
      <div className="carousel w-full mt-12">
        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <img
            src="software1.png"
            className="w-full object-cover"
            alt="ERP Solutions"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold">ERP Solutions</h3>
            <p className="mt-2 text-sm md:text-base">
              Streamline and automate business processes with our ERP software.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a
              href="#slide4"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❮
            </a>
            <a
              href="#slide2"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❯
            </a>
          </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <img
            src="software1.png"
            className="w-full object-cover"
            alt="School Management"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold">
              School Management
            </h3>
            <p className="mt-2 text-sm md:text-base">
              Digitize education with attendance, assignments, and e-learning.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a
              href="#slide1"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❮
            </a>
            <a
              href="#slide3"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❯
            </a>
          </div>
        </div>

        {/* Slide 3 */}
        <div id="slide3" className="carousel-item relative w-full">
          <img
            src="software1.png"
            className="w-full object-cover"
            alt="Healthcare Software"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold">
              Healthcare Systems
            </h3>
            <p className="mt-2 text-sm md:text-base">
              Modernize hospitals with patient management and telehealth.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a
              href="#slide2"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❮
            </a>
            <a
              href="#slide4"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❯
            </a>
          </div>
        </div>

        {/* Slide 4 */}
        <div id="slide4" className="carousel-item relative w-full">
          <img
            src="software1.png"
            className="w-full object-cover"
            alt="E-commerce Platform"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold">
              E-commerce Platforms
            </h3>
            <p className="mt-2 text-sm md:text-base">
              Build scalable online stores with seamless user experiences.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a
              href="#slide3"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❮
            </a>
            <a
              href="#slide1"
              className="btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            >
              ❯
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
