import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION = {
  ease: "power3.out",
  easeInOut: "power3.inOut",
  duration: 0.8,
  stagger: 0.08,
  revealStart: "top 85%",
  revealEnd: "top 55%",
};

export { gsap, ScrollTrigger, useGSAP };
