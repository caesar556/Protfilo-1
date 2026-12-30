import { useEffect, useRef, useState } from "react";
import { authLogo } from "../assets";
import { styles } from "../utils/styles";
import { navLinks } from "../constants/constants";
import { gsap, useGSAP, MOTION } from "../utils/gsap";
import { usePrefersReducedMotion } from "../hooks";
import MobileNav from "./MobileNav";

const NavBar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScroll] = useState(false);
  const headerRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScroll(window.scrollY > 80);
        frame = 0;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.25] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        ".nav-fade",
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: MOTION.ease }
      );
    },
    { scope: headerRef, dependencies: [reducedMotion] }
  );

  return (
    <header
      ref={headerRef}
      className={`
        ${styles.paddingNav}
        fixed w-full z-[200] transition-all duration-300
        ${
          scrolled
            ? "header-nav border-b-2 border-b-red-700/80 backdrop-blur-md py-2 shadow-lg shadow-black/40"
            : "bg-transparent"
        }
      `}
    >
      <nav className="flex justify-between max-w-7xl items-center mx-auto">
        <a
          href="#home"
          className="nav-fade flex items-center gap-3"
          aria-label="Bilal Hussien — back to top"
        >
          <img
            className="w-12 h-12 object-contain border-2 border-red-800 rounded-full"
            src={authLogo}
            alt="Bilal Hussien"
            width="48"
            height="48"
          />
          <p className="text-[18px] text-white font-bold flex special-font">
            Bilal&nbsp;
            <b className="sm:block hidden text-[#ff3b1f]">♤ Hussien</b>
          </p>
        </a>

        <ul className="list-none sm:flex hidden flex-row gap-2 items-center">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                className={`
                  ${active === link.id ? "text-white bg-[#5A0000]" : "text-third"}
                  text-[15px] font-medium transition duration-300 hover-nav
                  py-2.5 px-5 rounded-lg inline-block
                `}
                href={`#${link.id}`}
                aria-current={active === link.id ? "page" : undefined}
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        <MobileNav active={active} />
      </nav>
    </header>
  );
};

export default NavBar;
