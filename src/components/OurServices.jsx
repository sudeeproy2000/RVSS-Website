// export default function OurServicesDark() {
//   const services = [
//     {
//       title: "Digital Engineering",
//       img: "cctv.png",
//       desc: "Custom Development | Web | Mobile | Frontend | UI/UX | Quality Assurance",
//       link: "digital-engineering.html",
//     },
//     {
//       title: "AI/ML Development",
//       img: "cctv.png",
//       desc: "Chatbots | AI Assistants | Predictive Analysis | AI Product Development",
//       link: "#",
//     },
//     {
//       title: "Cloud & DevOps",
//       img: "cctv.png",
//       desc: "24x7 Managed Services | AWS | Azure | Cloud Migration",
//       link: "#",
//     },
//     {
//       title: "Data & Analytics",
//       img: "cctv.png",
//       desc: "Consulting | GA4 | Data Visualization | BI | Data Science",
//       link: "#",
//     },
//     {
//       title: "Content, CX & Commerce",
//       img: "cctv.png",
//       desc: "Custom CMS | AEM | Drupal | Commerce | Experience Design",
//       link: "#",
//     },
//     {
//       title: "Digital Outreach",
//       img: "cctv.png",
//       desc: "Content Creation | Social Media | SEO | Performance Marketing",
//       link: "#",
//     },
//   ];

//   return (
//     <section id="our-services" className="bg-gray-900 py-16 text-white">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h6 className="text-blue-400 uppercase tracking-wide font-semibold">
//             OUR SERVICES
//           </h6>
//           <h2 className="text-3xl md:text-4xl font-bold mt-2">
//             Strategically Tailored Digital Transformation Services
//           </h2>
//           <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
//             Delivering world-class, tailor-made digital solutions that cater to
//             the unique needs of our clientele.
//           </p>
//         </div>

//         {/* Cards grid */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {services.map((s, i) => (
//             <a
//               key={i}
//               href={s.link}
//               className="group block transform transition hover:-translate-y-1"
//             >
//               <div
//                 className="bg-gray-800 border border-gray-700 shadow-xl rounded-lg p-6 transition-all duration-300
//                   group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-700"
//                 aria-label={s.title}
//               >
//                 {/* icon/image */}
//                 <img
//                   src={s.img}
//                   alt={s.title}
//                   className="h-16 w-16 mx-auto mb-4"
//                 />

//                 {/* title */}
//                 <h4 className="text-lg font-semibold mb-2 group-hover:text-white">
//                   {s.title}
//                 </h4>

//                 {/* description */}
//                 <p className="text-gray-300 group-hover:text-gray-100 text-sm mb-4">
//                   {s.desc}
//                 </p>

//                 {/* View more badge */}
//                 <span
//                   className="inline-block mt-2 px-4 py-2 border border-blue-400 text-blue-400 rounded-md
//                              group-hover:bg-white group-hover:text-gray-900 transition"
//                   role="button"
//                 >
//                   View More
//                 </span>
//               </div>
//             </a>
//           ))}
//         </div>

//         {/* Bottom section */}
//         <div className="text-center mt-16">
//           <h6 className="text-blue-400 font-semibold">WHAT DRIVES US</h6>
//           <h2 className="text-3xl font-bold mt-2">
//             Nurturing Relationships Beyond Contract
//           </h2>
//           <p className="mt-4 text-gray-300 max-w-3xl mx-auto">
//             Infoneo is a fast-growing IT services company with more than a
//             decade of experience delivering creative and functional digital
//             products and services using cutting-edge technologies.
//           </p>

