import React from "react";

const Experience = () => {
  const experiences = [
    {
      role: "MERN Stack Developer",
      company: "Heapware Company",
      duration: "Dec 2024 – Nov 2025",
      description: "Built full-stack web applications with Next.js, Node.js, Express, and MongoDB.Designed RESTful APIs and integrated backend services with frontend components.Ensured application scalability, security, and smooth user experience.",
    },
    {
      role: "Frontend Developer Intern ",
      company: "Morse Services",
      duration: "Jul 2023 – Nov 2024",
      description: "Created responsive, user-friendly UI components using React, Next.js, Tailwind CSS, andTypeScript.Collaborated with designers to implement pixel-perfect layouts.Optimized components for performance and cross-browser compatibility.",
    },
    {
      role: "Project Coordinator",
      company: "Script Ninja",
      duration: "Nov 2022 – Apr 2023",
      description: "Streamlined team workflows and tracked project milestones for on-time delivery.Maintained clear and organized project documentation for internal and client use.Facilitated communication between teams to resolve issues quickly and efficiently",
    },
  ];

  return (
    <section id="experience" className="pt-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
        My <span className="text-[#2A37D1]">Journey</span>
      </h2>
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="group relative bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-[#2A37D1] transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#2A37D1] transition-colors">
                  {exp.role}
                </h3>
                <p className="text-[#2A37D1] font-medium">{exp.company}</p>
              </div>
              <span className="text-gray-500 text-sm font-mono">{exp.duration}</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;