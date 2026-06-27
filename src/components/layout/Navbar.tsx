"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { NAV, COMPANY } from "@/lib/data";
import { cn } from "@/lib/utils";

const overlayItems = [...NAV, { label: "Contact", href: "/contact", blurb: "Start your project" }];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <div
          className={cn(
            "container-px mx-auto flex max-w-[110rem] items-center justify-between transition-all duration-500",
          )}
        >
          <div
            className={cn(
              "flex w-full items-center justify-between rounded-full px-4 py-2 transition-all duration-500 md:px-5",
              scrolled ? "glass-strong" : "bg-transparent",
            )}
          >
            <Logo />

            <nav className="hidden items-center gap-0.5 xl:flex">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-sm text-concrete-2 transition-colors hover:text-paper",
                    pathname === item.href && "text-paper",
                  )}
                >
                  {item.label}
                  {pathname === item.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-ember"
                    />
                  )}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-3">
              <a
                href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                className="hidden items-center gap-2 text-sm text-concrete-2 transition-colors hover:text-paper lg:flex xl:hidden 2xl:flex"
              >
                <Phone className="size-4 text-steel-2" />
                {COMPANY.phone}
              </a>
              <div className="hidden sm:block">
                <Button href="/contact" size="sm" arrow>
                  Start a Project
                </Button>
              </div>
              {/* Menu toggle: only on smaller screens; desktop uses inline nav */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Open menu"
                data-cursor="hover"
                className="flex size-11 items-center justify-center rounded-full border border-concrete/20 text-paper transition-colors hover:border-concrete/50 hover:bg-white/5 xl:hidden"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <MenuOverlay onClose={() => setOpen(false)} pathname={pathname} />}
      </AnimatePresence>
    </>
  );
}

function MenuOverlay({ onClose, pathname }: { onClose: () => void; pathname: string }) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-void/95 backdrop-blur-xl grain"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between py-6">
        <div className="container-px mx-auto flex w-full max-w-[110rem] items-center justify-between">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Close menu"
            data-cursor="hover"
            className="flex size-12 items-center justify-center rounded-full border border-concrete/20 text-paper transition-colors hover:border-ember hover:text-ember"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div className="container-px mx-auto grid w-full max-w-[110rem] flex-1 grid-cols-1 gap-12 overflow-y-auto py-8 lg:grid-cols-[1.4fr_1fr]">
        <nav className="flex flex-col justify-center">
          {overlayItems.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i + 0.1, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
            >
              <Link
                href={item.href}
                className="group flex items-baseline gap-5 border-b border-concrete/10 py-3"
              >
                <span className="font-mono text-xs text-steel-2">0{i + 1}</span>
                <span
                  className={cn(
                    "font-display text-4xl font-semibold tracking-tight transition-colors duration-300 md:text-6xl",
                    pathname === item.href ? "text-ember" : "text-paper group-hover:text-ember-2",
                  )}
                >
                  {item.label}
                </span>
                <span className="ml-auto hidden self-center text-sm text-concrete-3 md:block">
                  {item.blurb}
                </span>
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col justify-center gap-8"
        >
          <div className="glass rounded-3xl p-8">
            <p className="eyebrow">Head Office</p>
            <p className="mt-4 text-lg text-paper">
              {COMPANY.address.line1}
              <br />
              {COMPANY.address.line2}
              <br />
              {COMPANY.address.country}
            </p>
            <div className="hairline my-6" />
            <a href={`mailto:${COMPANY.email}`} className="block text-concrete-2 hover:text-paper">
              {COMPANY.email}
            </a>
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="block text-concrete-2 hover:text-paper">
              {COMPANY.phone}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {COMPANY.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full border border-concrete/20 px-4 py-2 text-sm text-concrete-2 transition-colors hover:border-steel hover:text-paper"
              >
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
