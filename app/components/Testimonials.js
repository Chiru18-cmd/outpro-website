export default function Testimonials() {
  const testimonials = [
    {
      name: "ABC Technologies",
      feedback:
        "Outpro India delivered our project on time with excellent quality and professionalism.",
    },
    {
      name: "XYZ Solutions",
      feedback:
        "Highly recommended for web development and cloud solutions.",
    },
    {
      name: "TechNova",
      feedback:
        "Professional team with outstanding support throughout the project.",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">
        Client Testimonials
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <p className="italic text-gray-600">
              "{item.feedback}"
            </p>

            <h3 className="mt-5 font-bold text-blue-900">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}