import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import { COMPANY, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Speckdec Constructions Co. Ltd. Start a project enquiry, visit our Yenagoa head office, or reach our team across Nigeria.",
};

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${COMPANY.address.lat},${COMPANY.address.lng}&z=15&output=embed`;

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's engineer your next landmark."
        intro="Tell us about your project and our team will respond within one business day. For careers, partnerships or media, the right person is one message away."
        image={IMG.glassTower}
        video={HERO_VIDEOS.city}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Info */}
          <div className="space-y-5">
            <Reveal className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
              <div className="flex items-center gap-3 text-steel-2">
                <MapPin className="size-5" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">Head Office</span>
              </div>
              <p className="mt-4 text-lg text-paper">
                {COMPANY.address.line1}
                <br />
                {COMPANY.address.line2}
                <br />
                {COMPANY.address.country}
              </p>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal delay={0.05} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
                <Phone className="size-5 text-steel-2" />
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-concrete-3">Call</p>
                <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="mt-2 block text-paper hover:text-ember">
                  {COMPANY.phone}
                </a>
                <a href={`tel:${COMPANY.phone2.replace(/\s/g, "")}`} className="block text-concrete-2 hover:text-paper">
                  {COMPANY.phone2}
                </a>
              </Reveal>
              <Reveal delay={0.1} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
                <Mail className="size-5 text-steel-2" />
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-concrete-3">Email</p>
                <a href={`mailto:${COMPANY.email}`} className="mt-2 block text-paper hover:text-ember">
                  {COMPANY.email}
                </a>
                <a href={`mailto:${COMPANY.careersEmail}`} className="block text-concrete-2 hover:text-paper">
                  {COMPANY.careersEmail}
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
              <div className="flex items-center gap-3 text-steel-2">
                <Clock className="size-5" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">Business Hours</span>
              </div>
              <ul className="mt-4 space-y-2">
                {COMPANY.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-sm">
                    <span className="text-concrete-2">{h.day}</span>
                    <span className="text-paper">{h.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <Section className="border-t border-concrete/10 !pt-0">
        <Reveal className="overflow-hidden rounded-3xl border border-concrete/10">
          <iframe
            title="Speckdec Constructions head office location"
            src={mapSrc}
            className="h-[420px] w-full grayscale-[0.4] invert-[0.92] hue-rotate-180"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </Section>
    </>
  );
}
