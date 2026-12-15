import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATALOG_SECTION_COPY,
  OPTICAL_CATEGORIES,
  type OpticalCategory,
  type OpticalVariant,
} from '../../data/catalog.data';
import { SITE_CONFIG } from '../../config/site.config';

export function OpticalCatalogSimulator() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    OPTICAL_CATEGORIES[0]!.id
  );
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    OPTICAL_CATEGORIES[0]!.variants[0]!.id
  );
  const [uvIntensity, setUvIntensity] = useState<number>(0);
  const [lightOffset, setLightOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const activeCategory: OpticalCategory =
    OPTICAL_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ??
    OPTICAL_CATEGORIES[0]!;

  const activeVariant: OpticalVariant =
    activeCategory.variants.find((v) => v.id === selectedVariantId) ??
    activeCategory.variants[0]!;

  useEffect(() => {
    setUvIntensity(activeVariant.isPhotochromic ? 68 : 0);
  }, [activeVariant.id, activeVariant.isPhotochromic]);

  const handleSelectCategory = (category: OpticalCategory) => {
    setSelectedCategoryId(category.id);
    const firstVariant = category.variants[0];
    if (firstVariant) {
      setSelectedVariantId(firstVariant.id);
    }
  };

  const handleStagePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setLightOffset({
      x: Math.max(-1, Math.min(1, nx)) * 22,
      y: Math.max(-1, Math.min(1, ny)) * 16,
    });
  };

  const getReflectionGradient = (
    mode: OpticalVariant['coatingMode']
  ): string => {
    switch (mode) {
      case 'uncoated':
        return 'linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.16) 48%, rgba(255,255,255,0) 78%)';
      case 'ar-emerald':
        return 'linear-gradient(135deg, rgba(52,211,153,0.32) 0%, rgba(16,185,129,0.11) 46%, rgba(52,211,153,0) 76%)';
      case 'blue-cut':
        return 'linear-gradient(135deg, rgba(96,165,250,0.46) 0%, rgba(129,140,248,0.22) 48%, rgba(56,189,248,0) 78%)';
      case 'blue-premium':
        return 'linear-gradient(135deg, rgba(56,189,248,0.36) 0%, rgba(99,102,241,0.16) 46%, rgba(56,189,248,0) 75%)';
      case 'antiage-hd':
        return 'linear-gradient(135deg, rgba(255,242,0,0.22) 0%, rgba(56,189,248,0.14) 50%, rgba(255,255,255,0) 78%)';
    }
  };

  const photochromicOpacity = activeVariant.isPhotochromic
    ? (uvIntensity / 100) * 0.72
    : 0;
  const warmFilterOpacity = activeVariant.blueAttenuation * 0.16;

  const corridorHalfWidth =
    activeVariant.corridorOpenness === 'maximum'
      ? 44
      : activeVariant.corridorOpenness === 'wide'
        ? 33
        : 24;

  const isThin167 = activeVariant.id === 'organico-blue-ar-hd-167';

  return (
    <section
      id="productos"
      className="relative w-full bg-obsidian-950 py-24 sm:py-32 text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Cabecera exacta del documento de Solana */}
        <div className="grid grid-cols-1 items-baseline gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3">
              <span
                className="h-[3px] w-6 bg-white/30 border-r-[6px] border-r-smart-yellow"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                {CATALOG_SECTION_COPY.eyebrow}
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <h2 className="max-w-[22ch] text-[clamp(2.05rem,3.9vw,3.45rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-white">
              {CATALOG_SECTION_COPY.title}
            </h2>
          </div>
        </div>

        {/* Catálogo interactivo: 5 Categorías y 19 Materiales Oficiales + Demostración Visual Limpia */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 border-t border-b border-white/14 lg:grid-cols-12">
          {/* IZQUIERDA: Las 5 categorías y sus 19 materiales exactos (sin datos inventados) */}
          <div className="lg:col-span-6 divide-y divide-white/12 border-b border-white/14 lg:border-b-0 lg:border-r">
            {OPTICAL_CATEGORIES.map((category) => {
              const isCategoryOpen = category.id === activeCategory.id;

              return (
                <div key={category.id} className="bg-obsidian-950">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(category)}
                    aria-expanded={isCategoryOpen}
                    className={`group flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-7 text-left transition-colors duration-200 cursor-pointer ${
                      isCategoryOpen
                        ? 'bg-obsidian-900 text-white border-l-2 border-smart-yellow'
                        : 'text-white/70 hover:bg-white/[0.02] hover:text-white'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`font-mono text-xs ${
                          isCategoryOpen ? 'text-smart-yellow' : 'text-white/40'
                        }`}
                      >
                        {category.index}
                      </span>
                      <span className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.02em]">
                        {category.title}
                      </span>
                    </div>
                    <span className="text-sm text-white/45">
                      {isCategoryOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isCategoryOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-white/10 bg-[#0D0D10] px-5 py-4 sm:px-7"
                      >
                        <div
                          role="listbox"
                          aria-label={category.title}
                          className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]"
                        >
                          {category.variants.map((variant) => {
                            const isSelected = variant.id === activeVariant.id;

                            return (
                              <button
                                key={variant.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => setSelectedVariantId(variant.id)}
                                className={`relative flex w-full items-center justify-between gap-3 py-3.5 px-3.5 text-left transition-colors duration-150 cursor-pointer ${
                                  isSelected
                                    ? 'bg-smart-yellow text-obsidian-950 font-bold'
                                    : 'text-white/80 hover:bg-white/[0.04] hover:text-white'
                                }`}
                              >
                                <span className="text-sm sm:text-[15px] tracking-[-0.01em]">
                                  {variant.name}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`text-xs ${
                                    isSelected
                                      ? 'text-obsidian-950'
                                      : 'text-white/30'
                                  }`}
                                >
                                  →
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* DERECHA: Lente Oftálmica Interactiva Limpia (sin optotipos minoristas ni espesores inventados) */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#060608]">
            <div
              onPointerMove={handleStagePointerMove}
              onPointerLeave={() => setLightOffset({ x: 0, y: 0 })}
              className="relative flex min-h-[380px] sm:min-h-[460px] flex-1 w-full flex-col items-center justify-center overflow-hidden bg-[#040406] px-6 py-10 select-none"
            >
              {/* Haces sutiles de estudio detrás del cristal para apreciar refracción y tratamiento */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-[1px] w-[72%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="absolute h-[72%] w-[1px] bg-gradient-to-b from-transparent via-white/12 to-transparent" />
              </div>

              {/* Cristal oftálmico físico */}
              <motion.div
                key={activeVariant.id}
                initial={{ opacity: 0.88, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 h-[256px] w-[256px] sm:h-[310px] sm:w-[310px]"
                style={{
                  borderRadius: '50%',
                  boxShadow:
                    '0 28px 64px rgba(0,0,0,0.9), inset 0 0 0 1.5px rgba(255,255,255,0.44)',
                }}
              >
                <div
                  className="absolute inset-0 overflow-hidden bg-[#0B0E14]/70 backdrop-blur-[1px]"
                  style={{
                    borderRadius: '50%',
                    boxShadow: `inset 0 0 0 ${
                      isThin167 ? 2.5 : 6.5
                    }px rgba(226, 232, 240, 0.14)`,
                  }}
                >
                  {/* Anillo periférico de menisco con refracción SVG */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-60"
                    style={{
                      filter: 'url(#so-lens-refract-simulator)',
                      maskImage:
                        'radial-gradient(circle, transparent 52%, black 88%)',
                      WebkitMaskImage:
                        'radial-gradient(circle, transparent 52%, black 88%)',
                      transform: `translate3d(${lightOffset.x * -0.25}px, ${lightOffset.y * -0.25}px, 0) scale(1.1)`,
                    }}
                  >
                    <div
                      className="h-48 w-48 border border-white/25"
                      style={{ borderRadius: '50%' }}
                    />
                  </div>

                  {/* Filtrado cálido sutil de luz azul */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      backgroundColor: 'rgba(244, 214, 162, 1)',
                      mixBlendMode: 'multiply',
                      opacity: warmFilterOpacity,
                    }}
                  />

                  {/* Oscurecimiento Fotocromático */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(16, 20, 26, 0.92), rgba(9, 11, 15, 0.98))',
                      opacity: photochromicOpacity,
                    }}
                  />

                  {/* Geometría visual (Bifocal / Ocupacional / Multifocal) */}
                  <svg
                    viewBox="0 0 320 320"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    {activeVariant.geometryMode === 'bifocal-flattop' && (
                      <g>
                        <path
                          d="M 96 188 L 224 188 A 66 66 0 0 1 96 188 Z"
                          fill="rgba(255,255,255,0.07)"
                          stroke="rgba(255,255,255,0.52)"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="96"
                          y1="188"
                          x2="224"
                          y2="188"
                          stroke="rgba(255,255,255,0.75)"
                          strokeWidth="1.4"
                        />
                      </g>
                    )}

                    {activeVariant.geometryMode === 'bifocal-invisible' && (
                      <>
                        <defs>
                          <radialGradient
                            id="so-invisible-add"
                            cx="50%"
                            cy="72%"
                            r="26%"
                          >
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
                            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <circle
                          cx="160"
                          cy="226"
                          r="68"
                          fill="url(#so-invisible-add)"
                        />
                      </>
                    )}

                    {(activeVariant.geometryMode === 'progressive' ||
                      activeVariant.geometryMode === 'occupational') && (
                      <g>
                        <path
                          d={`M ${
                            activeVariant.geometryMode === 'occupational'
                              ? 52
                              : 38
                          } 92 C ${160 - corridorHalfWidth} 142, ${
                            160 - corridorHalfWidth
                          } 205, 86 286`}
                          stroke="rgba(255,255,255,0.24)"
                          strokeWidth="1"
                        />
                        <path
                          d={`M ${
                            activeVariant.geometryMode === 'occupational'
                              ? 268
                              : 282
                          } 92 C ${160 + corridorHalfWidth} 142, ${
                            160 + corridorHalfWidth
                          } 205, 234 286`}
                          stroke="rgba(255,255,255,0.24)"
                          strokeWidth="1"
                        />
                        <circle
                          cx="74"
                          cy="160"
                          r="3.2"
                          stroke="rgba(255,255,255,0.32)"
                          strokeWidth="0.9"
                        />
                        <circle
                          cx="246"
                          cy="160"
                          r="3.2"
                          stroke="rgba(255,255,255,0.32)"
                          strokeWidth="0.9"
                        />
                      </g>
                    )}
                  </svg>

                  {/* Reflejo de estudio según tratamiento superficial */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 transition-transform duration-150 ease-out"
                    style={{
                      transform: `translate3d(${lightOffset.x}px, ${lightOffset.y}px, 0) rotate(-16deg)`,
                    }}
                  >
                    <div
                      className="mx-auto mt-8 h-44 w-28 blur-[2px] transition-all duration-300"
                      style={{
                        borderRadius: '18px',
                        background: getReflectionGradient(
                          activeVariant.coatingMode
                        ),
                      }}
                    />
                  </div>

                  {/* Bisel especular */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      borderRadius: '50%',
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, transparent 32%, transparent 72%, rgba(255,255,255,0.14) 100%)',
                    }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Pie limpio con el nombre exacto del material seleccionado (y control UV si es fotocromático) */}
            <div className="border-t border-white/14 bg-[#0B0B0E] p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-smart-yellow/90">
                {activeCategory.title}
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-white">
                {activeVariant.name}
              </h3>

              {activeVariant.isPhotochromic && (
                <div className="mt-5 border-t border-white/12 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="so-uv-slider"
                      className="font-medium uppercase tracking-[0.12em] text-white/75"
                    >
                      Exposición a luz solar
                    </label>
                    <span className="font-mono text-xs text-smart-yellow">
                      {uvIntensity}%
                    </span>
                  </div>
                  <input
                    id="so-uv-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={uvIntensity}
                    onChange={(e) => setUvIntensity(Number(e.target.value))}
                    className="mt-2.5 h-1 w-full cursor-pointer appearance-none bg-white/20 accent-[#FFF200]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cierre exacto de PRODUCTOS según brief de Solana */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/14 py-8 sm:flex-row sm:items-center">
          <p className="max-w-[66ch] text-[15.5px] sm:text-base leading-relaxed text-white/85">
            {CATALOG_SECTION_COPY.bottomCtaPrompt}
          </p>
          <a
            href={SITE_CONFIG.orderPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-3 rounded-[2px] bg-smart-yellow px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-obsidian-950 transition-colors duration-200 hover:bg-smart-yellow-hover"
          >
            <span>{CATALOG_SECTION_COPY.bottomCtaButton}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
