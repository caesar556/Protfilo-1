import { Tilt } from "react-tilt";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { usePrefersReducedMotion } from "../hooks";

const ProjectCard = ({
  name,
  image,
  description,
  tags,
  source_code_link,
  liveUrl,
  highlight,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const card = (
    <div className="project-card card-3d shadow-card p-[1px] rounded-2xl green-pink-gradient h-full">
      <article className="card-color flex flex-col h-full rounded-2xl overflow-hidden">
        <div className="relative w-full aspect-[5/3] bg-black/40 overflow-hidden">
          <img
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-[1.03]"
            src={image}
            alt={`${name} preview`}
            width="800"
            height="480"
            loading="lazy"
            decoding="async"
          />
          {highlight && (
            <span className="project-badge-3d absolute bottom-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/75 text-[#f99119] border border-[#f99119]/40">
              {highlight}
            </span>
          )}
        </div>

        <div className="flex flex-col flex-1 p-5">
          <h3 className="text-white font-bold text-[20px] sm:text-[22px] mb-3">
            {name}
          </h3>
          <p className="text-[14px] text-third leading-relaxed flex-1">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag) => (
              <span
                key={`${name}-${tag.name}`}
                className={`text-[12px] font-medium ${tag.color}`}
              >
                #{tag.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-white/10">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo of ${name}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5A0000] hover:bg-[#8B0000] text-white text-[13px] font-semibold border border-red-700"
              >
                Live Demo <FaArrowUpRightFromSquare aria-hidden="true" />
              </a>
            )}
            {source_code_link && (
              <a
                href={source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code of ${name} on GitHub`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black/40 hover:bg-black/70 text-white text-[13px] font-semibold border border-white/15"
              >
                <FaGithub aria-hidden="true" /> Source
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );

  if (reducedMotion) return card;

  return (
    <Tilt options={{ max: 8, scale: 1, speed: 600, perspective: 1200 }}>
      {card}
    </Tilt>
  );
};

export default ProjectCard;
