import { useRef } from "react";
import { styles } from "../utils/styles";
import { Sectionwrapper, usePrefersReducedMotion } from "../hooks";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "../utils/gsap";
import { profile, services } from "../constants/constants";
import CardElement from "./Card";

const About = () => {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        ".about-reveal",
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

      gsap.set(".about-card", {
        opacity: 0,
        y: 40,
        scale: 0.96,
        rotateY: -45,
        rotateX: 16,
        z: -100,
        force3D: true,
      });
      ScrollTrigger.batch(".about-card", {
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
            duration: 0.8,
            stagger: 0.1,
            ease: MOTION.ease,
            force3D: true,
            overwrite: true,
          }),
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <div id="about-inner" ref={rootRef} className="stage-3d">
      <div className="special-font about-reveal">
        <p className={`${styles.sectionSubText}`}>Introduction</p>
        <h2 className={`${styles.sectionHeadText}`}>
          <b>O</b>verview.
        </h2>
      </div>

      <p className="text-third max-w-4xl leading-[30px] text-[17px] mt-5 about-reveal">
        {profile.summary}
      </p>

      <div className="flex flex-wrap gap-6 mt-14 justify-center sm:justify-start">
        {services.map((service) => (
          <CardElement key={service.title} {...service} />
        ))}
      </div>
    </div>
  );
};

const AboutSection = Sectionwrapper(About, "about");
export default AboutSection;
