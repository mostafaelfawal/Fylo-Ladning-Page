import { motion } from "framer-motion";
import { useState } from "react";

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
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

// Regex للتحقق من الإيميل
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function EnterFylo() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [correctEmail, setCorrectEmail] = useState<boolean>(false);

  function getStarted() {
    if (!email) {
      setError("Email is required");
      setCorrectEmail(false);
    } else if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setCorrectEmail(false);
    } else {
      setError("Thank you! Check your inbox");
      setCorrectEmail(true);
    }
  }

  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="flex justify-center items-center mt-20"
    >
      <motion.div
        variants={container}
        className="flex flex-col gap-6 text-center"
      >
        {/* العنوان */}
        <motion.h2
          variants={item}
          className="md:text-4xl text-3xl font-semibold"
        >
          Get early access today
        </motion.h2>

        {/* الوصف */}
        <motion.p variants={item} className="px-2 text-gray-300 max-w-186">
          It only takes a minute to sign up and our free starter tier is
          extremely generous. If you have any questions, our support team would
          be happy to help you.
        </motion.p>

        {/* الإيميل + الزرار */}
        <motion.div
          variants={container}
          className="flex md:flex-row flex-col items-center justify-between md:gap-15 gap-10"
        >
          <motion.input
            variants={item}
            onKeyDown={(e) => e.key === "Enter" && getStarted()}
            className={`rounded-full  font-semibold py-2 text-lg px-6 outline-none md:w-full w-80 ${
              error && !correctEmail
                ? "border-2 border-red-500"
                : "bg-white text-black border-2 border-green-500"
            }`}
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <motion.button
            variants={item}
            whileHover={{ scale: 1.05, opacity: 0.9 }}
            onClick={getStarted}
            className="bg-linear-to-br from-call-to-action to-call-for-action rounded-full font-semibold py-2 px-6 text-lg w-80"
          >
            Get Started For Free
          </motion.button>
        </motion.div>

        {/* رسالة الخطأ */}
        {error && (
          <motion.p
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`${
              correctEmail ? "text-green-500" : "text-red-500"
            } font-semibold text-left text-sm -mt-5 ml-5`}
          >
            {error}
          </motion.p>
        )}
      </motion.div>
    </motion.section>
  );
}
