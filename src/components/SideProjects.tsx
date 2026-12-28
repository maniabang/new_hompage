import Image from "next/image";
import { sideProjects } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MobileCollapse } from "@/components/MobileCollapse";

export function SideProjects() {
  return (
    <section id="projects" className="px-3 py-10 sm:px-5 sm:py-20" aria-labelledby="projects-title">
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <ScrollReveal>
          <h2
            id="projects-title"
            className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight tracking-[-0.03em] sm:text-5xl"
          >
            Side Projects
          </h2>
          <p className="mt-3 max-w-lg break-keep text-[15px] text-[var(--text-soft)] sm:text-lg">
            서비스 감각과 스택 실험을 이어가는 개인 프로젝트입니다.
          </p>
        </ScrollReveal>

        <div className="mt-7 space-y-4 sm:mt-10 sm:space-y-8" data-stagger>
          {sideProjects.map((project) => (
            <article
              key={project.title}
              data-stagger-item
              data-cursor="drop"
              className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--chip-bg)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
            >
              <div className="grid gap-0 lg:grid-cols-[0.78fr_1.22fr]">
                <div className="p-5 sm:p-8 lg:flex lg:flex-col lg:items-start lg:justify-center">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-[1.75rem]">
                      {project.title}
                    </h3>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-3 break-keep text-[15px] leading-relaxed text-[var(--text-soft)] sm:text-base">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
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
                    className="mt-4 inline-block text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline sm:mt-5"
                  >
                    GitHub ↗
                  </a>

                  <MobileCollapse moreLabel="미리보기 더보기" lessLabel="미리보기 접기">
                    <div className="mt-4 grid grid-cols-2 gap-2 md:hidden">
                      {project.images.slice(0, 4).map((src) => (
                        <div key={src} className="relative aspect-[9/16] overflow-hidden rounded-xl">
                          <Image src={src} alt="" fill className="object-cover object-top" sizes="160px" />
                        </div>
                      ))}
                    </div>
                  </MobileCollapse>
                </div>

                <div className="phones hidden grid-cols-4 items-start gap-3 px-6 pb-0 pt-10 md:grid lg:gap-4 lg:px-8">
                  {project.images.slice(0, 4).map((src, index) => (
                    <div key={src} className={`phone ${index % 2 ? "mt-10" : ""}`}>
                      <Image src={src} alt="" fill className="object-cover object-top" sizes="220px" />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
