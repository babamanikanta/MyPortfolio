const ProjectCard = ({ data }) => {
  return (
    <article className="flex h-full flex-col gap-5 rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-violet-400/60 hover:shadow-lg hover:shadow-violet-950/30 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <h2 className="text-xl font-semibold leading-snug text-white">{data.title}</h2>
        <time className="shrink-0 text-sm text-yellow-300">{data.date}</time>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.tools.map((tool) => (
          <span key={tool} className="rounded-full bg-slate-900 px-3 py-1 text-xs text-violet-200">
            {tool}
          </span>
        ))}
      </div>

      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-violet-400">
        {data.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
};

export default ProjectCard;
