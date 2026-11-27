import educationData from "../data/EducationData";

const Education = () => {
  return (
    <section id="education" className="min-h-screen bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-4xl font-bold text-violet-400 sm:mb-12 sm:text-5xl">Education</h2>

        <div className="relative">
          {/* vertical line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-violet-700/40 rounded">
            <div className="w-full h-full opacity-80" />
          </div>

          <div className="space-y-6 sm:space-y-10">
            {educationData.map((item) => (
              <div key={item.title} className="group relative pl-8 sm:pl-16 md:pl-24">
                {/* circle marker */}
                <div className="absolute left-0 top-1 sm:left-4 md:left-8">
                  <div className="h-5 w-5 rounded-full border-4 border-violet-400 bg-slate-900 shadow-md transition-transform duration-300 group-hover:scale-125" />
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-lg hover:shadow-violet-950/30 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm text-yellow-300">{item.period}</p>
                      <h3 className="mt-2 text-lg font-semibold text-white sm:text-2xl">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-300 sm:text-base">{item.org}</p>
                    </div>
                    <p className="text-sm font-medium text-violet-300">{item.extra}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
