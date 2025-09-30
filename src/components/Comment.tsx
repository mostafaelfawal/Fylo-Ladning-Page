import { motion } from "framer-motion";

type CommentProps = {
  avatar: string;
  name: string;
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Comment({ avatar, name }: CommentProps) {
  return (
    <motion.article
      variants={item}
      className="py-5 px-2 rounded bg-testimonials-background text-left max-w-88"
    >
      <p className="text-gray-300 mb-5">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eaque
        blanditiis explicabo, possimus corrupti dicta molestiae commodi
      </p>
      <div className="flex">
        <img
          className="mr-3 rounded-full size-10 object-cover"
          src={avatar}
          alt="avatarIMG"
        />
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-gray-300">Founder & CEO, Huddle</p>
        </div>
      </div>
    </motion.article>
  );
}
