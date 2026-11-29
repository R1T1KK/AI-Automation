import { Link } from 'react-router-dom';
import {
  Check,
  ArrowRight,
  Image as ImageIcon,
  ExternalLink,
  Cpu,
  Briefcase,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import CTA from '../components/CTA';
import { FadeIn } from '../components/MotionPrimitives';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <>
      <PageHead
        title="Projects"
        description="Explore our real-world AI automation implementations, including the Fair Aircon WhatsApp AI Booking System."
      />

      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-subtle-grid border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Portfolio
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
                Real-World Automation Projects
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                Selected implementations showing how we integrate WhatsApp AI, booking workflows,
                and automated data recording for local service businesses.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {projects.map((project) => (
            <FadeIn key={project.id}>
              <article className="glass-panel rounded-3xl p-7 sm:p-10 lg:p-12 border border-slate-700/60">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-300">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-medium text-slate-300">
                    {project.status}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  {project.title}
                </h2>
                <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
                  {project.description}
                </p>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-7">
                    {/* Business Use Case */}
                    {project.businessUseCase && (
                      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-violet-300 flex items-center gap-2">
                          <Briefcase className="w-4 h-4" aria-hidden="true" />
                          Business Use Case
                        </h3>
                        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                          {project.businessUseCase}
                        </p>
                      </div>
                    )}

                    {/* Features */}
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                        Key Features Implemented
                      </h3>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2.5 text-sm text-slate-200 bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-3"
                          >
                            <Check
                              className="w-4 h-4 text-blue-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technology */}
                    {project.technology && (
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-violet-400" aria-hidden="true" />
                          Technology & Architecture
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {project.technology.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs font-medium text-slate-200 bg-slate-900/80 border border-slate-700/80 px-3.5 py-2 rounded-lg"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Workflow Highlights */}
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                        Workflow Highlights
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <Check
                              className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Link
                        to="/contact?intent=demo"
                        className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
                      >
                        Build a Similar System
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-violet-500/50 transition-colors"
                        >
                          Open Live Website
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400 px-3.5 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                          Project URL placeholder — add real URL in src/data/projects.js
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Screenshot Placeholders */}
                  <div className="lg:col-span-5 grid grid-cols-1 gap-4 content-start">
                    {project.screenshots.map((shot) => (
                      <div
                        key={shot.label}
                        className="rounded-2xl bg-slate-900/80 border border-dashed border-slate-700/80 p-8 flex flex-col items-center justify-center text-center min-h-[190px]"
                      >
                        <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400">
                          <ImageIcon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <p className="mt-3 text-sm font-semibold text-slate-200">
                          {shot.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-400 max-w-sm">
                          {shot.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
