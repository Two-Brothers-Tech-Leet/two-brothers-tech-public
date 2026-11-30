
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Introduction and Scope",
    content: [
      "Two Brothers Tech (\"we\", \"our\" or \"us\") respects your privacy and is committed to handling personal information responsibly. This Privacy Policy explains how information may be collected, used, stored and shared when you visit our website or contact us through its enquiry form.",
      "This policy applies to information collected through our public website and related communications. It does not replace separate agreements or project-specific terms that may apply when you become a client.",
      "By using our website, you acknowledge that you have read this policy. If you do not agree with the practices described here, please discontinue use of the website."
    ]
  },
  {
    title: "2. Information We May Collect",
    content: [
      "Information you provide directly: When you submit an enquiry, we may collect your name, email address, phone number, selected service and project description or other details you choose to include.",
      "Communication information: If you contact us by email or another communication channel, we may retain the information you share and the correspondence needed to respond to you.",
      "Technical information: When you visit a website, certain technical information may be processed by the website's hosting or infrastructure providers. Depending on the services in use, this may include browser type, device information, IP address, access time and basic diagnostic information.",
      "Please do not submit passwords, payment card details, government identification numbers or other sensitive personal information through our general enquiry form."
    ]
  },
  {
    title: "3. How We Use Information",
    content: [
      "We may use information you provide for the following legitimate business purposes:",
      "• To receive, review and respond to enquiries.",
      "• To understand your business requirements and requested services.",
      "• To discuss project scope, timelines, estimates and proposals.",
      "• To communicate about an enquiry or an existing business relationship.",
      "• To maintain relevant business records and respond to legal obligations.",
      "• To protect the website, investigate misuse and address technical issues.",
      "We aim to use personal information only for purposes connected with the reason it was provided or another purpose permitted by applicable law."
    ]
  },
  {
    title: "4. Enquiry Form and Formspree",
    content: [
      "Our website contact form uses Formspree to receive and process submitted enquiries. When you submit the form, the information you enter is transmitted to Formspree for processing and notification to our business email address.",
      "The information submitted may include your name, email address, phone number, selected service and project details. Please provide only information relevant to your enquiry.",
      "Formspree is an independent third-party service provider. Its handling, storage and retention of submitted information are also subject to its own terms and privacy policy. We do not control all aspects of its infrastructure or data-processing practices.",
      "Submitting an enquiry does not automatically create a client relationship, guarantee acceptance of a project or constitute a confirmed service agreement."
    ]
  },
  {
    title: "5. Communication and Business Records",
    content: [
      "We may use the contact details you provide to respond to your enquiry, request clarification, discuss a proposal or communicate about services you have asked us to consider.",
      "Where an enquiry develops into a business relationship, relevant correspondence and project information may be retained for coordination, documentation, support and legitimate business or legal purposes.",
      "We do not treat submission of an enquiry as consent to receive unrelated promotional communications. If we introduce marketing communications in the future, we will handle them in accordance with applicable requirements."
    ]
  },
  {
    title: "6. Sharing and Disclosure of Information",
    content: [
      "We do not sell your personal information.",
      "We may share information only where reasonably necessary, including:",
      "• With service providers involved in operating or supporting our website and enquiry process, such as Formspree.",
      "• With authorised team members who need the information to review or respond to your enquiry.",
      "• Where disclosure is required by applicable law, a lawful request or a competent authority.",
      "• Where reasonably necessary to protect our rights, website, business or the safety of others.",
      "We do not authorise service providers to use enquiry information for purposes unrelated to the services they provide to us, subject to their own legal obligations and terms."
    ]
  },
  {
    title: "7. Data Retention",
    content: [
      "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, including responding to enquiries, maintaining relevant business records, managing client communications and meeting applicable legal requirements.",
      "The appropriate retention period may depend on the nature of the enquiry, whether a business relationship is established, and any legal or record-keeping obligations.",
      "Information processed by third-party providers, including Formspree, may be retained under their respective retention policies. We cannot independently determine or guarantee their retention periods."
    ]
  },
  {
    title: "8. Data Security",
    content: [
      "We take reasonable steps appropriate to our operations to protect information submitted through our website against unauthorised access, misuse, loss or disclosure.",
      "However, no website, internet transmission or electronic storage method can be guaranteed to be completely secure. We therefore cannot promise absolute security.",
      "You should avoid sending confidential credentials, financial account details or highly sensitive information through the general contact form or ordinary email."
    ]
  },
  {
    title: "9. Cookies and Similar Technologies",
    content: [
      "Our website may use technical features or similar technologies that are necessary for its operation, security and delivery. Hosting providers or third-party services may also use technical technologies as part of their infrastructure.",
      "We do not describe the website as entirely cookie-free. The technologies used may change as the website and its services develop.",
      "If we introduce analytics, advertising or other non-essential tracking technologies, we will review this policy and provide any notices or choices required by applicable law."
    ]
  },
  {
    title: "10. Third-Party Websites and Services",
    content: [
      "Our website may contain links to external websites, social media platforms or third-party services. These websites operate independently and have their own privacy policies and practices.",
      "We are not responsible for the content, security or privacy practices of websites that we do not operate. We encourage you to review their policies before sharing personal information with them.",
      "The use of Formspree for enquiry submissions is described separately in Section 4."
    ]
  },
  {
    title: "11. Your Privacy Requests and Choices",
    content: [
      "You may contact us using the email address below to ask about personal information that you have submitted directly to us.",
      "Depending on the circumstances and applicable law, you may request access to relevant information, correction of inaccurate details, deletion or erasure, or raise an objection or concern about its handling.",
      "We may need to verify your identity and understand the request before taking action. Some information may need to be retained where required by law or for legitimate business and record-keeping purposes.",
      "If your request concerns information held directly by Formspree or another independent provider, you may also need to contact that provider under its own privacy procedures."
    ]
  },
  {
    title: "12. Children's Privacy",
    content: [
      "Our website and services are intended for individuals and organisations seeking information about technology and business services. The website is not designed to knowingly collect personal information from children.",
      "If you believe a child has submitted personal information to us, please contact us so that we can review the matter and take appropriate steps where required by applicable law."
    ]
  },
  {
    title: "13. Applicable Privacy Laws",
    content: [
      "We aim to handle personal information in a responsible manner and in accordance with privacy and data-protection requirements applicable to our operations.",
      "Where applicable, this may include requirements under India's Digital Personal Data Protection Act, 2023 and rules or regulations brought into force under it, as well as other applicable laws.",
      "The rights and obligations available in a particular situation depend on the law in force and the circumstances of the processing."
    ]
  },
  {
    title: "14. Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy when our website, services, information-handling practices or legal obligations change.",
      "The revised version will be published on this page with an updated effective date. We encourage visitors to review this page periodically.",
      "Continued use of the website after an updated policy is published will be subject to the revised policy to the extent permitted by applicable law."
    ]
  },
  {
    title: "15. Contact and Privacy Enquiries",
    content: [
      "If you have questions, concerns or requests relating to this Privacy Policy or personal information you have submitted to Two Brothers Tech, please contact us using our official business email address."
    ]
  }
];

