import { motion } from "framer-motion";

export default function Team() {
  const team = [
    { name: "Jaimin", img: "/team/1.jpg" },
    { name: "Sanjana", img: "/team/2.jpg" },
    { name: "David", img: "/team/3.jpg" },
    { name: "Surya", img: "/team/4.jpg" },
    { name: "Saraswati", img: "/team/5.jpg" },
    { name: "Hari", img: "/team/6.jpg" },
    { name: "Indu", img: "/team/7.jpg" },
    { name: "Mahesh", img: "/team/8.jpg" },
    { name: "Sravani", img: "/team/9.jpg" },
    { name: "Prameela", img: "/team/10.jpg" },
    { name: "Vamshi Krishna", img: "/team/11.jpg" },
  ];

  return (
    <section id="team" className="w-full bg-emerald-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className=" font-black leading-tight
  text-4xl md:text-5xl lg:text-5xl xl:text-6xl mb-10 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
          >
            Our Team
          </motion.h2>
          <p className="text-slate-800 text-2xl lg:text-2xl">
            Our talented team is dedicated to delivering high-quality services
            with precision and creativity.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {team.map((member, i) => (
            <motion.div key={i} whileHover={{ y: -6 }} className="text-center">
              <div className="aspect-square w-full overflow-hidden rounded-2xl shadow-lg bg-slate-100">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="mt-4 font-semibold text-slate-900">{member.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
