import { useState } from "react";
import projectsData from "../data/ProjectsData";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(projectsData.map((group) => group.category))];
  return (
    <section id="projects" className="min-h-screen bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20">
      <div className="mb-10 text-center sm:mb-12">
        <h1 className="mb-4 text-4xl font-bold text-violet-400 sm:text-5xl">Projects</h1>
        <p className="mx-auto max-w-2xl text-slate-300">
          Selected projects in Generative AI, machine learning, data, and Python development.
        </p>
      </div>

      {/* Category Filters */}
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

      {/* Project Categories */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        {projectsData
          .filter((project) => activeCategory === "All" || project.category === activeCategory)
          .map((project) => (
            <ProjectCard key={project.title} data={project} />
          ))}
      </div>
    </section>
  );
};

export default Projects;
