const SkillCard = ({ skill }) => {
  return (
    <article className="flex min-h-44 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 p-4 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-violet-400/60 hover:shadow-lg hover:shadow-violet-950/30">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <svg
          className="-rotate-90"
          width="80"
          height="80"
          viewBox="0 0 80 80"
          role="img"
          aria-label={`${skill.name}: ${skill.percent}%`}
        >
          <circle cx="40" cy="40" r="36" stroke="#334155" strokeWidth="6" fill="none" />
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="#a855f7"
            strokeWidth="6"
            fill="none"
            strokeDasharray={`${(skill.percent / 100) * 226} 226`}
            strokeLinecap="round"
          />
        </svg>
        <i className={`${skill.icon} absolute z-10 text-3xl`} aria-hidden="true" />
      </div>
      <h3 className="text-sm font-medium leading-snug text-slate-100">{skill.name}</h3>
      <span className="text-sm font-semibold text-violet-300">{skill.percent}%</span>
    </article>
  );
};

export default SkillCard;
