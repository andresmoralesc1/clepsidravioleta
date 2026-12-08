'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Eye,
  Flame,
  Wrench,
  Heart,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { ShaderBackground } from '@/components/ui/hero-shader';
import { cn } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';
import {
  ClepsidraScrollProgress,
  ClepsidraHeader,
  ClepsidraFooter,
  SpotlightProductCard,
  EarringCustomizer,
} from './clepsidra-shared';

interface ClepsidraVioletaBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const CRYSTAL_INTENTIONS = [
  {
    id: 'proteccion',
    name: 'Protección diaria',
    stone: 'Turmalina Negra & Ojo Turco',
    vibe: 'Para quienes buscan un amuleto firme para el día a día. Engastado en cristal de murano o piedra en bruto.',
    metal: 'Acero Quirúrgico 316L & Bronce',
    symbol: Shield,
  },
  {
    id: 'claridad',
    name: 'Calma e intuición',
    stone: 'Amatista del Uruguay en Bruto',
    vibe: 'Nuestra piedra insignia en tonos violeta. La montamos en aretes del largo que prefieras o en dijes livianos.',
    metal: 'Alpaca & Alambre Esmaltado',
    symbol: Eye,
  },
  {
    id: 'amor',
    name: 'Suavidad & vínculo',
    stone: 'Cuarzo Rosa Natural',
    vibe: 'Tonos rosados suaves sin teñir. Ideal para regalar o llevar cerca como recordatorio personal.',
    metal: 'Bronce Envejecido & Acero',
    symbol: Heart,
  },
  {
    id: 'fuerza',
    name: 'Carácter & arraigo',
    stone: 'Ojo de Tigre & Obsidiana',
    vibe: 'Piedras oscuras y veteadas que combinan con estética gótica, rockera y piezas de mayor peso.',
    metal: 'Peltre Patinado & Acero 316L',
    symbol: Flame,
  },
];

