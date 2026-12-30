import { useRef } from "react";
import { authLogo } from "../assets";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter, FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { gsap, useGSAP, MOTION } from "../utils/gsap";
import { usePrefersReducedMotion } from "../hooks";
import { profile } from "../constants/constants";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/share/18DdZfRToZ/", Icon: FaFacebook },
  { label: "X (Twitter)", href: "https://x.com/Belal89493", Icon: FaXTwitter },
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
];

const Footer = () => {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        ".footer-fade",
        { opacity: 0, y: 16, rotateX: 16, z: -40, force3D: true },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          z: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: MOTION.ease,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 95%",
            once: true,
          },
        }
      );
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <footer
      ref={rootRef}
      className="py-4 px-4 sm:px-16 bg-black flex flex-wrap justify-between items-center gap-4 border-t border-red-900/40"
    >
      <div className="footer-fade flex gap-3 items-center">
        <img
          className="w-12 h-12 object-contain border-2 border-red-800 rounded-full"
          src={authLogo}
          alt=""
          width="48"
          height="48"
          loading="lazy"
        />
        <div>
          <p className="text-[17px] cursor-pointer text-white font-bold flex items-center special-font">
            Bilal&nbsp;
            <b className="sm:inline hidden text-[#ff3b1f]">♤ Hussien</b>
          </p>
          <p className="text-[11px] text-third">{profile.role}</p>
        </div>
      </div>

      <ul className="footer-fade flex gap-5 items-center text-[19px] text-[#ff3b1f]">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hover:text-[#f99119]"
            >
              <Icon />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
