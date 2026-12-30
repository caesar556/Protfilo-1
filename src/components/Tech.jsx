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

      gsap.set(".tech-badge", {
        opacity: 0,
        rotateY: -70,
        rotateX: 22,
        z: -120,
        scale: 0.85,
        force3D: true,
      });

      ScrollTrigger.batch(".tech-badge", {
        start: "top 94%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            z: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.035,
            ease: MOTION.ease,
            force3D: true,
            overwrite: true,
          }),
      });

      gsap.fromTo(
        ".tech-grid",
        { rotateX: 8, y: 24 },
        {
          rotateX: -6,
          y: -16,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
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
      <div className="tech-stage">
        <div className="tech-grid flex gap-x-8 gap-y-8 flex-wrap justify-center">
          {technologies.map((technology) => (
            <div key={technology.name} className="tech-badge" title={technology.name}>
              <div
                className={`tech-badge-inner w-20 h-20 sm:w-24 sm:h-24 border-2 ${technology.borderColor} text-center rounded-full p-3 flex items-center justify-center`}
              >
                <img
                  src={technology.icon}
                  alt={technology.name}
                  className="w-12 h-12 object-contain mx-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    
    </div>
  );
};

const TechSection = Sectionwrapper(Tech, "tech");
export default TechSection;
