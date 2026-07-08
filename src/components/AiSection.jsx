import { AI_FOCUS } from "../constants";
import { motion } from "framer-motion";
import { HiOutlineCpuChip } from "react-icons/hi2";

const AiSection = () => {
 return (
  <section className="border-b border-neutral-800 pb-16 lg:mb-24">
   <motion.h2
    whileInView={{ y: 0, opacity: 1 }}
    initial={{ y: -80, opacity: 0 }}
    transition={{ duration: 0.5 }}
    className="my-20 text-center text-5xl"
   >
    AI{" "}
    <span className="text-neutral-500">Practice</span>
   </motion.h2>
   <div className="grid gap-4 md:grid-cols-2">
    {AI_FOCUS.map((item, index) => (
     <motion.article
      key={item.title}
      whileInView={{ y: 0, opacity: 1 }}
      initial={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="border border-neutral-800 bg-neutral-950/70 p-5"
     >
      <div className="mb-4 flex items-center gap-3 text-cyan-300">
       <HiOutlineCpuChip className="text-2xl" />
       <h3 className="text-xl font-medium text-neutral-100">{item.title}</h3>
      </div>
      <p className="text-sm leading-7 text-neutral-400">{item.description}</p>
     </motion.article>
    ))}
   </div>
  </section>
 );
};

export default AiSection;
