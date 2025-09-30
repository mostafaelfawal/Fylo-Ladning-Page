import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0, x: -200 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      when: "beforeChildren",
      staggerChildren: 0.4,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function GetStarted() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center gap-8"
    >
      <motion.img
        variants={item}
        src="/images/illustration-intro.png"
        alt="illustration-intro"
      />

      <motion.h1
        variants={item}
        className="sm:text-4xl text-3xl font-semibold max-w-187 text-center"
      >
        All your files in one secure location, accessible anywhere.
      </motion.h1>

      <motion.p
        variants={item}
        className="text-lg text-gray-300 max-w-130 text-center"
      >
        Fylo stores all your most important files in one secure location. Access
        them wherever you need, share and collaborate with friends, family, and
        co-workers.
      </motion.p>

      <motion.button
        variants={item}
        whileHover={{ scale: 1.05, opacity: 0.9 }}
        whileTap={{ scale: 0.95 }}
        className="bg-linear-to-br from-call-to-action to-call-for-action rounded-full w-60 font-semibold py-4 text-lg"
      >
        Get Started
      </motion.button>
    </motion.section>
  );
}
