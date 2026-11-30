
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Camera,
  BriefcaseBusiness,
  Code,

} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy px-6 pt-16 text-white lg:px-12">
      <div className="mx-auto grid max-w-[1280px] gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* BRAND */}
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-xl font-bold text-brand-orange">
              TB
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight">
                TWO BROTHERS
              </h2>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-brand-orange">
                Technologies
              </p>
            </div>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
            Two Brothers. One Vision. Technology That Works.
            Building practical digital solutions for modern businesses.
          </p>

          <div className="mt-6 flex items-center gap-5 text-white/65">
            <a
              href="https://www.instagram.com/twobrothers.tech.leet/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="transition hover:text-brand-orange"
            >
              <Camera size={20} />
            </a>

            <a
              href="https://www.linkedin.com/company/two-brothers-tech-84764a449/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-brand-orange"
            >
              <BriefcaseBusiness size={20} />
            </a>

            <a
              href="https://github.com/Two-Brothers-Tech-Leet"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-brand-orange"
            >
              <Code size={20} />
            </a>
          </div>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-brand-orange">
            Company
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/65">
            <Link to="/about" className="transition hover:text-brand-orange">
              About Us
            </Link>

            <Link to="/services" className="transition hover:text-brand-orange">
              Services
            </Link>

            <Link to="/projects" className="transition hover:text-brand-orange">
              Projects
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-brand-orange">
            Contact
          </h3>

          <div className="flex flex-col gap-5 text-sm text-white/65">
            <Link
              to="/contact"
              className="transition hover:text-brand-orange"
            >
              Get in Touch
            </Link>

            <a
              href="mailto:twobrothers.tech.leet@gmail.com"
              className="flex items-start gap-3 transition hover:text-brand-orange"
            >
              <Mail size={18} className="shrink-0 text-brand-orange" />
              twobrothers.tech.leet@gmail.com
            </a>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-brand-orange" />
              Chennai, Tamil Nadu, India
            </div>
          </div>
        </div>

        {/* LEGAL */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-brand-orange">
            Legal
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/65">
            <Link to="/privacy" className="transition hover:text-brand-orange">
              Privacy Policy
            </Link>

            <Link to="/terms" className="transition hover:text-brand-orange">
              Terms & Conditions
            </Link>

            <Link to="/contact" className="transition hover:text-brand-orange">
              Contact for Privacy Requests
            </Link>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-7">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Two Brothers Tech. All rights reserved.
          </p>

          <p>Designed with purpose. Built with technology.</p>
        </div>
      </div>
    </footer>
  );
}
