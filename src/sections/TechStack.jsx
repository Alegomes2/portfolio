import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaJs,
  FaGitAlt
} from "react-icons/fa";

import {
  SiTypescript,
  SiPostgresql,
  SiTailwindcss
} from "react-icons/si";

function TechStack() {

  const techs = [
    { icon: <FaReact />, color: "#61DBFB" },
    { icon: <FaNodeJs />, color: "#68A063" },
    { icon: <FaDocker />, color: "#2496ED" },
    { icon: <FaJs />, color: "#F7DF1E" },
    { icon: <SiTypescript />, color: "#3178C6" },
    { icon: <SiPostgresql />, color: "#336791" },
    { icon: <SiTailwindcss />, color: "#38BDF8" },
    { icon: <FaGitAlt />, color: "#F1502F" }
  ];

  return (

    <section  id="tech" className="py-24 flex justify-center">

      {/* CARD */}
      <div className="w-[900px] bg-[#0b0b0b] border border-cyan-500/20 rounded-2xl p-10 overflow-hidden shadow-xl">

        <h2 className="section-title text-center mb-10">
          Ferramentas
        </h2>

        {/* AREA DE ANIMAÇÃO */}

        <div className="marquee relative overflow-hidden">

          <div className="marquee-track flex gap-16 text-5xl">

            {techs.map((tech, index) => (
              <div key={index} style={{ color: tech.color }}>
                {tech.icon}
              </div>
            ))}

            {/* DUPLICAÇÃO PARA LOOP */}
            {techs.map((tech, index) => (
              <div key={`dup-${index}`} style={{ color: tech.color }}>
                {tech.icon}
              </div>
            ))}

          </div>

        </div>

      </div>

    </section>

  );

}

export default TechStack;