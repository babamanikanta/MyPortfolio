import { useState } from "react";
import skillsData from "../data/skillsData";
import SkillCard from "../Components/SkillCard";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...skillsData.map((group) => group.category)];
  return (
    <section id="skills" className="min-h-screen bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20">
      {/* Heading */}
      <div className="mb-10 text-center sm:mb-12">
        <h1 className="mb-4 text-4xl font-bold text-violet-400 sm:text-5xl">Technical Skills</h1>
        <p className="mx-auto max-w-2xl text-slate-300">Technologies and methods used across my projects and studies.</p>
      </div>

      {/* Filters */}
      <div className="mb-10 flex flex-wrap justify-center gap-3 sm:mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeCategory === cat ? "bg-violet-500 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill Categories */}
      {skillsData
        .filter((group) => activeCategory === "All" || group.category === activeCategory)
        .map((group) => (
          <div
            key={group.category}
            className="mx-auto mb-6 max-w-5xl rounded-2xl border border-slate-700 bg-slate-800/70 p-5 shadow-xl sm:p-7"
          >
            <h2 className="mb-5 text-xl font-semibold text-violet-300 sm:text-2xl">{group.category}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {group.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
    </section>
  );
};

export default Skills;
