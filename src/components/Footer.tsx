import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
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

export default function Footer() {
  return (
    <motion.footer
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="bg-footer-background flex justify-center py-10 mt-20"
    >
      <motion.div variants={container} className="flex flex-col gap-8">
        {/* اللوجو */}
        <motion.img
          variants={item}
          src="/images/logo.svg"
          alt="logo"
          className="w-fit h-fit"
        />

        <motion.div
          variants={container}
          className="flex md:flex-row flex-col gap-12 justify-between text-gray-300"
        >
          {/* العنوان */}
          <motion.div variants={item} className="flex gap-7">
            <img
              src="/images/icon-location.svg"
              alt="icon-location"
              className="w-fit h-fit mt-2"
            />
            <p className="max-w-87">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>
          </motion.div>

          {/* الهاتف و الإيميل */}
          <motion.div variants={item} className="flex flex-col gap-4">
            <div className="flex gap-7">
              <img
                src="/images/icon-phone.svg"
                alt="icon-phone"
                className="w-fit h-fit"
              />
              <p>+201151083509</p>
            </div>
            <div className="flex gap-7">
              <img
                src="/images/icon-email.svg"
                alt="icon-email"
                className="w-fit h-fit"
              />
              <p>armostafa982@gmail.com</p>
            </div>
          </motion.div>

          {/* روابط 1 */}
          <motion.div variants={item} className="flex flex-col gap-4">
            {["About Us", "Jobs", "Press", "Blog"].map((text) => (
              <button
                key={text}
                className="text-left hover:font-semibold hover:text-white duration-200 transition-colors"
              >
                {text}
              </button>
            ))}
          </motion.div>

          {/* روابط 2 */}
          <motion.div variants={item} className="flex flex-col gap-4">
            {["Contact Us", "Terms", "Privacy"].map((text) => (
              <button
                key={text}
                className="text-left hover:font-semibold hover:text-white duration-200 transition-colors"
              >
                {text}
              </button>
            ))}
          </motion.div>

          {/* أيقونات السوشيال ميديا */}
          <motion.div variants={item} className="flex md:justify-start justify-center gap-4 text-white">
            {[FaFacebook, FaTwitter, FaInstagram].map((Icon, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="hover:border-call-to-action hover:text-call-to-action duration-200 rounded-full border border-gray-300 flex justify-center items-center h-fit p-2"
              >
                <Icon />
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
