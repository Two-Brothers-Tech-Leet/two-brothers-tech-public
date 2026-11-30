
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "These Terms & Conditions govern access to and use of the Two Brothers Tech website and provide general terms relating to enquiries about our technology services.",
      "By accessing or using this website, you acknowledge that you have read and understood these terms. If you do not agree, please discontinue use of the website.",
      "Where a separate written proposal, service agreement or contract is entered into for a project, that document will govern the specific commercial and delivery arrangements for that project. These website terms do not replace or override agreed project-specific terms."
    ]
  },
  {
    title: "2. About Two Brothers Tech",
    content: [
      "Two Brothers Tech provides technology and digital development services. Depending on project requirements and availability, these may include:",
      "• Website design and development.",
      "• Mobile application development.",
      "• Custom software and business management systems.",
      "• E-commerce and online business solutions.",
      "• SaaS and web application development.",
      "• AI-related solutions, workflow automation and integrations.",
      "• Backend systems, APIs, databases and related technical services.",
      "The availability, features and scope of any service will be discussed and confirmed individually. Displaying a service on this website does not guarantee that it is available in every location or suitable for every requirement."
    ]
  },
  {
    title: "3. Eligibility and Lawful Website Use",
    content: [
      "You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use of the website.",
      "You must not:",
      "• Attempt unauthorised access to the website, its hosting environment or related systems.",
      "• Introduce malicious code, viruses or harmful material.",
      "• Interfere with website availability, security or normal operation.",
      "• Use automated methods to misuse or overload website services.",
      "• Submit false, misleading, unlawful, abusive or harmful information through the enquiry form.",
      "• Copy, exploit or misuse website content or branding without permission.",
      "We may restrict access or take appropriate action where misuse, unlawful activity or security risks are identified."
    ]
  },
  {
    title: "4. Website Information and Enquiries",
    content: [
      "Information on this website is provided for general information about Two Brothers Tech and its services. Although we aim to keep information accurate and current, descriptions, examples and service information may change.",
      "Submitting a contact form, email or other enquiry does not create a client relationship, reserve development capacity, constitute acceptance of a project or guarantee a response within a particular period.",
      "You are responsible for ensuring that the information you submit is accurate, lawful and appropriate for the purpose of your enquiry.",
      "We may request further information before deciding whether a project is suitable for our services and available resources."
    ]
  },
  {
    title: "5. Proposals and Project Agreements",
    content: [
      "Before beginning a project, the parties should confirm the relevant requirements and commercial arrangements in a written proposal, quotation, statement of work or other written agreement.",
      "Depending on the project, this may include:",
      "• Project objectives, requirements and scope.",
      "• Features, deliverables and technical specifications.",
      "• Project milestones and estimated timelines.",
      "• Fees, taxes and payment milestones.",
      "• Client responsibilities and required materials.",
      "• Testing, review, approval and handover arrangements.",
      "• Intellectual property, licensing and third-party dependencies.",
      "• Support, maintenance and post-delivery arrangements.",
      "Work will be governed by the project-specific terms accepted by the parties. A general discussion or preliminary estimate should not be treated as a final commitment unless confirmed in writing."
    ]
  },
  {
    title: "6. Pricing, Quotations and Payments",
    content: [
      "Project pricing depends on the agreed scope, complexity, resources, integrations and other project requirements. Any prices displayed or discussed before a formal quotation are indicative unless expressly confirmed as a final offer.",
      "The applicable project agreement will specify the agreed fees, payment schedule, payment method, applicable taxes and any additional charges.",
      "Unless otherwise agreed in writing, work is not considered commercially confirmed merely because an estimate or quotation has been discussed.",
      "Additional work, third-party purchases, hosting, domain registration, subscriptions, licences or infrastructure costs may involve separate charges. Responsibility for these costs will be clarified in the relevant project agreement.",
      "Any applicable tax will be handled in accordance with Indian law and the agreed commercial arrangement."
    ]
  },
  {
    title: "7. Project Scope and Change Requests",
    content: [
      "The agreed project scope defines the work and deliverables that Two Brothers Tech is expected to provide.",
      "Requests that add, remove or materially change agreed features, designs, integrations, workflows or technical requirements may be treated as change requests.",
      "A change request may affect project cost, delivery estimates, resource allocation and previously agreed milestones.",
      "We will communicate material changes and seek agreement on any revised scope, fees or timelines before proceeding with additional work, wherever reasonably practicable."
    ]
  },
  {
    title: "8. Timelines, Client Responsibilities and Approvals",
    content: [
      "Project timelines are estimates based on the agreed scope, available resources, dependencies and timely cooperation from the client.",
      "Clients are responsible for providing accurate requirements, content, credentials, approvals, feedback and other materials reasonably necessary for the project.",
      "Delays in providing information, approvals, access or decisions may affect delivery dates and project milestones.",
      "Clients should review deliverables and communicate relevant issues within the review arrangements agreed for their project.",
      "Any revised delivery schedule or consequences of delayed approvals should be handled through the applicable project agreement."
    ]
  },
  {
    title: "9. Testing, Delivery and Acceptance",
    content: [
      "Testing, demonstrations, review stages, handover and acceptance procedures will depend on the nature of the project and should be described in the applicable project agreement.",
      "Clients should review delivered work against the agreed requirements and report material discrepancies through the agreed communication channel.",
      "Delivery of a website, application, software system or other project does not automatically include ongoing hosting, maintenance, upgrades, monitoring, technical support or future feature development.",
      "Any post-delivery services and their fees or conditions should be agreed separately in writing."
    ]
  },
  {
    title: "10. Intellectual Property and Ownership",
    content: [
      "The website's original text, visual identity, branding, design elements and other materials owned by Two Brothers Tech may not be copied, reproduced, republished, distributed or commercially exploited without prior written permission, except where permitted by law.",
      "Ownership and permitted use of project-specific deliverables, source code, designs, documentation, databases and other materials will be defined in the applicable project agreement.",
      "Third-party libraries, open-source components, fonts, APIs, software and other licensed materials remain subject to their respective licences and terms. They may not be transferred or relicensed contrary to those terms.",
      "Clients are responsible for ensuring that materials they provide, including logos, images, text, data and other content, are lawfully supplied and may be used for the project.",
      "Neither party should assume that all project materials or source code are automatically transferred or exclusively owned unless the relevant written agreement expressly establishes that arrangement."
    ]
  },
  {
    title: "11. Confidentiality and Project Information",
    content: [
      "During project discussions or delivery, either party may share confidential business, commercial, technical or operational information.",
      "Both parties should take reasonable steps to protect confidential information and use it only for the relevant enquiry, project or agreed business purpose.",
      "Confidential information should not be disclosed to unauthorised persons, except where disclosure is authorised, necessary for agreed service delivery or required by law.",
      "Specific confidentiality, non-disclosure, security and data-handling obligations may be documented in a separate agreement where appropriate."
    ]
  },
  {
    title: "12. Third-Party Platforms and Dependencies",
    content: [
      "Projects may depend on services, platforms or technologies operated by independent third parties. Examples may include hosting providers, domain registrars, cloud infrastructure, APIs, software libraries, communication platforms and external integrations.",
      "Such services are subject to their own terms, pricing, availability, security practices and privacy policies.",
      "We do not control independent third-party providers and cannot guarantee their continued availability, pricing, performance or compatibility.",
      "Where a third-party service is essential to a project, relevant dependencies, responsibilities and costs should be discussed and documented in the project agreement."
    ]
  },
  {
    title: "13. Maintenance, Support and Updates",
    content: [
      "Unless expressly included in a written project agreement, development services do not automatically include indefinite maintenance, technical support, monitoring, hosting, security updates, backups or future enhancements.",
      "Support availability, response arrangements, maintenance scope, update responsibilities and associated fees should be agreed separately.",
      "Changes made by clients, third-party providers or external developers may affect the operation of delivered systems and may require separate assessment or work."
    ]
  },
  {
    title: "14. Disclaimers and Service Limitations",
    content: [
      "We aim to provide our services with reasonable care and skill in accordance with the agreed project scope. However, we do not guarantee that every website, application or software solution will operate without interruption, defects or compatibility issues in every environment.",
      "Technology services may depend on external networks, devices, operating systems, browsers, hosting infrastructure, APIs and third-party platforms beyond our control.",
      "Unless expressly agreed in writing, we do not guarantee specific business outcomes, revenue, customer growth, search-engine rankings, uninterrupted availability or results from the use of a delivered solution.",
      "Nothing in these terms excludes a warranty, right or protection that cannot lawfully be excluded under applicable law."
    ]
  },
  {
    title: "15. Limitation of Liability",
    content: [
      "To the extent permitted by applicable law, Two Brothers Tech will not be responsible for indirect, incidental, special or consequential losses arising from the use of this website or circumstances outside our reasonable control.",
      "We are not responsible for losses caused by inaccurate information supplied by a user, unauthorised use of credentials, third-party service interruptions or modifications made by persons outside our control, to the extent permitted by law.",
      "Liability relating to a specific development project will be governed by the applicable written project agreement and applicable law.",
      "Nothing in these terms limits or excludes liability where such limitation or exclusion is prohibited by applicable law."
    ]
  },
  {
    title: "16. Suspension and Termination",
    content: [
      "We may suspend or restrict access to the website where reasonably necessary to address security risks, misuse, unlawful activity or technical issues.",
      "Project suspension, termination, outstanding payments, delivery of completed work, return of materials and any applicable cancellation or refund arrangements will be governed by the relevant project agreement.",
      "Ending discussions or a project does not remove obligations that have already accrued or provisions that are intended to continue, including applicable confidentiality, intellectual property, payment and dispute-related obligations."
    ]
  },
  {
    title: "17. Privacy and Personal Information",
    content: [
      "Information submitted through our website or enquiry form is handled in accordance with our Privacy Policy.",
      "Please review the Privacy Policy to understand what information may be collected, how it is used, the role of third-party form-processing services and how to contact us with privacy-related requests.",
      "Clients who engage us for projects involving personal data or confidential business information may need additional written arrangements concerning access, processing, security and responsibilities."
    ]
  },
  {
    title: "18. Governing Law and Dispute Resolution",
    content: [
      "These website terms are governed by the laws of India, subject to applicable legal requirements.",
      "The parties should first attempt to resolve concerns relating to these terms or a project through good-faith communication.",
      "Where a dispute cannot be resolved amicably, it may be referred to the competent courts having jurisdiction under applicable Indian law. Nothing in this section removes any mandatory rights or remedies available under law."
    ]
  },
  {
    title: "19. Changes to These Terms",
    content: [
      "We may revise these Terms & Conditions when our website, services or business practices change or when required by law.",
      "The updated version will be published on this page with a revised effective date or version information.",
      "Changes to an existing project agreement will be handled in accordance with that agreement and should not be assumed merely because this website page has been updated."
    ]
  },
  {
    title: "20. Contact Information",
    content: [
      "For questions about these Terms & Conditions, our services or a project enquiry, please contact Two Brothers Tech using the official business email address provided below."
    ]
  }
];

