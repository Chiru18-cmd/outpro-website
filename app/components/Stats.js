export default function Stats() {
  return (
    <section className="bg-blue-700 text-white py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-5xl font-bold">100+</h2>
          <p className="mt-2">Projects</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">50+</h2>
          <p className="mt-2">Clients</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">10+</h2>
          <p className="mt-2">Years Experience</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">24/7</h2>
          <p className="mt-2">Support</p>
        </div>

      </div>
    </section>
  );
}