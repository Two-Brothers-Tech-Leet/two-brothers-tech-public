
import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Smartphone,
  BrainCircuit,
  Cloud,
  Database,
  GraduationCap,
  Globe2,
} from "lucide-react";

const services = [
  {
    id: 1,
    number: "01",
    title: "Web Development",
    subtitle: "Websites and web applications",
    description:
      "We design and develop modern, responsive websites and web applications that strengthen your digital presence, improve customer experiences and support your business operations.",
    icon: Globe2,
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    deliverables: [
      "Business and corporate websites",
      "Custom web applications",
      "E-commerce platforms",
      "Admin dashboards and portals",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Education Technology",
    subtitle: "Digital solutions for educational institutions",
    description:
      "We develop digital platforms and software solutions that help educational institutions organise information, manage academic workflows and improve communication between students, staff and administrators.",
    icon: GraduationCap,
    technologies: [
      "Flutter",
      "Dart",
      "Java",
      "Spring Boot",
      "PostgreSQL",
    ],
    deliverables: [
      "Student and institution management",
      "Academic workflow systems",
      "Student and staff portals",
      "Reports and management dashboards",
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Mobile Development",
    subtitle: "Android and iOS applications",
    description:
      "We build practical mobile applications that connect customers, businesses and teams through smooth, accessible and reliable mobile experiences.",
    icon: Smartphone,
    technologies: ["Flutter", "Dart", "React Native", "Java", "REST APIs"],
    deliverables: [
      "Android and iOS applications",
      "Customer-facing applications",
      "Booking and service applications",
      "Backend and API integration",
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Software Development",
    subtitle: "Custom business management systems",
    description:
      "We develop software around your business processes to simplify daily operations, organise information and reduce repetitive manual work.",
    icon: Database,
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "REST APIs"],
    deliverables: [
      "Billing and inventory systems",
      "CRM applications",
      "Business management dashboards",
      "Custom management software",
    ],
  },
  {
    id: 5,
    number: "05",
    title: "AI & Automation",
    subtitle: "Intelligent features and smarter workflows",
    description:
      "We integrate suitable AI technologies and automated workflows into digital products to help businesses save time, improve consistency and make better use of their information.",
    icon: BrainCircuit,
    technologies: [
      "AI APIs",
      "Python",
      "Java",
      "Workflow Automation",
      "REST APIs",
    ],
    deliverables: [
      "AI-powered application features",
      "Business workflow automation",
      "Data processing automation",
      "Intelligent reporting solutions",
    ],
  },
  {
    id: 6,
    number: "06",
    title: "Cloud & DevOps",
    subtitle: "Deployment and infrastructure solutions",
    description:
      "We help businesses deploy and maintain applications through suitable cloud infrastructure, organised development workflows and reliable deployment practices.",
    icon: Cloud,
    technologies: [
      "Cloud Platforms",
      "Docker",
      "Git",
      "CI/CD",
      "Linux",
    ],
    deliverables: [
      "Application deployment",
      "Cloud infrastructure setup",
      "CI/CD workflow configuration",
      "Application maintenance and monitoring",
    ],
  },
];

const faqs = [
  {
    question: "What types of projects do you develop?",
    answer:
      "We work on business websites, web applications, mobile applications, education technology, custom software, business management systems and automation solutions.",
  },
  {
    question: "Can you build software for my business?",
    answer:
      "Yes. We first understand your business requirements and processes, then plan a suitable software solution around your needs.",
  },
  {
    question: "Do you provide frontend and backend development?",
    answer:
      "Yes. We work across user interfaces, backend services, databases, API integrations and application architecture.",
  },
  {
    question: "Do you provide cloud deployment and DevOps services?",
    answer:
      "Yes. Depending on the project requirements, we can help with application deployment, cloud setup and development workflows.",
  },
  {
    question: "How can I start a project?",
    answer:
      "Contact us with your idea or requirements. We will discuss the scope, technical approach and suitable next steps.",
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleServiceClick = (serviceId: number) => {
    setActiveService((currentId) =>
      currentId === serviceId ? null : serviceId
    );
  };

  return (
    <main className="min-h-screen bg-white text-[#0F2236]">

      {/* HERO */}
      <section className="px-6 pb-12 pt-16 sm:px-10 lg:px-12 lg:pt-20">
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-5 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/" className="hover:text-[#B77935]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#B77935]">Services</span>
          </div>

          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
              What We Do
            </p>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px]">
              TECHNOLOGY SOLUTIONS
              <span className="block text-[#B77935]">
                BUILT AROUND YOU.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              We build practical technology solutions that help businesses
              operate smarter, connect better and grow confidently.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#0F2236] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#193B59]"
            >
              Discuss Your Project
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F7F9FC] px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
              What We Offer
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              OUR SERVICES
            </h2>

            <p className="mt-3 text-sm text-slate-600">
              Select a service to explore its details.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              const isOpen = activeService === service.id;
              const detailsId = `service-details-${service.id}`;

              return (
                <motion.article
                  key={service.id}
                  layout
                  transition={{
                    layout: {
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className={`self-start overflow-hidden rounded-xl border bg-white ${
                    isOpen
                      ? "border-[#B77935] shadow-md"
                      : "border-slate-200 hover:border-[#B77935]/60"
                  }`}
                >
                  {/* SERVICE HEADER */}
                  <motion.button
                    type="button"
                    layout="position"
                    onClick={() => handleServiceClick(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={detailsId}
                    className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F2EEE5] text-[#B77935]">
                      <Icon size={21} strokeWidth={1.7} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="mb-1 flex items-center gap-2">
                        <span className="text-[10px] font-bold tracking-wider text-[#B77935]">
                          {service.number}
                        </span>

                        <span className="text-sm font-bold text-[#0F2236] sm:text-base">
                          {service.title}
                        </span>
                      </span>

                      <span className="block text-xs text-slate-500">
                        {service.subtitle}
                      </span>
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="shrink-0 text-[#B77935]"
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </motion.button>

                  {/* ANIMATED DETAILS */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="details"
                        id={detailsId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: {
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: {
                            duration: 0.25,
                            ease: "easeInOut",
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 px-4 pb-5 pt-4 sm:px-5">
                          <p className="text-sm leading-7 text-slate-600">
                            {service.description}
                          </p>

                          <div className="mt-5">
                            <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#0F2236]">
                              Technologies
                            </h4>

                            <div className="flex flex-wrap gap-2">
                              {service.technologies.map((technology) => (
                                <span
                                  key={technology}
                                  className="rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-medium text-slate-600"
                                >
                                  {technology}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5">
                            <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#0F2236]">
                              What We Deliver
                            </h4>

                            <ul className="grid gap-2 sm:grid-cols-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                                >
                                  <span className="text-[#B77935]">✓</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <Link
                            to={`/contact?service=${encodeURIComponent(service.title)}`}
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0F2236] transition-colors hover:text-[#B77935]"
                          >
                            Get a Quote
                            <ArrowUpRight size={16} />
                          </Link>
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

      {/* FAQ */}
      <section className="px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[850px]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
            Need to Know
          </p>

          <h2 className="mb-8 text-2xl font-bold sm:text-3xl">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0F2236]">
                      {faq.question}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 text-[#B77935]"
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-sm leading-7 text-slate-600">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-16 sm:px-10 lg:px-12 lg:pb-20">
        <div className="mx-auto max-w-[1080px] rounded-2xl bg-[#0F2236] px-7 py-12 text-center sm:px-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A45F]">
            Let's Build Something
          </p>

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            HAVE A PROJECT IN MIND?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
            Tell us about your requirements. Let's find the right technology
            solution for your business.
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0F2236] transition-colors hover:bg-[#F2EEE5]"
          >
            Start a Conversation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
