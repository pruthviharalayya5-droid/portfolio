
import { GraduationCap, MapPin, School, CalendarDays } from 'lucide-react';

function Education() {
  return (
    <section id="education" className="section-shell relative overflow-hidden">

      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[110px]" />

      <div className="relative z-10">

        <div className="section-heading">
          <p className="section-tag text-[#E31E36]">EDUCATION</p>
          <h2>Academic foundation in computer science.</h2>
        </div>

        <div className="group relative mt-10 overflow-hidden rounded-[28px] border border-[#E31E36]/25 bg-[#180a0f]/80 p-6 shadow-xl shadow-black/20 transition duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/50 md:p-9">

          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#E31E36]/10 blur-[100px]" />

          <div className="relative">

            <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">

              <div className="flex items-start gap-5">

                <div className="rounded-2xl border border-[#E31E36]/30 bg-[#E31E36]/10 p-4 text-[#D4AF37] transition duration-300 group-hover:border-[#D4AF37]/50">
                  <GraduationCap size={30} />
                </div>

                <div>

                  <p className="mb-3 font-mono text-xs font-bold tracking-[0.25em] text-[#E31E36]">
                    UNDERGRADUATE EDUCATION
                  </p>

                  <h3 className="text-2xl font-black text-white md:text-3xl">
                    REVA University
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#D4AF37]">
                    Bengaluru, Karnataka
                  </p>

                  <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                    Bachelor&apos;s / Undergraduate Program: Computer Science & Engineering
                  </p>

                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-black/30 p-5 md:min-w-64">

                <div className="flex items-center gap-3">

                  <School size={19} className="text-[#E31E36]" />

                  <div>
                    <p className="text-xs text-slate-500">ACADEMIC STATUS</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      Currently Pursuing
                    </p>
                  </div>

                </div>

                <div className="h-px bg-slate-800" />

                <div className="flex items-center gap-3">

                  <CalendarDays size={19} className="text-[#D4AF37]" />

                  <div>
                    <p className="text-xs text-slate-500">EXPECTED GRADUATION</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      2029
                    </p>
                  </div>

                </div>

                <div className="h-px bg-slate-800" />

                <div className="flex items-center gap-3">

                  <MapPin size={19} className="text-[#E31E36]" />

                  <div>
                    <p className="text-xs text-slate-500">LOCATION</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      Bengaluru, India
                    </p>
                  </div>

                </div>

              </div>

            </div>

            <div className="mt-9 border-t border-[#E31E36]/20 pt-6">

              <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
                FIELD OF STUDY
              </p>

              <div className="mt-4 flex flex-wrap gap-3">

                {['Computer Science', 'Software Engineering', 'Programming', 'Technology'].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/5 px-4 py-2 text-sm text-slate-300 transition hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
