 import React, { useState } from "react";

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const projectData = [
    {
      title: "Crunchi Cake",
      image: "/project1.png",
      category: "Next.js",
      tech: "MongoDB , Express , Next.js , Typescript , Tailwind",
      link: "https://crunchicakelahore.com/",
    }, 
    {
      title: "E-Commerce-Website (Cara)",
      image: "/sec.png",
      category: "Web",
      tech: "HTML, CSS , JS",
      link: "https://alphannnn.github.io/Cara-Shop/",
    },
    {
      title: "Portfolio Website",
      image: "/forth.png",
      category: "React , Tailwind",
      tech: "React , Tailwind",
      link:
        "https://alphannnn.github.io/Portfoilio-Fatima_Code-Chaos/",
    },
    {
      title: "3D-Gamming Website",
      image: "/third.png",
      category: "HTML",
      tech: "HTML , CSS , JS",
      link:
        "https://alphannnn.github.io/My-Gaming/",
    } 
  ];

  const categories = ["All", "Web", "Java", "C#"];

  const filteredProjects =
    filter === "All"
      ? projectData
      : projectData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="w-full  py-20 px-6 pb-[200px] md:px-16 lg:px-24">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Featured <span className="text-[#2A37D1]">Projects</span>
          </h2>
          <p className="text-gray-400">
            A collection of my best work in software and web development.
          </p>
        </div>

        {/* Filter Buttons */}
        
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={index}
            className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-[#2A37D1] transition-all"
          >
            <div className="h-48 relative overflow-hidden bg-gray-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <span className="absolute bottom-4 left-4 bg-[#2A37D1] text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                {project.category}
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-[#2A37D1] transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                Built with: {project.tech}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#2A37D1] text-sm font-bold hover:underline"
              >
                View Project ↗
              </a>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;
