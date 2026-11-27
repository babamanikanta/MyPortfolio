const Certifications = () => {
  const certifications = [
    { name: "SQL for Data Analysis", provider: "Coursera", year: "2024" },
    { name: "Supervised Machine Learning", provider: "Coursera", year: "2024" },
  ];

  return (
    <section id="certifications" className="bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-4xl font-bold text-violet-400 sm:text-5xl">Certifications</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((certification) => (
            <article
              key={certification.name}
              className="flex flex-col gap-2 rounded-2xl border border-slate-700 bg-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div>
                <h3 className="text-lg font-semibold">{certification.name}</h3>
                <p className="text-sm text-slate-300">{certification.provider}</p>
              </div>
              <span className="text-sm text-yellow-300">{certification.year}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
