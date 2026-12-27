
import { BrainCircuit, BookOpenText, Lightbulb, Sparkles } from 'lucide-react';

const traits = [
  'Software development',
  'Artificial intelligence',
  'Problem solving',
  'Data structures and algorithms',
  'Building practical projects',
  'Learning new technologies',
];

const icons = [BrainCircuit, BookOpenText, Lightbulb, Sparkles];

function About() {
  return (
    <section id="about" className="section-shell relative overflow-hidden">

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#E31E36]/10 blur-[110px]" />

      <div className="relative z-10">

        <div className="section-heading">
          <p className="section-tag text-[#E31E36]">ABOUT ME</p>

          <h2>
            Building thoughtful software with curiosity and discipline.
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">

          {/* About description */}

          <div className="group relative overflow-hidden rounded-[28px] border border-[#E31E36]/25 bg-[#1c0a10]/80 p-6 shadow-xl shadow-red-950/10 transition duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/50 md:p-8">

            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#E31E36]/10 blur-[70px]" />

            <div className="relative">

              <span className="font-mono text-xs tracking-[0.3em] text-[#D4AF37]">
                WHO I AM
              </span>

              <div className="my-5 h-px w-16 bg-[#E31E36]" />

              <p className="text-base leading-8 text-slate-300">
                I am a Computer Science Engineering student at REVA University, Bengaluru, and I am
                interested in software development, artificial intelligence, and problem solving. I enjoy
                learning through projects, exploring how systems work, and turning ideas into practical
                solutions.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-300">
                My focus is on building technical skills through real-world work, understanding data
                structures and algorithms, and developing projects that strengthen both engineering and
                learning.
              </p>

              <div className="mt-8 border-l-2 border-[#D4AF37] pl-4">
                <p className="font-bold tracking-wide text-white">
                  Curious by nature. Driven by learning.
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Always working towards becoming a better developer.
                </p>
              </div>

            </div>
          </div>

          {/* Interest cards */}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">

            {traits.map((trait, index) => {
              const Icon = icons[index % icons.length];

              return (
                <div
                  key={trait}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-[#160a0e]/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#211016]"
                >

                  <div className="rounded-xl border border-[#E31E36]/20 bg-[#E31E36]/10 p-3 text-[#E31E36] transition duration-300 group-hover:border-[#D4AF37]/40 group-hover:bg-[#D4AF37]/10 group-hover:text-[#D4AF37]">
                    <Icon size={20} />
                  </div>

                  <span className="text-sm font-semibold text-slate-200 transition group-hover:text-white">
                    {trait}
                  </span>

                  <Sparkles
                    size={15}
                    className="ml-auto text-[#D4AF37]/0 transition duration-300 group-hover:text-[#D4AF37]"
                  />

                </div>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
