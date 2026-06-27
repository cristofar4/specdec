import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { COMPANY, NAV, SERVICES } from "@/lib/data";
import Button from "@/components/ui/Button";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-concrete/10 bg-void">
      <div className="absolute inset-0 blueprint-grid opacity-40" aria-hidden />
      {/* CTA band */}
      <div className="container-px relative mx-auto max-w-[110rem] py-20 md:py-28">
        <div className="grid items-end gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow">Let&apos;s build something lasting</p>
            <h2 className="mt-6 text-5xl md:text-7xl">
              Have a project <span className="text-gradient-ember">in mind?</span>
            </h2>
          </div>
          <div className="flex md:justify-end">
            <Button href="/contact" size="lg" arrow>
              Start a Conversation
            </Button>
          </div>
        </div>

        <div className="hairline my-16" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-concrete-2">
              {COMPANY.name}. Engineering, construction and infrastructure delivered with
              precision, safety and integrity across Nigeria since {COMPANY.founded}.
            </p>
            <p className="mt-4 font-mono text-xs text-concrete-3">{COMPANY.rcNumber}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-concrete-3">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV.slice(0, 6).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-concrete-2 transition-colors hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-concrete-3">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-sm text-concrete-2 transition-colors hover:text-paper">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-concrete-3">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-concrete-2">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-steel-2" />
                <span>
                  {COMPANY.address.line1}, {COMPANY.address.line2}, {COMPANY.address.country}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 shrink-0 text-steel-2" />
                <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-paper">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 text-steel-2" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-paper">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {COMPANY.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="inline-flex items-center gap-1 rounded-full border border-concrete/15 px-3 py-1.5 text-xs text-concrete-2 transition-colors hover:border-steel hover:text-paper"
                >
                  {s.label}
                  <ArrowUpRight className="size-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hairline my-12" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-concrete-3 md:flex-row">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.2em]">
            Built with engineering precision
          </p>
        </div>
      </div>
    </footer>
  );
}
