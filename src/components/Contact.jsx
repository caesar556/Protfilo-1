import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Sectionwrapper, usePrefersReducedMotion } from "../hooks";
import { styles } from "../utils/styles";
import { gsap, useGSAP, MOTION } from "../utils/gsap";
import { profile } from "../constants/constants";
import { FaEnvelope, FaPhone, FaLocationDot, FaGithub, FaLinkedin } from "react-icons/fa6";
import AmbientVideo from "./AmbientVideo";

const loadLottie = () =>
  Promise.all([
    import("lottie-react"),
    import("../animation/Animation - 1733263918672.json"),
  ]);

const Contact = () => {
  const [lottieData, setLottieData] = useState(null);
  const [LottieComponent, setLottieComponent] = useState(null);
  const [loadingForm, setLoadingForm] = useState(false);
  const [status, setStatus] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const rootRef = useRef(null);
  const formRef = useRef(null);
  const lottieRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const node = rootRef.current;
    const load = () => {
      if (lottieData) return;
      loadLottie().then(([componentModule, dataModule]) => {
        setLottieComponent(() => componentModule.default);
        setLottieData(dataModule.default);
      });
    };

    if (!node || typeof IntersectionObserver === "undefined") {
      load();
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          lottieRef.current?.play();
        } else {
          lottieRef.current?.pause();
        }
      },
      { rootMargin: "150px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [lottieData, reducedMotion]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitForm = async (event) => {
    event.preventDefault();
    setLoadingForm(true);
    setStatus(null);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          form_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus({ type: "success", text: "Thanks! I will get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", text: "Something went wrong. Please email me directly." });
    } finally {
      setLoadingForm(false);
    }
  };

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        ".contact-reveal",
        { opacity: 0, x: 50, rotateY: 18, rotateX: 10, z: -90, force3D: true },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          rotateX: 0,
          z: 0,
          duration: 1,
          stagger: 0.1,
          ease: MOTION.ease,
          scrollTrigger: {
            trigger: rootRef.current,
            start: MOTION.revealStart,
            once: true,
          },
        }
      );

      gsap.to(".contact-bg", {
        yPercent: 8,
        rotateX: 4,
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
      ref={rootRef}
      className="min-h-[650px] relative overflow-hidden rounded-lg shadow-card stage-3d"
    >
      <AmbientVideo
        src="/videos/contact.mp4"
        poster="/videos/contact-poster.jpg"
        className="contact-bg"
      />
      <div className="absolute inset-0 bg-black/55 z-10" />

      <div className="relative z-20 h-full w-full flex justify-center xl:justify-start">
        <div className="w-full xl:w-1/2 px-4 xl:pl-10">
          <div className="bg-black/45 backdrop-blur-sm special-font sm:border border-red-900/50 my-14 max-w-[480px] mx-auto p-7 rounded-xl shadow-card contact-reveal">
            <p className={`${styles.sectionSubText}`}>Get in touch</p>
            <h2 className={`${styles.sectionHeadText} mb-3`}>
              <b>C</b>ontact.
            </h2>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-third mb-6">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <FaEnvelope aria-hidden="true" className="text-[#f99119]" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <FaPhone aria-hidden="true" className="text-[#f99119]" />
                {profile.phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <FaLocationDot aria-hidden="true" className="text-[#f99119]" />
                {profile.location}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <FaGithub aria-hidden="true" className="text-[#f99119]" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <FaLinkedin aria-hidden="true" className="text-[#f99119]" />
                LinkedIn
              </a>
            </div>

            <form onSubmit={handleSubmitForm} ref={formRef} className="flex flex-col gap-5">
              <label className="flex flex-col" htmlFor="contact-name">
                <span className="text-white font-medium mb-2">Your Name</span>
                <input
                  id="contact-name"
                  required
                  onChange={handleChange}
                  value={form.name}
                  type="text"
                  name="name"
                  placeholder="What's your good name?"
                  className="bg-tertiary font-medium border-none py-3 px-5 rounded-lg outline-none focus:ring-2 focus:ring-[#f99119]"
                />
              </label>
              <label className="flex flex-col" htmlFor="contact-email">
                <span className="text-white font-medium mb-2">Email</span>
                <input
                  id="contact-email"
                  required
                  onChange={handleChange}
                  value={form.email}
                  type="email"
                  name="email"
                  placeholder="Write your email"
                  className="bg-tertiary font-medium py-3 px-5 rounded-lg outline-none border-none focus:ring-2 focus:ring-[#f99119]"
                />
              </label>
              <label className="flex flex-col" htmlFor="contact-message">
                <span className="text-white font-medium mb-2">Your Message</span>
                <textarea
                  id="contact-message"
                  required
                  onChange={handleChange}
                  value={form.message}
                  rows={4}
                  name="message"
                  placeholder="What do you want to say?"
                  className="input bg-tertiary font-medium py-3 px-5 rounded-lg outline-none border-none focus:ring-2 focus:ring-[#f99119]"
                />
              </label>
              <button
                disabled={loadingForm}
                aria-busy={loadingForm}
                className={`bg-tertiary p-2 w-[96px] outline-none border-none rounded-lg text-[16px] font-medium ${
                  loadingForm
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-[#5A0000] hover:text-white"
                }`}
                type="submit"
              >
                {loadingForm ? "Sending..." : "Send"}
              </button>
              {status && (
                <p
                  role="status"
                  className={`text-[13px] ${
                    status.type === "success" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>

        {!reducedMotion && LottieComponent && lottieData && (
          <LottieComponent
            lottieRef={lottieRef}
            className="w-1/2 h-screen hidden xl:block p-6"
            animationData={lottieData}
            loop
            autoplay={false}
            rendererSettings={{ progressiveLoad: true, preserveAspectRatio: "xMidYMid meet" }}
          />
        )}
      </div>
    </section>
  );
};

const ContactSection = Sectionwrapper(Contact, "contact");
export default ContactSection;
