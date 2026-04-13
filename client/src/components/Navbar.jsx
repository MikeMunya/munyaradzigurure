import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 px-6 transition-all duration-300 ${scrolled ? 'bg-dark-900/92 backdrop-blur-xl shadow-[0_1px_0_rgba(30,30,46,0.8)]' : ''}`}>
      <div className="max-w-[1140px] mx-auto flex items-center justify-between h-[72px]">
        <a href="#" className="font-extrabold text-lg tracking-tight text-white no-underline">
          <span className="gradient-text">MG</span>urure.
        </a>

        <ul className={`md:flex items-center gap-8 list-none ${mobileOpen ? 'flex flex-col absolute top-[72px] left-0 right-0 bg-dark-900/98 backdrop-blur-xl p-6 gap-4 border-b border-dark-500' : 'hidden'}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-400 text-sm font-medium hover:text-white transition-colors no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-block px-5 py-2 bg-gradient-to-r from-accent to-violet text-white rounded-lg text-sm font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-all no-underline"
            >
              Hire Me
            </a>
          </li>
        </ul>

        <button
          className="md:hidden bg-transparent border-none text-white cursor-pointer p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