export function ClepsidraVioletaBespokeHome({
  meta,
  products = [],
}: ClepsidraVioletaBespokeHomeProps) {
  const [selectedIntention, setSelectedIntention] = useState(CRYSTAL_INTENTIONS[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: `Hola Natalia, vi la página de Clepsidra Violeta y quiero cotizar una pieza con ${selectedIntention.stone}.`,
  });

  return (
    <TenantShell
      hideHeader
      hideFooter
      meta={meta}
      currentPath={basePath || '/'}
    >
      <div className="bg-black text-white selection:bg-violet-500/30 selection:text-white">
        <ClepsidraScrollProgress />

        {/* =========================================================================
            1. HERO CON SHADER VIOLETA + ENTRADA ESCALONADA
            ========================================================================= */}
        <ShaderBackground className="min-h-[88svh] lg:min-h-[max(90vh,820px)] flex flex-col justify-between border-b border-white/10">
          <ClepsidraHeader meta={meta} activeRoute="inicio" transparent />

          {/* Contenido principal centrado */}
          <div className="relative z-20 flex-1 flex items-center justify-center w-full max-w-6xl mx-auto px-6 py-12 sm:px-10 sm:py-16">
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex items-center justify-center gap-3 mb-5"
              >
                <span className="h-px w-8 bg-violet-400/80" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-white/75 font-light">
                  Santiago de Cali · +10 años de boutique nómada
                </span>
                <span className="h-px w-8 bg-violet-400/80" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-4xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-white mb-5"
              >
                <span className="italic font-serif font-normal">Evolución</span> por convicción
                <br />
                <span className="tracking-tight text-white font-bold">
                  Gemas &amp; Alquimia
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-xs sm:text-sm font-light text-white/75 mb-8 leading-relaxed max-w-lg mx-auto"
              >
                Cuarzos naturales en bruto, simbología gótica y piezas armadas a tu gusto en Cali. Aretes con la piedra y el largo que elijas, anillos en acero 316L y taller propio para reparar tus accesorios.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="flex items-center justify-center gap-3 flex-wrap"
              >
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href="#catalogo"
                  className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full bg-transparent border border-white/30 text-white font-normal text-xs transition-all duration-200 hover:bg-white/10 hover:border-white/60"
                >
                  Ver piezas
                </motion.a>
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={ctaWaUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full bg-white text-black font-medium text-xs transition-all duration-200 hover:bg-white/90"
                >
                  Hablar con Natalia
                </motion.a>
              </motion.div>
            </div>
          </div>
        </ShaderBackground>

        {/* =========================================================================
            2. SELECTOR DE PIEDRAS & METALES CON TRANSICIÓN FLUIDA
            ========================================================================= */}
        <section
          id="piedras"
          className="py-20 sm:py-28 bg-black border-b border-white/10"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="max-w-xl mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-violet-400/70" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-white/60 font-light">
                  Piedras del taller
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl tracking-tight text-white leading-tight">
                <span className="italic font-serif font-normal">Elige</span> tu cuarzo y{' '}
                <span className="font-bold">el metal</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm font-light text-white/60 leading-relaxed">
                Cada pieza se arma a mano en Cali. Selecciona el estilo que buscas para ver qué mineral y aleación te recomendamos.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col divide-y divide-white/10 border-y border-white/10">
                {CRYSTAL_INTENTIONS.map((item) => {
                  const isSelected = selectedIntention.id === item.id;
                  const Icon = item.symbol;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIntention(item)}
                      className={cn(
                        'flex items-center gap-4 py-4 px-3 text-left transition-colors relative',
                        isSelected
                          ? 'bg-white/[0.04] text-white'
                          : 'text-white/55 hover:text-white/85 hover:bg-white/[0.02]'
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="clepsidra-stone-bar"
                          className="absolute left-0 top-2 bottom-2 w-0.5 bg-violet-400"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <div
                        className={cn(
                          'h-9 w-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors',
                          isSelected
                            ? 'border-violet-400/50 bg-violet-500/10 text-violet-300'
                            : 'border-white/10 bg-transparent text-white/50'
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-medium tracking-tight truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-white/50 truncate mt-0.5">
                          {item.stone}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                <div className="h-full rounded-2xl p-6 sm:p-10 bg-white/[0.02] border border-white/10 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-600/15 blur-3xl pointer-events-none" />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedIntention.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="relative z-10"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-white/10 mb-6 text-xs">
                        <span className="uppercase tracking-[0.18em] text-white/50 font-light">
                          Selección recomendada
                        </span>
                        <span className="text-violet-300 font-normal">
                          {selectedIntention.metal}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl tracking-tight text-white font-semibold mb-2">
                        {selectedIntention.stone}
                      </h3>
                      <p className="text-xs text-violet-300/90 mb-4">
                        Enfoque: {selectedIntention.name}
                      </p>
                      <p className="text-sm font-light text-white/70 leading-relaxed mb-8 max-w-lg">
                        {selectedIntention.vibe}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                    <motion.a
                      whileTap={{ scale: 0.98 }}
                      href={
                        whatsappLinkFor(meta, {
                          customMessage: `Hola Natalia, quiero preguntar por piezas con ${selectedIntention.stone}.`,
                        }) || '#'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-white text-black font-medium text-xs transition-all hover:bg-white/90"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Consultar por WhatsApp</span>
                    </motion.a>
                    <Link
                      href={`${basePath}/catalogo`}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-white/25 text-white/85 font-normal text-xs transition-all hover:bg-white/10 hover:border-white/50"
                    >
                      Ver catálogo completo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. CATÁLOGO DE PIEZAS + ARMADOR DE ARETES A TU MEDIDA
            ========================================================================= */}
        <section
          id="catalogo"
          className="py-20 sm:py-28 bg-[#050308] border-b border-white/10"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-violet-400/70" />
                  <span className="text-[11px] uppercase tracking-[0.22em] text-white/60 font-light">
                    Catálogo del taller
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl tracking-tight text-white">
                  <span className="italic font-serif font-normal">Piezas</span>{' '}
                  <span className="font-bold">disponibles &amp; por encargo</span>
                </h2>
                <p className="text-xs sm:text-sm font-light text-white/60 mt-3 leading-relaxed">
                  Aretes personalizados con el cuarzo y el largo que prefieras (2 pares por $40.000), anillos en acero 316L, manillas y collares.
                </p>
              </div>
              <Link
                href={`${basePath}/catalogo`}
                className="inline-flex items-center gap-2 text-xs font-normal text-white/80 hover:text-white border-b border-white/25 pb-1 transition-colors self-start sm:self-auto"
              >
                <span>Ver todo el catálogo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(0, 6).map((prod) => (
                <SpotlightProductCard key={prod.id} product={prod} meta={meta} />
              ))}
            </div>

            <EarringCustomizer meta={meta} />
          </div>
        </section>

        {/* =========================================================================
            4. TALLER DE RESCATE + LOGÍSTICA LOCAL EN CALI
            ========================================================================= */}
        <section
          id="rescate"
          className="py-20 sm:py-28 bg-black border-b border-white/10"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-violet-400/70" />
                  <span className="text-[11px] uppercase tracking-[0.22em] text-white/60 font-light">
                    Servicio de taller
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl tracking-tight text-white leading-tight mb-5">
                  <span className="italic font-serif font-normal">Rescate</span>, limpieza{' '}
                  <span className="font-bold">&amp; rediseño</span>
                </h2>
                <p className="text-sm font-light text-white/70 leading-relaxed max-w-xl mb-8">
                  Si se te reventó una manilla, se soltó el cuarzo de tu dije o tienes una pieza guardada que quieres transformar en algo distinto, la recibimos en el taller. La limpiamos, reforzamos el engaste y la dejamos lista para usar otra vez.
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={
                      whatsappLinkFor(meta, {
                        customMessage:
                          'Hola Natalia, tengo un accesorio para reparar o rediseñar en tu taller.',
                      }) || '#'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-white text-black font-medium text-xs transition-all hover:bg-white/90"
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    <span>Cotizar arreglo por WhatsApp</span>
                  </motion.a>
                  <Link
                    href={`${basePath}/historia`}
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-full border border-white/25 text-white/85 font-normal text-xs transition-all hover:bg-white/10 hover:border-white/50"
                  >
                    Historia del taller
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
                <div className="py-5 px-2 transition-colors hover:bg-white/[0.02]">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-violet-300/85 mb-1.5">
                    Entregas en Cali
                  </p>
                  <p className="text-xs font-light text-white/70 leading-relaxed">
                    Mensajería urbana en 24–48 horas o entrega directa en los bazares de El Gato Colectivo en la ciudad.
                  </p>
                </div>
                <div className="py-5 px-2 transition-colors hover:bg-white/[0.02]">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-violet-300/85 mb-1.5">
                    Envíos nacionales
                  </p>
                  <p className="text-xs font-light text-white/70 leading-relaxed">
                    Despachos protegidos a toda Colombia en 2 a 4 días hábiles por Inter Rapidísimo, Servientrega o Envía con guía.
                  </p>
                </div>
                <div className="py-5 px-2 transition-colors hover:bg-white/[0.02]">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-violet-300/85 mb-1.5">
                    Medios de pago
                  </p>
                  <p className="text-xs font-light text-white/70 leading-relaxed">
                    Nequi, Daviplata, Bancolombia, contraentrega en Cali y efectivo en bazares.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ClepsidraFooter meta={meta} />
      </div>
    </TenantShell>
  );
}
