import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const images = [
    "/scroll-images/1.jpg",
    "/scroll-images/2.jpg",
    "/scroll-images/3.jpg",
    "/scroll-images/4.jpg",
    "/scroll-images/5.jpg",
  ];
  const images1 = [
    "/scroll-images/6.jpg",
    "/scroll-images/7.jpg",
    "/scroll-images/8.jpg",
    "/scroll-images/9.jpg",
    "/scroll-images/10.jpg",
  ];

  const duplicated = [...images, ...images];
  const duplicated2 = [...images1, ...images1];

  const services = [
    "Wedding Photo Editing",
    "Pre-Wedding Photo Editing",
    "Birthday Photo Editing",
    "Engagement Photo Editing",
    "Maternity Photo Editing",
    "Corporate Photo Editing",
  ];

  const col1 = useRef<HTMLDivElement>(null);
  const col2 = useRef<HTMLDivElement>(null);

  const [h1, setH1] = useState(0);
  const [h2, setH2] = useState(0);

  useEffect(() => {
    if (col1.current) setH1(col1.current.scrollHeight / 2);
    if (col2.current) setH2(col2.current.scrollHeight / 2);
  }, []);

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex flex-col lg:flex-row">
      <div className="relative w-full lg:w-1/2 h-screen lg:h-screen overflow-hidden bg-black">
        <div className="absolute left-0 top-0 w-[48%] h-full overflow-hidden">
          <motion.div
            ref={col1}
            animate={{ y: [0, -h1] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="flex flex-col gap-4"
          >
            {duplicated.map((img, i) => (
              <img key={i} src={img} className="w-full h-auto object-cover" />
            ))}
          </motion.div>
        </div>

        <div className="absolute right-0 top-0 w-[48%] h-full overflow-hidden">
          <motion.div
            ref={col2}
            animate={{ y: [0, -h2] }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="flex flex-col gap-4"
          >
            {duplicated2.map((img, i) => (
              <img key={i} src={img} className="w-full h-auto object-cover" />
            ))}
          </motion.div>
        </div>

        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-black/90 to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/90 to-transparent z-10" />

        <div className="absolute bottom-4 left-0 right-0 z-20 text-center px-6">
          <p className="text-xl md:text-5xl font-bold text-white">
            Over 500+ Photographers Trust Us for
            <br />
            High-Quality Edits & Fast Delivery
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-16 gap-6 mt-8 lg:mt-6">
        <span className="uppercase tracking-[0.35em] text-blue-700 font-medium">
          Professional Photo Editing
        </span>

        <h1
          className=" font-black leading-tight
  text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl"
        >
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
            FastDesign
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">
          Photo Editing for Photographers & Businesses
        </h2>

        <p className="text-lg text-slate-700 leading-relaxed max-w-xl">
          We specialize in enhancing and editing photos for photographers and
          businesses, delivering high-quality, print-ready images that meet your
          unique needs.
        </p>

        <p className="text-lg font-semibold">
          Let’s work together and make something amazing! 🚀
        </p>

        <div className="overflow-hidden bg-gradient-to-r from-blue-50 to-purple-50 py-4 rounded-xl">
          <motion.div
            animate={{ x: [0, -services.length * 220] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {Array.from({ length: 3 }).map((_, i) =>
              services.map((s, j) => (
                <div
                  key={`${i}-${j}`}
                  className="bg-white px-6 py-3 rounded-xl shadow-md font-medium text-slate-700"
                >
                  {s}
                </div>
              ))
            )}
          </motion.div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold px-6 py-4 rounded-xl shadow-xl">
          🚀 Limited Time Offer: First order discount for new customers!
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="https://wa.me/918977569985"
            target="_blank"
            className="px-7 py-3 rounded-lg bg-[#0a8b7d] text-white font-semibold shadow-lg hover:bg-green-600 transition"
          >
            WhatsApp Enquiry
          </a>

          <a
            href="tel:+918977569985"
            className="px-7 py-3 rounded-lg border-2 border-slate-900 font-semibold"
          >
            Call: +91 8977569985
          </a>
        </div>
      </div>
    </section>
  );
}
