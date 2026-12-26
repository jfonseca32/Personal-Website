import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { getImageUrl } from "../utils/utils";
import { useNavigate } from "react-router-dom";

interface ProjectCardData {
  title: string;
  description?: ReactNode;
  tags?: string[];
  image?: string;
  xlink?: string;
}

interface TagDetails {
  name: string;
}

export default function ProjectCard(props: ProjectCardData) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();

  const isInternal =
    props.xlink?.startsWith("/") && !props.xlink.endsWith(".pdf");

  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.1 }}
      className="relative flex max-w-full flex-col rounded-lg border border-white/10 bg-white/5 shadow-md backdrop-blur transition hover:bg-white/10 hover:shadow-lg hover:ring-1 hover:ring-white/10"
    >
      {props.image && (
        <div className="h-48 w-full overflow-hidden rounded-t-lg bg-white/5">
          <img
            src={getImageUrl(props.image)}
            alt={props.title}
            draggable={false}
            onLoad={() => setImageLoaded(true)}
            className={`h-full w-full select-none object-cover object-center transition-opacity duration-700 ease-in ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      )}

      <div className="flex flex-grow flex-col p-5">
        <h5 className="text-xl font-bold tracking-tight text-white">
          <a
            href={props.xlink}
            target={isInternal ? undefined : "_blank"}
            rel={isInternal ? undefined : "noopener noreferrer"}
            onClick={(event) => {
              if (isInternal && props.xlink) {
                event.preventDefault();
                navigate(props.xlink);
              }
            }}
            className="after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-slate-300"
          >
            {props.title}
          </a>
        </h5>

        {props.description && (
          <p className="mt-2 text-sm font-normal text-slate-300">
            {props.description}
          </p>
        )}

        {props.tags && props.tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {props.tags.map((tag) => (
              <Tag key={tag} name={tag} />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function Tag(props: TagDetails) {
  return (
    <span className="text-nowrap rounded-2xl bg-slate-300 bg-opacity-15 px-2.5 py-1 text-xs text-slate-300">
      {props.name}
    </span>
  );
}
