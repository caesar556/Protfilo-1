import { useRef } from "react";
import { styles } from "../utils/styles";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { experiences } from "../constants/constants";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "../utils/gsap";
import { usePrefersReducedMotion } from "../hooks";
import AmbientVideo from "./AmbientVideo";
import SplitText from "./SplitText";

const ExperienceCard = ({ experience, index }) => (
  <VerticalTimelineElement
    id={`experience-${index}`}
    contentStyle={{ background: "#6A0000", color: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
    contentArrowStyle={{ borderRight: "7px solid #7A0000" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg, boxShadow: "0 0 0 4px rgba(255,255,255,0.1)" }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <img
          src={experience.icon}
          alt=""
          aria-hidden="true"
          className="w-[60%] h-[60%] object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    }
  >
    <div className="story-card-body">
      <h3 className="text-white text-[16px] sm:text-[20px] font-bold">
        {experience.title}
      </h3>
      <p className="text-[#ffd9b3] text-[12px] sm:text-[13px] font-medium mt-1">
        {experience.company}
      </p>
      <ul className="mt-3 list-disc ml-5 space-y-2">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[12px] sm:text-[14px] pl-1 leading-relaxed"
          >
            {point}
          </li>
        ))}
      </ul>
      {experience.liveUrl && (
        <a
          href={experience.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-[13px] font-semibold text-[#f99119] hover:text-white"
        >
          View live site ↗
        </a>
      )}
    </div>
  </VerticalTimelineElement>
);

const Story = () => {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        ".story-char",
        { opacity: 0, x: -24, rotateY: -45, z: -40, force3D: true },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          z: 0,
          duration: 0.6,
          stagger: 0.025,
          ease: MOTION.ease,
          scrollTrigger: {
            trigger: ".story-heading",
            start: MOTION.revealStart,
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".story-heading-title",
        { opacity: 0, y: 28, rotateX: 18, z: -70, force3D: true },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          z: 0,
          duration: MOTION.duration,
          delay: 0.15,
          ease: MOTION.ease,
          scrollTrigger: {
            trigger: ".story-heading",
            start: MOTION.revealStart,
            once: true,
          },
        }
      );

      gsap.set(".story-card-body", {
        opacity: 0,
        rotateY: -22,
        rotateX: 8,
        x: -28,
        force3D: true,
      });
      ScrollTrigger.batch(".story-card-body", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            x: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: MOTION.ease,
            force3D: true,
            overwrite: true,
          }),
      });

      gsap.to(".story-bg", {
        yPercent: 10,
        rotateX: 5,
        force3D: true,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="story"
      ref={rootRef}
      className="relative min-h-screen overflow-hidden scroll-mt-0 stage-3d-deep"
    >
      <div className="story-bg absolute inset-0">
        <AmbientVideo
          src="/videos/story.mp4"
          poster="/videos/story-poster.jpg"
        />
      </div>
      <div className="absolute inset-0 bg-black/55 z-10" />

      <div className="relative z-20 w-full">
        <div className="story-heading special-font w-full text-center py-16 tracking-widest">
          <SplitText
            as="p"
            text="Welcome in my world"
            className={styles.sectionSubText}
            charClassName="story-char"
          />
          <h2 className={`${styles.sectionHeadText} story-heading-title`}>
            <b>m</b>y <b>e</b>xperience.
          </h2>
        </div>
        <div className="w-full pb-10">
          <VerticalTimeline>
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.title}
                index={index}
                experience={experience}
              />
            ))}
          </VerticalTimeline>
        </div>
      </div>
    </section>
  );
};

export default Story;
