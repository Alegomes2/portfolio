function Hero() {

  const scrollToProjects = () => {
    document.getElementById("projects").scrollIntoView({
      behavior: "smooth"
    });
  };

  const scrollToContact = () => {
    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });
  };

  return (

    <section id="hero" className="h-screen flex items-center justify-center text-center">

      <div className="max-w-3xl">

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Full Stack Developer
        </h1>

        <p className="text-gray-400 text-lg mb-10">

          Desenvolvendo aplicações modernas com
          React, Node.js, PostgreSQL e Docker.

        </p>

        <div className="flex justify-center gap-6">

          {/* BOTÃO PROJETOS */}

          <button
            onClick={scrollToProjects}
            className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition"
          >
            Ver Projetos
          </button>

          {/* BOTÃO CONTATO */}

          <button
            onClick={scrollToContact}
            className="px-6 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-black transition"
          >
            Contato
          </button>

        </div>

      </div>

    </section>

  );

}

export default Hero;