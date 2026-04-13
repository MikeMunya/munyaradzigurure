const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="py-10 border-t border-dark-500 bg-dark-900">
      <div className="max-w-[1140px] mx-auto px-6 flex flex-col items-center gap-6">
        <nav className="flex flex-wrap justify-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-500 font-medium hover:text-white transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-[0.82rem] text-slate-500">
          &copy; {new Date().getFullYear()} Munyaradzi Mike Gurure. Built with React &amp; Node.js.
        </p>
      </div>
    </footer>
  );
}
