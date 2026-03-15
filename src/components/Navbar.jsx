function Navbar() {

  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (

    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur border-b border-white/10">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <h1 className="text-cyan-400 font-bold text-xl">
          DevPortfolio
        </h1>

        {/* LINKS */}
        <div className="flex gap-8 text-sm text-gray-300">

          <button onClick={() => scrollTo("hero")} className="hover:text-cyan-400 transition">
            Home
          </button>

          <button onClick={() => scrollTo("about")} className="hover:text-cyan-400 transition">
            Sobre
          </button>

          <button onClick={() => scrollTo("tech")} className="hover:text-cyan-400 transition">
            Tecnologias
          </button>

          <button onClick={() => scrollTo("projects")} className="hover:text-cyan-400 transition">
            Projetos
          </button>

          <button onClick={() => scrollTo("contact")} className="hover:text-cyan-400 transition">
            Contato
          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;