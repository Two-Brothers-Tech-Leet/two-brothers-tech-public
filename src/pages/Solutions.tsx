
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  ShoppingBag,
  CalendarDays,
  ChartNoAxesCombined,
  Workflow,
  Code2,
  CheckCircle2,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "BUSINESS MANAGEMENT",
    description:
      "Bring your daily business operations together with connected digital systems.",
    examples: ["Billing & invoicing", "Inventory management", "CRM & customer records", "Business reports"],
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    title: "DIGITAL COMMERCE",
    description:
      "Build a digital storefront that helps customers discover, browse and purchase your products.",
    examples: ["E-commerce platforms", "Online ordering", "Product management", "Order tracking"],
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "BOOKING & RESERVATIONS",
    description:
      "Simplify appointments, reservations and time-slot management through digital experiences.",
    examples: ["Appointment scheduling", "Slot availability", "Reservation management", "Booking dashboards"],
    icon: CalendarDays,
  },
  {
    number: "04",
    title: "DATA & ANALYTICS",
    description:
      "Turn business information into clear dashboards and useful operational insights.",
    examples: ["Analytics dashboards", "Performance reports", "Data visualisation", "Business insights"],
    icon: ChartNoAxesCombined,
  },
  {
    number: "05",
    title: "WORKFLOW AUTOMATION",
    description:
      "Reduce repetitive manual work and make everyday business processes more efficient.",
    examples: ["Automated workflows", "Task management", "Notifications", "System integrations"],
    icon: Workflow,
  },
  {
    number: "06",
    title: "CUSTOM SOFTWARE",
    description:
      "Create digital systems designed around your organisation's specific requirements.",
    examples: ["Custom web applications", "Mobile applications", "Backend systems", "SaaS platforms"],
    icon: Code2,
  },
];

export default function Solutions() {
  return (
    <main className="min-h-screen bg-[#F2EEE5] text-[#0F2236]">
      {/* HERO */}
      <section className="px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B77935]">
              SOLUTIONS THAT WORK
            </p>

            <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              SOLVING BUSINESS
              <span className="text-[#B77935]"> CHALLENGES.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#0F2236]/70 sm:text-base">
              Every business has different challenges. We build practical
              digital solutions that simplify operations, connect systems
              and support business growth.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F2236] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#B77935]"
              >
                Discuss Your Requirement
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#0F2236]/20 px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-[#B77935] hover:text-[#B77935]"
              >
                Explore Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SOLUTIONS GRID */}
      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
                WHAT WE CAN BUILD
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                DIGITAL SOLUTIONS
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-[#0F2236]/60">
              From everyday operations to complete digital platforms,
              choose the solution that fits your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;

              return (
                <motion.article
                  key={solution.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="group rounded-2xl border border-[#0F2236]/10 bg-[#F7F9FC] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B77935]/40 hover:shadow-lg sm:p-6"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2236] text-[#E0880A] transition-colors duration-300 group-hover:bg-[#E0880A] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <span className="text-xs font-semibold tracking-wider text-[#0F2236]/30">
                      {solution.number}
                    </span>
                  </div>

                  <h3 className="text-base font-bold tracking-tight">
                    {solution.title}
                  </h3>

                  <p className="mt-3 min-h-[66px] text-sm leading-6 text-[#0F2236]/65">
                    {solution.description}
                  </p>

                  <div className="my-5 border-t border-[#0F2236]/10" />

                  <ul className="space-y-3">
                    {solution.examples.map((example) => (
                      <li
                        key={example}
                        className="flex items-start gap-2 text-sm text-[#0F2236]/75"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#B77935]"
                        />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?service=${encodeURIComponent(solution.title)}`}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#0F2236] transition-colors duration-300 group-hover:text-[#B77935]"
                  >
                    Discuss This Solution
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#F2EEE5] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
              OUR APPROACH
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              UNDERSTAND FIRST.
              <span className="block text-[#B77935]">BUILD SMARTER.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#0F2236]/70">
              We start by understanding your business processes and
              challenges. Then we identify the right technology and build
              a solution around your actual requirements.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                number: "01",
                title: "Understand",
                text: "Learn about your business, goals and challenges.",
              },
              {
                number: "02",
                title: "Plan",
                text: "Define the features, workflow and technical approach.",
              },
              {
                number: "03",
                title: "Build",
                text: "Develop and refine the solution around your needs.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="flex gap-4 rounded-xl border border-[#0F2236]/10 bg-white p-5"
              >
                <span className="text-sm font-bold text-[#B77935]">
                  {step.number}
                </span>

                <div>
                  <h3 className="text-sm font-bold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#0F2236]/60">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F2236] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0880A]">
              YOUR BUSINESS. YOUR REQUIREMENTS.
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              LET'S FIND THE RIGHT SOLUTION.
            </h2>

            <p className="mt-2 text-sm text-white/65">
              Tell us about the challenge you want to solve.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E0880A] px-6 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#B77935]"
          >
            Start a Conversation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
