"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MenuVideo } from "@/components/menu/MenuVideo";
import { MenuScene, type MenuSceneName } from "@/components/menu/MenuScene";
import { Logo } from "@/components/Logo";

gsap.registerPlugin(ScrollToPlugin);

type MenuPreview =
  | {
      kind: "video";
      webm: string;
      mp4: string;
      poster: string;
      focus: string;
      grade: string;
    }
  | { kind: "scene"; scene: MenuSceneName };

type MenuItem = {
  label: string;
  num: string;
  href: string;
  kicker: string;
  title: string;
  blurb: string;
  meta: string[];
  preview: MenuPreview;
};

const ITEMS: MenuItem[] = [
  {
    label: "Manifiesto",
    num: "00",
    href: "#manifiesto",
    kicker: "Manifiesto",
    title: "El software queda en tus manos.",
    blurb:
      "Sin licencias ni arriendos por algo que ya pagaste. Código, dominio y hosting a tu nombre.",
    meta: ["Código tuyo", "0 licencias", "0 retención"],
    preview: {
      kind: "video",
      webm: "/videos/menu/manifiesto.webm",
      mp4: "/videos/menu/manifiesto.mp4",
      poster: "/videos/menu/manifiesto-poster.webp",
      focus: "center 45%",
      grade: "brightness(0.82) saturate(0.92)",
    },
  },
  {
    label: "Proyectos",
    num: "01",
    href: "#work",
    kicker: "Proyectos",
    title: "Cinco proyectos en producción.",
    blurb:
      "Tienda, torneos, cartografía artística, revista musical y sitio de marca. Cada uno resuelve una operación distinta.",
    meta: ["05 casos", "05 en línea"],
    preview: {
      kind: "video",
      webm: "/videos/menu/proyectos.webm",
      mp4: "/videos/menu/proyectos.mp4",
      poster: "/videos/menu/proyectos-poster.webp",
      focus: "center 38%",
      grade: "brightness(0.72) saturate(0.88)",
    },
  },
  {
    label: "Soluciones",
    num: "03",
    href: "#soluciones",
    kicker: "Soluciones",
    title: "Cinco frentes. Un responsable.",
    blurb:
      "Sistemas, webs, integraciones, evolución y auditoría con el mismo equipo que construye.",
    meta: ["05 frentes", "01 proveedor"],
    preview: {
      kind: "video",
      webm: "/videos/menu/soluciones.webm",
      mp4: "/videos/menu/soluciones.mp4",
      poster: "/videos/menu/soluciones-poster.webp",
      focus: "center 30%",
      grade: "brightness(0.55) saturate(0.78)",
    },
  },
  {
    label: "Por qué nosotros",
    num: "05",
    href: "#valor",
    kicker: "Por qué nosotros",
    title: "Precio cerrado. Sin letra chica.",
    blurb:
      "Alcance por escrito, fechas claras y acompañamiento después de la entrega.",
    meta: ["100% tuyo", "0 licencias", "1 responsable"],
    preview: { kind: "scene", scene: "cierre" },
  },
  {
    label: "Hablemos",
    num: "06",
    href: "#contacto",
    kicker: "Hablemos",
    title: "Respondemos en un día hábil.",
    blurb:
      "Cuéntanos qué se está complicando. Sin formularios eternos, sin permanencia.",
    meta: ["hola@hexagono8.cl", "< 24 horas"],
    preview: { kind: "scene", scene: "senal" },
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLAnchorElement[]>([]);
  const router = useRouter();

  // Montar el portal solo en el cliente para evitar hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- el valor solo puede conocerse en el cliente
    setMounted(true);
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Entrada escalonada de los links + reset del preview al abrir
  useEffect(() => {
    if (menuOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reinicia el preview al abrir el menú
      setActive(0);
      gsap.fromTo(
        linksRef.current,
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          stagger: 0.07,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.1,
        },
      );
    }
  }, [menuOpen]);

  // Esc, bloqueo de scroll y de wheel/touch mientras el menú está abierto
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const block = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-menu-scroll]")) return;
      e.preventDefault();
    };

    const el = overlayRef.current;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    el?.addEventListener("wheel", block, { passive: false });
    el?.addEventListener("touchmove", block, { passive: false });

    return () => {
      html.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      el?.removeEventListener("wheel", block);
      el?.removeEventListener("touchmove", block);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    closeMenu();
    const target = document.querySelector(href);
    if (target) {
      gsap.to(window, {
        scrollTo: { y: target, offsetY: 0 },
        duration: 1.2,
        ease: "power3.inOut",
      });
    } else {
      // En /work o /work/[slug] no existen las secciones del home.
      router.push(`/${href}`);
    }
  };

  const overlay = (
    <div
      id="hex-menu"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
      aria-hidden={!menuOpen}
      inert={!menuOpen}
      data-lenis-prevent
      className={`fixed inset-0 flex bg-background outline-none transition-opacity duration-500 ${menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      style={{ zIndex: 2147483000 }}
    >
      {/* Izquierda: lista */}
      <div className="flex flex-1 flex-col justify-center px-8 py-20 lg:px-18">
        <p className="mb-10 font-mono text-[10px] tracking-[0.25em] text-foreground/20">
          {"( MENU )"}
        </p>

        <ul className="list-none">
          {ITEMS.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <a
                ref={(el) => {
                  if (el) linksRef.current[i] = el;
                }}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-baseline gap-4 py-2 no-underline"
              >
                <span
                  className={[
                    "w-8 shrink-0 font-mono text-[15px] transition-colors duration-300",
                    i === active ? "text-primary" : "text-foreground/25",
                  ].join(" ")}
                >
                  {item.num}.
                </span>
                <span
                  className={[
                    "text-[clamp(2rem,4.4vw,3.7rem)] font-extrabold leading-[1.14] tracking-[-0.045em] transition-colors duration-300",
                    i === active
                      ? "text-foreground"
                      : "text-foreground/35 group-hover:text-foreground",
                  ].join(" ")}
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex gap-6">
          {["Instagram", "LinkedIn", "GitHub"].map((social) => (
            <a
              key={social}
              href="#"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/25 no-underline transition-colors duration-200 hover:text-primary"
            >
              {social}
            </a>
          ))}
        </div>

        {/* Móvil: una línea del nodo activo */}
        <p className="mt-10 max-w-[24rem] text-[13px] leading-[1.7] text-foreground/45 lg:hidden">
          <span className="text-primary">{ITEMS[active].kicker}.</span>{" "}
          {ITEMS[active].title}
        </p>
      </div>

      {/* Derecha: imagen a sangre */}
      <div className="relative hidden w-[46%] shrink-0 overflow-hidden border-l border-(--hex-border) lg:block">
        {ITEMS.map((item, i) => {
          const isActive = i === active;
          return (
            <div
              key={item.href}
              aria-hidden={!isActive}
              inert={!isActive}
              className={[
                "absolute inset-0 transition-all duration-500 ease-out",
                isActive
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-[1.02] opacity-0",
              ].join(" ")}
            >
              {item.preview.kind === "video" ? (
                <>
                  <MenuVideo
                    webm={item.preview.webm}
                    mp4={item.preview.mp4}
                    poster={item.preview.poster}
                    focus={item.preview.focus}
                    grade={item.preview.grade}
                    active={isActive && menuOpen}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,#0a0a0a_0%,#0a0a0a_38%,rgba(10,10,10,0.92)_50%,rgba(10,10,10,0.45)_66%,rgba(10,10,10,0)_84%)]" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.55)_0%,transparent_32%)]" />
                  <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.99)_0%,rgba(10,10,10,0.99)_52%,rgba(10,10,10,0.6)_78%,transparent_100%)]" />
                </>
              ) : (
                <MenuScene
                  scene={item.preview.scene}
                  active={isActive && menuOpen}
                />
              )}

              <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
                <span className="font-mono text-[10px] tracking-[0.25em] text-white/40">
                  {item.num} / 05
                </span>

                <div className="max-w-[30rem]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                    {item.kicker}
                  </p>
                  <h2 className="mt-3 text-[clamp(1.8rem,2.6vw,2.8rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-white">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-[1.75] text-white/60">
                    {item.blurb}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-4">
                    {item.meta.map((m) => (
                      <span
                        key={m}
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 no-underline transition-colors duration-200 hover:text-primary"
                  >
                    Entrar →
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const navBar = (
    <nav
      className={`fixed top-0 left-0 right-0 flex justify-between items-center px-6 py-7 md:px-12 transition-all duration-300 pointer-events-auto ${scrolled ? "bg-[rgba(10,10,10,0.9)] backdrop-blur-[20px] border-b border-(--hex-border)" : ""}`}
      style={{ zIndex: 2147483600 }}
    >
      <Link
        href="/"
        aria-label="Hexágono 8 — Inicio"
        className="inline-flex items-center no-underline"
      >
        <Logo variant="cyan" tone="dark" height={36} />
      </Link>
      <div className="flex items-center gap-8">
        <span
          className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/30 transition-opacity duration-300 md:inline"
          style={{ opacity: menuOpen ? 0 : 1 }}
        >
          Santiago &middot; Rancagua &middot; Rengo
        </span>
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="hex-menu"
          className="relative z-[1] pointer-events-auto flex cursor-pointer items-center gap-3 border-none bg-transparent font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-foreground"
        >
          <div className="flex cursor-pointer flex-col gap-1.25">
            <span
              className="block h-px w-5.5 bg-foreground transition-transform duration-300 origin-center"
              style={
                menuOpen
                  ? { transform: "rotate(45deg) translate(4px,4px)" }
                  : {}
              }
            />
            <span
              className="block h-px w-5.5 bg-foreground transition-opacity duration-300"
              style={menuOpen ? { opacity: 0 } : {}}
            />
            <span
              className="block h-px w-5.5 bg-foreground transition-transform duration-300 origin-center"
              style={
                menuOpen
                  ? { transform: "rotate(-45deg) translate(4px,-4px)" }
                  : {}
              }
            />
          </div>
          {"MENU"}
        </button>
      </div>
    </nav>
  );

  return (
    <>
      {/* NAV via Portal — evita stacking contexts de secciones sticky/pinned */}
      {mounted && createPortal(navBar, document.body)}

      {/* OVERLAY via Portal — se monta en document.body escapando cualquier stacking context */}
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}
