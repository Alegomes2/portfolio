import { useRef } from "react";

import { FaReact, FaNodeJs, FaDocker, FaGitAlt } from "react-icons/fa";
import { SiPostgresql, SiTailwindcss } from "react-icons/si";

function Projects() {

  const scrollRef = useRef();

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -350,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 350,
      behavior: "smooth"
    });
  };

  const projects = [
    {
      title: "Dev Burger",
      description:
        "Sistema completo de pedidos com painel administrativo e integração com banco de dados.",
      image: "/projects/Hamburgueria.png",
      tech: [<FaReact />, <FaNodeJs />, <SiPostgresql />, <FaDocker />],
      github: "#",
      demo: "#"
    },

    {
      title: "Barbearia Vitrine",
      description:
        "Landing page moderna para barbearia com design responsivo.",
      image: "/projects/previsaotempoimg.png",
      tech: [<FaReact />, <SiTailwindcss />, <FaGitAlt />],
      github: "#",
      demo: "#"
    },

    {
      title: "Prime Placas",
      description:
        "Interface comercial moderna focada em UI e apresentação de produtos.",
      image: "/projects/printJokenPo.png",
      tech: [<FaReact />, <SiTailwindcss />, <FaGitAlt />],
      github: "#",
      demo: "#"
    },

    {
      title: "Prime Placas",
      description:
        "Interface comercial moderna focada em UI e apresentação de produtos.",
      image: "/projects/projetoFlappybird.png",
      tech: [<FaReact />, <SiTailwindcss />, <FaGitAlt />],
      github: "#",
      demo: "#"
    }
  ];

  return (

    <section id="projects" className="py-24">

      {/* TITULO */}

      <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Projects
      </h2>

      <div className="relative max-w-6xl mx-auto">

        {/* BOTÃO ESQUERDA */}

        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10
          w-12 h-12 flex items-center justify-center
          rounded-full bg-white/10 backdrop-blur
          border border-white/20
          text-white text-xl
          hover:bg-cyan-400 hover:text-black
          transition"
        >
          ‹
        </button>

        {/* BOTÃO DIREITA */}

        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10
          w-12 h-12 flex items-center justify-center
          rounded-full bg-white/10 backdrop-blur
          border border-white/20
          text-white text-xl
          hover:bg-cyan-400 hover:text-black
          transition"
        >
          ›
        </button>

        {/* CONTAINER DOS CARDS */}

        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-scroll px-12 scrollbar-hide"
        >

          {projects.map((project, index) => (

            <div
              key={index}
              className="min-w-[320px] bg-[#0b0b0b] border border-cyan-500/20 rounded-2xl overflow-hidden
              hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,255,0.25)] transition"
            >

              {/* IMAGEM */}

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[180px] object-cover"
              />

              {/* CONTEÚDO */}

              <div className="p-6">

                <h3 className="text-xl font-bold mb-2 text-white">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* TECNOLOGIAS */}

                <div className="flex gap-3 text-cyan-400 text-xl mb-4">
                  {project.tech.map((icon, i) => (
                    <span key={i}>{icon}</span>
                  ))}
                </div>

                {/* BOTÕES */}

                <div className="flex gap-3">

                  <a
                    href={project.github}
                    className="px-4 py-2 bg-cyan-500 text-black rounded-lg text-sm hover:bg-cyan-400 transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-lg text-sm hover:bg-cyan-400 hover:text-black transition"
                  >
                    Demo
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default Projects;