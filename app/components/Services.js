export default function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Custom, responsive, and SEO-friendly websites."
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      description: "Android and iOS applications with modern UI."
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful and user-friendly interface designs."
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Secure cloud hosting and infrastructure services."
    },
    {
      icon: "📊",
      title: "Digital Marketing",
      description: "SEO, social media marketing, and branding."
    },
    {
      icon: "🔒",
      title: "Cyber Security",
      description: "Protecting businesses with modern security solutions."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Services
        </h2>

        <p className="text-center text-gray-600 mt-4">
          We provide complete digital solutions to help businesses grow.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition duration-300"
            >
              <div className="text-5xl">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-5">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {service.description}
              </p>

              <button className="mt-6 bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800">
                Learn More
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}