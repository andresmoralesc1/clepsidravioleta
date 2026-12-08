'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  Send,
  Wrench,
  X,
} from 'lucide-react';
import { cn, formatCOP } from '@/lib/utils';
import {
  extractInstagramHandle,
  whatsappLinkFor,
  type TenantMeta,
} from "./tenant-layout";
import { type ProductItem } from './client-interactions';

/* -------------------------------------------------------------------------- */
/*  1. SCROLL PROGRESS HAIRLINE                                               */
/* -------------------------------------------------------------------------- */
export function ClepsidraScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-violet-500 via-fuchsia-300 to-violet-400 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  2. BRAND MARK                                                             */
/* -------------------------------------------------------------------------- */
export function ClepsidraMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 5H24M8 27H24M10 5C10 11 16 14 16 16C16 18 10 21 10 27M22 5C22 11 16 14 16 16C16 18 22 21 22 27"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="1.6" fill="#a78bfa" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. HEADER (SHARED ACROSS HOME & SUBPAGES)                                 */
/* -------------------------------------------------------------------------- */
export function ClepsidraHeader({
  meta,
  activeRoute = 'inicio',
  transparent = false,
}: {
  meta: TenantMeta;
  activeRoute?: 'inicio' | 'catalogo' | 'historia' | 'contacto';
  transparent?: boolean;
}) {
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;
  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage:
      'Hola Natalia, te escribo desde la página de Clepsidra Violeta en El Gato Colectivo.',
  });

  const navItems = [
    { id: 'inicio' as const, label: 'Inicio', href: basePath || '/' },
    { id: 'catalogo' as const, label: 'Catálogo', href: `${basePath}/catalogo` },
    { id: 'historia' as const, label: 'El Taller', href: `${basePath}/historia` },
    { id: 'contacto' as const, label: 'Contacto', href: `${basePath}/contacto` },
  ];

  return (
    <header
      className={cn(
        'relative z-20 w-full',
        !transparent && 'bg-black border-b border-white/10'
      )}
    >
      {/* Ensure gooey SVG filter exists even on subpages without ShaderBackground */}
      {!transparent && (
        <svg className="absolute inset-0 w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id="gooey-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                result="gooey"
              />
              <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
            </filter>
          </defs>
        </svg>
      )}

      <div className="w-full max-w-6xl mx-auto px-6 pt-6 pb-2 sm:py-7 sm:px-10">
        <div className="flex items-center justify-between">
          <Link
            href={basePath || '/'}
            className="flex items-center gap-2.5 group min-h-[44px]"
          >
            <ClepsidraMark className="h-6 w-6 text-white transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-sm font-medium tracking-tight text-white">
              Clepsidra Violeta
            </span>
          </Link>

          <nav className="hidden sm:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'relative text-xs px-3.5 py-2 transition-colors duration-200',
                    isActive
                      ? 'text-white font-medium'
                      : 'text-white/70 hover:text-white font-light'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="clepsidra-nav-underline"
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-px bg-violet-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <a
            href={ctaWaUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            id="gooey-btn"
            className="relative flex items-center group min-h-[40px]"
            style={{ filter: 'url(#gooey-filter)' }}
          >
            <span className="absolute right-0 px-2.5 py-2 rounded-full bg-white text-black font-normal text-xs transition-all duration-300 group-hover:bg-white/90 h-9 sm:h-8 flex items-center justify-center -translate-x-14 group-hover:-translate-x-24 z-0">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
            <span className="px-5 py-2 rounded-full bg-white text-black font-medium text-xs transition-all duration-300 group-hover:bg-white/90 h-9 sm:h-8 flex items-center z-10">
              WhatsApp
            </span>
          </a>
        </div>

        {/* Navegación móvil compacta */}
        <nav
          aria-label="Navegación móvil"
          className="sm:hidden flex items-center justify-between gap-2 mt-3 pt-3 border-t border-white/10 text-xs"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'py-2 transition-colors relative',
                  isActive ? 'text-white font-medium' : 'text-white/70 hover:text-white'
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-px bg-violet-400" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. FOOTER (SHARED ACROSS ALL 4 PAGES)                                     */
/* -------------------------------------------------------------------------- */
export function ClepsidraFooter({ meta }: { meta: TenantMeta }) {
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;
  const igHandle =
    extractInstagramHandle(meta.briefAnswers?.redes?.instagram) || 'clepsidravioleta';
  const igUrl = `https://instagram.com/${igHandle}`;
  const directWaUrl = whatsappLinkFor(meta, { greeting: true });

  return (
    <footer className="bg-[#050308] text-white/70 border-t border-white/10 pt-14 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pb-14">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid gap-10 pb-10 border-b border-white/10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <ClepsidraMark className="h-6 w-6 text-white shrink-0" />
              <div>
                <h3 className="text-base font-semibold text-white leading-tight">
                  Clepsidra Violeta
                </h3>
                <p className="text-xs text-white/50 mt-0.5 flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-violet-400 shrink-0" />
                  <span>Santiago de Cali, Valle del Cauca · Taller de Natalia</span>
                </p>
              </div>
            </div>

            <p className="text-xs font-light text-white/60 leading-relaxed max-w-sm">
              Boutique nómada con más de 10 años en Cali. Cuarzos naturales, simbología gótica y taller de rescate y reparación de accesorios.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs">
              {directWaUrl && (
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-white hover:text-violet-300 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-violet-400" />
                  <span>+57 302 499 7148</span>
                </a>
              )}
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] text-white/80 hover:text-violet-300 transition-colors"
              >
                <Instagram className="h-3.5 w-3.5 text-violet-400" />
                <span>@{igHandle}</span>
              </a>
              {meta.email && !meta.email.endsWith('.test') && (
                <a
                  href={`mailto:${meta.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-white/80 hover:text-violet-300 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-violet-400" />
                  <span>{meta.email}</span>
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-3">
              Navegación
            </h4>
            <ul className="space-y-0.5 text-xs">
              <li>
                <Link
                  href={basePath || '/'}
                  className="inline-flex items-center min-h-[40px] text-white/75 hover:text-white transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href={`${basePath}/catalogo`}
                  className="inline-flex items-center min-h-[40px] text-white/75 hover:text-white transition-colors"
                >
                  Catálogo completo
                </Link>
              </li>
              <li>
                <Link
                  href={`${basePath}/historia`}
                  className="inline-flex items-center min-h-[40px] text-white/75 hover:text-white transition-colors"
                >
                  El Taller
                </Link>
              </li>
              <li>
                <Link
                  href={`${basePath}/contacto`}
                  className="inline-flex items-center min-h-[40px] text-white/75 hover:text-white transition-colors"
                >
                  Contacto &amp; bazares
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs font-light text-white/60 leading-relaxed">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/45">
              Bazares &amp; pedidos en Cali
            </h4>
            <p>
              Encuentra nuestras piezas en los bazares de El Gato Colectivo en Cali o pide a medida por WhatsApp con entrega en 24–48 h.
            </p>
            <p className="text-white/80">
              Pagos directos: Nequi, Daviplata, Bancolombia o efectivo en bazar.
            </p>
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-white/45">Vitrina local:</span>
              <Link
                href="https://gatocolectivo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-violet-300 hover:text-violet-200 transition-colors"
              >
                El Gato Colectivo · Cali
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/45">
          <p>© {new Date().getFullYear()} Clepsidra Violeta · Santiago de Cali, Colombia.</p>
          <p>Hecho a mano en el Valle del Cauca</p>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  5. PRODUCT CARD WITH POINTER SPOTLIGHT & TACTILE HOVER                    */
/* -------------------------------------------------------------------------- */
export function SpotlightProductCard({
  product,
  meta,
}: {
  product: ProductItem;
  meta: TenantMeta;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const photo =
    product.photos?.[0]?.url ||
    meta.avatarUrl ||
    '/media/vendors/clepsidra/anillos-goticos.webp';
  const prodWaUrl = whatsappLinkFor(meta, {
    customMessage: `Hola Natalia, me interesa la pieza "${product.title}" de Clepsidra Violeta.`,
  });

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-violet-400/45 transition-colors flex flex-col justify-between"
    >
      {/* Pointer-following radial violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(139, 92, 246, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative aspect-square overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="relative z-20 p-6 flex-1 flex flex-col justify-between">
        <div>
          {product.category && (
            <p className="text-[11px] uppercase tracking-[0.16em] text-violet-300/80 mb-2">
              {product.category}
            </p>
          )}
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <h3 className="font-semibold text-base text-white leading-snug">
              {product.title}
            </h3>
            <span className="text-sm font-medium text-white shrink-0">
              {formatCOP(product.priceCents)}
            </span>
          </div>
          <p className="text-xs font-light text-white/60 line-clamp-3 leading-relaxed">
            {product.description ||
              'Cuarzos naturales, acero 316L y metales hipoalergénicos armados a mano en Cali.'}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10">
          <motion.a
            whileTap={{ scale: 0.98 }}
            href={prodWaUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-5 rounded-full bg-white text-black hover:bg-white/90 text-xs font-medium transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Pedir por WhatsApp</span>
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  6. LOCALIZED MICROINTERACTION: ARMADOR DE ARETES A TU MEDIDA              */
/* -------------------------------------------------------------------------- */
const QUARTZ_OPTIONS = ['Amatista violeta', 'Cuarzo rosa', 'Cuarzo cristal', 'Turmalina negra'];
const LENGTH_OPTIONS = ['Corto · 4 cm', 'Medio · 5.5 cm', 'Largo · 7 cm'];
const METAL_OPTIONS = ['Acero quirúrgico 316L', 'Cobre esmaltado'];

export function EarringCustomizer({ meta }: { meta: TenantMeta }) {
  const [quartz, setQuartz] = useState(QUARTZ_OPTIONS[0]);
  const [length, setLength] = useState(LENGTH_OPTIONS[1]);
  const [metal, setMetal] = useState(METAL_OPTIONS[0]);
  const [pairs, setPairs] = useState<1 | 2>(1);

  const totalLabel = pairs === 1 ? '$25.000 COP' : '$40.000 COP';
  const waUrl = whatsappLinkFor(meta, {
    customMessage: `Hola Natalia, quiero encargar ${pairs === 1 ? '1 par' : '2 pares (promo taller)'} de aretes a medida: cuarzo ${quartz}, largo ${length}, en ${metal} (${totalLabel}).`,
  });

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-violet-300/85 mb-2">
            Armador rápido de taller
          </p>
          <h3 className="text-xl sm:text-2xl tracking-tight text-white">
            <span className="italic font-serif font-normal">Aretes</span>{' '}
            <span className="font-bold">con el cuarzo y largo que quieras</span>
          </h3>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <AnimatePresence mode="wait">
            <motion.p
              key={totalLabel}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="text-xl font-semibold text-white"
            >
              {totalLabel}
            </motion.p>
          </AnimatePresence>
          <p className="text-[11px] text-white/50">
            {pairs === 2 ? 'Promo de taller · ahorras $10.000' : 'Precio por par · 2 pares por $40.000'}
          </p>
        </div>
      </div>

      <div className="grid gap-6 py-6 md:grid-cols-3">
        {/* Cuarzo */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/50 mb-3">
            1. Piedra
          </p>
          <div className="flex flex-col gap-1.5">
            {QUARTZ_OPTIONS.map((q) => {
              const active = quartz === q;
              return (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuartz(q)}
                  className={cn(
                    'relative text-left text-xs py-2.5 px-3 rounded-lg border transition-colors min-h-[40px]',
                    active
                      ? 'border-violet-400/60 bg-white/[0.05] text-white font-medium'
                      : 'border-white/10 text-white/60 hover:text-white hover:border-white/25'
                  )}
                >
                  {q}
                </button>
              );
            })}
          </div>
        </div>

        {/* Largo */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/50 mb-3">
            2. Largo
          </p>
          <div className="flex flex-col gap-1.5">
            {LENGTH_OPTIONS.map((len) => {
              const active = length === len;
              return (
                <button
                  key={len}
                  type="button"
                  onClick={() => setLength(len)}
                  className={cn(
                    'relative text-left text-xs py-2.5 px-3 rounded-lg border transition-colors min-h-[40px]',
                    active
                      ? 'border-violet-400/60 bg-white/[0.05] text-white font-medium'
                      : 'border-white/10 text-white/60 hover:text-white hover:border-white/25'
                  )}
                >
                  {len}
                </button>
              );
            })}
          </div>
        </div>

        {/* Engaste + Cantidad */}
        <div className="flex flex-col justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/50 mb-3">
              3. Alambre &amp; cantidad
            </p>
            <div className="flex flex-col gap-1.5 mb-4">
              {METAL_OPTIONS.map((m) => {
                const active = metal === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMetal(m)}
                    className={cn(
                      'text-left text-xs py-2.5 px-3 rounded-lg border transition-colors min-h-[40px]',
                      active
                        ? 'border-violet-400/60 bg-white/[0.05] text-white font-medium'
                        : 'border-white/10 text-white/60 hover:text-white hover:border-white/25'
                    )}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {([1, 2] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPairs(n)}
                  className={cn(
                    'py-2.5 px-3 rounded-lg border text-xs transition-colors min-h-[40px]',
                    pairs === n
                      ? 'border-violet-400/60 bg-white/[0.06] text-white font-medium'
                      : 'border-white/10 text-white/60 hover:text-white'
                  )}
                >
                  {n === 1 ? '1 par' : '2 pares (promo)'}
                </button>
              ))}
            </div>
          </div>

          <motion.a
            whileTap={{ scale: 0.98 }}
            href={waUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-white text-black font-medium text-xs transition-colors hover:bg-white/90"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Encargar por WhatsApp</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  7. /catalogo VIEW FOR CLEPSIDRA VIOLETA                                   */
/* -------------------------------------------------------------------------- */
export function ClepsidraCatalogView({
  meta,
  products,
}: {
  meta: TenantMeta;
  products: ProductItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [query, setQuery] = useState('');

  const categories = [
    'Todas',
    ...Array.from(new Set(products.map((p) => p.category).filter(Boolean) as string[])),
  ];

  const filtered = products.filter((p) => {
    const matchesCat = selectedCategory === 'Todas' || p.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-violet-500/30 selection:text-white">
      <ClepsidraScrollProgress />
      <ClepsidraHeader meta={meta} activeRoute="catalogo" />

      <main className="flex-1">
        {/* Intro */}
        <section className="py-14 sm:py-20 border-b border-white/10 bg-gradient-to-b from-[#11081f] to-black">
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-violet-400/80" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-white/70 font-light">
                Catálogo oficial · Santiago de Cali
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl tracking-tight text-white mb-4">
              <span className="italic font-serif font-normal">Piezas</span>{' '}
              <span className="font-bold">de Clepsidra Violeta</span>
            </h1>
            <p className="text-xs sm:text-sm font-light text-white/65 max-w-xl leading-relaxed">
              Precios en pesos colombianos (COP), sin intermediarios. Escríbenos por WhatsApp para elegir piedra, largo o coordinar entrega en Cali y bazares.
            </p>
          </div>
        </section>

        {/* Filtros + Grid */}
        <section className="py-12 sm:py-16 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-1">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        'relative px-3.5 py-2 text-xs transition-colors min-h-[40px]',
                        active ? 'text-white font-medium' : 'text-white/55 hover:text-white/85'
                      )}
                    >
                      {cat}
                      {active && (
                        <motion.span
                          layoutId="clepsidra-cat-tab"
                          className="absolute left-3.5 right-3.5 bottom-0.5 h-px bg-violet-400"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/40" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar cuarzo, anillo, dije..."
                  className="w-full min-h-[42px] pl-9 pr-9 rounded-full bg-white/[0.04] border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-violet-400/70"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="py-14 text-center border border-white/10 rounded-2xl">
                <p className="text-sm text-white/70 mb-4">
                  No encontramos piezas con ese filtro.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todas');
                    setQuery('');
                  }}
                  className="px-6 py-2.5 rounded-full border border-white/25 text-xs text-white hover:bg-white/10"
                >
                  Mostrar todo el catálogo
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filtered.map((prod) => (
                    <motion.div
                      key={prod.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                    >
                      <SpotlightProductCard product={prod} meta={meta} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            <div className="pt-6">
              <EarringCustomizer meta={meta} />
            </div>
          </div>
        </section>
      </main>

      <ClepsidraFooter meta={meta} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  8. /historia VIEW FOR CLEPSIDRA VIOLETA                                   */
/* -------------------------------------------------------------------------- */
const RESCUE_STEPS = [
  {
    step: '01',
    title: 'Recepción & revisión',
    desc: 'Revisamos tu pulsera, dije o collar roto en Cali (o por foto en WhatsApp) para ver qué piezas se conservan y qué herrajes hay que cambiar.',
  },
  {
    step: '02',
    title: 'Limpieza & nuevo engaste',
    desc: 'Limpiamos el mineral, cambiamos hilos vencidos o alambres doblados por acero 316L, bronce o seda nueva para que quede más firme que antes.',
  },
  {
    step: '03',
    title: 'Rediseño si quieres cambiarlo',
    desc: 'Si tienes un cuarzo suelto o una pieza que ya no usas en su forma original, la transformamos en aretes, dije o manilla nueva.',
  },
];

export function ClepsidraHistoriaView({ meta }: { meta: TenantMeta }) {
  const [activeStep, setActiveStep] = useState(0);
  const waUrl = whatsappLinkFor(meta, {
    customMessage:
      'Hola Natalia, leí la historia de Clepsidra Violeta y quiero consultar por una pieza o arreglo en el taller.',
  });

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-violet-500/30 selection:text-white">
      <ClepsidraScrollProgress />
      <ClepsidraHeader meta={meta} activeRoute="historia" />

      <main className="flex-1">
        <section className="py-14 sm:py-20 border-b border-white/10 bg-gradient-to-b from-[#11081f] to-black">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-violet-400/80" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-white/70 font-light">
                  Más de 10 años en Cali
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl tracking-tight text-white mb-5 leading-tight">
                <span className="italic font-serif font-normal">Boutique nómada,</span>{' '}
                <span className="font-bold">gemas y taller de rescate</span>
              </h1>
              <div className="space-y-4 text-xs sm:text-sm font-light text-white/70 leading-relaxed">
                <p>
                  Clepsidra Violeta nació hace más de una década en Cali bajo la idea de libertad y amor al oficio. Lo que empezó en ferias y bazares alternativos se fue consolidando como un taller donde conviven cuarzos naturales en bruto, simbología gótica y piezas pensadas para durar.
                </p>
                <p>
                  En la mesa de trabajo de Natalia no creemos en desechar un accesorio cuando se revienta: limpiamos las piedras, reconstruimos engastes en acero quirúrgico 316L, alpaca o bronce, y les damos una segunda vida.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/editorial/mystic-workshop.webp"
                  alt="Mesa de trabajo y cuarzos naturales de Clepsidra Violeta en Cali"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Proceso interactivo del taller de rescate */}
        <section className="py-16 sm:py-24 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-6 sm:px-10">
            <div className="max-w-xl mb-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-violet-400/70" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-white/60 font-light">
                  Cómo trabajamos
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl tracking-tight text-white">
                <span className="italic font-serif font-normal">Rescate</span>{' '}
                <span className="font-bold">paso a paso</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {RESCUE_STEPS.map((item, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={cn(
                      'text-left p-5 rounded-xl border transition-colors relative',
                      active
                        ? 'border-violet-400/60 bg-white/[0.04] text-white'
                        : 'border-white/10 bg-transparent text-white/55 hover:text-white/85'
                    )}
                  >
                    <span className="text-xs text-violet-300 block mb-2">{item.step}</span>
                    <span className="text-sm font-medium block">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-xl"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-violet-300 mb-2">
                    Paso {RESCUE_STEPS[activeStep].step} · {RESCUE_STEPS[activeStep].title}
                  </p>
                  <p className="text-sm font-light text-white/75 leading-relaxed">
                    {RESCUE_STEPS[activeStep].desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <motion.a
                whileTap={{ scale: 0.98 }}
                href={waUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-white text-black font-medium text-xs shrink-0 hover:bg-white/90"
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>Escribir al taller</span>
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      <ClepsidraFooter meta={meta} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  9. /contacto VIEW FOR CLEPSIDRA VIOLETA                                   */
/* -------------------------------------------------------------------------- */
const CONTACT_TOPICS = [
  'Aretes con cuarzo a medida',
  'Reparación o rediseño de pieza',
  'Disponibilidad en bazares de Cali',
  'Envío nacional',
];

export function ClepsidraContactoView({ meta }: { meta: TenantMeta }) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const phoneDisplay = '+57 302 499 7148';
  const emailDisplay = meta.email || 'clepsidramatista@gmail.com';

  const copyValue = (val: string, field: 'phone' | 'email') => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const quickWaUrl = whatsappLinkFor(meta, {
    customMessage: `Hola Natalia, te escribo por: ${topic}.`,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !mensaje.trim()) return;
    setSending(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subdomain: meta.subdomain,
          nombre,
          telefono,
          asunto: topic,
          mensaje,
        }),
      });
      if (!res.ok) throw new Error('No se pudo enviar el mensaje');
      setSent(true);
      setNombre('');
      setTelefono('');
      setMensaje('');
    } catch {
      setErrorMsg('No se pudo enviar por este medio. Escríbenos directo por WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-violet-500/30 selection:text-white">
      <ClepsidraScrollProgress />
      <ClepsidraHeader meta={meta} activeRoute="contacto" />

      <main className="flex-1">
        <section className="py-14 sm:py-20 border-b border-white/10 bg-gradient-to-b from-[#11081f] to-black">
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-violet-400/80" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-white/70 font-light">
                Canales directos · Cali
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl tracking-tight text-white mb-4">
              <span className="italic font-serif font-normal">Hablemos</span>{' '}
              <span className="font-bold">sin intermediarios</span>
            </h1>
            <p className="text-xs sm:text-sm font-light text-white/65 max-w-xl leading-relaxed">
              Atención directa con Natalia para encargos de cuarzos a medida, reparaciones o entregas en los bazares de El Gato Colectivo en Cali.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 grid lg:grid-cols-12 gap-10">
            {/* Columna izquierda: datos copiables + selector de tema WhatsApp */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">
                  Copiar contacto directo
                </p>

                <button
                  type="button"
                  onClick={() => copyValue(phoneDisplay, 'phone')}
                  className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/10 hover:border-violet-400/50 transition-colors text-left min-h-[48px]"
                >
                  <div>
                    <span className="text-[11px] text-white/50 block">WhatsApp</span>
                    <span className="text-sm font-medium text-white">{phoneDisplay}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-violet-300">
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => copyValue(emailDisplay, 'email')}
                  className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/10 hover:border-violet-400/50 transition-colors text-left min-h-[48px]"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] text-white/50 block">Correo</span>
                    <span className="text-sm font-medium text-white truncate block">
                      {emailDisplay}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-violet-300 shrink-0">
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </span>
                </button>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">
                  Abrir WhatsApp con motivo
                </p>
                <div className="flex flex-col gap-1.5">
                  {CONTACT_TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={cn(
                        'text-left text-xs py-2.5 px-3 rounded-lg border transition-colors min-h-[40px]',
                        topic === t
                          ? 'border-violet-400/60 bg-white/[0.05] text-white font-medium'
                          : 'border-white/10 text-white/60 hover:text-white'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href={quickWaUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-white text-black font-medium text-xs hover:bg-white/90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Ir a WhatsApp</span>
                </motion.a>
              </div>
            </div>

            {/* Columna derecha: formulario directo */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
                <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                  Déjanos un mensaje
                </h2>
                <p className="text-xs font-light text-white/60 mb-6">
                  Cuéntanos qué cuarzo, largo o arreglo necesitas y te respondemos en menos de 24 horas.
                </p>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-xl border border-violet-400/40 bg-violet-500/10 text-sm text-white space-y-2"
                  >
                    <p className="font-medium">Mensaje enviado al taller.</p>
                    <p className="text-xs text-white/75">
                      Natalia te responderá pronto. Si es urgente, escríbenos directo por WhatsApp.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-white/70 mb-1.5">
                          Tu nombre
                        </label>
                        <input
                          type="text"
                          required
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          placeholder="Ej. Laura Gómez"
                          className="w-full min-h-[44px] px-4 rounded-xl bg-black border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-violet-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-white/70 mb-1.5">
                          WhatsApp o correo
                        </label>
                        <input
                          type="text"
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value)}
                          placeholder="300 000 0000"
                          className="w-full min-h-[44px] px-4 rounded-xl bg-black border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-violet-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-white/70 mb-1.5">
                        Mensaje ({topic})
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={mensaje}
                        onChange={(e) => setMensaje(e.target.value)}
                        placeholder="Cuéntanos qué piedra buscas, el largo o qué pieza quieres restaurar..."
                        className="w-full p-4 rounded-xl bg-black border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-violet-400"
                      />
                    </div>

                    {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={sending}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full bg-white text-black font-medium text-xs hover:bg-white/90 disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{sending ? 'Enviando...' : 'Enviar mensaje'}</span>
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <ClepsidraFooter meta={meta} />
    </div>
  );
}
