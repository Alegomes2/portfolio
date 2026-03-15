function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* TEXTO */}
        <div>

          <h2 className="text-3xl font-bold text-cyan-400 mb-6">
            Sobre Mim
          </h2>

          <p className="text-gray-400 mb-4">
            Sou um desenvolvedor apaixonado por criar aplicações web modernas.
            Meu foco é criar experiências limpas, performáticas e visualmente atraentes.
          </p>

          <p className="text-gray-400 mb-8">
            Minha pilha tecnológica principal inclui React, JavaScript
            e ferramentas modernas de front-end.
          </p>

          {/* BOTÕES */}
          <div className="flex gap-4">

            {/* botão contato */}
            <a
              href="#contact"
              className="
              bg-cyan-500
              text-black
              font-semibold
              px-5
              py-2
              rounded
              hover:bg-cyan-400
              transition
              "
            >
              Contato
            </a>

            {/* botão download CV */}
            <a
              href="/Alexandre-Gomes-FullStack-Developer.pdf"
              download
              className="
              border
              border-cyan-400
              px-5
              py-2
              rounded
              text-cyan-400
              hover:bg-cyan-400
              hover:text-black
              transition
              "
            >
              Download CV
            </a>

          </div>

        </div>

        {/* IMAGEM OU CARD */}
        <div className="bg-slate-900 border border-cyan-500/20 rounded-xl p-8">

          <h3 className="text-xl font-semibold text-cyan-300 mb-4">
            Informações
          </h3>

          <ul className="space-y-2 text-gray-400">

            <li>💻 FullStack Developer</li>
            <li>⚛️ React & JavaScript</li>
            <li>🎨 Foco UI / UX </li>
            <li>🚀 Construindo aplicativos web modernos</li>

          </ul>

        </div>

      </div>
    </section>
  );
}

export default About;