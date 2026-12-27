
import { Award, Code2, Cpu, Rocket } from 'lucide-react';

const highlights = [
  {
    number: '01',
    title: 'Expense Reimbursement Hackathon',
    description: 'Built and deployed a digital expense workflow that helps employees submit and track business reimbursement requests.',
    icon: Rocket,
  },
  {
    number: '02',
    title: 'Smart Logistics Project',
    description: 'Explored maps, routing, and logistics-oriented engineering in a project focused on route-related work.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'JARVIS AI Assistant Project',
    description: 'Built a personal AI assistant project exploring voice interaction, AI models, memory, and modular architecture.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Data Structures & Algorithms',
    description: 'Continuously developing problem-solving skills through DSA learning and practical coding practice.',
    icon: Award,
  },
];

function Highlights() {
  return (
    <section id="highlights" className="section-shell relative overflow-hidden">

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#E31E36]/10 blur-[110px]" />

      <div className="relative z-10">

        <div className="section-heading">
          <p className="section-tag text-[#E31E36]">HIGHLIGHTS</p>
          <h2>Consistent learning and hands-on development.</h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

          {highlights.map(({ number, title, description, icon: Icon }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-[24px] border border-[#E31E36]/20 bg-[#180a0f]/80 p-6 shadow-lg shadow-black/20 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:shadow-[0_15px_35px_rgba(200,16,46,0.15)]"
            >

              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#E31E36]/10 blur-3xl transition duration-500 group-hover:bg-[#D4AF37]/15" />

              <div className="relative">

                <div className="flex items-center justify-between">

                  <span className="font-mono text-sm font-bold tracking-widest text-[#D4AF37]/70">
                    {number}
                  </span>

                  <div className="rounded-xl border border-[#E31E36]/30 bg-[#E31E36]/10 p-3 text-[#D4AF37] transition duration-300 group-hover:border-[#D4AF37]/50 group-hover:scale-110">
                    <Icon size={21} />
                  </div>

                </div>

                <h3 className="mt-7 text-lg font-bold leading-7 text-white transition group-hover:text-[#D4AF37]">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {description}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-[#E31E36] transition-all duration-500 group-hover:w-20 group-hover:bg-[#D4AF37]" />

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Highlights;
