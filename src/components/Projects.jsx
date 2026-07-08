import { PROJECTS } from "../constants";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const Projects = () => {
 return (
  <div className="border-b border-neutral-800 pb-4 lg:mb-24 ">
   <motion.h2 whileInView={{y:0, opacity:1}} initial={{y:-100, opacity:0}} transition={{duration:0.5}} className="my-20 text-center text-5xl">
    Projects
   </motion.h2>
   <div>
    {PROJECTS.map((project , index) => (
      <div key={index} className="mb-8 flex flex-wrap lg:justify-center">
        <motion.div whileInView={{x:0, opacity:1}} initial={{x:-100, opacity:0}} transition={{duration:1}} className="w-full lg:w-1/4">
          <img src={project.image} alt={project.title} width={200} height={200} className="mb-4 rounded-md"/>
        </motion.div>
        <motion.div whileInView={{x:0, opacity:1}} initial={{x:100, opacity:0}} transition={{duration:1.5}} className="lg:pt-5 w-full max-w-xl lg:w-3/4" >
          <h6 className="mb-2 font-semibold">{project.title}</h6>
          <p className="mb-4 text-neutral-400">{project.description}</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-cyan-300"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-neutral-200 transition hover:text-cyan-300"
              >
                <FaGithub />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-neutral-200 transition hover:text-cyan-300"
              >
                <FaExternalLinkAlt />
                Live
              </a>
            )}
          </div>
        </motion.div>
      </div>
    ))}
   </div>
  </div>
 );
};

export default Projects;
