import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

function ProjectCard({ title, description, image, tech, repo, demo }) {

  return (

    <motion.div

      /* animação quando o card aparece */
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}

      /* animação ao passar o mouse */
      whileHover={{ scale: 1.05 }}

      transition={{ duration: 0.4 }}

      className="
      group
      relative
      rounded-xl
      overflow-hidden
      bg-slate-900
      border border-cyan-500/20
      shadow-lg
      hover:shadow-cyan-500/30
      transition
      "

    >

      {/* IMAGEM */}
      <div className="relative overflow-hidden">

        <img
          src={image}
          alt={title}
          className="
          w-full
          h-52
          object-cover
          transition
          duration-500
          group-hover:scale-110
          "
        />

        {/* OVERLAY GRADIENT */}
        <div
          className="
          absolute inset-0
          bg-gradient-to-t
          from-black/70
          to-transparent
          "
        />

      </div>

      {/* CONTEÚDO */}
      <div className="p-6">

        {/* TÍTULO */}
        <h3 className="text-xl font-bold text-cyan-400 mb-2">
          {title}
        </h3>

        {/* DESCRIÇÃO */}
        <p className="text-gray-400 text-sm mb-4">
          {description}
        </p>

        {/* STACK */}
        <div className="flex flex-wrap gap-2 mb-5">

          {tech.map((item, index) => (

            <span
              key={index}
              className="
              text-xs
              px-2
              py-1
              rounded
              bg-cyan-500/10
              text-cyan-300
              "
            >
              {item}
            </span>

          ))}

        </div>

        {/* LINKS */}
        <div className="flex gap-3">

          <a
            href={repo}
            target="_blank"
            className="
            flex items-center gap-2
            text-sm
            px-3 py-2
            rounded
            bg-slate-800
            hover:bg-slate-700
            transition
            "
          >

            <Github size={16} />
            Code

          </a>

          <a
            href={demo}
            target="_blank"
            className="
            flex items-center gap-2
            text-sm
            px-3 py-2
            rounded
            bg-cyan-500
            text-black
            font-semibold
            hover:bg-cyan-400
            transition
            "
          >

            <ExternalLink size={16} />
            Demo

          </a>

        </div>

      </div>

      {/* GLOW EFFECT */}
      <div
        className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition
        pointer-events-none
        bg-gradient-to-r
        from-transparent
        via-cyan-500/20
        to-transparent
        blur-2xl
        "
      />

    </motion.div>

  );

}

export default ProjectCard;