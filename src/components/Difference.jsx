export default function Difference() {
  return (
    <section className="bg-gray-900 py-20 flex justify-center">
      <div className="w-[70%] text-white">
        {/* Heading + Subheading */}
        <div className="text-center mb-12">
          <h6 className="text-blue-400 uppercase tracking-widest font-semibold">
            The Difference
          </h6>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Experience the transformation
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Normal Classroom vs Digital Classroom — from traditional teaching to
            engaging, interactive, and technology-driven classrooms.
          </p>
        </div>

        {/* DaisyUI diff component */}
        <figure className="diff aspect-16/9" tabIndex={0}>
          <div className="diff-item-1" role="img" tabIndex={0}>
            <img alt="daisy" src="classroom1.jpg" />
          </div>
          <div className="diff-item-2" role="img">
            <img alt="daisy" src="classroom2.jpg" />
          </div>
          <div className="diff-resizer"></div>
        </figure>

        {/* Action button */}
        <div className="mt-10 text-center">
          <button className="btn btn-primary px-8 py-3 rounded-md text-lg font-semibold shadow-md hover:scale-105 transition">
            Explore Digital Solutions
          </button>
        </div>
      </div>
    </section>
  );
}
