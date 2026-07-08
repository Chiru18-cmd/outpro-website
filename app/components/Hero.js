export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      <div className="bg-black/60 p-10 rounded-lg text-center text-white">
        <h1 className="text-5xl font-bold">
          Welcome to Outpro India
        </h1>

        <p className="mt-6 text-lg">
          We build modern, scalable, and high-performance digital solutions.
        </p>

        <button className="mt-8 bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
          Contact Us
        </button>
      </div>
    </section>
  );
}