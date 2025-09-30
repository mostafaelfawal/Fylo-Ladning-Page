import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="sticky top-0 bg-main-background p-8 flex justify-center items-center"
    >
      <div className="flex justify-between w-200">
        <motion.img
          src="/images/logo.svg"
          alt="logo"
          className="md:w-fit w-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        <nav>
          <motion.ul
            className="text-gray-400 text-lg flex md:gap-8 gap-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <li className="hover:text-white hover:underline cursor-pointer">
              Features
            </li>
            <li className="hover:text-white hover:underline cursor-pointer">
              Team
            </li>
            <li className="hover:text-white hover:underline cursor-pointer">
              Sign In
            </li>
          </motion.ul>
        </nav>
      </div>
    </motion.header>
  );
}
