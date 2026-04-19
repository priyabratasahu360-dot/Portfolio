import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb } from "react-icons/si";

export default function Projects() {
  const projects = [
    {
      title: "Chatapp",
      desc: "Modern fullstack chatapp with real-time messaging using Socket.io.",
      tech: ["react", "tailwind", "node", "mongo"],
      github: "https://github.com/priyabratasahu360-dot/Chat-App",
      live: "https://chatapp-mqlx.onrender.com",
    },
    {
      title: "Streamhub",
      desc: "A modern video calling application.",
      tech: ["react", "node", "mongo", "tailwind"],
      github: "https://github.com/priyabratasahu360-dot/StreamHub",
      live: "https://streamhub-smgz.onrender.com",
    },
    {
      title: "NoteStack",
      desc: "Fullstack note sharing app with auth and tagging.",
      tech: ["react", "tailwind", "node", "mongo"],
      github: "https://github.com/priyabratasahu360-dot/NoteStack",
      live: "https://notestack-53pa.onrender.com",
    },
  ];

  const techIcons = {
    react: <FaReact className="text-cyan-400" />,
    tailwind: <SiTailwindcss className="text-sky-400" />,
    node: <FaNodeJs className="text-green-500" />,
    mongo: <SiMongodb className="text-green-400" />,
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-[#050505] text-white pt-32 pb-20 scroll-mt-24 overflow-hidden"
    >
      {/* GRID BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#0ff_1px,transparent_1px),linear-gradient(to_bottom,#f0f_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      {/* SIDE LABEL */}
      <div className="hidden lg:block absolute -left-10 top-1/2 -translate-y-1/2 -rotate-90 text-[100px] font-black text-gray-900 tracking-widest">
        PROJECTS
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* HEADER */}
        <div className="mb-16 max-w-2xl">
          <p className="text-xs tracking-[0.3em] text-cyan-400 mb-4">
            // PROJECTS
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            SELECTED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              WORK
            </span>
          </h2>

          <p className="mt-6 text-gray-400">
            A collection of projects focused on performance, design, and real-world functionality.
          </p>
        </div>

        {/* FEATURED PROJECT */}
        <div className="relative border border-cyan-500 p-8 mb-16 bg-black/70 shadow-[0_0_20px_#0ff] hover:shadow-[0_0_40px_#0ff] transition group">

          <p className="text-xs text-gray-500">FEATURED PROJECT</p>

          <h3 className="text-3xl font-bold text-cyan-400 mt-3">
            ChatApp
          </h3>

          <p className="text-gray-400 mt-4 max-w-2xl">
            A modern chatapp powered by socket.io for real time communication and scalable backend architecture.
          </p>

          {/* TECH ICONS */}
          <div className="flex gap-5 mt-5 text-xl">
            <FaReact className="text-cyan-400" />
            <SiTailwindcss className="text-sky-400" />
            <FaNodeJs className="text-green-500" />
            <SiMongodb className="text-green-400" />
          </div>

          {/* ACTIONS */}
          <div className="flex gap-6 mt-6 text-lg">
            <a href="https://github.com/priyabratasahu360-dot/Chat-App" target="_blank">
              <FaGithub className="cursor-pointer hover:text-white transition" />
            </a>

            <a href="https://chatapp-mqlx.onrender.com" target="_blank">
              <FaExternalLinkAlt className="cursor-pointer hover:text-cyan-400 transition" />
            </a>
          </div>

          {/* HOVER GLOW */}
          <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-cyan-500/10"></div>
        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((p, i) => (
            <div
              key={i}
              className="relative group border border-gray-800 bg-black p-6 transition duration-300 
              hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_25px_#0ff]"
            >
              {/* GRADIENT OVERLAY */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-cyan-500/10 to-pink-500/10"></div>

              {/* TITLE */}
              <h3 className="text-xl font-bold group-hover:text-cyan-400 transition">
                {p.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                {p.desc}
              </p>

              {/* TECH ICONS */}
              <div className="flex gap-4 mt-5 text-lg">
                {p.tech.map((t, idx) => (
                  <div
                    key={idx}
                    className="opacity-70 group-hover:opacity-100 transition transform group-hover:scale-110"
                  >
                    {techIcons[t]}
                  </div>
                ))}
              </div>

              {/* ACTIONS */}
              <div className="flex gap-6 mt-6 text-sm">
                <a href={p.github} target="_blank">
                  <FaGithub className="cursor-pointer hover:text-white transition" />
                </a>

                <a href={p.live} target="_blank">
                  <FaExternalLinkAlt className="cursor-pointer hover:text-cyan-400 transition" />
                </a>
              </div>

              {/* CORNER ACCENT */}
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-cyan-400 opacity-40 group-hover:opacity-100"></div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}