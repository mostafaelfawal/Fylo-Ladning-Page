import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";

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

export default function Services() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="flex justify-center items-center"
    >
      <div className="flex flex-col gap-16">
        <div className="flex md:flex-row flex-col justify-between gap-10">
          <motion.div variants={item}>
            <ServiceCard
              img="/images/icon-access-anywhere.svg"
              title="Access your files, anywhere"
              description="The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere."
            />
          </motion.div>

          <motion.div variants={item}>
            <ServiceCard
              img="/images/icon-security.svg"
              title="Security you can trust"
              description="2-factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files."
            />
          </motion.div>
        </div>

        <div className="flex md:flex-row flex-col justify-between gap-10">
          <motion.div variants={item}>
            <ServiceCard
              img="/images/icon-collaboration.svg"
              title="Real-time collaboration"
              description="Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required."
            />
          </motion.div>

          <motion.div variants={item}>
            <ServiceCard
              img="/images/icon-any-file.svg"
              title="Store any type of file"
              description="Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared."
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
