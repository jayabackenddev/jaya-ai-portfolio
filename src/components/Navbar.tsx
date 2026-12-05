import { FileText, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Experience", "Projects", "Skills", "Contact"];

  return (
    <header className="navbar">
      <a className="brand" href="#home">Jaya<span>.AI</span></a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        {links.map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</a>
        ))}
        <a className="nav-cta" href="/resume.pdf" target="_blank" rel="noreferrer">
          <FileText size={16} /> Download CV
        </a>
      </nav>
    </header>
  );
}