//           {/* Stats */}
//           <div className="mt-10 grid gap-6 sm:grid-cols-3">
//             <div className="bg-gray-800 shadow rounded-lg p-6 text-center">
//               <h4 className="text-3xl font-bold text-blue-400">1000+</h4>
//               <p className="text-gray-300 mt-1">Projects Engineered</p>
//             </div>
//             <div className="bg-gray-800 shadow rounded-lg p-6 text-center">
//               <h4 className="text-3xl font-bold text-blue-400">500+</h4>
//               <p className="text-gray-300 mt-1">Organisations Served</p>
//             </div>
//             <div className="bg-gray-800 shadow rounded-lg p-6 text-center">
//               <h4 className="text-3xl font-bold text-blue-400">200+</h4>
//               <p className="text-gray-300 mt-1">Dedicated Professionals</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function OurServicesDark() {
  const services = [
    {
      title: "Digital Engineering",
      img: "cctv.png",
      desc: "Custom Development | Web | Mobile | Frontend | UI/UX | Quality Assurance",
      link: "digital-engineering.html",
    },
    {
      title: "AI/ML Development",
      img: "cctv.png",
      desc: "Chatbots | AI Assistants | Predictive Analysis | AI Product Development",
      link: "#",
    },
    {
      title: "Cloud & DevOps",
      img: "cctv.png",
      desc: "24x7 Managed Services | AWS | Azure | Cloud Migration",
      link: "#",
    },
    {
      title: "Data & Analytics",
      img: "cctv.png",
      desc: "Consulting | GA4 | Data Visualization | BI | Data Science",
      link: "#",
    },
    {
      title: "Content, CX & Commerce",
      img: "cctv.png",
      desc: "Custom CMS | AEM | Drupal | Commerce | Experience Design",
      link: "#",
    },
    {
      title: "Digital Outreach",
      img: "cctv.png",
      desc: "Content Creation | Social Media | SEO | Performance Marketing",
      link: "#",
    },
  ];

  return (
    <section
      id="our-services"
      className="relative py-20 text-white bg-gradient-to-br from-gray-900 via-gray-800 to-black"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h6 className="text-cyan-400 uppercase tracking-wide font-semibold">
            Our Services
          </h6>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Strategically Tailored Digital Transformation Services
          </h2>
          <p className="mt-5 text-gray-300 max-w-2xl mx-auto">
            Delivering world-class, tailor-made digital solutions that cater to
            the unique needs of our clientele.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <a
              key={i}
              href={s.link}
              className="group block transform transition duration-300 hover:-translate-y-2"
            >
              <div
                className="bg-gray-800/80 border border-gray-700 shadow-lg rounded-xl p-8 
                           hover:bg-gradient-to-tr hover:from-blue-600 hover:to-purple-600 transition-all duration-500"
                aria-label={s.title}
              >
                {/* icon/image */}
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-16 w-16 mx-auto mb-5 grayscale group-hover:grayscale-0 transition"
                />

                {/* title */}
                <h4 className="text-lg font-semibold mb-3 group-hover:text-white">
                  {s.title}
                </h4>

                {/* description */}
                <p className="text-gray-400 group-hover:text-gray-100 text-sm mb-6">
                  {s.desc}
                </p>

                {/* View more badge */}
                <span
                  className="inline-block mt-2 px-5 py-2 border border-cyan-400 text-cyan-400 rounded-full
                             group-hover:bg-white group-hover:text-gray-900 transition font-medium text-sm"
                  role="button"
                >
                  View More
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom section */}
        <div className="text-center mt-20">
          <h6 className="text-cyan-400 font-semibold">What Drives Us</h6>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Nurturing Relationships Beyond Contracts
          </h2>
          <p className="mt-5 text-gray-300 max-w-3xl mx-auto">
            RVSS is a fast-growing IT services company with more than a decade
            of experience delivering creative and functional digital products
            and services using cutting-edge technologies.
          </p>

          {/* Stats */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="bg-gray-800/70 shadow rounded-xl p-6 text-center">
              <h4 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                1000+
              </h4>
              <p className="text-gray-300 mt-2">Projects Engineered</p>
            </div>
            <div className="bg-gray-800/70 shadow rounded-xl p-6 text-center">
              <h4 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                500+
              </h4>
              <p className="text-gray-300 mt-2">Organisations Served</p>
            </div>
            <div className="bg-gray-800/70 shadow rounded-xl p-6 text-center">
              <h4 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                200+
              </h4>
              <p className="text-gray-300 mt-2">Dedicated Professionals</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
