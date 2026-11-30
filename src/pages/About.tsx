
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  Target,
  Users,
  Workflow,
  Code2,
  Database,
  Smartphone,
  Globe2,
  Layers3,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    number: "01",
    title: "Build with Purpose",
    description:
      "We focus on real problems and create technology that has a clear purpose in everyday business.",
    icon: Target,
  },
  {
    number: "02",
    title: "Understand First",
    description:
      "We listen, understand requirements and plan solutions around the people who will use them.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Keep Improving",
    description:
      "We learn through practical work, explore better approaches and continuously improve what we build.",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Grow Together",
    description:
      "We believe in honest communication, collaboration and long-term working relationships.",
    icon: Users,
  },
];

const technologies = [
  {
    category: "Frontend Development",
    icon: Code2,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Mobile Development",
    icon: Smartphone,
    items: ["Flutter", "Dart", "React Native", "Expo"],
  },
  {
    category: "Backend Development",
    icon: Layers3,
    items: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    category: "Database Systems",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "Hibernate"],
  },
  {
    category: "AI & Automation",
    icon: Workflow,
    items: ["AI APIs", "Workflow Automation", "Intelligent Tools"],
  },
  {
    category: "Development Tools",
    icon: Globe2,
    items: ["Git", "GitHub", "Docker", "Linux"],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut" as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#B77935]">
      {children}
    </p>
  );
}

