
import { useState } from 'react';
import { Menu, X, ExternalLink, ArrowUpRight } from 'lucide-react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E31E36]/20 bg-[#100609]/90 shadow-lg shadow-black/10 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#top" onClick={() => setIsOpen(false)} className="text-xl font-black tracking-tight text-white transition hover:text-[#D4AF37]">
          Pruthvi<span className="text-[#E31E36]">.</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="relative text-sm font-medium text-slate-400 transition duration-300 hover:text-[#D4AF37]">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="https://github.com/pruthviharalayya5-droid" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 text-slate-400 transition hover:-translate-y-1 hover:border-[#D4AF37] hover:text-[#D4AF37]">
            <ExternalLink size={18} />
          </a>

          <a href="https://www.linkedin.com/in/prithvijagannathharalayya/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 text-slate-400 transition hover:-translate-y-1 hover:border-[#D4AF37] hover:text-[#D4AF37]">
            <ExternalLink size={18} />
          </a>

          <a href="#contact" className="ml-1 inline-flex items-center gap-2 rounded-xl bg-[#E31E36] px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c81930]">
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>

        <button type="button" onClick={() => setIsOpen((value) => !value)} className="inline-flex items-center justify-center rounded-xl border border-[#E31E36]/30 bg-[#180a0f] p-2 text-[#D4AF37] transition hover:border-[#D4AF37] md:hidden" aria-expanded={isOpen} aria-label="Toggle navigation menu">
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-[#E31E36]/20 bg-[#100609] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setIsOpen(false)} className="border-b border-slate-800/70 px-2 py-3 text-sm font-medium text-slate-300 transition hover:pl-4 hover:text-[#D4AF37]">
                {item.label}
              </a>
            ))}

            <div className="flex gap-3 pt-5">
              <a href="https://github.com/pruthviharalayya5-droid" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-2.5 text-sm text-slate-300 transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
                <ExternalLink size={17} /> GitHub
              </a>

              <a href="https://www.linkedin.com/in/prithvijagannathharalayya/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-2.5 text-sm text-slate-300 transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
                <ExternalLink size={17} /> LinkedIn
              </a>
            </div>

            <a href="#contact" onClick={() => setIsOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#E31E36] px-4 py-3 text-sm font-bold text-white">
              Let's Talk <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
