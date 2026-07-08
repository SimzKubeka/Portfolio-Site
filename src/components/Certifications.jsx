import { CERTIFICATIONS } from "../constants";
import { FaAws } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import { motion } from "framer-motion";

const Certifications = () => {
 return (
  <div className="mt-14">
   <motion.h3
    whileInView={{ y: 0, opacity: 1 }}
    initial={{ y: 40, opacity: 0 }}
    transition={{ duration: 0.5 }}
    className="mb-6 text-center text-3xl text-neutral-300"
   >
    Cloud Credentials
   </motion.h3>
   <div className="flex flex-wrap justify-center gap-4">
    {CERTIFICATIONS.map((cert) => (
     <motion.div
      key={cert.title}
      whileInView={{ scale: 1, opacity: 1 }}
      initial={{ scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full border border-neutral-800 bg-neutral-950/70 p-5 sm:w-[20rem]"
     >
      <div className="mb-3 flex items-center justify-between gap-4">
       <div className="flex items-center gap-3">
        {cert.title.includes("AWS") ? (
         <FaAws className="text-3xl text-orange-300" />
        ) : (
         <HiOutlineSparkles className="text-3xl text-cyan-300" />
        )}
        <h4 className="text-lg font-medium text-neutral-100">{cert.title}</h4>
       </div>
       <span className="shrink-0 rounded bg-cyan-950 px-2 py-1 text-xs font-semibold tracking-wide text-cyan-200">
        {cert.status}
       </span>
      </div>
      <p className="text-sm leading-6 text-neutral-400">{cert.detail}</p>
     </motion.div>
    ))}
   </div>
  </div>
 );
};

export default Certifications;
