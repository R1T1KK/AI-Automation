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

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#34b27b]">Portfolio</p>
              <h1 className="mt-2.5 text-3xl sm:text-5xl font-medium text-[#eef0f5]">
                Real-world automation projects
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#a3a9b8] leading-relaxed">
                Selected implementations showing how we integrate WhatsApp AI, booking
                workflows, and automated data recording for local service businesses.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {projects.map((project) => (
            <FadeIn key={project.id}>
              <article className="surface-card rounded-2xl p-6 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#eef0f5]/8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[#34b27b]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-[#7a8296]">
                      · {project.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#34b27b]">
                    WhatsApp · CRM Synced
                  </span>
                </div>

                <h2 className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-medium text-[#eef0f5]">
                  {project.title}
                </h2>
                <p className="mt-3 text-[#a3a9b8] text-base sm:text-lg leading-relaxed max-w-3xl">
                  {project.description}
                </p>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-7">
                    {/* Business Use Case */}
                    {project.businessUseCase && (
                      <div className="rounded-xl bg-[#0d1017] border border-[#eef0f5]/8 p-5 sm:p-6">
                        <h3 className="text-sm font-medium text-[#eef0f5] flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-[#a3a9b8]" strokeWidth={1.5} aria-hidden="true" />
                          Business use case
                        </h3>
                        <p className="mt-2.5 text-sm text-[#a3a9b8] leading-relaxed">
                          {project.businessUseCase}
                        </p>
                      </div>
                    )}

                    {/* Features */}
                    <div>
                      <h3 className="text-sm font-medium text-[#eef0f5]">
                        Key features implemented
                      </h3>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2.5 text-sm text-[#eef0f5] bg-[#0d1017] border border-[#eef0f5]/8 rounded-lg px-4 py-3"
                          >
                            <Check
                              className="w-4 h-4 text-[#34b27b] shrink-0"
                              strokeWidth={1.5}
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
                        <h3 className="text-sm font-medium text-[#eef0f5] flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-[#a3a9b8]" strokeWidth={1.5} aria-hidden="true" />
                          Technology and architecture
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.technology.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-xs text-[#eef0f5] bg-[#151923] border border-[#eef0f5]/10 px-3 py-2 rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Workflow Highlights */}
                    <div>
                      <h3 className="text-sm font-medium text-[#eef0f5]">
                        Workflow highlights
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#a3a9b8]"
                          >
                            <Check
                              className="w-4 h-4 text-[#7a8296] shrink-0 mt-0.5"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to="/contact?intent=demo"
                        className="btn-primary inline-flex items-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium"
                      >
                        Build a similar system
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary inline-flex items-center gap-1.5 px-5 min-h-[46px] rounded-lg text-sm font-medium"
                        >
                          Open live website
                          <ExternalLink className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[#7a8296] px-3.5 py-2.5 rounded-lg bg-[#0d1017] border border-[#eef0f5]/8">
                          Project URL placeholder — configure in src/data/projects.js
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Screenshot Placeholders */}
                  <div className="lg:col-span-5 grid grid-cols-1 gap-4 content-start">
                    {project.screenshots.map((shot) => (
                      <div
                        key={shot.label}
                        className="rounded-xl bg-[#0d1017] border border-dashed border-[#eef0f5]/14 p-8 flex flex-col items-center justify-center text-center min-h-[180px]"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#151923] flex items-center justify-center text-[#7a8296]">
                          <ImageIcon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <p className="mt-3 text-sm font-medium text-[#eef0f5]">
                          {shot.label}
                        </p>
                        <p className="mt-1 text-xs text-[#7a8296] max-w-sm">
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
