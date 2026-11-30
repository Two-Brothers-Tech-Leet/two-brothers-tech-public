
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Smartphone,
  Database,
  Code2,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    icon: Globe2,
    title: "Web Development",
    description:
      "Business websites and web applications designed to create a strong digital presence.",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Useful, intuitive mobile experiences for customers, teams and businesses.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Custom Software",
    description:
      "Purpose-built software that addresses specific operational challenges.",
  },
  {
    number: "04",
    icon: Database,
    title: "Business Management",
    description:
      "Billing, inventory, CRM and management systems connected in one workflow.",
  },
];

const capabilities = [
  "Web Applications",
  "Mobile Apps",
  "SaaS Platforms",
  "Business Software",
  "Automation",
  "Digital Products",
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, users and the problem that needs solving.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the features, experience and technical direction.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop, test and refine the solution with care.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We help bring the solution to life and support its next steps.",
  },
];

const ecosystemModules = [
  {
    number: "01",
    name: "Websites",
    category: "DIGITAL EXPERIENCES",
    description:
      "Professional websites and powerful web applications designed to bring businesses and their customers together.",
    capabilities: ["Business Websites", "Web Applications", "E-commerce"],
    icon: Globe2,
  },
  {
    number: "02",
    name: "Mobile Apps",
    category: "MOBILE TECHNOLOGY",
    description:
      "Intuitive mobile experiences that make services, products and everyday workflows accessible anywhere.",
    capabilities: ["Android Applications", "iOS Applications", "Mobile Experiences"],
    icon: Smartphone,
  },
  {
    number: "03",
    name: "Software",
    category: "BUSINESS SYSTEMS",
    description:
      "Purpose-built software that connects business operations and simplifies everyday work.",
    capabilities: ["Billing & Inventory", "CRM Systems", "Management Platforms"],
    icon: Database,
  },
  {
    number: "04",
    name: "AI & Automation",
    category: "INTELLIGENT TECHNOLOGY",
    description:
      "Practical automation and intelligent integrations that help reduce repetitive tasks and improve workflows.",
    capabilities: ["AI Integrations", "Workflow Automation", "Smart Systems"],
    icon: Code2,
  },
];

const projectAreas = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional digital experiences that communicate a business clearly.",
    category: "Web Experiences",
  },
  {
    number: "02",
    title: "Management Platforms",
    description:
      "Systems that bring business operations and information together.",
    category: "Business Software",
  },
  {
    number: "03",
    title: "Mobile Experiences",
    description:
      "Applications that make services and workflows accessible on the move.",
    category: "Mobile Products",
  },
];

const differences = [
  {
    number: "01",
    title: "Understand the Challenge",
    description:
      "We start by understanding the real problem, the people involved and what success should look like.",
    label: "DISCOVERY",
  },
  {
    number: "02",
    title: "Design the Right System",
    description:
      "We connect the right features, workflows and technology into one practical solution.",
    label: "ENGINEERING",
  },
  {
    number: "03",
    title: "Build for What's Next",
    description:
      "We create flexible digital foundations that can adapt as your business evolves.",
    label: "CONTINUOUS GROWTH",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#B77935]">
      {children}
    </p>
  );
}

/* -------------------------------------------------------
   2B INTERACTIVE ORBIT
------------------------------------------------------- */

