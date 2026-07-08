export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mt-4">
          We'd love to hear from you. Get in touch with our team.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">

          {/* Contact Information */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            <p className="mb-4">
              📍 <strong>Address:</strong><br />
              Outpro India, Bengaluru, Karnataka
            </p>

            <p className="mb-4">
              📞 <strong>Phone:</strong><br />
              +91 98765 43210
            </p>

            <p className="mb-4">
              📧 <strong>Email:</strong><br />
              info@outproindia.com
            </p>

            <p>
              🕒 <strong>Working Hours:</strong><br />
              Monday – Friday, 9:00 AM – 6:00 PM
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-lg p-3"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border rounded-lg p-3"
              ></textarea>

              <button
                className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}