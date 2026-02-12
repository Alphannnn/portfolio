import React from "react";

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 px-6 max-w-7xl bg-black mx-auto">
      <div className="mb-12">
        <h2 className="text-[#2A37D1] mb-4 font-bold text-3xl md:text-5xl">
          About <span className="text-white">Me</span>
        </h2>
        <div className="bg-[#2A37D1] h-1 w-20 rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 py-8 px-10 bg-white/6 border hover:border-[#2A37D1] transition-all duration-300 border-white/20 rounded-3xl">
          <h3 className="font-bold text-xl text-[#2A37D1]">My Story</h3>
          <p className="text-gray-400 text-lg my-3">
            I craft websites that look stunning, load fast, and convert visitors into customers.  
            With expertise in React, Next.js, Node.js, WordPress, Shopify, and modern design tools, I turn ideas into profitable
            , scalable digital experiences. Choose me if you want results, reliability, and a developer who actually delivers.


          </p>
        </div>
        <div className="flex flex-col text-center justify-center items-center hover:border-[#2A37D1] transition-all duration-300 py-8 px-10 bg-white/6 border border-white/20 rounded-3xl">
          <h2 className="text-4xl font-bold py-2">3</h2>
          <p className="text-gray-500 font-bold uppercase text-sm">
            Years of learning and internships
          </p>
        </div>
        <div className="flex flex-col hover:border-[#2A37D1] transition-all duration-300 text-center justify-center items-start py-8 px-10 bg-gradient-to-br from-[#2A37D1]/10 to-transparent border border-white/20 rounded-3xl">
          <h1 className="font-bold text-xl mb-6">Tech Stack</h1>
          <div className="flex flex-wrap gap-2">
            {[
              "React",
              "JavaScript",
              "Tailwind",
              "Next.js",
              "MongoDB",
              "Node js",
              "Express",
            ].map((skill) => (
              <span
                key={skill}
                className="text-xs text-white hover:bg-[#2A37D1] hover:text-black bg-white/8 px-4 py-2 border border-white/10 rounded-full transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="md:col-span-2 hover:border-[#2A37D1] transition-all duration-300 flex flex-col text-center justify-center items-start py-8 px-10 bg-white/6 border border-white/20 rounded-3xl">
          <h1 className="font-bold text-[#2A37D1] text-xl mb-6">
            What I focus on
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-400">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#2A37D1]"></span>
               Front-End Development
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#2A37D1]"></span>
               Back-End Development
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#2A37D1]"></span>
               Version Control (Git/GitHub)
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#2A37D1]"></span>
               Problem Solving & Algorithms
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
