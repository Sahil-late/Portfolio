'use client'
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";
import Link from "next/link";
import { ToastContainer, toast, Bounce } from "react-toastify";

export function ProjectGrid() {
  return (
    <section id="work" className="container-width py-16 sm:py-20">
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">
            Selected work
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Things I&apos;ve built<span className="text-accent">.</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          A selection of projects, experiments and digital products.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (

          project.link ? <Link href={project.link} target="_blank"
            key={project.number}>
            <article

              className="group rounded-2xl border border-white/10 bg-surface p-7 transition-colors hover:border-accent/50 sm:p-9"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm text-muted">
                  / {project.number}
                </span>
                <ArrowUpRight
                  className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>

              <p className="mb-3 text-xs uppercase tracking-widest text-accent">
                {project.category}
              </p>

              <h3 className="mb-4 font-display text-2xl font-semibold sm:text-3xl">
                {project.name}
              </h3>

              <p className="mb-7 max-w-lg text-sm leading-7 text-muted">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <span className="text-xs text-muted">
                {project.status}
              </span>
            </article>
          </Link>
            : <article
              onClick={() => toast.warning(<span className='uppercase'>sorry but project is not deployed yet</span>, {
                autoClose: 2500,
                theme: 'dark'
              })}
              key={project.number}
              className="group rounded-2xl border border-white/10 bg-surface p-7 transition-colors hover:border-accent/50 sm:p-9"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm text-muted">
                  / {project.number}
                </span>
                <ArrowUpRight
                  className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>

              <p className="mb-3 text-xs uppercase tracking-widest text-accent">
                {project.category}
              </p>

              <h3 className="mb-4 font-display text-2xl font-semibold sm:text-3xl">
                {project.name}
              </h3>

              <p className="mb-7 max-w-lg text-sm leading-7 text-muted">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <span className="text-xs text-muted">
                {project.status}
              </span>
            </article>
        ))}
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </section>
  );
}
