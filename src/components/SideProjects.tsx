import { sideProjects } from "@/data/portfolio";
import { PhoneCarousel } from "@/components/PhoneCarousel";

export function SideProjects() {
  return (
    <section id="projects" className="section overflow-clip" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" className="title" data-rise>
          Side Projects
        </h2>
        <p className="lead" data-rise>
          서비스 감각과 스택 실험을 이어가는 개인 프로젝트입니다.
        </p>
        {sideProjects.map((project) => (
          <article key={project.title} className="side">
            <div className="side-copy" data-rise>
              <p className="eyebrow">{project.status}</p>
              <h3>{project.title}</h3>
              <p className="side-summary">{project.summary}</p>
              <div className="chips">
                {project.stack.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="drop"
                className="btn mt-7"
              >
                GitHub ↗
              </a>
            </div>
            <PhoneCarousel images={project.images} title={project.title} />
          </article>
        ))}
      </div>
    </section>
  );
}
