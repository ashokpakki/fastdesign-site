import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="w-full bg-white py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="w-full bg-blue-50 rounded-2xl">
            <motion.h2
              className=" font-black leading-tight
  text-4xl md:text-5xl lg:text-5xl xl:text-6xl mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
            >
              About Us
            </motion.h2>
          </div>
          <h2 className="mt-4 text-4xl md:text-6xl font-black">
            Professional Photo Editing
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Trusted by 500+ Photographers
            </span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-black">
              Hi,{" "}
              <span className="text-3xlfont-bold text-purple-600">
                I’m Pardhu
              </span>{" "}
              — CEO of FastDesign
            </h3>

            <p className="text-lg text-slate-600 leading-relaxed">
              Passionate about creating beautiful designs, I founded FastDesign
              to help photographers and businesses bring their ideas to life.
              With a dedicated team and a focus on on-time delivery, data
              security, and creativity, we deliver high-quality albums and
              digital designs that exceed expectations.
            </p>

            <p className="text-lg text-slate-600 leading-relaxed">
              FastDesign is a premium photo editing studio helping photographers
              and creative teams deliver consistent, print-ready images without
              stress.
            </p>

            <ul className="space-y-4 text-lg">
              {[
                "On-time Delivery 📅",
                "Competitive Pricing 💰",
                "Global Availability 🌎",
                "Beautiful Family Portraits",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/about/ceo.jpg"
                alt="Founder"
                className="w-full h-[420px] object-cover"
              />
            </div>

            {/* Floating stats */}
            <div className="absolute -bottom-10 -left-10 bg-white rounded-2xl shadow-xl px-6 py-5">
              <motion.h2
                className=" font-black leading-tight
  text-3xl md:text-3xl lg:text-3xl xl:text-3xl mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
              >
                Graphic Designer
              </motion.h2>
              <p className="text-slate-500 text-sm">
                with 10+ Years Experience
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
