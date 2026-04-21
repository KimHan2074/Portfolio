import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const nav = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Header() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => {
      nav.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/60 backdrop-blur-xl border-b border-slate-200/50"
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">

        <div className="font-semibold">Hannie</div>

        <nav className="hidden md:flex gap-8 text-sm">
          {nav.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`relative transition ${
                active === item ? "text-slate-900" : "text-slate-500"
              }`}
            >
              {item}

              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all ${
                  active === item ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
        </nav>

      </div>
    </motion.header>
  );
}