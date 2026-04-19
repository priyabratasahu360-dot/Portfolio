import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050505] text-white pt-24 pb-10 overflow-hidden border-t border-gray-900">

      {/* GRID BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#0ff_1px,transparent_1px),linear-gradient(to_bottom,#f0f_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* TOP SECTION */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl font-bold tracking-widest">
              DEV<span className="text-cyan-400">MIKU</span>
            </h2>

            <p className="text-gray-400 mt-4 text-sm max-w-xs">
              Building modern web applications with clean design,
              performance, and real-world usability.
            </p>
          </div>

          {/* CENTER NAV */}
          <div>
            <p className="text-xs text-gray-500 mb-4 tracking-widest">
              // NAVIGATION
            </p>

            <div className="flex flex-col gap-3 text-sm uppercase tracking-wider">
              {["home", "about", "projects", "skills"].map((link) => (
                <button
                  key={link}
                  onClick={() =>
                    document
                      .getElementById(link)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-gray-400 hover:text-cyan-400 transition text-left"
                >
                  &gt; {link}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT CONTACT */}
          <div>
            <p className="text-xs text-gray-500 mb-4 tracking-widest">
              // CONNECT
            </p>

            <div className="flex gap-6 text-xl text-gray-500">
              <a href="https://github.com/priyabratasahu360-dot" target="_blank">
                <FaGithub className="hover:text-cyan-400 transition cursor-pointer" />
              </a>

              <a href="https://www.linkedin.com/in/priyabrat-sahu-2ab4b63aa/" target="_blank">
                <FaLinkedin className="hover:text-pink-500 transition cursor-pointer" />
              </a>
            </div>

            <p className="text-gray-500 text-sm mt-4">
              priyabratasahu2005@email.com
            </p>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-6"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 tracking-wider">

          <p>
            © {new Date().getFullYear()}— NO RIGHTS RESERVED
          </p>

          {/* BACK TO TOP */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 border border-gray-700 px-4 py-2 hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            <FaArrowUp />
            TOP
          </button>

        </div>

      </div>

      {/* SCANLINES */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px]"></div>
    </footer>
  );
}