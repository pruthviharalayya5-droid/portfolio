
import { BriefcaseBusiness, GitBranch, Mail, ArrowUpRight } from 'lucide-react';

const contactItems = [
  {
    label: 'Email',
    detail: 'Get in touch',
    href: 'https://mail.google.com/mail/?view=cm&to=pruthviharalayya5@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    detail: 'Explore my projects',
    href: 'https://github.com/pruthviharalayya5-droid',
    icon: GitBranch,
  },
  {
    label: 'LinkedIn',
    detail: 'Connect professionally',
    href: 'https://www.linkedin.com/in/prithvijagannathharalayya/',
    icon: BriefcaseBusiness,
  },
];

function Contact() {
  return (
    <section id="contact" className="section-shell relative overflow-hidden">

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#E31E36]/10 blur-[120px]" />

      <div className="relative z-10">

        <div className="section-heading">
          <p className="section-tag text-[#E31E36]">CONTACT</p>
          <h2>Let's connect and build something meaningful.</h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-[30px] border border-[#E31E36]/25 bg-[#180a0f]/80 p-7 shadow-xl shadow-black/20 md:p-10">

          <div className="mx-auto max-w-2xl text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
              <Mail size={30} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-white md:text-3xl">
              Have an idea or opportunity?
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400 md:text-base">
              I'm always interested in connecting with people, exploring new ideas, collaborating on projects, and learning about exciting opportunities.
            </p>

          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            {contactItems.map(({ label, detail, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-black/30 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#E31E36]/5"
              >

                <div className="rounded-xl border border-[#E31E36]/30 bg-[#E31E36]/10 p-3 text-[#D4AF37] transition group-hover:border-[#D4AF37]/50">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-white transition group-hover:text-[#D4AF37]">
                    {label}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    {detail}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D4AF37]"
                />

              </a>
            ))}

          </div>

          <div className="mt-9 border-t border-slate-800 pt-6 text-center">
            <p className="font-mono text-xs tracking-[0.25em] text-[#D4AF37]">
              OPEN TO LEARNING • COLLABORATION • OPPORTUNITIES
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
