"use client";

import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/fx/Magnetic";

const button = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-2 disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-ember text-charcoal hover:bg-ember-2",
        steel: "bg-steel text-charcoal hover:bg-steel-2",
        ghost: "bg-transparent text-paper border border-concrete/25 hover:border-concrete/60 hover:bg-white/5",
        light: "bg-paper text-charcoal hover:bg-white",
        link: "bg-transparent text-paper hover:text-ember-2 px-0",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-sm",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = VariantProps<typeof button> & {
  children: React.ReactNode;
  href?: string;
  className?: string;
  arrow?: boolean;
  magnetic?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export default function Button({
  children,
  href,
  variant,
  size,
  className,
  arrow = false,
  magnetic = true,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <ArrowUpRight className="relative z-10 size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      )}
    </>
  );

  const classes = cn(button({ variant, size }), className);

  const inner = href ? (
    <Link href={href} className={classes} data-cursor="hover">
      {content}
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} data-cursor="hover">
      {content}
    </button>
  );

  return magnetic ? <Magnetic strength={0.35}>{inner}</Magnetic> : inner;
}
