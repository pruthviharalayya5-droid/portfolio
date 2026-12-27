
const skillGroups = [
  {
    title: 'Programming',
    items: ['C', 'Java', 'Python'],
  },
  {
    title: 'Web / Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend / APIs',
    items: ['Python', 'FastAPI'],
  },
  {
    title: 'AI',
    items: ['Ollama', 'Qwen', 'AI Assistant Development'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Other',
    items: ['Data Structures & Algorithms', 'OSRM', 'Maps & Routing'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section-shell relative overflow-hidden">

      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[110px]" />

      <div className="relative z-10">

        <div className="section-heading">
          <p className="section-tag text-[#E31E36]">MY SKILLS</p>
          <h2>Technical foundations and practical interests.</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="group relative overflow-hidden rounded-[26px] border border-[#E31E36]/20 bg-[#180a0f]/80 p-6 shadow-lg shadow-black/20 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:shadow-xl hover:shadow-red-950/30"
            >

              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#E31E36]/10 blur-3xl transition duration-500 group-hover:bg-[#D4AF37]/15" />

              <div className="relative">

                <div className="mb-5 flex items-center gap-3">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E31E36]/30 bg-[#E31E36]/10 font-mono text-sm font-bold text-[#D4AF37]">
                    0{index + 1}
                  </span>

                  <h3 className="text-lg font-bold text-white">
                    {group.title}
                  </h3>

                </div>

                <div className="mb-5 h-px w-full bg-gradient-to-r from-[#E31E36]/50 via-[#D4AF37]/20 to-transparent" />

                <div className="flex flex-wrap gap-2">

                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-700/80 bg-black/30 px-3 py-2 text-sm font-medium text-slate-300 transition duration-300 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;
