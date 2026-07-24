import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-[9999]">

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "linear",
        }}
        className="w-20 h-20 rounded-full border-4 border-cyan-500 border-t-transparent"
      />

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="text-4xl font-bold text-white mt-8"
      >
        Bhumika
      </motion.h1>

      <p className="text-slate-400 mt-3">
        Frontend Developer
      </p>

    </div>
  );
}

export default Loader;