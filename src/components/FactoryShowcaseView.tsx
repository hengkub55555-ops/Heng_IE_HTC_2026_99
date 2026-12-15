import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FileEdit,
  ImageDown,
  Layers,
  Lightbulb,
  Maximize2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { localizeSixS, localizeWaste, Translations } from '../i18n/translations';
import { AppLanguage, KaizenReport, SIX_S_PILLARS } from '../types/kaizen';
import { getFactoryShowcaseCases } from '../utils/imageUtils';

interface FactoryShowcaseViewProps {
  lang: AppLanguage;
  t: Translations;
  onUseAsTemplate: (template: KaizenReport) => void;
  onExportCasePng: (report: KaizenReport) => void;
  onGoCreateNew: () => void;
  onGoSummary: () => void;
}

export function FactoryShowcaseView({
  lang,
  t,
  onUseAsTemplate,
  onExportCasePng,
  onGoCreateNew,
  onGoSummary,
}: FactoryShowcaseViewProps) {
  const [selectedPillar, setSelectedPillar] = useState<string>('');
  const [zoomed, setZoomed] = useState<{ src: string; title: string } | null>(null);

  const cases = getFactoryShowcaseCases(lang);
  const filteredCases = selectedPillar
    ? cases.filter((c) => (c.categories || []).includes(selectedPillar))
    : cases;

  return (
    <main className="flex-1 py-5 px-3 sm:px-6 max-w-[1440px] w-full mx-auto space-y-6">
      {/* Promotional Executive Hero Banner */}
      <section className="haier-header-bg text-white rounded-2xl px-5 py-5 sm:px-8 sm:py-7 border border-[#005aaa] border-b-2 border-b-[#00a0e9]/80 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-heading font-semibold text-sky-200">
              <Award className="w-4 h-4 text-[#00a0e9]" />
              <span className="text-white font-bold">Haier Thailand</span>
              <span aria-hidden="true">·</span>
              <span>{t.brandLockup}</span>
              <span aria-hidden="true">·</span>
              <span>{t.showcase.kicker}</span>
            </div>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-tight text-balance">
              {t.showcase.heroTitle}
            </h2>

            <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed max-w-2xl">
              {t.showcase.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onGoCreateNew}
              className="whitespace-nowrap px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-heading font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition cursor-pointer"
            >
              <FileEdit className="w-4 h-4" />
              <span>{t.showcase.heroCreateBtn}</span>
            </button>
            <button
              type="button"
              onClick={onGoSummary}
              className="whitespace-nowrap px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-heading font-semibold text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer"
            >
              <Layers className="w-4 h-4 text-sky-200" />
              <span>{t.showcase.heroSummaryBtn}</span>
            </button>
          </div>
        </div>

        {/* 4 Benchmark Promotional Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {t.showcase.highlightCards.map((card) => (
            <div
              key={card.label}
              className="bg-white/10 backdrop-blur-xs rounded-xl border border-white/15 p-3.5"
            >
              <p className="text-xs font-heading font-semibold text-sky-200">{card.label}</p>
              <p className="tabular-nums font-heading font-extrabold text-2xl text-white mt-1">
                {card.value}
              </p>
              <p className="text-[11px] text-sky-100/85 mt-1 leading-snug">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies Filter Bar & Section Header */}
      <section className="space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#003b73]">
              {t.showcase.casesHeading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t.showcase.casesSubheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedPillar('')}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition cursor-pointer ${
                selectedPillar === ''
                  ? 'bg-[#003b73] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.showcase.filterAll} ({cases.length})
            </button>
            {SIX_S_PILLARS.map((pillar) => (
              <button
                key={pillar}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition cursor-pointer ${
                  selectedPillar === pillar
                    ? 'bg-[#005aaa] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {localizeSixS(pillar, lang)}
              </button>
            ))}
          </div>
        </div>

        {/* Factory Kaizen Transformation Showcase Cards */}
        <div className="space-y-5">
          {filteredCases.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Case Header */}
              <div className="bg-[#f8fbff] px-4 sm:px-6 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#005aaa] font-heading font-semibold">
                    <span className="tabular-nums font-bold text-[#003b73]">
                      0{idx + 1}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.line}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-600">{item.process}</span>
                    {item.ideaPrinciple && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5b21b6]">{item.ideaPrinciple}</span>
                      </>
                    )}
                  </div>
                  <h4 className="font-heading font-bold text-base sm:text-lg text-slate-900">
                    {item.projectTitle || item.title}
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUseAsTemplate(item)}
                    className="whitespace-nowrap px-3.5 py-2 rounded-lg bg-[#005aaa] hover:bg-[#003b73] text-white text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.showcase.useAsTemplate}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onExportCasePng(item)}
                    className="whitespace-nowrap px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <ImageDown className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t.showcase.exportCasePng}</span>
                  </button>
                </div>
              </div>

              {/* 3-Column Visual Comparison: BEFORE / AFTER / IDEA IMPROVE */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* BEFORE */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#d94e34] text-white font-heading font-bold text-xs px-3 py-1 rounded-md">
                        {t.slide.beforeBadge}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setZoomed({
                            src: item.imgBefore,
                            title: `${item.line} — ${t.slide.beforeBadge}`,
                          })
                        }
                        className="text-[11px] font-semibold text-slate-600 hover:text-[#003b73] flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{t.summary.zoomImage}</span>
                      </button>
                    </div>
                    <div className="h-52 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center">
                      <img
                        src={item.imgBefore}
                        alt={t.slide.beforeBadge}
                        referrerPolicy="no-referrer"
                        onClick={() =>
                          setZoomed({
                            src: item.imgBefore,
                            title: `${item.line} — ${t.slide.beforeBadge}`,
                          })
                        }
                        className="w-full h-full object-contain cursor-zoom-in"
                      />
                    </div>
                    <div className="rounded-lg bg-rose-50/70 border border-rose-200 p-2.5 flex-1">
                      <p className="font-heading font-bold text-xs text-[#b91c1c] mb-1">
                        {t.showcase.problemShort}
                      </p>
                      <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                        {item.problem}
                      </p>
                    </div>
                  </div>

                  {/* AFTER */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#0e9f6e] text-white font-heading font-bold text-xs px-3 py-1 rounded-md">
                        {t.slide.afterBadge}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setZoomed({
                            src: item.imgAfter,
                            title: `${item.line} — ${t.slide.afterBadge}`,
                          })
                        }
                        className="text-[11px] font-semibold text-slate-600 hover:text-[#003b73] flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{t.summary.zoomImage}</span>
                      </button>
                    </div>
                    <div className="h-52 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center">
                      <img
                        src={item.imgAfter}
                        alt={t.slide.afterBadge}
                        referrerPolicy="no-referrer"
                        onClick={() =>
                          setZoomed({
                            src: item.imgAfter,
                            title: `${item.line} — ${t.slide.afterBadge}`,
                          })
                        }
                        className="w-full h-full object-contain cursor-zoom-in"
                      />
                    </div>
                    <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-2.5 flex-1">
                      <p className="font-heading font-bold text-xs text-[#047857] mb-1">
                        {t.showcase.afterShort}
                      </p>
                      <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                        {item.countermeasure}
                      </p>
                    </div>
                  </div>

                  {/* IDEA IMPROVE */}
                  <div className="rounded-xl border border-violet-200 bg-violet-50/30 p-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#6d28d9] text-white font-heading font-bold text-xs px-3 py-1 rounded-md inline-flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-200" />
                        <span>{t.slide.ideaBadge}</span>
                      </span>
                      {item.imgIdea && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomed({
                              src: item.imgIdea || '',
                              title: `${item.line} — ${t.slide.ideaBadge}`,
                            })
                          }
                          className="text-[11px] font-semibold text-[#5b21b6] hover:text-[#003b73] flex items-center gap-1 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>{t.showcase.zoomDiagram}</span>
                        </button>
                      )}
                    </div>
                    <div className="h-52 rounded-lg bg-white border border-violet-200 overflow-hidden flex items-center justify-center">
                      {item.imgIdea ? (
                        <img
                          src={item.imgIdea}
                          alt={t.slide.ideaBadge}
                          referrerPolicy="no-referrer"
                          onClick={() =>
                            setZoomed({
                              src: item.imgIdea || '',
                              title: `${item.line} — ${t.slide.ideaBadge}`,
                            })
                          }
                          className="w-full h-full object-contain cursor-zoom-in"
                        />
                      ) : (
                        <Compass className="w-10 h-10 text-violet-300" />
                      )}
                    </div>
                    <div className="rounded-lg bg-violet-50/80 border border-violet-200 p-2.5 flex-1 space-y-1">
                      {item.ideaPrinciple && (
                        <p className="text-[11px] font-heading font-bold text-[#4c1d95]">
                          {t.showcase.principleLabel} {item.ideaPrinciple}
                        </p>
                      )}
                      {item.ideaSpec && (
                        <p className="text-[11px] tabular-nums font-semibold text-slate-700">
                          {t.showcase.specLabel} {item.ideaSpec}
                        </p>
                      )}
                      <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed pt-0.5">
                        {item.ideaNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quantitative IE KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="block text-[11px] font-heading font-bold text-[#003b73]">
                      {t.slide.kpiCtLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-emerald-700">
                      {item.kpiCt || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="block text-[11px] font-heading font-bold text-[#003b73]">
                      {t.slide.kpiMotionLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-[#005aaa]">
                      {item.kpiMotion || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="block text-[11px] font-heading font-bold text-[#003b73]">
                      {t.slide.kpiSpaceLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-indigo-700">
                      {item.kpiSpace || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="block text-[11px] font-heading font-bold text-[#003b73]">
                      {t.slide.kpiSafetyLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-amber-700">
                      {item.kpiSafety || '-'}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="block text-[11px] font-heading font-bold text-[#003b73]">
                      {t.slide.kpiSavingLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-violet-700">
                      {item.kpiSaving || '-'}
                    </span>
                  </div>
                </div>

                {/* Result & Dimensions Summary */}
                <div className="rounded-xl bg-[#f1f6fc] border border-sky-200 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-heading font-bold text-xs text-[#003b73]">
                      {t.showcase.resultShort}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                      {item.result}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0 text-[11px] font-heading font-semibold text-slate-600">
                    {(item.categories || []).map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center gap-1 text-[#003b73] bg-white border border-sky-200 px-2 py-0.5 rounded"
                      >
                        <ShieldCheck className="w-3 h-3 text-[#005aaa]" />
                        {localizeSixS(c, lang)}
                      </span>
                    ))}
                    {(item.wastes || []).map((w) => (
                      <span
                        key={w}
                        className="inline-flex items-center gap-1 text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {localizeWaste(w, lang)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Promotional 6S Shop-Floor Framework + ECRS Engineering Method */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* 6S Pillars */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#003b73]">
              {t.showcase.sixSFrameworkTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.showcase.sixSFrameworkSub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.showcase.sixSCards.map((card) => (
              <div
                key={card.code}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex items-start gap-3"
              >
                <span className="tabular-nums w-8 h-8 rounded-lg bg-[#003b73] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                  {card.code}
                </span>
                <div>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-slate-900">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ECRS Idea Improve Engineering Cycle */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#003b73]">
              {t.showcase.ecrsTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.showcase.ecrsSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {t.showcase.ecrsSteps.map((step) => (
              <div
                key={step.letter}
                className="rounded-xl border border-sky-200 bg-[#f5f9ff] p-3.5 flex items-start gap-3"
              >
                <span className="w-8 h-8 rounded-lg bg-[#005aaa] text-white font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                  {step.letter}
                </span>
                <div>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-[#003b73]">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-heading font-semibold text-[#005aaa]">
            <span>Haier Thailand · {t.brandLockup}</span>
            <button
              type="button"
              onClick={onGoCreateNew}
              className="inline-flex items-center gap-1 hover:text-[#003b73] cursor-pointer"
            >
              <span>{t.showcase.heroCreateBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Image Modal */}
      {zoomed && (
        <div
          onClick={() => setZoomed(null)}
          className="no-print fixed inset-0 z-50 bg-slate-950/90 flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white mb-3">
            <span className="font-heading font-bold text-sm sm:text-base">{zoomed.title}</span>
            <button
              type="button"
              onClick={() => setZoomed(null)}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.summary.backToSlide}</span>
            </button>
          </div>
          <img
            src={zoomed.src}
            alt={zoomed.title}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[82vh] object-contain rounded-lg bg-white"
          />
        </div>
      )}
    </main>
  );
}