export default function Terms() {
  return (
    <main className="min-h-screen bg-[#F2EEE5]">
      <section className="bg-[#0F2236] px-5 py-12 text-white sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#E0880A]">
            Two Brothers Tech · Legal
          </p>

          <h1 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            The terms that apply when you visit our website, contact us or
            engage Two Brothers Tech for technology services.
          </p>

          <p className="mt-5 text-xs text-white/55">
            Version 1.0 · Effective November 23, 2026
          </p>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 rounded-2xl border border-[#0F2236]/10 bg-white p-5 sm:p-7">
            <h2 className="text-lg font-bold text-[#0F2236]">
              Important Information
            </h2>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              These terms govern use of our public website and provide general
              conditions for engaging with our services. Each project may
              require a separate written agreement covering its scope, fees,
              delivery, ownership, support and other specific obligations.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((section) => (
              <article
                key={section.title}
                className="border-b border-[#0F2236]/10 pb-8 last:border-b-0"
              >
                <h2 className="text-base font-bold text-[#0F2236] sm:text-lg">
                  {section.title}
                </h2>

                <div className="mt-3 space-y-3">
                  {section.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="whitespace-pre-line text-sm leading-7 text-gray-600 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-[#0F2236] p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0880A]">
              Two Brothers Tech
            </p>
            <h2 className="mt-3 text-xl font-bold">
              Questions About These Terms?
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/70">
              Contact our team if you need clarification about these terms,
              our services or a project enquiry.
            </p>
            <a
              href="mailto:twobrothers.tech.leet@gmail.com"
              className="mt-4 inline-block break-all text-sm font-semibold text-[#E0880A] underline underline-offset-4"
            >
              twobrothers.tech.leet@gmail.com
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#0F2236]/10 pt-6 text-sm font-semibold">
            <Link
              to="/privacy"
              className="text-[#0F2236] transition hover:text-[#E0880A]"
            >
              Privacy Policy →
            </Link>
            <Link
              to="/contact"
              className="text-[#0F2236] transition hover:text-[#E0880A]"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
