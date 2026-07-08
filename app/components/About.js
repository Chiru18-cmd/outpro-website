export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          About Outpro India
        </h2>

        <p className="text-center text-gray-600 mt-6 max-w-3xl mx-auto">
          Outpro India is a technology-driven company committed to delivering
          innovative digital solutions. We specialize in web development,
          mobile applications, cloud solutions, UI/UX design, and digital
          transformation services that help businesses grow in the digital era.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          <div className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-blue-700">
              🎯 Mission
            </h3>

            <p className="mt-4 text-gray-600">
              Deliver reliable, innovative, and scalable digital solutions that
              empower businesses worldwide.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-blue-700">
              👁 Vision
            </h3>

            <p className="mt-4 text-gray-600">
              Become a trusted global technology partner known for quality,
              innovation, and customer satisfaction.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-blue-700">
              ⭐ Core Values
            </h3>

            <p className="mt-4 text-gray-600">
              Integrity, Innovation, Teamwork, Customer Success, and Continuous
              Improvement.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}