
import { ArrowRight, ArrowDown, Code2 } from 'lucide-react';

function Hero() {
  return (
    <section
      id="top"
      className="section-shell relative flex min-h-[calc(100vh-73px)] items-center overflow-hidden bg-[#100609]"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-10 h-96 w-96 animate-pulse rounded-full bg-[#E31E36]/15 blur-[120px]" />
        <div className="absolute -right-32 top-1/4 h-96 w-96 animate-pulse rounded-full bg-[#D4AF37]/10 blur-[120px] [animation-delay:1s]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-red-900/10 blur-[100px]" />

        <div className="absolute right-10 top-20 h-72 w-72 rounded-full border border-[#D4AF37]/10" />
        <div className="absolute right-20 top-30 h-52 w-52 rounded-full border border-[#E31E36]/10" />
      </div>

      <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

        <div className="hero-content">

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#E31E36]">
            Computer Science Student
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Prithvi Jagannath
            <span className="block text-[#E31E36]">
              Haralayya
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Building ideas into reality through code, creativity,
            and technology.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Computer Science Engineering student passionate about
            software development, problem solving, AI, and building
            real-world applications.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E31E36] px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#ff304b] hover:shadow-lg hover:shadow-red-600/30"
            >
              View My Work
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37] px-6 py-3 font-bold text-[#D4AF37] transition duration-300 hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-black"
            >
              Contact Me
            </a>

          </div>

          <div className="mt-8 flex items-center gap-6">

            <a
              href="https://github.com/pruthviharalayya5-droid"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-[#E31E36]"
            >
              <span className="font-bold">GH</span>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/prithvijagannathharalayya/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-[#D4AF37]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-[#D4AF37] text-xs font-bold text-black">
                in
              </span>
              LinkedIn
            </a>

          </div>

        </div>

        <div className="hero-card lg:justify-self-end">
          <div className="relative max-w-sm">

            <div className="absolute -inset-3 rounded-xl bg-[#E31E36]/20 blur-2xl transition duration-700 hover:bg-[#E31E36]/35" />

            <div className="relative border border-[#E31E36]/40 bg-[#1c0a10]/95 p-7 shadow-2xl shadow-red-950/40 backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-red-950/70">

              <div className="mb-8 flex items-center justify-between border-b border-[#E31E36]/30 pb-4">

                <span className="font-mono text-xs tracking-widest text-[#D4AF37]">
                  CURRENT_FOCUS
                </span>

                <span className="flex items-center gap-2 text-xs text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Learning
                </span>

              </div>

              <div className="space-y-8">

                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <Code2 size={22} className="text-[#E31E36]" />

                    <h3 className="font-bold text-white">
                      Software Development
                    </h3>
                  </div>

                  <p className="pl-9 text-sm leading-relaxed text-slate-400">
                    Building applications and improving programming,
                    data structures, and development skills.
                  </p>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="font-bold text-[#D4AF37]">AI</span>

                    <h3 className="font-bold text-white">
                      Exploring Artificial Intelligence
                    </h3>
                  </div>

                  <p className="pl-9 text-sm leading-relaxed text-slate-400">
                    Exploring practical AI tools and intelligent systems
                    through projects.
                  </p>
                </div>

              </div>

              <div className="mt-9 border-t border-[#E31E36]/30 pt-5">

                <p className="text-center font-black tracking-[0.25em] text-[#D4AF37]">
                  BUILD • LEARN • IMPROVE
                </p>

              </div>

            </div>
          </div>
        </div>

      </div>

      <div className="pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce text-[#D4AF37] md:block">
        <ArrowDown size={23} />
      </div>

    </section>
  );
}

export default Hero;
