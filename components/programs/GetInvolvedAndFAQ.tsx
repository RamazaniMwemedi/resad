export default function GetInvolvedAndFAQ() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-700 via-blue-800 to-gray-900">
      <div className="container mx-auto px-6">
        <div className="relative bg-white/10 backdrop-blur-md rounded-2xl px-8 py-16 text-center text-white shadow-xl">
          <h2 className="text-4xl font-extrabold mb-4">Get Involved</h2>
          <p className="mb-10 max-w-2xl mx-auto text-lg text-gray-200">
            Join us in building opportunities in Dadaab – through partnerships,
            volunteering, or donations you can help drive lasting change.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="#"
              className="px-6 py-3 rounded-full bg-white text-blue-700 font-semibold shadow hover:bg-gray-100 transition"
            >
              Partner with Us
            </a>
            <a
              href="#"
              className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-blue-700 transition"
            >
              Volunteer
            </a>
            <a
              href="https://donate.example.com"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-yellow-500 text-white font-semibold shadow hover:bg-yellow-600 transition"
            >
              Donate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
