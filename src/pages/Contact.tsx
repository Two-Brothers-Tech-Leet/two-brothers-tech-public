
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, Code2,
  Smartphone, Layers3, Workflow, Bot, Package, Users,
  Sparkles, Mail, MapPin, Clock3, Send, CheckCircle2,
} from "lucide-react";

const services = [
  { title: "Web Development", description: "Websites and web platforms", icon: Code2 },
  { title: "Mobile Development", description: "Android and iOS applications", icon: Smartphone },
  { title: "Software Development", description: "Custom business software", icon: Layers3 },
  { title: "SaaS Development", description: "Scalable digital products", icon: Workflow },
  { title: "AI & Automation", description: "Smarter workflows", icon: Bot },
  { title: "AI-Powered Placement Assistance", description: "Career and placement preparation", icon: Sparkles },
  { title: "Billing & Inventory Systems", description: "Manage business operations", icon: Package },
  { title: "CRM & Business Automation", description: "Customer and workflow management", icon: Users },
  { title: "Other", description: "Tell us about your idea", icon: Sparkles },
];

const steps = [
  { number: "01", title: "THE IDEA" },
  { number: "02", title: "YOUR DETAILS" },
  { number: "03", title: "THE BRIEF" },
];

const slideVariants = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -16 },
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service") || "";

  const initialService = services.some(
    (service) => service.title === requestedService
  ) ? requestedService : "";

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  const nextStep = () => {
    setError("");

    if (step === 1 && !selectedService) {
      setError("Please choose a service to continue.");
      return;
    }

    if (step === 2) {
      if (!name.trim() || !email.trim() || !phone.trim()) {
        setError("Please complete all your contact details.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }

      if (phone.replace(/\D/g, "").length < 10) {
        setError("Please enter a valid phone number.");
        return;
      }
    }

    setStep((current) => Math.min(current + 1, 3));
  };

  const previousStep = () => {
    setError("");
    setStep((current) => Math.max(current - 1, 1));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmissionStatus("");

    if (!projectDetails.trim()) {
      setError("Please describe your project.");
      return;
    }

    if (!consent) {
      setError("Please agree to be contacted about your enquiry.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xjywprly", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          service: selectedService,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          projectDetails: projectDetails.trim(),
          _subject: `New Project Enquiry - ${selectedService}`,
        }),
      });

      if (!response.ok) throw new Error("Form submission failed.");

      setSubmissionStatus("success");
      setSelectedService("");
      setName("");
      setEmail("");
      setPhone("");
      setProjectDetails("");
      setConsent(false);
      setStep(1);
    } catch {
      setError(
        "We couldn't send your enquiry. Please try again or email twobrothers.tech.leet@gmail.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F2EEE5] text-[#0F2236]">

      {/* COMPACT HERO */}
      <section className="px-5 pb-8 pt-20 sm:pt-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#E0880A]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B77935]">
              LET'S BUILD SOMETHING
            </span>
          </div>

          <div className="grid items-end gap-5 md:grid-cols-[1.2fr_0.8fr]">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl"
            >
              GOOD IDEAS DESERVE TO
              <br />
              <span className="text-[#B77935]">BE BUILT.</span>
            </motion.h1>

            <p className="max-w-sm pb-1 text-sm leading-6 text-[#0F2236]/70 md:ml-auto">
              Every great solution starts with a conversation. Tell us what
              you have in mind, and let's explore how to bring it to life.
            </p>
          </div>
        </div>
      </section>

      {/* COMPACT FORM AREA */}
      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-5xl items-start gap-5 lg:grid-cols-[minmax(0,1fr)_250px]">

          {/* FORM */}
          <div className="w-full rounded-2xl bg-white p-5 shadow-[0_12px_40px_rgba(15,34,54,0.06)] sm:p-7">

            {/* PROGRESS */}
            <div className="mb-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B77935]">
                  PROJECT ENQUIRY
                </span>
                <span className="text-xs font-semibold text-[#0F2236]/50">
                  STEP 0{step} / 03
                </span>
              </div>

              <div className="mb-4 h-1 overflow-hidden rounded-full bg-[#F2EEE5]">
                <motion.div
                  className="h-full rounded-full bg-[#E0880A]"
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {steps.map((item, index) => (
                  <div key={item.number}>
                    <div className={`mb-1 text-[10px] font-bold ${
                      step >= index + 1 ? "text-[#B77935]" : "text-[#0F2236]/30"
                    }`}>
                      {item.number}
                    </div>
                    <div className={`h-0.5 ${
                      step >= index + 1 ? "bg-[#E0880A]" : "bg-[#0F2236]/10"
                    }`} />
                    <p className={`mt-1.5 text-[9px] font-semibold tracking-wider ${
                      step === index + 1 ? "text-[#0F2236]" : "text-[#0F2236]/40"
                    }`}>
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {submissionStatus === "success" && (
                <div role="status" className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                  <p className="font-bold">Your enquiry has been sent successfully!</p>
                  <p className="mt-1 text-xs">
                    Thank you for contacting Two Brothers Tech. We'll get back to you.
                  </p>
                </div>
              )}

              <AnimatePresence mode="wait">

                {/* STEP 1 */}
                {step === 1 && (
                  <motion.div
                    key="step-one"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B77935]">
                      FIRST, THE BIG PICTURE
                    </span>

                    <h2 className="mt-2 text-2xl font-bold">
                      What are we building?
                    </h2>

                    <p className="mt-1.5 text-xs text-[#0F2236]/60">
                      Choose the direction that best describes your idea.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {services.map((service) => {
                        const Icon = service.icon;
                        const active = selectedService === service.title;

                        return (
                          <button
                            key={service.title}
                            type="button"
                            onClick={() => {
                              setSelectedService(service.title);
                              setError("");
                            }}
                            className={`flex min-h-[66px] items-center gap-3 rounded-xl border p-3 text-left transition ${
                              active
                                ? "border-[#E0880A] bg-[#F2EEE5]/70"
                                : "border-[#0F2236]/10 hover:border-[#B77935]/50"
                            }`}
                          >
                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              active ? "bg-[#0F2236] text-white" : "bg-[#F2EEE5] text-[#0F2236]"
                            }`}>
                              <Icon size={16} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <h3 className="text-xs font-bold">{service.title}</h3>
                              <p className="mt-1 text-[10px] text-[#0F2236]/55">
                                {service.description}
                              </p>
                            </div>

                            <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-[#E0880A] bg-[#E0880A] text-white"
                                : "border-[#0F2236]/20 text-transparent"
                            }`}>
                              <Check size={10} />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <motion.div
                    key="step-two"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B77935]">
                      YOUR DETAILS
                    </span>

                    <h2 className="mt-2 text-2xl font-bold">
                      Who are we talking to?
                    </h2>

                    <p className="mt-1.5 text-xs text-[#0F2236]/60">
                      Share your contact details so we can reach you.
                    </p>

                    <div className="mt-5 space-y-4">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider">
                          YOUR NAME *
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-lg border border-[#0F2236]/15 bg-[#F2EEE5]/30 px-3.5 py-3 text-xs outline-none focus:border-[#E0880A] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider">
                          EMAIL ADDRESS *
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-[#0F2236]/15 bg-[#F2EEE5]/30 px-3.5 py-3 text-xs outline-none focus:border-[#E0880A] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider">
                          PHONE NUMBER *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 00000 00000"
                          className="w-full rounded-lg border border-[#0F2236]/15 bg-[#F2EEE5]/30 px-3.5 py-3 text-xs outline-none focus:border-[#E0880A] focus:bg-white"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <motion.div
                    key="step-three"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B77935]">
                      THE PROJECT BRIEF
                    </span>

                    <h2 className="mt-2 text-2xl font-bold">
                      What's on your mind?
                    </h2>

                    <p className="mt-1.5 text-xs text-[#0F2236]/60">
                      Tell us about the idea, problem or outcome you want.
                    </p>

                    <div className="mt-5 rounded-xl bg-[#F2EEE5]/70 p-3">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#B77935]">
                        SELECTED SERVICE
                      </span>
                      <div className="mt-1.5 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#B77935]" />
                        <span className="text-xs font-bold">{selectedService}</span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="projectDetails" className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider">
                        PROJECT DESCRIPTION *
                      </label>
                      <textarea
                        id="projectDetails"
                        rows={5}
                        value={projectDetails}
                        onChange={(e) => setProjectDetails(e.target.value)}
                        placeholder="Tell us what you want to build, the problem you're facing, and what you want to achieve..."
                        className="w-full resize-y rounded-lg border border-[#0F2236]/15 bg-[#F2EEE5]/30 px-3.5 py-3 text-xs leading-relaxed outline-none focus:border-[#E0880A] focus:bg-white"
                      />
                    </div>

                    <label className="mt-4 flex cursor-pointer items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-3.5 w-3.5 accent-[#E0880A]"
                      />
                      <span className="text-[10px] leading-relaxed text-[#0F2236]/65">
                        I agree that Two Brothers Tech may contact me about
                        this project enquiry. I acknowledge that I have read
                        the{" "}
                        <Link
                          to="/privacy"
                          className="font-semibold text-[#B77935] underline underline-offset-2 hover:text-[#E0880A]"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2236]/10 pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={previousStep}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2236]/65 hover:text-[#B77935]"
                  >
                    <ArrowLeft size={15} /> GO BACK
                  </button>
                ) : (
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2236]/65 hover:text-[#B77935]"
                  >
                    <ArrowLeft size={15} /> HOME
                  </Link>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F2236] px-5 py-3 text-[10px] font-bold tracking-wider text-white transition hover:bg-[#B77935]"
                  >
                    CONTINUE <ArrowRight size={15} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E0880A] px-5 py-3 text-[10px] font-bold tracking-wider text-[#111111] transition hover:bg-[#B77935] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "SENDING..." : "SEND ENQUIRY"}
                    <Send size={14} />
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* COMPACT SIDE PANEL */}
          <aside className="flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-2xl bg-[#0F2236] p-5 text-white">
              <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-white/10" />

              <div className="relative">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#E0880A]">
                  OUR APPROACH
                </span>

                <h3 className="mt-4 text-xl font-bold leading-tight">
                  FIRST, UNDERSTAND.
                  <br />
                  THEN, <span className="text-[#E0880A]">BUILD.</span>
                </h3>

                <p className="mt-3 text-xs leading-6 text-white/65">
                  We understand your challenge, explore a practical solution
                  and plan the right way to build it.
                </p>

                <div className="my-5 h-px bg-white/15" />

                <div className="space-y-4">
                  {[
                    ["01", "Understand the challenge"],
                    ["02", "Explore the solution"],
                    ["03", "Plan the build"],
                  ].map(([number, label]) => (
                    <div key={number} className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#E0880A]">{number}</span>
                      <span className="text-xs font-semibold">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/15 pt-4">
                  <p className="text-[10px] italic text-white/65">
                    Two Brothers. One Vision. Technology That Works.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0F2236]/10 bg-white p-5">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#B77935]">
                TALK TO US
              </span>

              <a
                href="mailto:twobrothers.tech.leet@gmail.com"
                className="mt-3 flex items-center gap-2 text-xs font-semibold hover:text-[#B77935]"
              >
                <Mail size={15} className="shrink-0" />
                <span className="break-all">twobrothers.tech.leet@gmail.com</span>
                <ArrowUpRight size={13} className="shrink-0" />
              </a>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#0F2236]/65">
                <MapPin size={14} />
                Chennai, India
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-[#0F2236]/65">
                <Clock3 size={14} />
                Response target: one business day
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="bg-[#0F2236] px-5 py-8 text-center text-white">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E0880A]">
          YOUR NEXT CHAPTER STARTS HERE
        </p>
        <h2 className="mx-auto mt-2 max-w-2xl text-xl font-bold sm:text-2xl">
          LET'S TURN YOUR IDEA INTO SOMETHING REAL.
        </h2>
        <p className="mt-2 text-[10px] text-white/55">
          Two Brothers. One Vision. Technology That Works.
        </p>
      </section>
    </main>
  );
}
