import { motion } from "framer-motion";

export default function Works() {
  // Just keep adding images here, layout auto-expands
  const works = [
    "/works/1.jpg",
    "/works/2.jpg",
    "/works/3.jpg",
    "/works/4.jpg",
    "/works/5.jpg",
    "/works/6.jpg",
    "/works/7.jpg",
    "/works/8.jpg",
    "/works/9.jpg",
    "/works/10.jpg",
    "/works/11.jpg",
    "/works/12.jpg",
    "/works/13.jpg",
    "/works/14.jpg",
    "/works/15.jpg",
    "/works/16.jpg",
  ];

  return (
    <section id="works" className="w-full bg-slate-950 text-white py-24">
      <div className="w-full px-6 sm:px-10 lg:px-20 xl:px-32">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className=" font-black leading-tight
  text-4xl md:text-5xl lg:text-5xl xl:text-6xl mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
          >
            Our Works
          </motion.h2>

          <p className="text-slate-300 text-lg leading-relaxed">
            With 10 years of expertise, our talented team is dedicated to
            delivering top-notch designs. Take a look at some of our most recent
            projects.
          </p>
        </div>

        {/* GALLERY GRID */}
        <div className="px-6">
          <div
            className="
            columns-1
            sm:columns-2
            lg:columns-3
            xl:columns-4
            gap-10
          "
          >
            {works.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="mb-8 break-inside-avoid"
              >
                <img
                  src={img}
                  alt={`Work ${i + 1}`}
                  className="w-full h-auto rounded-xl"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
        {/* CTA */}
        <div className="text-center mt-20">
          <a
            href="https://drive.google.com/drive/folders/1jHnxrtmDKLseCwC5rBNNJ0U9qYWDaz9-?usp=drive_link"
            className="inline-block px-10 py-4 rounded-xl
              bg-white text-slate-900 font-bold
              hover:bg-slate-200 transition"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
