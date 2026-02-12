import React from "react";

const Home = () => {
  return (
    <div
      id="home"
      className="flex flex-col text-center pt-10 px-6 overflow-hidden justify-center items-center bg-black relative min-h-screen"
    >
      {/* Dark blue glowing background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#051C90] blur-[120px] opacity-20 rounded-full"></div>

      <div className="relative z-10 max-w-4xl">
        {/* Top label */}
        <p className="text-[#2A37D1] uppercase font-mono text-sm mb-4 tracking-widest">
           Mern Stack Developer
        </p>

        {/* Heading */}
        <h1 className="font-black tracking-tight text-white mb-6 text-4xl md:text-7xl">
          Building solutions with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#051C90] to-white">
            code & creativity.
          </span>
        </h1>

        {/* Description */}
        <p className="text-gray-400 mb-10 leading-relaxed text-lg md:text-xl max-w-2xl mx-auto">
          I’m a web developer who loves building user-friendly websites. I enjoy learning new tools to make modern and efficient web experiences.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="/Fatima_Naeem_Ul_Haq.pdf"
            download="Fatima Naeem Ul Haq"
            className="rounded-xl hover:scale-105 transition-transform bg-[#051C90] text-white shadow-[0_0_20px_rgba(5,28,144,0.5)] px-8 py-4 font-bold"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="border border-gray-600 rounded-xl py-4 px-8 font-bold hover:bg-white/5"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
