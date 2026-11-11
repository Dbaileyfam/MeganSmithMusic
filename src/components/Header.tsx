import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { routes } from "@/lib/routes";
import { SocialLinks } from "./SocialLinks";

function navClass(isActive: boolean) {
  return [
    "px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors",
    isActive
      ? "text-ms-gold underline decoration-[#c9a56a] decoration-1 underline-offset-[10px]"
      : "text-ms-cream/75 hover:text-ms-cream",
  ].join(" ");
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#c9a56a]/45 bg-ms-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-4">
        <Link
          to={routes.home}
          className="ms-script min-w-0 truncate text-[2rem] leading-none text-ms-cream transition hover:text-ms-gold sm:text-4xl"
          onClick={() => setOpen(false)}
        >
          {site.artist}
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <nav className="flex items-center gap-1" aria-label="Main">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === routes.home}
                className={({ isActive }) => navClass(isActive)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <SocialLinks size="sm" />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#c9a56a]/50 text-ms-cream md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Menu</span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#c9a56a]/35 bg-ms-bg md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === routes.home}
                  className={({ isActive }) => `${navClass(isActive)} w-full`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="px-4 pb-4">
              <SocialLinks size="sm" />
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
