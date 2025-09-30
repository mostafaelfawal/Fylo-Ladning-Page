import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function FyloWorks() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="flex justify-center items-center"
    >
      <div className="flex md:flex-row flex-col gap-5 h-fit">
        {/* الصورة */}
        <motion.img
          variants={item}
          className="w-100"
          src="/images/illustration-stay-productive.png"
          alt="illustration-stay-productive"
        />

        {/* النصوص */}
        <motion.div
          variants={container}
          className="px-3 flex flex-col gap-5 text-left items-start max-w-130"
        >
          <motion.h2
            variants={item}
            className="text-3xl font-semibold text-left max-w-87"
          >
            Stay productive, wherever you are
          </motion.h2>

          <motion.p variants={item} className="text-gray-300">
            Never let location be an issue when accessing your files. Fylo has
            you covered for all of your file storage needs.
          </motion.p>

          <motion.p variants={item} className="text-gray-300">
            Securely share files and folders with friends, family and colleagues
            for live collaboration. No email attachments required.
          </motion.p>

          <motion.button
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="hover:text-white flex justify-center items-center gap-1 underline text-call-to-action"
          >
            See how Fylo works
            <img src="/images/icon-arrow.svg" alt="icon-arrow" />
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
