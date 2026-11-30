
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  Globe,
  Smartphone,
  HeartHandshake,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

const projects = [
  {
    id: "01",
    title: "RIZZY'S DESIGN",
    category: "Interior Designer Website",
    status: "COMPLETED",
    description:
      "A live website project for an interior design business.",
    icon: Globe,
    link: "https://www.rizzysdesign.com/",
    details: [
      "Interior designer business website",
      "Live project available to explore",
    ],
  },
  {
    id: "02",
    title: "AQSA WELFARE",
    category: "Foundation Website",
    status: "IN PROGRESS",
    description:
      "A website project focused on presenting foundation activities and information.",
    icon: HeartHandshake,
    details: [
      "Six activity categories",
      "Dedicated pages for each activity",
      "Website development in progress",
    ],
  },
  {
    id: "03",
    title: "TURF APPLICATION",
    category: "Mobile Application",
    status: "IN PROGRESS",
    description:
      "A mobile application concept for turf booking and management.",
    icon: Smartphone,
    details: [
      "Customer booking experience",
      "Turf management experience",
      "Application development in progress",
    ],
  },
];

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setExpandedProject((current) => (current === id ? null : id));
  };

  return (
    <main className="min-h-screen bg-[#F2EEE5] text-[#0F2236]">
      {/* HERO */}
      <section className="px-5 pb-10 pt-20 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B77935]">
              OUR WORK
            </p>

            <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              IDEAS INTO
              <span className="text-[#B77935]"> REALITY.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F2236]/70 sm:text-base">
              Explore the digital experiences and applications we are
              building at Two Brothers Tech.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
                SELECTED PROJECTS
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                WHAT WE'RE BUILDING
              </h2>
            </div>

            <span className="text-sm text-[#0F2236]/50">
              03 Projects
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const isExpanded = expandedProject === project.id;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                  }}
                  className="overflow-hidden rounded-2xl border border-[#0F2236]/10 bg-[#F7F9FC] transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="p-5 sm:p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2236] text-[#E0880A]">
                        <Icon size={21} />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wider ${
                          project.status === "COMPLETED"
                            ? "bg-green-100 text-green-700"
                            : "bg-[#E0880A]/10 text-[#9A5C0A]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B77935]">
                      {project.category}
                    </p>

                    <h3 className="text-lg font-bold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#0F2236]/65">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2236] px-4 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#B77935]"
                        >
                          Visit Website
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleProject(project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2236] px-4 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#B77935]"
                        >
                          {isExpanded ? "Close Details" : "Explore Project"}

                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* LIGHTWEIGHT PROJECT DETAILS */}
                  <AnimatePresence initial={false}>
                    {isExpanded && !project.link && (
                      <motion.div
                        key={`details-${project.id}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                          duration: 0.22,
                          ease: "easeOut",
                        }}
                        className="border-t border-[#0F2236]/10"
                      >
                        <div className="px-5 py-5 sm:px-6">
                          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#B77935]">
                            PROJECT OVERVIEW
                          </p>

                          <ul className="space-y-3">
                            {project.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2 text-sm leading-6 text-[#0F2236]/75"
                              >
                                <CheckCircle2
                                  size={16}
                                  className="mt-1 shrink-0 text-[#B77935]"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          <button
                            type="button"
                            onClick={() => toggleProject(project.id)}
                            className="mt-5 text-xs font-semibold text-[#0F2236]/60 transition-colors hover:text-[#B77935]"
                          >
                            Close details
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F2EEE5] px-5 py-14 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F2236] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0880A]">
              HAVE AN IDEA?
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              LET'S BUILD SOMETHING.
            </h2>

            <p className="mt-2 text-sm text-white/65">
              Tell us what your business needs.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E0880A] px-6 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#B77935]"
          >
            Start a Project
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
