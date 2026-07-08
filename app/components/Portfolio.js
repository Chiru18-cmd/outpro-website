export default function Portfolio() {
  const projects = [
    {
      icon: "💼",
      title: "Corporate Website",
      description: "Designed and developed a responsive corporate website for business branding."
    },
    {
      icon: "📱",
      title: "Mobile Application",
      description: "Built a cross-platform mobile application with a modern user interface."
    },
    {
      icon: "📊",
      title: "Business Dashboard",
      description: "Created an analytics dashboard for monitoring business performance."
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Portfolio
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Explore some of our recent projects and digital solutions.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition"
            >
              <div className="text-6xl mb-6">
                {project.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {project.title}
              </h3>

              <p className="text-gray-600 mt-4">
                {project.description}
              </p>

              <button className="mt-6 bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800">
                View Project
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}