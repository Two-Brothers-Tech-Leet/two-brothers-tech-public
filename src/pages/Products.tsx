
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Monitor,
  BrainCircuit,
  HeartPulse,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const categories = [
  {
    number: "01",
    title: "WEBSITES",
    description: "Professional websites and digital experiences for businesses.",
    examples: ["Business Websites", "E-commerce", "Custom Web Platforms"],
    icon: Globe,
  },
  {
    number: "02",
    title: "MOBILE APPS",
    description: "Mobile applications that make services easier to access.",
    examples: ["Android & iOS Apps", "Booking Apps", "Turf Application"],
    icon: Smartphone,
  },
  {
    number: "03",
    title: "SOFTWARE",
    description: "Practical systems to simplify everyday business operations.",
    examples: ["Billing & Inventory", "CRM Systems", "Business Management"],
    icon: Monitor,
  },
  {
    number: "04",
    title: "AI SOLUTIONS",
    description: "Intelligent tools and automation for modern businesses.",
    examples: ["AI Applications", "Workflow Automation", "Smart Tools"],
    icon: BrainCircuit,
  },
  {
    number: "05",
    title: "HEALTHCARE",
    description: "Digital platforms for healthcare services and operations.",
    examples: ["Healthcare Websites", "Appointment Systems", "Management Platforms"],
    icon: HeartPulse,
  },
  {
    number: "06",
    title: "EDUCATION",
    description: "Connected platforms for educational institutions.",
    examples: ["Institution Management", "Student Portals", "Learning Platforms"],
    icon: GraduationCap,
  },
];

export default function Products() {
  return (
    <main className="min-h-screen bg-[#F2EEE5] text-[#0F2236]">
      {/* COMPACT HERO */}
      <section className="bg-[#F2EEE5]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#B77935]">
              OUR PRODUCTS & APPLICATIONS
            </p>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              IDEAS INTO{" "}
              <span className="text-[#B77935]">DIGITAL REALITY.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F2236]/70 sm:text-base">
              Explore our digital product categories, designed to solve
              problems and make businesses work smarter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CATEGORY CARDS */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77935]">
              WHAT WE BUILD
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              EXPLORE OUR CATEGORIES.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.article
                  key={category.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group rounded-lg border border-[#0F2236]/10 bg-[#F2EEE5]/40 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#B77935]/50 hover:bg-white hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#B77935]">
                      {category.number}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-[#0F2236] transition group-hover:bg-[#0F2236] group-hover:text-white">
                      <Icon size={19} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight">
                    {category.title}
                  </h3>

                  <p className="mt-2 min-h-[42px] text-sm leading-6 text-[#0F2236]/65">
                    {category.description}
                  </p>

                  <div className="my-4 h-px bg-[#0F2236]/10" />

                  <ul className="space-y-2">
                    {category.examples.map((example) => (
                      <li
                        key={example}
                        className="flex items-center gap-2 text-xs text-[#0F2236]/75 sm:text-sm"
                      >
                        <CheckCircle2
                          size={14}
                          className="shrink-0 text-[#B77935]"
                        />
                        {example}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?service=${encodeURIComponent(category.title)}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0F2236] transition hover:text-[#B77935]"
                  >
                    Enquire Now
                    <ArrowUpRight size={15} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMALL CTA */}
      <section className="bg-[#F2EEE5] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-5 rounded-xl bg-[#0F2236] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A65B]">
                HAVE AN IDEA?
              </p>
              <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                LET'S BUILD IT TOGETHER.
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Tell us what you need. Let's find the right solution.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#E0880A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B77935]"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
