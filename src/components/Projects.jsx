
import { ArrowUpRight, Code2, MapPinned, Sparkles } from 'lucide-react';

const projects = [
  {
    title: 'Expense Reimbursement System',
    role: 'Hackathon Project',
    description:
      'A digital workflow that helps employees submit business expenses and track reimbursement progress, while giving managers a way to review requests.',
    problem:
      'Organizations need a clear and organized way for employees to submit business expenses and follow their reimbursement status.',
    approach:
      'Built a web-based expense workflow for submitting requests, tracking their status, and supporting manager review decisions.',
    technology:
      'Web application, Git, GitHub, Vercel',
    myRole:
      'Contributed to the Expense Submission workflow as part of the hackathon team.',
    learning:
      'Gained practical experience building a collaborative product, working with a team workflow, and deploying a web application.',
    cta: [
      { label: 'Live Demo', href: 'https://wdh-h7t5j1za6-prithvi-h.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/prarthana08prarthu/WDH' },
    ],
  },
  {
    title: 'Smart Logistics',
    role: 'Maps & Routes Engineer',
    description:
      'A logistics-focused project involving maps, routing, and route optimization.',
    problem:
      'The project addresses logistics planning by working with maps and routing to support efficient movement and route-based decision making.',
    approach:
      'The approach focuses on practical route-related engineering, using map and routing concepts to explore how logistics workflows can be structured around location-aware planning.',
    technology:
      'Python, FastAPI, OSRM, Maps & Routing, Git, GitHub',
    myRole:
      'I worked on the project as the Maps & Routes Engineer, contributing to the routing and mapping aspects of the system.',
    learning:
      'This project strengthened my understanding of route logic, maps integration, and engineering work in a logistics context.',
    cta: [{ label: 'GitHub', href: 'https://github.com/pruthviharalayya5-droid' }],
  },
  {
    title: 'JARVIS — Personal AI Assistant',
    role: 'AI Assistant Project',
    description:
      'A personal AI assistant project built to explore voice interaction, AI models, memory, and modular software architecture.',
    problem:
      'The goal of the project was to explore how an assistant could be structured around voice interaction, model use, and memory while learning practical software design.',
    approach:
      'The project was approached as a learning and building exercise, focused on modular architecture and experimentation with AI-driven interaction.',
    technology:
      'Python, Ollama, Qwen, Voice interaction, Memory, Modular architecture',
    myRole:
      'I explored the project as a hands-on learning experience in AI assistant development, architecture, and model interaction.',
    learning:
      'The work helped me understand how AI assistants can be designed with modular components, memory considerations, and iterative experimentation.',
    cta: [],
  },
  {
    title: 'Hackathon Participation',
    role: 'Collaborative Developer',
    description:
      'A hackathon experience focused on collaborative software development and building a practical technology solution.',
    problem:
      'The hackathon centered on working as a team to solve a real problem through software development, with a practical application in mind.',
    approach:
      'The team worked collaboratively, combining problem solving and development practices to turn an idea into a working prototype or solution.',
    technology:
      'Git/GitHub workflow, team collaboration, problem solving, maps and routing work',
    myRole:
      'I contributed through collaborative development, problem solving, and work connected to maps and routing in the project effort.',
    learning:
      'This experience strengthened my ability to work within a team, manage code through Git/GitHub, and learn through rapid software development.',
    cta: [],
  },
];

const sectionIcons = [MapPinned, Sparkles, Code2];

function Projects() {
  return (
    <section id="projects" className="section-shell relative overflow-hidden">

      <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-[#E31E36]/10 blur-[120px]" />

      <div className="relative z-10">

        <div className="section-heading">
          <p className="section-tag text-[#E31E36]">MY PROJECTS</p>
          <h2>Focused work that reflects engineering curiosity and learning.</h2>
        </div>

        <div className="mt-12 space-y-8">

          {projects.map((project, index) => {
            const Icon = sectionIcons[index % sectionIcons.length];

            return (
              <article
                key={project.title}
                className="group relative overflow-hidden rounded-[28px] border border-[#E31E36]/20 bg-[#180a0f]/80 shadow-xl shadow-black/20 transition duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-2xl hover:shadow-red-950/30"
              >

                {/* Project header */}

                <div className="relative border-b border-[#E31E36]/20 bg-black/20 p-6 md:p-8">

                  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#E31E36]/10 blur-[80px]" />

                  <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

                    <div>

                      <div className="mb-4 flex items-center gap-3 text-[#D4AF37]">

                        <div className="rounded-xl border border-[#E31E36]/30 bg-[#E31E36]/10 p-3 text-[#E31E36]">
                          <Icon size={20} />
                        </div>

                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                          0{index + 1} / PROJECT
                        </span>

                      </div>

                      <h3 className="text-2xl font-black text-white transition duration-300 group-hover:text-[#D4AF37] md:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E31E36]">
                        {project.role}
                      </p>

                    </div>

                    {project.cta.length > 0 && (
                      <div className="flex flex-wrap gap-3">

                        {project.cta.map(({ label, href }) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-3 text-sm font-bold text-[#D4AF37] transition duration-300 hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-black"
                          >
                            {label}
                            <ArrowUpRight size={17} />
                          </a>
                        ))}

                      </div>
                    )}

                  </div>

                  <p className="relative mt-6 max-w-4xl text-base leading-8 text-slate-300">
                    {project.description}
                  </p>

                </div>

                {/* Project details */}

                <div className="grid gap-4 p-6 md:grid-cols-2 md:p-8">

                  {[
                    { label: 'PROBLEM', value: project.problem },
                    { label: 'APPROACH', value: project.approach },
                    { label: 'TECHNOLOGY', value: project.technology },
                    { label: 'MY ROLE', value: project.myRole },
                  ].map((detail) => (

                    <div
                      key={detail.label}
                      className="rounded-2xl border border-slate-800/80 bg-black/25 p-5 transition duration-300 hover:border-[#E31E36]/40 hover:bg-[#200c12]/70"
                    >

                      <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E31E36]" />
                        {detail.label}
                      </p>

                      <p className="text-sm leading-7 text-slate-300">
                        {detail.value}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Learning section */}

                <div className="border-t border-[#E31E36]/20 bg-black/20 p-6 md:p-8">

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                    Engineering / Learning
                  </p>

                  <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">
                    {project.learning}
                  </p>

                </div>

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Projects;
