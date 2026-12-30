import { useRef } from "react";
import { styles } from "../utils/styles";
import { gsap, useGSAP, MOTION } from "../utils/gsap";
import { usePrefersReducedMotion } from "../hooks";
import { profile } from "../constants/constants";
import AmbientVideo from "./AmbientVideo";
import SplitText from "./SplitText";

const Hero = () => {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: MOTION.ease } });

      tl.fromTo(
        ".hero-content",
        { rotateY: -10, rotateX: 6, z: -60, force3D: true },
        { rotateY: 0, rotateX: 0, z: 0, duration: 0.9, ease: MOTION.ease },
        0
      )
        .fromTo(
          ".hero-line",
          { scaleY: 0 },
          { scaleY: 1, transformOrigin: "top center", duration: 0.7 }
        )
        .fromTo(
          ".hero-dot",
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.5 },
          0
        )
        .fromTo(
          ".hero-char",
          { opacity: 0, y: -24, x: -12 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            stagger: 0.025,
            duration: 0.6,
          },
          0.1
        )
        .fromTo(
          ".hero-fade",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.7 },
          0.45
        );

      gsap.to(".hero-parallax", {
        yPercent: 12,
        rotateX: 5,
        force3D: true,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-content", {
        y: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="w-screen h-dvh z-30 relative overflow-hidden stage-3d"
    >
      <div className="hero-parallax absolute inset-0">
        <AmbientVideo
          src="/videos/hero-2.mp4"
          poster="/videos/hero-2-poster.jpg"
          eager
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10 z-10" />

      <div
        id="video-frame"
        className="absolute  top-36 sm:left-32 left-10 right-6 sm:right-10 z-20 flex items-start sm:items-stretch  gap-4"
      >
        <div className="flex flex-col justify-center items-center mt-16 sm:mt-5">
          <div className="hero-dot w-5 h-5 rounded-full bg-[#ff0000]" />
          <div className="hero-line w-1 sm:h-80 h-40 bg-[#ff0000]" />
        </div>
        <div className="hero-content py-4  special-font">
          <SplitText
            as="h1"
            text={`Hi, I'm ${profile.shortName}`}
            className={`${styles.heroHeadText} text-white mt-12`}
            charClassName="hero-char"
          />
          <p className={`${styles.heroSubText} text-white-100 mt-2.5 hero-fade`}>
            I build <b className="text-[#ff3b1f]">full-stack</b> products —
            <br className="hidden sm:block" /> type-safe backends and accessible,
            animated <b className="text-[#ff3b1f]">interfaces.</b>
          </p>
        
          <div className="hero-fade flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-[#5A0000] hover:bg-[#8B0000] text-white font-bold border border-red-700 shadow-card"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-black/50 hover:bg-black/70 text-white font-bold border border-[#f99119]/60"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-third hover:text-white text-xs tracking-widest uppercase"
      >
        <span>Scroll</span>
        <span className="w-5 h-8 rounded-full border border-third/60 flex justify-center pt-1.5">
          <span className="w-1 h-2 rounded-full bg-[#f99119] hero-fade" />
        </span>
      </a>
    </section>
  );
};

export default Hero;
