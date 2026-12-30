import { useRef } from "react";
import { technologies } from "../constants/constants";
import { Sectionwrapper, usePrefersReducedMotion } from "../hooks";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "../utils/gsap";

const Tech = () => {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.set(".tech-badge", { opacity: 0, rotateY: 70, y: 20 });
      ScrollTrigger.batch(".tech-badge", {
        start: "top 94%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            rotateY: 0,
            y: 0,
            duration: 0.7,
            stagger: 0.04,
            ease: MOTION.ease,
            overwrite: true,
          }),
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={rootRef} className="text-center">
      <p className="text-third uppercase tracking-wider text-sm mb-3 special-font">
        Tech stack
      </p>
      <h2 className="text-white font-black text-3xl sm:text-5xl mb-10 special-font">
        <b>t</b>ools &amp; <b>t</b>echnologies.
      </h2>
      <div className="flex gap-x-8 gap-y-8 flex-wrap justify-center">
        {technologies.map((technology) => (
          <div
            key={technology.name}
            title={technology.name}
            className={`tech-badge shadow-2xl shadow-black w-20 h-20 sm:w-24 sm:h-24 border-2 ${technology.borderColor} text-center rounded-full p-3 bg-black flex items-center justify-center hover:-translate-y-1 transition-transform duration-300`}
          >
            <img
              src={technology.icon}
              alt={technology.name}
              className="w-12 h-12 object-contain mx-auto"
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>    
    </div>
  );
};

const TechSection = Sectionwrapper(Tech, "tech");
export default TechSection;
