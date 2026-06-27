"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Loader2, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  company: z.string().optional(),
  service: z.string().min(1, "Select a service"),
  budget: z.string().optional(),
  message: z.string().min(10, "Tell us a little more about your project"),
});

type FormValues = z.infer<typeof schema>;

const field =
  "w-full rounded-2xl border border-concrete/15 bg-charcoal-2 px-4 py-3.5 text-paper placeholder:text-concrete-3 outline-none transition-colors focus:border-steel focus:ring-1 focus:ring-steel";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(_data: FormValues) {
    // Simulated submission, wire to an API route / CRM in production.
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  }

  return (
    <div className="relative rounded-3xl border border-concrete/10 bg-charcoal-2 p-7 md:p-10">
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-3xl bg-charcoal-2/95 backdrop-blur"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-ember text-charcoal">
              <Check className="size-8" />
            </div>
            <h3 className="mt-6 text-2xl">Thank you</h3>
            <p className="mt-2 max-w-sm text-center text-concrete-2">
              Your enquiry has reached our team. We&apos;ll respond within one business day.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" error={errors.name?.message}>
            <input className={field} placeholder="Jane Doe" {...register("name")} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input className={field} type="email" placeholder="jane@company.com" {...register("email")} />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <input className={field} placeholder="+234 800 000 0000" {...register("phone")} />
          </Field>
          <Field label="Company (optional)">
            <input className={field} placeholder="Company Ltd" {...register("company")} />
          </Field>
          <Field label="Service" error={errors.service?.message}>
            <select className={cn(field, "appearance-none")} defaultValue="" {...register("service")}>
              <option value="" disabled>
                Select a service
              </option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title} className="bg-charcoal-2">
                  {s.title}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Estimated budget (optional)">
            <select className={cn(field, "appearance-none")} defaultValue="" {...register("budget")}>
              <option value="" className="bg-charcoal-2">Prefer not to say</option>
              <option className="bg-charcoal-2">Under ₦500M</option>
              <option className="bg-charcoal-2">₦500M to ₦2B</option>
              <option className="bg-charcoal-2">₦2B to ₦10B</option>
              <option className="bg-charcoal-2">Over ₦10B</option>
            </select>
          </Field>
        </div>

        <Field label="Project details" error={errors.message?.message}>
          <textarea
            className={cn(field, "min-h-32 resize-y")}
            placeholder="Tell us about your project, location and timeline…"
            {...register("message")}
          />
        </Field>

        <button
          type="submit"
          disabled={isSubmitting}
          data-cursor="hover"
          className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ember px-8 font-medium text-charcoal transition-colors hover:bg-ember-2 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send enquiry
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-concrete-2">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-ember-2">{error}</span>}
    </label>
  );
}
