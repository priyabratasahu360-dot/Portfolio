export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen bg-[#050505] text-white pt-32 pb-20 scroll-mt-24 overflow-hidden"
    >
      {/* GRID BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#0ff_1px,transparent_1px),linear-gradient(to_bottom,#f0f_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      {/* SIDE LABEL */}
      <div className="hidden lg:block absolute left-10 top-1/2 -translate-y-1/2 -rotate-90 text-[100px] font-black text-gray-900 tracking-widest">
        ABOUT
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-start relative">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-xs tracking-[0.3em] text-cyan-400 mb-6">
            // WHO I AM
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            NOT JUST A <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              DEVELOPER
            </span>
          </h2>

          <p className="mt-8 text-gray-400 max-w-lg leading-relaxed">
            I focus on building modern, high-performance web applications with
            clean UI and scalable backend systems. My approach combines design,
            performance, and real-world usability.
          </p>

          <p className="mt-4 text-gray-500 max-w-lg leading-relaxed">
            I enjoy solving complex problems, designing smooth user experiences,
            and turning ideas into real, production-ready applications.
          </p>

          {/* STATS */}
          <div className="mt-10 grid grid-cols-2 gap-6 max-w-xl">
            <div className="border border-gray-800 p-4">
              <p className="text-gray-500 text-xs">PROJECTS</p>
              <p className="text-2xl font-bold text-white">3+</p>
            </div>

            <div className="border border-gray-800 p-4">
              <p className="text-gray-500 text-xs">EXPERIENCE</p>
              <p className="text-2xl font-bold text-white">FRESHER</p>
            </div>

            <div className="border border-gray-800 p-4">
              <p className="text-gray-500 text-xs">FOCUS</p>
              <p className="text-cyan-400 text-sm mt-1">
                FULLSTACK DEVELOPMENT
              </p>
            </div>

            <div className="border border-gray-800 p-4">
              <p className="text-gray-500 text-xs">STACK</p>
              <p className="text-pink-400 text-sm mt-1">
                MONGO / EXPRESS / REACT / NODE
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE*/}
        <div className="relative">

          {/* BIG BLOCK */}
          <div className="border border-gray-800 p-8 bg-black/60">

            <p className="text-xs text-gray-500 mb-4">// CORE SKILLS</p>

            <div className="space-y-6">

              {/* SKILL ITEM */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Frontend</span>
                  <span className="text-cyan-400">90%</span>
                </div>
                <div className="h-[2px] bg-gray-800">
                  <div className="h-full bg-cyan-400 w-[90%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Backend</span>
                  <span className="text-pink-400">80%</span>
                </div>
                <div className="h-[2px] bg-gray-800">
                  <div className="h-full bg-pink-400 w-[80%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>UI / UX</span>
                  <span className="text-cyan-400">85%</span>
                </div>
                <div className="h-[2px] bg-gray-800">
                  <div className="h-full bg-cyan-400 w-[85%]"></div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}