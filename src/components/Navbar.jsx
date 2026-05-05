import { useState } from "react";
import { Terminal, Menu, X } from "lucide-react";
import Container from "./Container";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 z-50">
      {/* Blur Layer */}
      <div
        className="bg-black/30 backdrop-blur-xl shadow-lg"
        style={{ WebkitBackdropFilter: "blur(20px)" }} // Safari fix
      >
        <Container>
          <div className="h-20 flex justify-between items-center text-white px-6">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <Terminal
                size={25}
                className="text-[rgb(var(--color-primary))] border-2 border-[rgb(var(--color-primary))] rounded-md p-0.5"
              />
              <p className="text-[rgb(var(--color-primary))] font-(--font-heading) text-2xl font-semibold">
                Hassan.
              </p>
            </a>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-10 font-(--font-inter) text-md font-extralight">
              <a href="#about" className="hover:text-[rgb(var(--color-primary))] transition">
                About
              </a>
              <a href="#services" className="hover:text-[rgb(var(--color-primary))] transition">
                Services
              </a>
              <a href="#projects" className="hover:text-[rgb(var(--color-primary))] transition">
                Projects
              </a>
            </ul>

            {/* Desktop Button */}
            <a href="#contact">
              <button className="hidden md:block text-black font-(--font-heading) bg-[rgb(var(--color-primary))] rounded-full px-6 py-2 hover:opacity-70 transition">
                Contact Me
              </button>
            </a>

            {/* Mobile Toggle */}
            <button
              className="md:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </Container>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="md:hidden bg-black/40 backdrop-blur-xl"
          style={{ WebkitBackdropFilter: "blur(20px)" }}
        >
          <Container>
            <ul className="flex flex-col gap-6 py-6 text-white text-lg font-(--font-inter)">

              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>

              <a href="#services" onClick={() => setOpen(false)}>
                Services
              </a>

              <a href="#projects" onClick={() => setOpen(false)}>
                Projects
              </a>

              <a href="#contact" onClick={() => setOpen(false)}>
                <button className="mt-4 text-black bg-[rgb(var(--color-primary))] rounded-full px-6 py-3">
                  Contact Me
                </button>
              </a>

            </ul>
          </Container>
        </div>
      )}
    </nav>
  );
};

export default Navbar;