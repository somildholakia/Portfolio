import { FaExternalLinkAlt } from "react-icons/fa";
import { aboutLinks as links, projects } from "./portfolio.js";
import "./selected-work.css";

const external = { target: "_blank", rel: "noreferrer" };

function Project({ project }) {
  const { name, kind, image, description, stack, live, repo } = project;
  return (
    <article className="card">
      <a className="shot" href={live} {...external} aria-label={`Open ${name}`}>
        <img src={image} alt={`${name} screenshot`} loading="lazy" width="1440" height="900" />
      </a>
      <div className="card-copy">
        <span className="label">{kind}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <ul className="stack" aria-label="Technologies">
          {stack.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="card-links">
          <a href={live} {...external}>Try the app <FaExternalLinkAlt /></a>
          <a href={repo} {...external}>Source code <FaExternalLinkAlt /></a>
        </div>
      </div>
    </article>
  );
}

export default function SelectedWork() {
  return (
    <section className="work" id="projects">
      <div className="wrap">
        <div className="sec-head">
          <div><span className="label">Portfolio</span><h2>Selected work</h2></div>
          <p>A few projects I’ve shipped or helped build. Open the apps or go straight to the source.</p>
        </div>
        <div className="grid">
          {projects.map((project) => <Project key={project.name} project={project} />)}
        </div>
        <a href={links.github + "?tab=repositories"} {...external} className="all">
          More on GitHub <FaExternalLinkAlt />
        </a>
      </div>
    </section>
  );
}
