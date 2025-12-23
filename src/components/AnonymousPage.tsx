import { motion } from "framer-motion";

export default function AnonymousPage() {
  const logos = [
    "/partner-images/annams.jpg",
    "/partner-images/CHIRU IMAGES RAJAM.jpg",
    "/partner-images/DILLE DIGITAL NJD.jpg",
    "/partner-images/GANDHI DIGI SKLM.jpg",
    "/partner-images/KALYANI DIGITAL SKLM.jpg",
    "/partner-images/S PHOTOGRAPHY RAJAM.jpg",
  ];

  return (
    <div className="w-full bg-white">
      <section className="max-w-7xl mx-auto px-6 py-24 text-center bg-yellow-50">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">
          Trusted by Photographers for Professional Photo Editing and Design
          Solution
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:justify-between gap-6 items-center">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="Partner Studio"
              className="mx-auto h-12 object-contain transition"
            />
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-blue-50 border border-blue-100 rounded-2xl p-8 shadow-lg text-left"
            >
              <h3 className="text-xl font-bold mb-4">
                📁 Organize Your Images
              </h3>
              <ul className="text-slate-700 space-y-2">
                <li>• Create a folder for Important Photos (Imp Photos)</li>
                <li>• Create another folder for Half Sheets</li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-purple-50 border border-purple-100 rounded-2xl p-8 shadow-lg text-left"
            >
              <h3 className="text-xl font-bold mb-4">📧 Send Your Images</h3>
              <ul className="text-slate-700 space-y-2">
                <li>• Share folders via email</li>
                <li>• fastdesignindia@gmail.com</li>
                <li>• Or send via WhatsApp</li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-orange-50 border border-orange-100 rounded-2xl p-8 shadow-lg text-left"
            >
              <h3 className="text-xl font-bold mb-4">💰 Advance Payment</h3>
              <p className="text-slate-700">
                Pay a minimum of <strong>60% advance</strong> to secure your
                order.
              </p>
            </motion.div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <a
              href="https://wa.me/918977569985"
              target="_blank"
              className="px-8 py-4 bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:bg-green-700 transition"
            >
              Quick WhatsApp Enquiry
            </a>

            <p className="text-slate-700 font-medium">
              Booking & Queries: <span className="font-bold">8977569985</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
