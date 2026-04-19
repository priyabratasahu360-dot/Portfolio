import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const links = ["home", "about", "projects", "skills"];

useEffect(() => {
  const sections = links
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: "-45% 0px -45% 0px", //center detection
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);

 const scrollTo = (id) => {
  const section = document.getElementById(id);
  if (!section) return;

  section.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  setOpen(false);
};

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#050505]/90 backdrop-blur border-b border-gray-900">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="text-lg font-bold tracking-widest text-white">
          DEV{" "}<span className="text-cyan-400">MIKU</span>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-12 text-sm uppercase tracking-wider">

          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`relative transition ${
                active === link
                  ? "text-white"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              {/* command style */}
              <span className="text-cyan-400 mr-1">&gt;</span>
              {link}

              {/* active underline */}
              {active === link && (
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-cyan-400 shadow-[0_0_6px_#0ff]"></span>
              )}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <button
            onClick={() => scrollTo("projects")}
            className="px-5 py-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            VIEW WORK
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-400"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-900 px-6 py-6">

          <div className="flex flex-col gap-6 text-sm uppercase tracking-wider">
            {links.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`text-left ${
                  active === link
                    ? "text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                &gt; {link}
              </button>
            ))}
          </div>

        </div>
      )}
    </nav>
  );
}