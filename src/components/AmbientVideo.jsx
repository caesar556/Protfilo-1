import { useEffect, useRef, useState } from "react";
import Loader from "./Loader";
import { usePrefersReducedMotion } from "../hooks";

const AmbientVideo = ({ src, poster, eager = false, className = "" }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(eager);
  const [tabVisible, setTabVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!ready) {
      const timer = window.setTimeout(() => setReady(true), 1200);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [ready]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    if (inView && tabVisible) {
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [eager, inView, tabVisible, reducedMotion, ready]);

  return (
    <div ref={containerRef} className={`absolute inset-0 h-full w-full ${className}`}>
      {!ready && !reducedMotion && <Loader />}
      <video
        ref={videoRef}
        className={`object-cover h-full w-full transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        src={reducedMotion ? undefined : src}
        poster={poster}
        loop
        muted
        playsInline
        disablePictureInPicture
        preload={eager && !reducedMotion ? "metadata" : "none"}
        aria-hidden="true"
        tabIndex={-1}
        onLoadedData={() => setReady(true)}
        onError={() => setReady(true)}
      />
    </div>
  );
};

export default AmbientVideo;
