import { Mail, CreditCard, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactUs() {
  return (
    <section id="contact" className="scroll-mt-20 w-full bg-blue-50 py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="max-w-3xl mb-10">
          <motion.h2
            className=" font-black leading-tight
  text-4xl md:text-5xl lg:text-5xl xl:text-6xl mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
          >
            Contact Us
          </motion.h2>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
            Chat to our friendly team
          </h2>
          <p className="text-lg text-slate-600">
            We’d love to hear from you. Reach out via email or phone, and find
            our payment details below.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* LEFT – CARDS */}
          <div className="grid grid-cols-1 gap-6">
            {/* EMAIL */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-start gap-4">
                <Mail className="text-blue-600 w-6 h-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-1">Email</h3>
                  <p className="text-slate-600 mb-2">
                    Our friendly team is here to help.
                  </p>
                  <p className="font-semibold text-slate-900">
                    fastdesignindia@gmail.com
                  </p>
                </div>
              </div>
            </div>

            {/* PAYMENT */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-start gap-4">
                <CreditCard className="text-purple-600 w-6 h-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Payment Options</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    <strong>Account Holder:</strong> Rambabu Karnaina
                    <br />
                    <strong>Account Number:</strong> 38196135125
                    <br />
                    <strong>IFSC Code:</strong> SBIN0021241
                    <br />
                    <strong>PhonePe / GPay:</strong> 9182917184
                  </p>
                </div>
              </div>
            </div>

            {/* OFFICE */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-start gap-4">
                <MapPin className="text-orange-600 w-6 h-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-1">Office</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Rajam RTC complex backside,
                    <br />
                    near Narayana school,
                    <br />
                    Andhra Pradesh, Vizianagaram Dist,
                    <br />
                    PIN: 532127
                  </p>
                </div>
              </div>
            </div>

            {/* PHONE */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-start gap-4">
                <Phone className="text-green-600 w-6 h-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-1">Phone</h3>
                  <p className="text-slate-600 mb-2 text-sm">
                    Mon–Fri from 8am to 5pm
                  </p>
                  <p className="font-semibold text-slate-900">89775 69985</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT – UPI IMAGE */}
          <div className="w-full h-full">
            <div className="h-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="/about/upi.jpg"
                alt="UPI QR Code"
                className="w-full h-full object-contain bg-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
