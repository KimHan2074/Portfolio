import Header from "./Header";
import { CursorGlow } from "./CursorGlow";
import ScrollProgress from "./ScrollProgress";
import { motion } from "framer-motion";
import avatar from "@/assets/Image.jpg";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useEffect, useState } from "react";

const skills = [
  {
    title: "Frontend",
    items: ["React.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Next.js"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "PHP", "Laravel"],
  },
  {
    title: "Database",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Deploy",
    items: ["Vercel", "Netlify", "Railway", "Render"],
  },
];

export default function App() {
  const roles = ["Frontend Developer Intern"];
  const [text, setText] = useState("");

  useEffect(() => {
    let currentText = roles[0];
    let i = 0;

    const interval = setInterval(() => {
      setText(currentText.slice(0, i + 1));
      i++;

      if (i === currentText.length) {
        clearInterval(interval);
      }
    }, 120); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-900 relative overflow-hidden">
      <ScrollProgress />
      <CursorGlow />
      <Header />

      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#f8fafc]">
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px]
          bg-blue-300/20 blur-[160px] rounded-full" />

        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px]
          bg-indigo-300/20 blur-[180px] rounded-full" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/80" />

        <div className="absolute inset-0 opacity-[0.03]
          [background-image:linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)]
          bg-[size:60px_60px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <motion.section
          id="About"
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center pt-32 pb-2 max-w-3xl mx-auto"
        >
          <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border border-white/10 shadow-md">
            <img src={avatar} className="w-full h-full object-cover" />
          </div>

          <h1 className="
              text-5xl font-semibold mt-6
              bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400
              bg-clip-text text-transparent
              flex items-center justify-center gap-3 leading-none mb-0
            ">
              <span>Hi, I’m Kim Hân</span>
          </h1>
          <div className="text-2xl text-slate-500 font-medium tracking-wide mt-2 h-[32px]">
            {text}
            <span className="animate-pulse">|</span>
          </div>

          <div className="mt-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
            <div className="text-slate-500 leading-relaxed text-sm">
              I am a final-year Information Technology student at Passerelles Numériques Vietnam, 
              specializing in frontend development with React and TypeScript. I have experience 
              building modern web applications and working with backend technologies like Node.js 
              and Laravel, with a strong focus on creating clean, scalable, and user-friendly interfaces.
            </div>

            <div className="mt-4 text-sm text-slate-400 italic">
              “Great frontend is not just about how it looks, but how it feels and performs.”
            </div>
          </div>
        </motion.section>

        <motion.section
          id="Skills"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14"
        >
          <h2 className="text-2xl font-semibold mb-14 text-center text-white">
            Skills
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((group) => (
              <div
                key={group.title}
                className="
                  p-5 rounded-2xl
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  shadow-lg hover:shadow-blue-500/20
                "
              >
                <h3 className="text-sm font-semibold text-slate-600 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="
                        text-xs px-3 py-1 rounded-full
                        bg-white/5 border border-gray-300
                        text-slate-600
                        hover:border-blue-400 hover:text-blue-400
                        transition
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="Projects"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <h2 className="text-2xl font-semibold mb-16 text-center text-white">
            Selected Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <motion.div
              whileHover={{ y: -6 }}
              className="
              relative p-6 rounded-2xl
              bg-white/5
              border border-slate-200
              shadow-md
              hover:shadow-xl
              transition
            "
            >
              <div className="absolute -top-3 left-4 px-3 py-1 text-xs rounded-full bg-blue-600 text-white">
                Featured
              </div>

              <h3 className="text-slate-900 text-lg font-semibold">
                TechStore E-commerce System
              </h3>

              <p className="text-sm text-blue-600 mt-1 font-medium">
                Software Engineer Intern • IT Dragons
              </p>

              <p className="text-xs text-slate-500 mt-1">
                ReactJS • Laravel • MySQL
              </p>

              <div className="text-slate-700 text-sm mt-3 leading-relaxed">
                Developed a full-stack e-commerce platform with authentication,
                product management, and order processing features.
              </div>

              <ul className="text-sm text-slate-600 mt-3 space-y-2 ml-12">
                {[
                  "Google OAuth authentication",
                  "Product, cart & admin APIs",
                  "Email automation with PDF invoices",
                  "Deployed on Vercel, Railway, Render",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className="
                relative p-6 rounded-2xl
                bg-white/5
                border border-slate-200
                shadow-md
                hover:shadow-xl
                transition
              "
            >
              <h3 className="text-slate-900 text-lg font-semibold">
                English Kids Adventure
              </h3>

              <p className="text-sm text-purple-600 mt-1 font-medium">
                Frontend Developer Trainee • Enosta Training
              </p>

              <p className="text-xs text-slate-500 mt-1">
                ReactJS • TypeScript • TailwindCSS
              </p>

              <div className="text-slate-700 text-sm mt-3 leading-relaxed">
                Built an interactive English learning platform for children, focusing on 
                engaging UI, gamified learning experience, and performance optimization.
              </div>

              <ul className="text-sm text-slate-600 mt-3 space-y-2 ml-12">
                {[
                  "Designed topic-based video learning interface",
                  "Implemented unlock progression system",
                  "Built leaderboard with API integration",
                  "Optimized UI for smooth user experience",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="md:col-span-2 flex justify-center">
              <div className="w-full md:w-[60%]">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="
                    relative p-6 rounded-2xl
                    bg-white/5
                    border border-slate-200
                    shadow-md
                    hover:shadow-xl
                    transition
                  "
                >
                  <h3 className="text-slate-900 text-lg font-semibold">
                    EduGrow Learning Platform
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    ReactJS • Laravel • MySQL
                  </p>

                  <div className="text-slate-700 text-sm mt-3 leading-relaxed">
                    Developed a learning management platform that helps users track study 
                    progress, manage personal goals, and improve productivity through structured workflows.
                  </div>

                  <ul className="text-sm text-slate-600 mt-3 space-y-2 ml-12">
                    {[
                      "Built learning journal and weekly goal features",
                      "Developed RESTful APIs for progress tracking",
                      "Integrated Cloudinary for image upload",
                      "Created admin dashboard for analytics",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="Experience"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-18"
        >
          <h2 className="text-2xl font-semibold mb-14 text-center text-slate-900">
            Experience
          </h2>

          <div className="relative max-w-3xl mx-auto mt-6">
            <div className="absolute left-3 top-0 w-[2px] h-full bg-slate-200"></div>
            <div className="relative pl-10 mb-8">

              {/* DOT */}
              <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-purple-100 border border-purple-400 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              </div>

              {/* CARD */}
              <div className="
                p-5 rounded-2xl
                bg-white
                border border-slate-200
                shadow-sm hover:shadow-md
                transition
              ">
                {/* HEADER */}
                <h3 className="text-slate-900 font-semibold">
                  Frontend Developer Trainee
                </h3>

                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-purple-600">
                    Enosta Training
                  </p>
                  <p className="text-xs text-slate-500">
                    December 2025 – January 2026
                  </p>
                </div>

                {/* DESC */}
                <p className="text-slate-700 text-sm mt-3 leading-relaxed text-left">
                  Developed an interactive learning platform for children with
                  engaging UI and gamified learning experience.
                </p>

                {/* LIST */}
                <ul className="text-sm text-slate-600 mt-3 space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Worked closely with backend team to design and integrate scalable APIs
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Participated in code reviews and followed clean architecture practices
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Improved system reliability by debugging and optimizing existing features
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Collaborated in Agile workflow with daily standups and sprint planning
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative pl-10">

              {/* DOT */}
              <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-blue-100 border border-blue-400 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              </div>

              {/* CARD */}
              <div className="
                p-5 rounded-2xl
                bg-white
                border border-slate-200
                shadow-sm hover:shadow-md
                transition
              ">
                {/* HEADER */}
                <h3 className="text-slate-900 font-semibold">
                  Software Engineer Intern
                </h3>

                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-blue-600">
                    IT Dragons
                  </p>
                  <p className="text-xs text-slate-500">
                    July 2025 – August 2025
                  </p>
                </div>

                {/* DESC */}
                <p className="text-slate-700 text-sm mt-3 leading-relaxed text-left">
                  Worked on a full-stack e-commerce system, focusing on backend APIs,
                  authentication, and system integration.
                </p>

                {/* LIST */}
                <ul className="text-sm text-slate-600 mt-3 space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Designed and developed RESTful APIs for core e-commerce features
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Implemented authentication and authorization workflows for secure user access
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Integrated backend services with frontend to ensure smooth data flow
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Participated in deploying applications to cloud platforms and managing production environments
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Maintained code quality through debugging, testing, and performance optimization
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.footer
          id="Contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16 pb-10 text-xs text-slate-500 space-y-5"
        >
          <div className="space-y-2">
            <p className="text-slate-600 text-sm">
              “Success is not final, failure is not fatal: it is the courage to continue that counts.”
            </p>

            <p className="text-slate-400">
              — Winston Churchill —
            </p>
          </div>

          <div className="flex justify-center gap-5 pt-2">
            <a
              href="mailto:han.ngo26@student.passerellesnumeriques.org"
              className="p-3 rounded-xl border bg-white hover:scale-110 transition shadow-sm"
            >
              <FaEnvelope size={18} />
            </a>

            <a
              href="https://github.com/KimHan2074"
              target="_blank"
              className="p-3 rounded-xl border bg-white hover:scale-110 transition shadow-sm"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="http://www.linkedin.com/in/ngothikimhan-11282a34a"
              target="_blank"
              className="p-3 rounded-xl border bg-white hover:scale-110 transition shadow-sm"
            >
              <FaLinkedin size={18} />
            </a>
          </div>

          <p className="pt-3 text-slate-400">
            © 2026 Ngô Thị Kim Hân — Built with passion & precision.
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