export default function About() {
  const reduceMotion = useReducedMotion() ?? false;

  const motionProps = reduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.15 },
      };

  return (
    <main className="overflow-hidden bg-white text-[#0F2236]">

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden border-b border-[#0F2236]/10 bg-white px-6 py-16 lg:px-10 lg:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[350px] w-[350px] rounded-full border border-[#0F2236]/[0.06]" />
        <div className="pointer-events-none absolute -right-10 top-8 h-[230px] w-[230px] rounded-full border border-[#B77935]/15" />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-[1120px]"
        >
          <SectionLabel>About Two Brothers Tech</SectionLabel>

          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <h1 className="max-w-[700px] text-[32px] font-bold uppercase leading-[1.2] tracking-tight sm:text-[42px] lg:text-[48px]">
                Digital Products.
                <br />
                Software.
                <br />
                <span className="text-[#B77935]">
                  Technology That Works.
                </span>
              </h1>

              <p className="mt-6 max-w-[570px] text-[12px] leading-7 text-[#0F2236]/65 sm:text-[13px]">
                Two Brothers Tech is a technology venture focused on
                creating digital products, software and connected business
                systems. We turn practical ideas into technology designed
                around real business needs.
              </p>
            </div>

            <div className="relative rounded-2xl border border-[#DCE4ED] bg-[#F8FAFC] p-6 sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#B77935]">
                Our Identity
              </p>

              <h2 className="mt-4 text-[23px] font-bold leading-tight">
                Two Brothers.
                <br />
                <span className="text-[#B77935]">One Vision.</span>
              </h2>

              <div className="my-5 h-px w-full bg-[#0F2236]/10" />

              <p className="text-[11px] leading-6 text-[#0F2236]/60">
                Technology That Works. Building useful digital solutions
                with purpose, clarity and a vision for what comes next.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section className="bg-white px-6 py-16 lg:px-10 lg:py-20">
        <motion.div
          {...motionProps}
          variants={stagger}
          className="mx-auto grid max-w-[1120px] gap-10 md:grid-cols-[0.8fr_1.2fr]"
        >
          <motion.div variants={reveal}>
            <SectionLabel>Our Story</SectionLabel>

            <h2 className="max-w-[400px] text-[25px] font-bold uppercase leading-tight sm:text-[30px]">
              Built Around
              <br />
              Ideas and
              <br />
              <span className="text-[#B77935]">Possibilities.</span>
            </h2>

            <p className="mt-5 max-w-[300px] text-[11px] leading-6 text-[#0F2236]/55">
              A shared vision to make technology more useful for businesses.
            </p>
          </motion.div>

          <motion.div
            variants={reveal}
            className="space-y-5 text-[12px] leading-7 text-[#0F2236]/70"
          >
            <h3 className="text-[16px] font-semibold text-[#0F2236]">
              Two brothers with a shared vision for technology.
            </h3>

            <p>
              Two Brothers Tech was started by two brothers with a shared
              interest in technology and a desire to build useful digital
              solutions for businesses.
            </p>

            <p>
              We believe technology should do more than look good. It
              should solve problems, simplify everyday work and create
              meaningful value for the people who use it.
            </p>

            <p>
              Our work and long-term direction extend beyond websites.
              We are building our capabilities across mobile applications,
              custom software, business management systems, automation
              and SaaS products.
            </p>

            <p>
              We are growing step by step, learning through practical
              projects and developing a foundation for digital products
              that can create lasting value.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* VISION AND MISSION */}
      <section className="bg-[#F7F9FC] px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-[1120px] gap-5 md:grid-cols-2">
          <motion.article
            {...motionProps}
            variants={reveal}
            className="rounded-xl border border-[#DCE4ED] bg-white p-6 sm:p-8"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F9FC]">
              <Target size={19} className="text-[#B77935]" />
            </div>

            <SectionLabel>Our Vision</SectionLabel>

            <h2 className="text-[20px] font-bold leading-tight">
              Build Technology
              <br />
              That Moves Businesses Forward.
            </h2>

            <p className="mt-4 text-[11px] leading-6 text-[#0F2236]/65">
              To build a connected ecosystem of useful digital products
              and software that helps businesses operate better, adapt
              to change and grow with confidence.
            </p>
          </motion.article>

          <motion.article
            {...motionProps}
            variants={reveal}
            className="rounded-xl border border-[#DCE4ED] bg-white p-6 sm:p-8"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F9FC]">
              <Lightbulb size={19} className="text-[#B77935]" />
            </div>

            <SectionLabel>Our Mission</SectionLabel>

            <h2 className="text-[20px] font-bold leading-tight">
              Turn Practical Ideas
              <br />
              Into Useful Solutions.
            </h2>

            <p className="mt-4 text-[11px] leading-6 text-[#0F2236]/65">
              To understand real business challenges and develop
              practical, reliable and thoughtful technology that
              makes everyday work simpler.
            </p>
          </motion.article>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white px-6 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1120px]">
          <motion.div
            {...motionProps}
            variants={reveal}
            className="mb-10 max-w-[550px]"
          >
            <SectionLabel>Our Values</SectionLabel>

            <h2 className="text-[25px] font-bold uppercase sm:text-[30px]">
              How We Make Decisions.
            </h2>

            <p className="mt-3 text-[11px] leading-6 text-[#0F2236]/60">
              The principles that guide how we think, communicate
              and build.
            </p>
          </motion.div>

          <motion.div
            {...motionProps}
            variants={stagger}
            className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <motion.article
                  key={value.number}
                  variants={reveal}
                  className="border-t border-[#B77935]/50 pt-5"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F7F9FC]">
                      <Icon
                        size={18}
                        strokeWidth={1.6}
                        className="text-[#B77935]"
                      />
                    </div>

                    <span className="text-[10px] font-medium text-[#0F2236]/35">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="text-[14px] font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-[11px] leading-6 text-[#0F2236]/60">
                    {value.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#F7F9FC] px-6 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1120px]">
          <motion.div
            {...motionProps}
            variants={reveal}
            className="mb-9 max-w-[570px]"
          >
            <SectionLabel>Technology</SectionLabel>

            <h2 className="text-[25px] font-bold uppercase sm:text-[30px]">
              The Tools Behind Our Work.
            </h2>

            <p className="mt-3 text-[11px] leading-6 text-[#0F2236]/60">
              We work with modern development technologies and choose
              tools according to the needs of each product and project.
            </p>
          </motion.div>

          <motion.div
            {...motionProps}
            variants={stagger}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {technologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <motion.article
                  key={technology.category}
                  variants={reveal}
                  className="rounded-xl border border-[#DCE4ED] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B77935]/50 hover:shadow-[0_10px_30px_rgba(15,34,54,0.06)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F7F9FC]">
                      <Icon size={17} className="text-[#B77935]" />
                    </div>

                    <h3 className="text-[13px] font-semibold">
                      {technology.category}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {technology.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#DCE4ED] bg-[#F8FAFC] px-2.5 py-1.5 text-[10px] font-medium text-[#0F2236]/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* OUR DIRECTION */}
      <section className="bg-white px-6 py-16 lg:px-10 lg:py-20">
        <motion.div
          {...motionProps}
          variants={stagger}
          className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-2 md:items-center"
        >
          <motion.div variants={reveal}>
            <SectionLabel>Our Direction</SectionLabel>

            <h2 className="max-w-[450px] text-[25px] font-bold uppercase leading-tight sm:text-[30px]">
              Beyond Individual
              <br />
              <span className="text-[#B77935]">Projects.</span>
            </h2>
          </motion.div>

          <motion.div variants={reveal}>
            <p className="text-[12px] leading-7 text-[#0F2236]/65">
              Our long-term vision is to develop reusable software
              products and connected systems that help businesses
              manage their work more effectively.
            </p>

            <p className="mt-4 text-[12px] leading-7 text-[#0F2236]/65">
              We want to create an ecosystem where websites,
              applications and business tools work together to
              support the changing needs of organisations.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* WORK WITH US */}
      <section className="relative overflow-hidden bg-[#F7F9FC] px-6 py-16 lg:px-10 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full border border-[#B77935]/15" />

        <motion.div
          {...motionProps}
          variants={stagger}
          className="relative mx-auto flex max-w-[1120px] flex-col justify-between gap-7 sm:flex-row sm:items-center"
        >
          <motion.div variants={reveal}>
            <SectionLabel>Work With Us</SectionLabel>

            <h2 className="text-[25px] font-bold uppercase leading-tight sm:text-[30px]">
              Have an Idea
              <br />
              <span className="text-[#B77935]">Worth Building?</span>
            </h2>

            <p className="mt-3 max-w-[470px] text-[11px] leading-6 text-[#0F2236]/60">
              Whether you have a project, a business challenge or
              an idea to explore, let's start a conversation.
            </p>
          </motion.div>

          <motion.div variants={reveal}>
            <Link
              to="/contact"
              className="group inline-flex w-fit items-center gap-3 rounded-md bg-[#0F2236] px-6 py-3 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-[#263E53]"
            >
              Start a Project
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
