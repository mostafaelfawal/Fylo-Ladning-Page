import { motion } from "framer-motion";
import Comment from "./Comment";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 }, // كل Comment يتأخر 0.3 ثانية
  },
};

export default function Comments() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="flex justify-center items-center"
    >
      <div>
        <img src="/images/bg-quotes.png" alt="quotes" />
        <div className="flex sm:flex-row flex-col gap-5 -mt-3 pl-3">
          <Comment
            avatar="/images/profile-1.jpg"
            name="Satish Patel"
          />
          <Comment
            avatar="/images/profile-2.jpg"
            name="Bruce McKenzie"
          />
          <Comment
            avatar="/images/profile-3.jpg"
            name="Iva Boyd"
          />
        </div>
      </div>
    </motion.section>
  );
}
