export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Company */}
        <div>
          <h2 className="text-2xl font-bold">Outpro India</h2>
          <p className="mt-4 text-gray-300">
            Delivering innovative digital solutions through web development,
            mobile applications, cloud services, and business transformation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold">Quick Links</h2>

          <ul className="mt-4 space-y-2">
            <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300">About</a></li>
            <li><a href="#services" className="hover:text-yellow-300">Services</a></li>
            <li><a href="#portfolio" className="hover:text-yellow-300">Portfolio</a></li>
            <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold">Contact</h2>

          <p className="mt-4">📍 Bengaluru, Karnataka</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 info@outproindia.com</p>
        </div>

      </div>

      <hr className="my-8 border-blue-700" />

      <p className="text-center text-gray-300">
        © 2026 Outpro India. All Rights Reserved.
      </p>
    </footer>
  );
}