import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Utensils,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  BriefcaseBusiness,
  Trophy,
  ArrowRight,
  ChevronDown,
  Globe,
  Smartphone,
  Monitor,
  Workflow,
} from "lucide-react";

const industries = [
  {
    id: "hospitality",
    number: "01",
    title: "Hospitality & Restaurants",
    description:
      "Digital experiences and business systems for restaurants, cafes, hotels and hospitality businesses.",
    icon: Utensils,
    services: [
      { name: "Business & Restaurant Websites", icon: Globe },
      { name: "Online Ordering Applications", icon: Smartphone },
      { name: "Table Reservation Systems", icon: Monitor },
      { name: "Billing & Inventory Software", icon: Workflow },
      { name: "Customer Management Systems", icon: BriefcaseBusiness },
    ],
  },
  {
    id: "education",
    number: "02",
    title: "Education",
    description:
      "Connected digital platforms that simplify academic operations and improve institutional experiences.",
    icon: GraduationCap,
    services: [
      { name: "Institution Websites", icon: Globe },
      { name: "Student & Parent Applications", icon: Smartphone },
      { name: "Admission & Fee Management", icon: Monitor },
      { name: "Learning Management Systems", icon: Workflow },
      { name: "Academic Dashboards & Reports", icon: BriefcaseBusiness },
    ],
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare",
    description:
      "Practical digital solutions for clinics, healthcare centres and medical service providers.",
    icon: HeartPulse,
    services: [
      { name: "Clinic & Hospital Websites", icon: Globe },
      { name: "Appointment Booking Systems", icon: Smartphone },
      { name: "Patient Management Software", icon: Monitor },
      { name: "Billing & Administration Systems", icon: Workflow },
      { name: "Healthcare Dashboards", icon: BriefcaseBusiness },
    ],
  },
  {
    id: "retail",
    number: "04",
    title: "Retail & E-commerce",
    description:
      "Digital commerce and management systems that help retailers operate and grow efficiently.",
    icon: ShoppingBag,
    services: [
      { name: "E-commerce Websites", icon: Globe },
      { name: "Mobile Shopping Applications", icon: Smartphone },
      { name: "Billing & Inventory Software", icon: Monitor },
      { name: "Order & Customer Management", icon: Workflow },
      { name: "Sales & Business Analytics", icon: BriefcaseBusiness },
    ],
  },
  {
    id: "professional",
    number: "05",
    title: "Professional Services",
    description:
      "Modern digital platforms for agencies, consultants, service providers and growing companies.",
    icon: BriefcaseBusiness,
    services: [
      { name: "Corporate & Business Websites", icon: Globe },
      { name: "Client Portal Applications", icon: Smartphone },
      { name: "Appointment & Enquiry Systems", icon: Monitor },
      { name: "CRM & Workflow Automation", icon: Workflow },
      { name: "Business Management Dashboards", icon: BriefcaseBusiness },
    ],
  },
  {
    id: "sports",
    number: "06",
    title: "Sports & Recreation",
    description:
      "Booking platforms and management applications for sports facilities and recreational businesses.",
    icon: Trophy,
    services: [
      { name: "Sports Facility Websites", icon: Globe },
      { name: "Turf & Court Booking Applications", icon: Smartphone },
      { name: "Slot & Reservation Management", icon: Monitor },
      { name: "Membership Management Software", icon: Workflow },
      { name: "Owner & Admin Dashboards", icon: BriefcaseBusiness },
    ],
  },
];

export default function Industries() {
  const [expandedIndustry, setExpandedIndustry] = useState<string | null>(
    null
  );

  return (
    <div className="min-h-screen bg-[#F2EEE5]">
      <section className="px-5 pb-12 pt-20 sm:px-8 sm:pb-14 sm:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#B77935]">
              Industries We Serve
            </p>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0F2236] sm:text-4xl lg:text-5xl">
              TECHNOLOGY FOR
              <br />
              EVERY BUSINESS.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F2236]/65 sm:text-base">
              Different industries. Different challenges. We build digital
              products and business systems around the way each industry works.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B77935]">
                Our Expertise
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0F2236] sm:text-3xl">
                INDUSTRIES WE WORK WITH
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-gray-500">
              Explore an industry to discover the digital services and
              solutions we can build for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              const isExpanded = expandedIndustry === industry.id;

              return (
                <motion.article
                  key={industry.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
                    isExpanded
                      ? "border-[#B77935]/50 shadow-[0_10px_35px_rgba(15,34,54,0.08)]"
                      : "border-[#0F2236]/10 hover:border-[#B77935]/40"
                  }`}
                >
                  <div className="p-5 sm:p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EEE5] text-[#0F2236]">
                        <Icon size={21} strokeWidth={1.8} />
                      </div>
                      <span className="text-xs font-semibold tracking-widest text-[#0F2236]/30">
                        {industry.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F2236]">
                      {industry.title}
                    </h3>

                    <p className="mt-2 min-h-[66px] text-sm leading-6 text-gray-500">
                      {industry.description}
                    </p>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedIndustry(isExpanded ? null : industry.id)
                      }
                      className="mt-5 flex w-full items-center justify-between rounded-xl bg-[#F2EEE5] px-4 py-3 text-sm font-semibold text-[#0F2236] transition hover:bg-[#0F2236] hover:text-white"
                    >
                      <span>
                        {isExpanded ? "Close Services" : "Explore Services"}
                      </span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key={`services-${industry.id}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="border-t border-[#0F2236]/10 bg-[#F8F9FA] px-5 py-5 sm:px-6"
                      >
                        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B77935]">
                          Services for this industry
                        </p>

                        <div className="space-y-2">
                          {industry.services.map((service) => {
                            const ServiceIcon = service.icon;

                            return (
                              <Link
                                key={service.name}
                                to={`/contact?service=${encodeURIComponent(
                                  service.name
                                )}`}
                                className="group flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-3 text-sm text-[#0F2236] transition hover:bg-[#0F2236] hover:text-white"
                              >
                                <span className="flex items-center gap-3">
                                  <ServiceIcon
                                    size={16}
                                    className="shrink-0 text-[#B77935]"
                                  />
                                  <span>{service.name}</span>
                                </span>
                                <ArrowRight
                                  size={15}
                                  className="shrink-0 opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100"
                                />
                              </Link>
                            );
                          })}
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

      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F2236] px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0880A]">
              Have a business idea?
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              LET'S BUILD SOMETHING THAT WORKS.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/65">
              Tell us about your business and the challenges you want to solve.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E0880A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0F2236]"
          >
            Discuss Your Project
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
