
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
  { name: "Solutions", path: "/solutions" },
  { name: "Industries", path: "/industries" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2 lg:px-12">
        {/* Company Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-1">
          <img
            src="/logo.png"
            alt="Two Brothers Tech"
            className="h-9 w-9 shrink-0 object-contain rounded-full sm:h-10 sm:w-10"
          />
          <div className="-ml-1">
            <h1 className="whitespace-nowrap text-[15px] font-semibold leading-none tracking-[-0.4px] text-brand-navy sm:text-base">
              TWO BROTHERS
            </h1>
            <p className="mt-1 text-[8px] font-medium uppercase tracking-[2.2px] text-brand-orange">
              Technologies
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `whitespace-nowrap text-[12px] font-normal tracking-[0.1px] transition-colors duration-200 xl:text-[13px] ${
                  isActive
                    ? "text-brand-orange"
                    : "text-brand-navy hover:text-brand-orange"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md p-2 text-brand-navy transition hover:bg-gray-100 xl:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-gray-200 bg-white px-6 py-5 xl:hidden">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-[13px] font-medium transition-colors ${
                    isActive ? "text-brand-orange" : "text-brand-navy"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </div>
        </nav>
      )}
    </header>
  );
}
