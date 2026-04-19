import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [sub, setSub] = useState(0);

  useEffect(() => {
    const roles = ["DEV MIKU", "FULLSTACK DEVELOPER"];
    if (sub === roles[i].length) {
      setTimeout(() => {
        setSub(0);
        setI((prev) => (prev + 1) % roles.length);
      }, 1200);
      return;
    }

    const t = setTimeout(() => {
      setText(roles[i].substring(0, sub + 1));
      setSub(sub + 1);
    }, 60);

    return () => clearTimeout(t);
  }, [sub, i]);

  return (
    <section
      className="relative min-h-screen bg-[#050505] text-white pt-32 pb-20 scroll-mt-24 overflow-hidden"
      id="home"
    >
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#0ff_1px,transparent_1px),linear-gradient(to_bottom,#f0f_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 pt-40 pb-20 relative">
        {/* MAIN CONTENT*/}
        <div className="max-w-3xl">
          {/* small label */}
          <p className="text-xs tracking-[0.3em] text-cyan-400 mb-6">
            // PORTFOLIO 2026
          </p>

          {/* BIG TYPOGRAPHY */}
          <h1 className="text-[60px] md:text-[90px] leading-[0.95] font-black">
            TURN
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              IDEAS INTO
            </span>
            <br />
            PROJECTS
          </h1>

          {/* typing line */}
          <div className="mt-6 text-lg text-pink-400 font-semibold h-6">
            {text}
            <span className="animate-pulse">_</span>
          </div>

          {/* description */}
          <p className="mt-6 text-gray-400 max-w-xl">
            I build bold, modern web experiences with a focus on design,
            performance, and real-world usability.
          </p>

          {/* buttons */}
          <div className="mt-10 flex gap-6">
            <button
              onClick={() => {
                const section = document.getElementById("projects");
                section?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              PROJECTS
            </button>

            <button className="px-8 py-3 border border-gray-700 hover:border-pink-500 hover:text-pink-400 transition">
              CONTACT
            </button>
          </div>

          {/* socials */}
          <div className="flex gap-6 mt-10 text-xl text-gray-500">
            <a href="https://github.com/priyabratasahu360-dot" target="_blank">
            <FaGithub className="hover:text-cyan-400 cursor-pointer" />
            </a>
            <a href="https://www.linkedin.com/in/priyabrat-sahu-2ab4b63aa/" target="_blank"></a>
            <FaLinkedin className="hover:text-pink-500 cursor-pointer" />
          </div>
        </div>
        <div className="absolute right-10 bottom-10 w-[280px] border border-cyan-500 p-5 bg-black/60 shadow-[0_0_20px_#0ff] hidden md:flex flex-col lg:flex">
          <p className="text-xs text-gray-500 mb-2">CURRENT STATUS</p>

          <h3 className="text-cyan-400 font-bold text-lg">
            BUILDING NOTESTACK
          </h3>

          <p className="text-gray-400 text-sm mt-2">
            React / Express / MongoDB
          </p>
          <p className="mt-4 text-green-500">Progress</p>
          <div className="mt-1 h-[2px] bg-gray-800">
            <div className="h-full w-[90%] bg-green-500"></div>
          </div>
        </div>
      </div>

      {/* SCANLINES */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px]"></div>
    </section>
  );
}
