import { motion } from "framer-motion";

function Logo() {

  return (

    <motion.h1
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}

      transition={{
        duration: 0.6
      }}

      className="
      text-2xl
      font-bold
      bg-gradient-to-r
      from-cyan-400
      to-blue-500
      text-transparent
      bg-clip-text
      "
    >

      DevLab

    </motion.h1>

  );

}

export default Logo;