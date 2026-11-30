import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  UserRound,
  BriefcaseBusiness,
  Package,
  Layers3,
  FolderKanban,
  Building2,
  Mail,
  X,
  ArrowUpRight,
} from "lucide-react";

const navigation = [
  { label: "Home", path: "/", icon: Home },
  { label: "About", path: "/about", icon: UserRound },
  { label: "Services", path: "/services", icon: BriefcaseBusiness },
  { label: "Products", path: "/products", icon: Package },
  { label: "Solutions", path: "/solutions", icon: Layers3 },
  { label: "Projects", path: "/projects", icon: FolderKanban },
  { label: "Industries", path: "/industries", icon: Building2 },
  { label: "Contact", path: "/contact", icon: Mail },
];

export default function FloatingNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="fixed bottom-6 right-5 z-[100] sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-[-1] cursor-default bg-[#0F2236]/10 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute bottom-[76px] right-0 w-[min(290px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-[#0F2236]/10 bg-white p-3 shadow-[0_18px_55px_rgba(15,34,54,0.18)]"
            >
              <div className="flex items-center justify-between px-2 pb-3 pt-1">
                <div>
                  <p className="text-sm font-bold tracking-wide text-[#0F2236]">
                    TWO BROTHERS TECH
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-500">
                    Explore our website
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#0F2236]"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.path;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium transition ${
                        active
                          ? "bg-[#0F2236] text-white"
                          : "text-[#0F2236] hover:bg-[#F2EEE5]"
                      }`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-gray-100 px-2 pt-3">
                <p className="text-[10px] tracking-wide text-gray-500">
                  TWO BROTHERS. ONE VISION.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        whileTap={{ scale: 0.94 }}
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#0F2236] text-white shadow-[0_8px_28px_rgba(15,34,54,0.25)] transition-colors hover:bg-[#E0880A]"
      >
        {isOpen ? (
          <X size={23} />
        ) : (
          <span className="flex items-center gap-0.5 text-lg font-extrabold tracking-tighter">
            2B
            <ArrowUpRight size={13} strokeWidth={3} />
          </span>
        )}
      </motion.button>
    </div>
  );
}
