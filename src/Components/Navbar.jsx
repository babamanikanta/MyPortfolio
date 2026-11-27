import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const sections = ["home", "education", "projects", "skills", "certifications", "contact"];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // scroll to section
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // observe active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.25 },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-3 z-50 mx-auto mt-3 max-w-6xl rounded-2xl bg-black text-white shadow-lg print:hidden">
      <div className="relative mx-auto flex items-center justify-between px-4 py-3 sm:px-6">
        <button className="text-xl font-bold sm:text-2xl" onClick={() => scrollTo("home")} aria-label="Go to home">
          Manikanta's Portfolio
        </button>

        <button
          className="rounded-lg p-2 text-slate-200 transition hover:bg-slate-800 md:hidden"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 rounded-b-2xl border-t border-slate-700 bg-black p-4 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0`}
        >
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => {
                scrollTo(sec);
                setMenuOpen(false);
              }}
              className={`rounded-lg px-3 py-2 text-left capitalize transition md:px-0 md:py-1 ${
                active === sec ? "font-semibold text-yellow-300" : "text-slate-200 hover:text-yellow-300"
              }`}
            >
              {sec}
            </button>
          ))}
          <button
            onClick={() => {
              scrollTo("contact");
              setMenuOpen(false);
            }}
            className="mt-2 rounded-full bg-yellow-300 px-5 py-2 font-medium text-slate-950 transition hover:bg-yellow-400 md:ml-2 md:mt-0"
          >
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
