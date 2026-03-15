import { Github, Linkedin, Mail } from "lucide-react";

function Footer() {

  return (

    <footer className="mt-20 border-t border-cyan-500/20 bg-slate-950">

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* GRID PRINCIPAL */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* LOGO / NOME */}
          <div className="text-center md:text-left">

            <h3 className="text-xl font-bold text-cyan-400">
              DevLab
            </h3>

            <p className="text-gray-400 text-sm">
              Building modern web experiences.
            </p>

          </div>

          {/* LINKS DO SITE */}
          <div className="flex gap-6 text-sm text-gray-400">

            <a href="#hero" className="hover:text-cyan-400 transition">
              Home
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>

          </div>

          {/* REDES SOCIAIS */}
          <div className="flex gap-4">

            <a
              href="https://github.com/Alegomes2"
              target="_blank"
              className="
              p-2
              rounded
              bg-slate-800
              hover:bg-slate-700
              transition
              "
            >
              <Github size={18} />
            </a>

            <a
              href="https://linkedin.com/in/alexandregomessantos"
              target="_blank"
              className="
              p-2
              rounded
              bg-slate-800
              hover:bg-slate-700
              transition
              "
            >
              <Linkedin size={18} />
            </a>

            <a
              href="alexandrenine96@gmail.com"
              className="
              p-2
              rounded
              bg-slate-800
              hover:bg-slate-700
              transition
              "
            >
              <Mail size={18} />
            </a>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-gray-500 text-sm mt-8">

          © {new Date().getFullYear()} DevLab — All rights reserved.

        </div>

      </div>

    </footer>

  );

}

export default Footer;