function CommandCentre({ reduceMotion }: { reduceMotion: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const modules = ecosystemModules;
  const selected = active === null ? null : modules[active];

  const handlePointerMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setPointer({ x, y });
  };

  useEffect(() => {
    if (active === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  const positions = [
    { x: "50%", y: "8%" },
    { x: "88%", y: "50%" },
    { x: "50%", y: "92%" },
    { x: "12%", y: "50%" },
  ];

  return (
    <div
      className="relative mx-auto flex w-full max-w-[490px] items-center justify-center"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
    >
      <div className="relative aspect-square w-full max-w-[460px]">
        {/* ATMOSPHERIC BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(224,136,10,0.12)_0%,rgba(15,34,54,0.04)_42%,transparent_72%)]" />

        {!reduceMotion && (
          <>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E0880A]/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#0F2236]/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}

        {/* ORBIT PATHS */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 460 460"
          fill="none"
        >
          <circle
            cx="230"
            cy="230"
            r="155"
            stroke="#B77935"
            strokeOpacity=".28"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle
            cx="230"
            cy="230"
            r="105"
            stroke="#0F2236"
            strokeOpacity=".08"
            strokeWidth="1"
          />
        </svg>

        {/* ORBITING MODULES */}
        <AnimatePresence>
          {active === null &&
            modules.map((item, index) => {
              const Icon = item.icon;
              const position = positions[index];

              return (
                <motion.button
                  key={item.number}
                  type="button"
                  aria-label={`Explore ${item.name}`}
                  onClick={() => setActive(index)}
                  className="absolute z-20 flex h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-full border border-[#E0880A]/45 bg-[#0F2236] text-white shadow-[0_8px_30px_rgba(15,34,54,0.22)] transition-colors hover:border-[#E0880A] hover:bg-[#19364D] sm:h-[88px] sm:w-[88px]"
                  style={{
                    left: position.x,
                    top: position.y,
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: pointer.x * (index % 2 === 0 ? 8 : -8),
                    y: pointer.y * (index % 2 === 0 ? 8 : -8),
                  }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 20,
                    delay: index * 0.06,
                  }}
                  whileHover={reduceMotion ? undefined : { scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <span className="absolute inset-[5px] rounded-full border border-white/10" />
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="relative text-[#E5AD65]"
                  />
                  <span className="relative text-[9px] font-semibold tracking-wide sm:text-[10px]">
                    {item.name}
                  </span>
                  <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-[#E0880A]" />
                </motion.button>
              );
            })}
        </AnimatePresence>

        {/* CENTRAL 2B CORE */}
        <motion.div
          className="absolute left-1/2 top-1/2 z-10 flex h-[128px] w-[128px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E0880A]/50 bg-[#0F2236] shadow-[0_0_0_10px_rgba(224,136,10,0.05),0_0_55px_rgba(224,136,10,0.18)] sm:h-[145px] sm:w-[145px]"
          animate={
            reduceMotion
              ? undefined
              : {
                  boxShadow: [
                    "0 0 0 8px rgba(224,136,10,0.04), 0 0 35px rgba(224,136,10,0.12)",
                    "0 0 0 14px rgba(224,136,10,0.07), 0 0 55px rgba(224,136,10,0.22)",
                    "0 0 0 8px rgba(224,136,10,0.04), 0 0 35px rgba(224,136,10,0.12)",
                  ],
                }
          }
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-[9px] rounded-full border border-dashed border-[#E0880A]/35" />
          <div className="relative text-center">
            <p className="text-[36px] font-bold tracking-[-3px] text-white sm:text-[42px]">
              2B
            </p>
            <div className="mx-auto mt-1 h-[2px] w-8 bg-[#E0880A]" />
            <p className="mt-2 text-[8px] font-semibold tracking-[2px] text-[#E5AD65]">
              TWO BROTHERS
            </p>
          </div>
        </motion.div>

        {/* SMALL ORBIT MARKERS */}
        {!reduceMotion &&
          [0, 1, 2, 3].map((item) => (
            <motion.span
              key={item}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-1.5 w-1.5 rounded-full bg-[#E0880A]"
              animate={{
                rotate: 360,
                x: [0, 0],
              }}
              style={{
                transformOrigin: `${item % 2 === 0 ? 155 : -155}px 0px`,
              }}
              transition={{
                duration: 12 + item * 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

        {/* EXPANDED DETAIL */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.number}
              className="absolute inset-[3%] z-30 flex items-center justify-center rounded-full border border-[#E0880A]/45 bg-[#0F2236]/[0.98] p-7 text-center text-white shadow-[0_0_70px_rgba(15,34,54,0.25)] sm:inset-[5%] sm:p-10"
              initial={{ opacity: 0, scale: 0.35, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.45, rotate: 12 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 19,
              }}
            >
              <div className="absolute inset-3 rounded-full border border-dashed border-[#E0880A]/20 sm:inset-5" />

              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close expanded domain"
                className="absolute right-[17%] top-[16%] z-40 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-[#E0880A] hover:text-[#E5AD65]"
              >
                <X size={15} />
              </button>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.35 }}
                className="relative mx-auto max-w-[260px]"
              >
                {(() => {
                  const Icon = selected.icon;
                  return (
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#E0880A]/40 bg-[#E0880A]/10">
                      <Icon size={21} className="text-[#E5AD65]" />
                    </div>
                  );
                })()}

                <p className="text-[8px] font-semibold tracking-[2px] text-[#E5AD65]">
                  {selected.category}
                </p>

                <h3 className="mt-2 text-[19px] font-bold text-white sm:text-[22px]">
                  {selected.name}
                </h3>

                <p className="mx-auto mt-3 max-w-[250px] text-[9px] leading-5 text-white/65 sm:text-[10px]">
                  {selected.description}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {selected.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[8px] text-white/80"
                    >
                      {capability}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#E5AD65] hover:text-white"
                >
                  Back to Orbit <ArrowRight size={12} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   HOME PAGE
------------------------------------------------------- */

export default function Home() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <main className="home-page overflow-hidden bg-white text-[#0F2236] [&_h1]:!text-[30px] [&_h2]:!text-[22px] [&_h3]:!text-[15px]">

      {/* HERO */}
      <section className="relative bg-white">
        <div className="mx-auto grid min-h-[510px] max-w-[1200px] items-center gap-8 px-6 py-14 md:grid-cols-[1.15fr_0.85fr] lg:px-10">

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#B77935]">
              <span className="h-px w-8 bg-[#B77935]" />
              Two Brothers Tech
            </p>

            <h1 className="max-w-[580px] text-[30px] font-bold uppercase leading-[1.2] tracking-[-0.8px] text-[#0F2236] sm:text-[38px]">
              Technology
              <br />
              That Moves
              <br />
              <span className="text-[#B77935]">Business Forward.</span>
            </h1>

            <p className="mt-5 max-w-[470px] text-[12px] leading-7 text-[#0F2236]/65">
              We create digital products, software and connected business
              systems that help organisations simplify work and move forward.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-md bg-[#0F2236] px-5 py-3 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-[#263E53]"
              >
                Start a Project
                <ArrowUpRight size={14} />
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-md border border-[#0F2236]/20 px-5 py-3 text-[11px] font-semibold text-[#0F2236] transition-colors duration-200 hover:border-[#B77935] hover:text-[#B77935]"
              >
                Explore Services
                <ArrowRight size={14} />
              </Link>
            </div>

            <p className="mt-8 text-[9px] font-medium uppercase tracking-[1.8px] text-[#0F2236]/45">
              Two Brothers. One Vision. Technology That Works.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="mx-auto flex w-full items-center justify-center"
          >
            <CommandCentre reduceMotion={reduceMotion} />
          </motion.div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="border-y border-[#0F2236]/10 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5 lg:justify-between lg:px-10">
          {capabilities.map((item) => (
            <span
              key={item}
              className="text-[10px] font-medium uppercase tracking-[1px] text-[#0F2236]/65"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-white px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-2 md:items-center">
          <div>
            <SectionLabel>Who We Are</SectionLabel>

            <h2 className="max-w-[450px] text-[22px] font-bold uppercase leading-[1.25] tracking-tight">
              More Than
              <br />
              Just Technology.
              <br />
              <span className="text-[#B77935]">We Build Possibilities.</span>
            </h2>
          </div>

          <div>
            <p className="text-[12px] leading-7 text-[#0F2236]/70">
              Two Brothers Tech is a technology venture focused on practical
              digital solutions for modern businesses. We bring software,
              applications and business processes together to turn everyday
              challenges into better digital experiences.
            </p>

            <Link
              to="/about"
              className="group mt-5 inline-flex items-center gap-2 border-b border-[#B77935] pb-1 text-[11px] font-semibold text-[#0F2236] transition-colors hover:text-[#B77935]"
            >
              Get to Know Us
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F7F9FC] px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>What We Do</SectionLabel>
              <h2 className="text-[22px] font-bold uppercase leading-tight">
                Our Digital Capabilities.
              </h2>
              <p className="mt-2 max-w-[470px] text-[11px] leading-6 text-[#0F2236]/60">
                Thoughtful technology, designed around the way businesses
                actually work.
              </p>
            </div>

            <Link
              to="/services"
              className="group inline-flex w-fit items-center gap-2 border-b border-[#B77935] pb-2 text-[11px] font-semibold text-[#0F2236] hover:text-[#B77935]"
            >
              Explore All Services
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#DCE4ED] bg-white p-3 shadow-[0_12px_35px_rgba(15,34,54,0.05)] sm:p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.number}
                    to="/services"
                    className="group relative overflow-hidden rounded-xl border border-[#DCE4ED] bg-white p-5 transition-colors duration-200 hover:border-[#B77935]/50 hover:bg-[#FCFAF6] sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4ED] bg-[#F5F8FC] transition-colors group-hover:border-[#B77935]/30 group-hover:bg-[#FBF7F0]">
                        <Icon
                          size={19}
                          strokeWidth={1.6}
                          className="text-[#0F2236] transition-colors group-hover:text-[#B77935]"
                        />
                      </div>

                      <span className="text-[10px] font-medium tracking-widest text-[#0F2236]/35">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[14px] font-semibold text-[#0F2236]">
                      {service.title}
                    </h3>

                    <p className="mt-2 max-w-[340px] text-[11px] leading-6 text-[#526477]">
                      {service.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-[10px] font-semibold text-[#0F2236] transition-colors group-hover:text-[#B77935]">
                      Explore service
                      <ArrowUpRight size={13} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS AND SOLUTIONS */}
      <section className="bg-white px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 max-w-[550px]">
            <SectionLabel>What We're Building</SectionLabel>
            <h2 className="text-[22px] font-bold uppercase leading-tight">
              A Connected
              <br />
              <span className="text-[#B77935]">Digital Ecosystem.</span>
            </h2>
            <p className="mt-3 text-[11px] leading-6 text-[#0F2236]/65">
              Our direction goes beyond individual websites. We want to build
              useful products and connected systems that support businesses
              as they grow.
            </p>
          </div>

          <div className="grid gap-7 border-t border-[#0F2236]/15 pt-7 md:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#B77935]">
                01 / Products
              </p>
              <h3 className="mt-3 text-[15px] font-semibold">
                Software Products
              </h3>
              <p className="mt-2 max-w-[430px] text-[11px] leading-6 text-[#0F2236]/60">
                Reusable digital products designed to solve recurring
                operational challenges and make everyday work simpler.
              </p>
              <Link
                to="/products"
                className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold text-[#0F2236] hover:text-[#B77935]"
              >
                Explore Products <ArrowUpRight size={14} />
              </Link>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#B77935]">
                02 / Solutions
              </p>
              <h3 className="mt-3 text-[15px] font-semibold">
                Business Solutions
              </h3>
              <p className="mt-2 max-w-[430px] text-[11px] leading-6 text-[#0F2236]/60">
                Connected systems for billing, inventory, customer
                relationships, bookings and business operations.
              </p>
              <Link
                to="/solutions"
                className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold text-[#0F2236] hover:text-[#B77935]"
              >
                Explore Solutions <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT AREAS */}
      <section className="bg-[#F7F9FC] px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Our Focus</SectionLabel>
              <h2 className="text-[22px] font-bold uppercase leading-tight">
                Digital Experiences
                <br />
                <span className="text-[#B77935]">With Purpose.</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold hover:text-[#B77935]"
            >
              View Projects <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projectAreas.map((item) => (
              <div
                key={item.number}
                className="group border-t border-[#0F2236]/15 pt-5 transition-colors hover:border-[#B77935]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-[#B77935]">
                    {item.number}
                  </span>
                  <ArrowUpRight size={15} className="text-[#0F2236]/40" />
                </div>
                <p className="mt-5 text-[9px] font-semibold uppercase tracking-[1.7px] text-[#0F2236]/45">
                  {item.category}
                </p>
                <h3 className="mt-2 text-[15px] font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-[11px] leading-6 text-[#0F2236]/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-9 text-center">
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="text-[22px] font-bold uppercase">
              From Idea To Reality.
            </h2>
            <p className="mx-auto mt-2 max-w-[470px] text-[11px] leading-6 text-[#0F2236]/60">
              A clear and collaborative approach to building the right
              technology for your needs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div
                key={step.number}
                className="border-t border-[#B77935]/60 pt-4"
              >
                <span className="text-[10px] font-semibold tracking-wider text-[#B77935]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-[14px] font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-[11px] leading-6 text-[#0F2236]/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR DIFFERENCE */}
      <section className="bg-[#F7F9FC] px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 max-w-[550px]">
            <SectionLabel>Our Difference</SectionLabel>
            <h2 className="text-[22px] font-bold uppercase leading-tight">
              Technology That
              <br />
              <span className="text-[#B77935]">Connects Everything.</span>
            </h2>
          </div>

          <div className="grid gap-6 border-t border-[#0F2236]/10 pt-6 md:grid-cols-3">
            {differences.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-[#DCE4ED] bg-white p-5 transition-colors duration-200 hover:border-[#B77935]/50"
              >
                <span className="text-[10px] font-semibold tracking-widest text-[#B77935]">
                  {item.number} / {item.label}
                </span>
                <h3 className="mt-4 text-[14px] font-semibold text-[#0F2236]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[11px] leading-6 text-[#526477]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative bg-white px-6 py-14 text-center lg:py-16">
        <div className="relative mx-auto max-w-[650px]">
          <SectionLabel>Have a Project in Mind?</SectionLabel>
          <h2 className="text-[22px] font-bold uppercase leading-tight">
            Let's Build Something
            <br />
            <span className="text-[#B77935]">Meaningful Together.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[470px] text-[11px] leading-6 text-[#0F2236]/60">
            Tell us about your business challenge or idea. Let's explore
            how technology can help move it forward.
          </p>
          <Link
            to="/contact"
            className="group mt-6 inline-flex items-center gap-3 rounded-md bg-[#0F2236] px-6 py-3 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-[#263E53]"
          >
            Start a Conversation
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
