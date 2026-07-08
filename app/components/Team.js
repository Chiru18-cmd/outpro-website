export default function Team() {
  const team = [
    {
      name: "Rahul Sharma",
      role: "Chief Executive Officer",
    },
    {
      name: "Priya Verma",
      role: "Project Manager",
    },
    {
      name: "Amit Kumar",
      role: "Lead Developer",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Leadership Team
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Meet the experienced professionals driving innovation at Outpro India.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition"
            >
              <div className="w-28 h-28 mx-auto rounded-full bg-blue-200 flex items-center justify-center text-5xl">
                👤
              </div>

              <h3 className="mt-6 text-2xl font-semibold">
                {member.name}
              </h3>

              <p className="text-gray-600 mt-2">
                {member.role}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}