export default function Privacy() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-brand-navy px-6 py-16 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 font-semibold uppercase tracking-widest text-brand-orange">
            Two Brothers Tech
          </p>
          <h1 className="text-4xl font-bold uppercase sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-3xl leading-7 text-white/75">
            Your privacy matters to us. This policy explains how Two Brothers
            Tech handles information when you visit our website or contact us
            about our technology services.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
            <span>Effective date: November 23, 2026</span>
            <span>Version: 1.0</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-brand-navy">
              About this policy
            </h2>
            <p className="mt-3 leading-7 text-gray-600">
              This policy covers our public website and enquiry process. If you
              engage us for a project, additional terms concerning project
              information, access, confidentiality and deliverables may be
              agreed separately in writing.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((section) => (
              <article
                key={section.title}
                className="border-b border-gray-100 pb-8 last:border-b-0"
              >
                <h2 className="text-xl font-bold text-brand-navy sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-3">
                  {section.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="whitespace-pre-line leading-8 text-gray-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-brand-navy p-7 text-white sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
              Two Brothers Tech
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              Privacy Questions or Requests?
            </h2>
            <p className="mt-3 leading-7 text-white/75">
              For privacy-related questions, access requests, corrections or
              other concerns, contact us through our official business email.
            </p>
            <a
              href="mailto:twobrothers.tech.leet@gmail.com"
              className="mt-5 inline-block break-all font-semibold text-brand-orange underline underline-offset-4"
            >
              twobrothers.tech.leet@gmail.com
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold">
            <Link
              to="/terms"
              className="text-brand-navy transition hover:text-brand-orange"
            >
              Read our Terms & Conditions →
            </Link>
            <Link
              to="/contact"
              className="text-brand-navy transition hover:text-brand-orange"
            >
              Contact Two Brothers Tech →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
