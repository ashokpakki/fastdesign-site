import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Works", href: "#works" },
    { name: "Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="bg-white/80 backdrop-blur-2xl border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-2 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/about/logo.jpg"
              alt="FastDesign Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="text-2xl font-black text-slate-900">
              FastDesign
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-700 font-medium hover:text-slate-900 transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="https://wa.me/918977569985"
              target="_blank"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-500 transition"
            >
              WhatsApp
            </a>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5"
          >
            <span className="w-6 h-[2px] bg-slate-900"></span>
            <span className="w-6 h-[2px] bg-slate-900"></span>
            <span className="w-6 h-[2px] bg-slate-900"></span>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="md:hidden overflow-hidden bg-white border-t border-slate-200"
            >
              <div className="px-6 py-6 flex flex-col gap-6">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium text-slate-800"
                  >
                    {link.name}
                  </a>
                ))}

                <a
                  href="https://wa.me/918977569985"
                  target="_blank"
                  className="mt-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold text-center"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
