import {
  Building2,
  Home,
  Factory,
  Network,
  Compass,
  Route,
  Spline,
  ClipboardCheck,
  Hammer,
  Wrench,
  Frame,
  PencilRuler,
  ShieldCheck,
  Leaf,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Building2,
  Home,
  Factory,
  Network,
  Compass,
  Route,
  Spline,
  ClipboardCheck,
  Hammer,
  Wrench,
  Frame,
  PencilRuler,
  ShieldCheck,
  Leaf,
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? Building2;
  return <Cmp className={className} />;
}
