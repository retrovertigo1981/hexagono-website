import { Image as ImageIcon, Layers, Plug, Search, Smartphone, type LucideIcon } from "lucide-react";
import type { TechIconName } from "@/data/projects";

const LUCIDE_ICONS: Partial<Record<TechIconName, LucideIcon>> = {
  pwa: Smartphone,
  webp: ImageIcon,
  scf: Plug,
  tcdex: Layers,
  seo: Search,
};

interface TechIconProps {
  name: TechIconName;
  className?: string;
}

/**
 * Icono del stack tecnológico.
 * Marcas: SVG monocromo en /public/icons/tech, pintado con `currentColor` vía mask.
 * Genéricos: iconos de Lucide para tecnologías sin logo propio.
 */
export function TechIcon({ name, className = "" }: TechIconProps) {
  const LucideIcon = LUCIDE_ICONS[name];

  if (LucideIcon) {
    return <LucideIcon aria-hidden="true" strokeWidth={1.75} className={className} />;
  }

  const mask = `url(/icons/tech/${name}.svg)`;

  return (
    <span
      aria-hidden="true"
      className={`bg-current ${className}`}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
