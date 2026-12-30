import { useRef } from "react";
import { Sectionwrapper, usePrefersReducedMotion } from "../hooks";
import { styles } from "../utils/styles";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "../utils/gsap";
import ProjectCard from "./ProjectCard";
import { projects } from "../constants/constants";

const Projects = () => {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        ".projects-reveal",
        { opacity: 0, y: 32, rotateX: 14, z: -60, force3D: true },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          z: 0,
          duration: MOTION.duration,
          stagger: MOTION.stagger,
          ease: MOTION.ease,
          scrollTrigger: {
            trigger: rootRef.current,
            start: MOTION.revealStart,
            once: true,
          },
        }
      );

      gsap.set(".project-card", {
        opacity: 0,
        y: 44,
        scale: 0.92,
        rotateY: -35,
        rotateX: 16,
        z: -120,
        force3D: true,
      });
      ScrollTrigger.batch(".project-card", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            z: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: MOTION.ease,
            force3D: true,
            overwrite: true,
          }),
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={rootRef} className="stage-3d-deep">
      <div className="special-font mb-10">
        <p className={`${styles.sectionSubText} projects-reveal`}>My work</p>
        <h2 className={`${styles.sectionHeadText} projects-reveal`}>
          <b>p</b>rojects.
        </h2>
        <p className="text-third max-w-3xl leading-[30px] text-[17px] mt-4 projects-reveal">
          Production platforms, open-source security tooling, and accessible
          interfaces — built with TypeScript, React, Next.js, NestJS, Go, and
          PostgreSQL.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </div>
  );
};

const ProjectsSection = Sectionwrapper(Projects, "projects");
export default ProjectsSection;
