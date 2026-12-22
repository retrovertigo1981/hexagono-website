"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";

const drivenWords = [
  "SISTEMAS",
  "INTEGRACIONES",
  "AUTOMATIZACIÓN",
  "CÓDIGO PROPIO",
];

const salesBars = [38, 52, 44, 66, 58, 82, 100];

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement>(null);
  const drivenWordHeight = "clamp(58px, 9vw, 92px)";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let hexes: { cx: number; cy: number; r: number; g: number; ph: number }[] =
      [];
    let mhx = -9999,
      mhy = -9999;
    let raf: number;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      build();
    }

    function build() {
      if (!canvas) return;
      hexes = [];
      const r = 42,
        w = r * Math.sqrt(3),
        h = r * 2;
      const cols = Math.ceil(canvas.width / w) + 2;
      const rows = Math.ceil(canvas.height / (h * 0.75)) + 2;
      for (let row = -1; row < rows; row++)
        for (let col = -1; col < cols; col++)
          hexes.push({
            cx: col * w + (row % 2 ? w / 2 : 0),
            cy: row * h * 0.75,
            r,
            g: 0,
            ph: Math.random() * Math.PI * 2,
          });
    }

    const handleMouse = (e: MouseEvent) => {
      if (!canvas) return;
      const rc = canvas.getBoundingClientRect();
      mhx = e.clientX - rc.left;
      mhy = e.clientY - rc.top;
    };
    document.addEventListener("mousemove", handleMouse);

    function draw(t: number) {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hexes.forEach((h) => {
        const d = Math.hypot(h.cx - mhx, h.cy - mhy);
        const tg = d < 200 ? 1 - d / 200 : 0;
        h.g += (tg - h.g) * 0.07;
        const pulse = 0.022 + 0.014 * Math.sin(t * 0.0008 + h.ph);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i - Math.PI / 6;
          if (i === 0)
            ctx.moveTo(h.cx + h.r * Math.cos(a), h.cy + h.r * Math.sin(a));
          else ctx.lineTo(h.cx + h.r * Math.cos(a), h.cy + h.r * Math.sin(a));
        }
        ctx.closePath();
        ctx.strokeStyle =
          h.g > 0.05
            ? `rgba(255,107,53,${pulse + h.g * 0.9})`
            : `rgba(0,240,255,${pulse})`;
        ctx.lineWidth = 0.5 + h.g * 0.8;
        ctx.stroke();
        if (h.g > 0.12) {
          ctx.fillStyle = `rgba(255,107,53,${h.g * 0.2})`;
          ctx.fill();
        }
      });
      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("mousemove", handleMouse);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Los conectores se trazan desde la posición real de los widgets, así
  // siguen unidos en cualquier breakpoint y no quedan cortos al moverlos.
  useEffect(() => {
    const root = nodesRef.current;
    if (!root) return;

    const svg = root.querySelector("svg");
    const order = root.querySelector<HTMLElement>('[data-node="order"]');
    const sales = root.querySelector<HTMLElement>('[data-node="sales"]');
    const payment = root.querySelector<HTMLElement>('[data-node="payment"]');
    const path1 = svg?.querySelector<SVGPathElement>("#hero-node-path-1");
    const path2 = svg?.querySelector<SVGPathElement>("#hero-node-path-2");
    const path3 = svg?.querySelector<SVGPathElement>("#hero-node-path-3");
    if (!svg || !order || !sales || !payment || !path1 || !path2 || !path3)
      return;

    const VIEW = 560;
    const TUCK = 2; // el trazo se mete bajo el borde del widget
    let frame = 0;
    let disposed = false;

    const draw = () => {
      const rootRect = root.getBoundingClientRect();
      if (rootRect.width < 1 || rootRect.height < 1) return;

      const sx = VIEW / rootRect.width;
      const sy = VIEW / rootRect.height;
      const box = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return {
          x: (r.left - rootRect.left) * sx,
          y: (r.top - rootRect.top) * sy,
          w: r.width * sx,
          h: r.height * sy,
        };
      };
      const round = (n: number) => Math.round(n * 10) / 10;
      const line = (
        start: { x: number; y: number },
        c1: { x: number; y: number },
        c2: { x: number; y: number },
        end: { x: number; y: number },
      ) =>
        `M ${round(start.x)} ${round(start.y)} C ${round(c1.x)} ${round(c1.y)} ${round(c2.x)} ${round(c2.y)} ${round(end.x)} ${round(end.y)}`;

      const a = box(order);
      const b = box(sales);
      const c = box(payment);

      // Pedido → Ventas: sale por abajo del primer widget y entra por su
      // costado izquierdo.
      const s1 = { x: a.x + a.w * 0.68, y: a.y + a.h - TUCK };
      const e1 = { x: b.x + TUCK, y: b.y + b.h * 0.38 };
      path1.setAttribute(
        "d",
        line(
          s1,
          { x: s1.x, y: s1.y + (e1.y - s1.y) * 0.55 },
          { x: e1.x - (e1.x - s1.x) * 0.55, y: e1.y },
          e1,
        ),
      );

      // Ventas → Pago: baja desde el borde inferior y entra por arriba.
      const s2 = { x: b.x + b.w * 0.22, y: b.y + b.h - TUCK };
      const e2 = { x: c.x + c.w * 0.78, y: c.y + TUCK };
      const dx2 = e2.x - s2.x;
      const dy2 = e2.y - s2.y;
      path2.setAttribute(
        "d",
        line(
          s2,
          {
            x: s2.x + dx2 * 0.28,
            y: s2.y + Math.max(18, dy2 * 0.55),
          },
          {
            x: e2.x - dx2 * 0.28,
            y: e2.y - Math.max(10, dy2 * 0.3),
          },
          e2,
        ),
      );

      // Pedido → Pago: el enlace largo por la izquierda del lienzo.
      const s3 = { x: a.x + a.w * 0.3, y: a.y + a.h - TUCK };
      const e3 = { x: c.x + c.w * 0.3, y: c.y + TUCK };
      const dy3 = e3.y - s3.y;
      path3.setAttribute(
        "d",
        line(
          s3,
          { x: s3.x - 12, y: s3.y + dy3 * 0.4 },
          { x: e3.x + 12, y: e3.y - dy3 * 0.4 },
          e3,
        ),
      );
    };

    const schedule = () => {
      if (disposed) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    schedule();
    const observer = new ResizeObserver(schedule);
    [root, order, sales, payment].forEach((el) => observer.observe(el));
    window.addEventListener("resize", schedule);
    if ("fonts" in document) document.fonts.ready.then(schedule);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const root = nodesRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mounted = true;
    let ctx: { revert: () => void } | null = null;

    const init = async () => {
      const { gsap } = await import("gsap");
      if (!mounted) return;

      ctx = gsap.context(() => {
        // El dato viaja por los conectores
        gsap.utils
          .toArray<SVGCircleElement>(".node-signal", root)
          .forEach((dot, i) => {
            const pathId = dot.getAttribute("data-path");
            const path = pathId
              ? root.querySelector<SVGPathElement>(`#${pathId}`)
              : null;
            if (!path) return;

            const signal = { progress: 0 };
            const place = () => {
              const length = path.getTotalLength();
              const point = path.getPointAtLength(length * signal.progress);
              dot.setAttribute("cx", point.x.toFixed(1));
              dot.setAttribute("cy", point.y.toFixed(1));
              // Aparece y se desvanece en los extremos del conector.
              const fade = Math.min(
                1,
                signal.progress / 0.14,
                (1 - signal.progress) / 0.14,
              );
              dot.style.opacity = String(Math.max(0, fade));
            };

            place();
            gsap.to(signal, {
              progress: 1,
              duration: 3.6 + i * 0.9,
              delay: 1.2 + i * 1.4,
              repeat: -1,
              repeatDelay: 0.8,
              ease: "none",
              onUpdate: place,
            });
          });
      }, root);
    };

    init();
    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let mounted = true;
    let activeTween: { kill: () => void } | null = null;
    let wi = 0;
    let wordH = 72;
    const measureWordHeight = () => {
      const wordEl = track.querySelector(".dw-item") as HTMLElement | null;
      if (!wordEl) return;
      const nextHeight = Math.round(wordEl.getBoundingClientRect().height);
      if (nextHeight > 0) wordH = nextHeight;
    };
    measureWordHeight();
    const load = import("gsap");

    const handleResize = () => {
      measureWordHeight();
      import("gsap").then(({ gsap }) => {
        gsap.set(track, { y: -wi * wordH });
      });
    };
    window.addEventListener("resize", handleResize);

    if ("fonts" in document) {
      (document as Document & { fonts: FontFaceSet }).fonts.ready.then(() => {
        if (!mounted) return;
        handleResize();
      });
    }

    const interval = setInterval(() => {
      wi++;
      measureWordHeight();
      load.then(({ gsap }) => {
        if (!mounted) return;
        activeTween?.kill();
        activeTween = gsap.to(track, {
          y: -wi * wordH,
          duration: 0.65,
          ease: "power3.inOut",
          onComplete: () => {
            if (wi >= drivenWords.length) {
              wi = 0;
              gsap.set(track, { y: 0 });
            }
          },
        });
      });
    }, 2200);
    return () => {
      mounted = false;
      activeTween?.kill();
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollToPlugin").then(({ ScrollToPlugin }) => {
          gsap.registerPlugin(ScrollToPlugin);
          gsap.to(window, {
            scrollTo: { y: target, offsetY: 0 },
            duration: 1.2,
            ease: "power3.inOut",
          });
        });
      });
    }
  };

  return (
    // ✅ FIX: isolation: 'isolate' reemplaza el stacking context roto.
    // El section NO tiene z-index numérico — eso evita que compita con el overlay del menú.
    // isolation: isolate crea su propio contexto solo para los hijos internos (canvas, stamp, etc.)
    // sin "escaparse" al contexto raíz donde vive el overlay del Navbar.
    <section
      id="hero"
      className="min-h-screen px-6 py-10 md:px-12 md:py-12 relative overflow-x-clip"
      style={{ isolation: "isolate" }}
    >
      {/* Canvas — la opacity se aplica via globalAlpha en draw(), no como clase CSS */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.35 }}
      />

      <div className="relative max-w-400 min-h-screen mx-auto w-full flex flex-col">
        <div className="relative z-10 lg:max-w-3xl lg:py-[clamp(3rem,7vh,5.5rem)] xl:flex xl:min-h-[calc(100vh-8rem)] xl:flex-col xl:justify-center">
          {/* Driven words */}
          <div className="hero-driven-wrap relative z-10 pt-[clamp(5rem,9.5vh,7.5rem)] md:pt-[clamp(5.6rem,10.5vh,8.5rem)] xl:pt-0 max-w-[min(100%,44rem)]">
            <p className="font-mono text-[clamp(0.66rem,2.1vw,1rem)] tracking-[0.2em] md:tracking-[0.24em] text-foreground/25 uppercase mb-2.5 md:mb-3">
              SOFTWARE PARA PYMES QUE QUIEREN ORDENARSE
            </p>
            <div
              className="overflow-hidden"
              style={{ height: drivenWordHeight }}
            >
              <div ref={trackRef} className="flex flex-col">
                {drivenWords.map((word, i) => (
                  <div
                    key={i}
                    className={`dw-item whitespace-nowrap font-extrabold tracking-[-0.045em] md:tracking-[-0.05em] leading-[1.08] flex items-center ${i % 2 !== 0 ? "text-primary" : "text-foreground"}`}
                    style={{
                      height: drivenWordHeight,
                      fontSize: "clamp(2.05rem, 8.2vw, 5rem)",
                    }}
                  >
                    {word}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="hero-bottom-wrap relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-9 md:gap-12 w-full mt-[clamp(2rem,5vh,3.5rem)] md:mt-[clamp(2.5rem,5.5vh,4rem)] lg:mt-[clamp(1.5rem,3vh,2.5rem)] pt-[clamp(0.75rem,1.4vh,1.25rem)] lg:pt-0 pb-[clamp(1.2rem,3vh,2.5rem)] lg:pb-0">
            <div className="max-w-[min(100%,34rem)] xl:max-w-xl 2xl:max-w-152">
              <p className="text-[15px] md:text-base leading-[1.85] text-foreground/40 mb-8">
                <strong className="text-foreground font-bold text-2xl">
                  ¿Tu negocio crece, pero todo sigue en planillas y mensajes
                  sueltos?
                </strong>
                <br />
                Construimos el sistema que conecta tus datos, tus ventas y tu
                equipo. Desde una web que de verdad vende hasta el software
                interno que te devuelve el control.{" "}
                <strong className="text-foreground ml-0.5">
                  Tuyo al completar el pago. Código propio, sin arriendos ni licencias obligatorias.
                </strong>
              </p>
              <div className="flex gap-4 flex-wrap items-center">
                <a
                  href="#soluciones"
                  onClick={(e) => handleClick(e, "#soluciones")}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary text-primary-foreground font-mono text-xs font-bold tracking-widest uppercase no-underline rounded-sm transition-all duration-200 hover:bg-[#ff8a5e] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,107,53,0.25)]"
                >
                  Ver soluciones
                  <ArrowRight size={14} />
                </a>
                <a
                  href="#contacto"
                  onClick={(e) => handleClick(e, "#contacto")}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent text-foreground border border-(--hex-border) font-mono text-xs font-bold tracking-widest uppercase no-underline rounded-sm transition-all duration-200 hover:bg-foreground/4"
                >
                  {"Hablemos \u2192"}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Lienzo de Nodos ── */}
        <div
          ref={nodesRef}
          aria-hidden="true"
          className="hero-system-wrap relative z-10 mx-auto mt-14 h-[560px] w-full max-w-[32rem] xl:absolute xl:right-1/8 xl:top-[40%] xl:mt-0 xl:w-[clamp(24rem,34vw,34rem)] xl:max-w-none xl:-translate-y-1/2"
        >
          {/* Resplandores de fondo */}
          <div className="pointer-events-none absolute -left-10 top-16 h-44 w-44 rounded-full bg-primary/10 blur-[80px]" />
          <div className="pointer-events-none absolute right-0 top-1/2 h-48 w-48 rounded-full bg-accent/10 blur-[90px]" />

          {/* Conectores */}
          <svg
            viewBox="0 0 560 560"
            fill="none"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="hero-line-warm" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF6B35" stopOpacity=".45" />
                <stop offset="100%" stopColor="#00F0FF" stopOpacity=".35" />
              </linearGradient>
              <linearGradient id="hero-line-cool" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity=".4" />
                <stop offset="100%" stopColor="#FF6B35" stopOpacity=".3" />
              </linearGradient>
            </defs>

            <path
              id="hero-node-path-1"
              className="node-path"
              d="M 209.4 230 C 209.4 264.6 289.4 293 338.6 293"
              stroke="url(#hero-line-warm)"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />
            <path
              id="hero-node-path-2"
              className="node-path"
              d="M 395.9 412 C 359.3 433 303.2 438.6 266.6 450"
              stroke="url(#hero-line-cool)"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />
            <path
              id="hero-node-path-3"
              className="node-path"
              d="M 98.4 230 C 84.7 318 135 362 121.3 450"
              stroke="rgba(255,255,255,.16)"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />

            <circle
              className="node-signal"
              data-path="hero-node-path-1"
              r="3.5"
              fill="#FF6B35"
              opacity="0"
            />
            <circle
              className="node-signal"
              data-path="hero-node-path-2"
              r="3.5"
              fill="#00F0FF"
              opacity="0"
            />
            <circle
              className="node-signal"
              data-path="hero-node-path-3"
              r="3"
              fill="#FF6B35"
              opacity="0"
            />
          </svg>

          {/* Widget 1 — Pedido entrante */}
          <div
            data-node="order"
            className="absolute left-[2%] top-[2%] z-10 w-[52%] rounded-xl border border-white/10 bg-[#141414]/95 p-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/45 sm:text-[9px]">
                  WhatsApp
                </span>
              </div>
              <span className="font-mono text-[8px] text-white/25 sm:text-[9px]">
                ahora
              </span>
            </div>
            <p className="mt-2.5 text-[11px] font-bold leading-tight text-white sm:mt-3 sm:text-[13px]">
              Nuevo pedido #1042
            </p>
            <div className="mt-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5 sm:mt-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 font-mono text-[8px] font-bold text-primary">
                  MF
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-semibold text-white/85 sm:text-[11px]">
                    María Fuentes
                  </p>
                  <p className="truncate text-[8px] text-white/35 sm:text-[9px]">
                    2 × Café de origen · 1 × Prensa
                  </p>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/30">
                  Total
                </span>
                <span className="font-mono text-[9px] font-bold text-white sm:text-[10px]">
                  $18.400
                </span>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-md bg-primary py-1.5 text-[9px] font-bold text-[#0A0A0A] sm:py-2 sm:text-[10px]">
              Confirmar pedido
            </div>
          </div>

          {/* Widget 2 — Mini dashboard */}
          <div
            data-node="sales"
            className="absolute left-[45%] top-[39%] z-10 w-[54%] rounded-xl border border-white/10 bg-[#141414]/95 p-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-5 xl:left-[60%]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/40 sm:text-[9px]">
                Ventas
              </span>
              <span className="font-mono text-[8px] text-white/25 sm:text-[9px]">
                7 días
              </span>
            </div>
            <div className="mt-2 flex items-end justify-between sm:mt-3">
              <span className="text-[20px] font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[26px]">
                +24%
              </span>
              <span className="font-mono text-[8px] text-white/30 sm:text-[9px]">
                $4.180.000
              </span>
            </div>
            <div className="mt-3 flex h-10 items-end gap-1 sm:mt-4 sm:h-14 sm:gap-1.5">
              {salesBars.map((height, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-[2px] ${i === salesBars.length - 1 ? "bg-primary" : "bg-white/12"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2">
              <span className="font-mono text-[8px] text-white/25 sm:text-[9px]">
                vs. anterior
              </span>
              <span className="font-mono text-[8px] font-bold text-[#00F0FF] sm:text-[9px]">
                ▲ 24%
              </span>
            </div>
          </div>

          {/* Widget 3 — Pago confirmado */}
          <div
            data-node="payment"
            className="absolute left-[6%] top-[80%] z-10 w-[64%] rounded-xl border border-white/10 bg-[#141414]/95 p-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:w-[52%] sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/30 sm:text-[9px]">
                Pago
              </span>
              <span className="shrink-0 rounded border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.08em] text-[#00F0FF] sm:text-[9px]">
                [OK]
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 sm:h-8 sm:w-8">
                <Check size={12} className="text-[#00F0FF]" strokeWidth={3} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-bold text-white sm:text-[12px]">
                  Transacción Segura
                </p>
                <p className="truncate text-[8px] text-white/35 sm:text-[9px]">
                  Pago confirmado
                </p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.06] pt-2 font-mono text-[8px] text-white/30 sm:text-[9px]">
              <span>Webpay</span>
              <span className="font-bold text-white/70">$18.400</span>
            </div>
          </div>
        </div>

        <div
          className="hidden md:flex absolute z-20 pointer-events-none font-mono text-[12px] tracking-[0.3em] text-foreground/20 uppercase items-center gap-2.5"
          style={{
            writingMode: "vertical-rl",
            right: "clamp(0.85rem, 2vw, 1.6rem)",
            bottom: "clamp(4.6rem, 13vh, 8rem)",
          }}
        >
          <span className="block w-0.5 h-24 bg-linear-to-b from-transparent to-primary" />
          Scroll
        </div>
      </div>
    </section>
  );
}
