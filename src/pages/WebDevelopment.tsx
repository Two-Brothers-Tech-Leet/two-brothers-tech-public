import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Globe2,
  Layers3,
  MonitorSmartphone,
  ShoppingCart,
  LayoutDashboard,
} from "lucide-react";

const deliverables = [
  {
    icon: Globe2,
    title: "Business Websites",
    description:
      "Professional websites that communicate your brand, services and value clearly.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Platforms",
    description:
      "Online stores with product catalogues, shopping flows and order management.",
  },
  {
    icon: Layers3,
    title: "SaaS Applications",
    description:
      "Web-based software platforms designed around users, workflows and business needs.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboards",
    description:
      "Centralised dashboards to manage information, users and day-to-day operations.",
  },
  {
    icon: MonitorSmartphone,
    title: "Custom Web Applications",
    description:
      "Purpose-built applications that connect your business processes in one place.",
  },
];

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "PostgreSQL",
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, users, goals and the problem you want to solve.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We organise the structure, user experience and technical approach before development.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We build the experience, connect the required functionality and test the application.",
  },
  {
    number: "04",
    title: "Launch & Improve",
    description:
      "We prepare the application for launch and discuss the support and improvements it needs.",
  },
];

const faqs = [
  {
    question: "What types of websites can you build?",
    answer:
      "We work on business websites, company profiles, e-commerce platforms, SaaS applications, dashboards and custom web applications.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. Responsive design is part of our approach. We design and build layouts for mobile phones, tablets and desktop screens.",
  },
  {
    question: "Can you build a website with a backend?",
    answer:
      "Yes. When a project needs more than a static website, we can plan frontend, backend, database and API components together.",
  },
  {
    question: "Can you update or maintain an existing website?",
    answer:
      "We can review your existing website and discuss improvements, new features, performance work or ongoing maintenance based on its technology and requirements.",
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us about your business, what you want to build and what outcome you expect. We will discuss the scope and a practical next step.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-8 text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}

export default function WebDevelopment() {
  const shouldReduceMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const reveal = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" as const },
    },
  };

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate bg-brand-cream">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full border border-brand-navy/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full border border-brand-navy/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
              <Link to="/" className="transition hover:text-brand-orange">
                Home
              </Link>
              <span>/</span>
              <Link
                to="/services"
                className="transition hover:text-brand-orange"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-brand-navy">Web Development</span>
            </div>

            <p className="mt-12 text-xs font-semibold uppercase tracking-[0.24em] text-brand-orange">
              Digital experiences · 01
            </p>

            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Web Development
              <span className="mt-3 block text-brand-orange">
                Built for what comes next.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              From business websites to full-scale web applications, we build
              modern digital experiences that help businesses work, connect and
              grow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-md bg-brand-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-orange"
              >
                Discuss your project
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href="#what-we-build"
                className="inline-flex items-center gap-2 rounded-md border border-brand-navy/20 px-6 py-3.5 text-sm font-semibold text-brand-navy transition hover:border-brand-orange hover:text-brand-orange"
              >
                Explore our work
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-[0_25px_80px_rgba(15,34,54,0.10)] sm:p-7">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
                <span className="ml-auto text-xs text-gray-400">
                  your-business.com
                </span>
              </div>

              <div className="py-7">
                <div className="h-2 w-20 rounded-full bg-brand-orange/70" />
                <div className="mt-5 h-5 w-4/5 rounded bg-brand-navy/10" />
                <div className="mt-2 h-5 w-3/5 rounded bg-brand-navy/10" />
                <div className="mt-4 h-2 w-full rounded bg-gray-100" />
                <div className="mt-2 h-2 w-11/12 rounded bg-gray-100" />
                <div className="mt-2 h-2 w-4/5 rounded bg-gray-100" />

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-brand-cream p-4">
                    <Code2 className="text-brand-orange" size={22} />
                    <div className="mt-5 h-2 w-4/5 rounded bg-brand-navy/15" />
                    <div className="mt-2 h-2 w-3/5 rounded bg-brand-navy/10" />
                  </div>
                  <div className="rounded-lg bg-brand-navy p-4">
                    <Globe2 className="text-white" size={22} />
                    <div className="mt-5 h-2 w-4/5 rounded bg-white/40" />
                    <div className="mt-2 h-2 w-3/5 rounded bg-white/20" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs font-medium text-gray-400">
                  Designed with purpose
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-brand-orange">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                  Digital ready
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 -z-10 h-28 w-28 rounded-2xl bg-brand-orange/15" />
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange">
              More than a website
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
              A digital foundation for your business.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-gray-600">
            <p>
              Your website is often the first place people experience your
              business. It should do more than look good. It should make
              information clear, build trust and make the next step easy.
            </p>
            <p>
              We approach web development with the bigger picture in mind:
              usability, performance, accessibility and maintainability. The
              result is a digital foundation that can evolve as your needs
              change.
            </p>
          </div>
        </motion.div>
      </section>

      {/* What we build */}
      <section
        id="what-we-build"
        className="bg-brand-cream px-6 py-20 sm:px-10 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <SectionHeading
              eyebrow="What we build"
              title="Web solutions for different needs."
              description="Whether you need a strong online presence or a complete business application, we can help shape the right solution."
            />
          </motion.div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{ delay: index * 0.06 }}
                  className="group rounded-xl border border-brand-navy/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-[0_18px_45px_rgba(15,34,54,0.07)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-cream text-brand-orange transition group-hover:bg-brand-navy group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-lg font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                  <div className="mt-6 h-px w-10 bg-brand-orange transition-all duration-300 group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <SectionHeading
              eyebrow="Our technology"
              title="The right tools for the right solution."
              description="We choose technologies based on the requirements of each project, with a focus on reliability, maintainability and room to grow."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            className="rounded-2xl border border-brand-navy/10 bg-white p-7 sm:p-10"
          >
            <div className="flex items-center gap-3">
              <Code2 className="text-brand-orange" size={22} />
              <h3 className="font-semibold text-brand-navy">
                Technologies we work with
              </h3>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-brand-navy/10 bg-brand-cream px-4 py-2.5 text-sm font-medium text-brand-navy transition hover:border-brand-orange/50"
                >
                  {technology}
                </span>
              ))}
            </div>

            <p className="mt-7 text-sm leading-7 text-gray-500">
              The final technology stack depends on the scope, integrations and
              long-term needs of your project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-brand-navy px-6 py-20 text-white sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange">
              How we work
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              A clear process. A considered result.
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/65">
              Good development starts with understanding the problem. We keep
              the process structured and focused on what your business needs.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{ delay: index * 0.08 }}
                className="border-t border-white/20 pt-6"
              >
                <span className="text-sm font-semibold text-brand-orange">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <SectionHeading
              eyebrow="Common questions"
              title="A few things you may want to know."
              description="Have a question that isn't covered here? Get in touch and tell us what you have in mind."
            />
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange transition hover:gap-3"
            >
              Ask us a question
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="divide-y divide-brand-navy/10 border-y border-brand-navy/10">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 text-left"
                  >
                    <span className="text-base font-semibold text-brand-navy">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-brand-orange transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pt-4 text-sm leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20 sm:px-10 lg:px-12 lg:pb-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-brand-cream px-7 py-14 sm:px-12 sm:py-16"
        >
          <div className="flex flex-col justify-between gap-9 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange">
                Have a project in mind?
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                Let's build something that works for your business.
              </h2>
              <p className="mt-4 leading-8 text-gray-600">
                Share your idea with us. We'll help you explore the right
                approach and next steps.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-brand-navy px-7 py-4 text-sm font-semibold text-white transition hover:bg-brand-orange"
            >
              Start a conversation
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}