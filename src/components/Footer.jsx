
import { ExternalLink, ArrowUp } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t border-[#E31E36]/20 bg-[#100609]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">

        <div className="text-center md:text-left">
          <p className="text-sm font-bold text-white">
            © 2026 Pruthvi Jagannath Haralayya
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Computer Science Engineering Student • Developer • Problem Solver
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/pruthviharalayya5-droid"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition hover:-translate-y-1 hover:text-[#D4AF37]"
          >
            <ExternalLink size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/prithvijagannathharalayya/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition hover:-translate-y-1 hover:text-[#D4AF37]"
          >
            <ExternalLink size={20} />
          </a>

          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E31E36]/30 text-[#D4AF37] transition hover:-translate-y-1 hover:border-[#D4AF37]"
          >
            <ArrowUp size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
