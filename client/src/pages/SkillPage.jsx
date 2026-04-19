import { useState } from "react";
import {
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiJavascript,
  SiDotnet,
  SiMysql,
  SiReactquery,
} from "react-icons/si";
import { MdOutlineDesignServices, MdOutlineStorage } from "react-icons/md";

export default function Skills() {
  const [skills] = useState([
    {
      name: "React",
      icon: FaReact,
      color: "text-cyan-400",
      desc: "Component-based UI library for building fast and scalable frontends.",
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
      color: "text-sky-400",
      desc: "Utility-first styling system for rapid and consistent UI development.",
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
      color: "text-yellow-400",
      desc: "Core programming language of the web powering frontend and backend logic.",
    },
    {
      name: "Node.js",
      icon: FaNodeJs,
      color: "text-green-500",
      desc: "Server-side runtime for building scalable and high-performance APIs.",
    },
    {
      name: ".NET",
      icon: SiDotnet,
      color: "text-purple-400",
      desc: "Enterprise-grade backend framework for secure and scalable applications.",
    },
    {
      name: "MongoDB",
      icon: SiMongodb,
      color: "text-green-400",
      desc: "NoSQL database designed for flexible, scalable data storage.",
    },
    {
      name: "MySQL",
      icon: SiMysql,
      color: "text-blue-400",
      desc: "Relational database used for structured data and reliable queries.",
    },
    {
      name: "TanStack Query",
      icon: SiReactquery,
      color: "text-red-400",
      desc: "Powerful data-fetching and caching library for React applications.",
    },
    {
      name: "Zustand",
      icon: MdOutlineStorage,
      color: "text-orange-400",
      desc: "Lightweight state management for scalable React applications.",
    },
  ]);

  return (
    <section className="relative min-h-screen bg-[#050505] text-white pt-32 pb-20 scroll-mt-24 overflow-hidden" id="skills">

      {/*  BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#0ff_1px,transparent_1px),linear-gradient(to_bottom,#f0f_1px,transparent_1px)] bg-[size:80px_80px]" />
      {/* SIDE LABEL */}
      <div className="hidden lg:block absolute left-15 top-1/2 -translate-y-1/2 -rotate-90 text-[100px] font-black text-gray-900 tracking-widest">
        SKILLS
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="mb-16 max-w-2xl">
          <p className="text-xs tracking-[0.3em] text-cyan-400 mb-4">
            // SKILLS
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            TECH <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              STACK
            </span>
          </h2>

          <p className="mt-6 text-gray-400">
            These are the technologies used by me to design, build and scale fullstack applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {skills.map((s, i) => {
            const Icon = s.icon;

            return (
              <div
                key={i}
                className="relative group bg-black/60 border border-gray-800 p-6 rounded-xl backdrop-blur-md
                hover:border-cyan-400 hover:shadow-[0_0_25px_#0ff] hover:scale-105 transform transition duration-300"
              >

                <div className="absolute left-0 top-0 h-full w-[2px] bg-cyan-500 opacity-40 group-hover:opacity-100" />

                <div className="flex items-center gap-3">
                  <Icon className={`text-3xl ${s.color} drop-shadow-[0_0_10px_#0ff]`} />
                  <h3 className="text-lg font-bold group-hover:text-cyan-400 transition">
                    {s.name}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                  {s.desc}
                </p>

                <div className="mt-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
