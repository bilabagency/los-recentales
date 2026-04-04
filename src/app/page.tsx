import {
  CAMPANA,
  cultivosResumen,
  establecimientos,
  evolucionAnual,
  totalHectareas,
  totalProduccionTn,
  rindePromedioGeneral,
  cantidadEstablecimientos,
} from "@/lib/data";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import { CountUp } from "@/components/CountUp";
import { HorizontalBarChart, VerticalBarChart } from "@/components/BarChart";
import { LiveDot } from "@/components/LiveDot";
import {
  Plant,
  GrainsSlash,
  MapPin,
  TrendUp,
  TrendDown,
  CalendarBlank,
  Grains,
  Sun,
  Drop,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";

const cultivoIcons: Record<string, React.ReactNode> = {
  Soja: <Plant size={20} weight="duotone" />,
  Maiz: <Grains size={20} weight="duotone" />,
  Trigo: <GrainsSlash size={20} weight="duotone" />,
  Girasol: <Sun size={20} weight="duotone" />,
};

export default function Home() {
  return (
    <main className="min-h-[100dvh]">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-stone-200/60 bg-stone-50/80 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Plant size={22} weight="bold" className="text-emerald-600" />
            <span className="text-sm font-semibold tracking-tight text-stone-800">
              Los Recentales
            </span>
          </div>
          <div className="flex items-center gap-2">
            <LiveDot />
            <span className="text-xs font-medium text-stone-500">
              Campana {CAMPANA}
            </span>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-28 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 md:gap-20 items-end">
          <AnimatedSection>
            <p className="text-sm font-medium text-emerald-600 tracking-wide uppercase mb-4">
              Informe anual de rendimiento
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none text-stone-900 mb-6">
              Cosecha<br />
              <span className="text-stone-400">{CAMPANA}</span>
            </h1>
            <p className="text-base text-stone-500 leading-relaxed max-w-[52ch]">
              Resultados de produccion de la sociedad familiar Los Recentales.
              Cuatro establecimientos en zona nucleo de Argentina, con foco en
              soja, maiz, trigo y girasol.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="hidden md:block">
            <div className="space-y-4 text-right">
              <div className="flex items-center justify-end gap-2 text-sm text-stone-400">
                <MapPin size={16} />
                Pergamino / Venado Tuerto / Marcos Juarez / Rufino
              </div>
              <div className="flex items-center justify-end gap-2 text-sm text-stone-400">
                <CalendarBlank size={16} />
                Septiembre 2025 — Abril 2026
              </div>
              <div className="flex items-center justify-end gap-2 text-sm text-stone-400">
                <Drop size={16} />
                Precipitaciones acumuladas: 847 mm
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* KEY METRICS */}
      <section className="py-16 px-6 md:px-12 border-t border-stone-200">
        <div className="max-w-[1400px] mx-auto">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StaggerItem>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
                Superficie total
              </p>
              <p className="text-3xl md:text-4xl font-bold tracking-tighter text-stone-900">
                <CountUp end={totalHectareas} suffix=" ha" />
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
                Produccion total
              </p>
              <p className="text-3xl md:text-4xl font-bold tracking-tighter text-stone-900">
                <CountUp end={totalProduccionTn} decimals={0} suffix=" tn" />
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
                Rinde promedio
              </p>
              <p className="text-3xl md:text-4xl font-bold tracking-tighter text-stone-900">
                <CountUp end={rindePromedioGeneral} decimals={1} suffix=" qq/ha" />
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
                Establecimientos
              </p>
              <p className="text-3xl md:text-4xl font-bold tracking-tighter text-stone-900">
                <CountUp end={cantidadEstablecimientos} />
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* RENDIMIENTO POR CULTIVO */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
              Rendimiento
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-stone-900 mb-12">
              Desempeno por cultivo
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20">
            <AnimatedSection delay={0.1}>
              <HorizontalBarChart
                data={cultivosResumen.map((c) => ({
                  label: c.nombre,
                  value: c.rindePromedio,
                  comparison: c.rindeZonaNucleo,
                }))}
                unit="qq/ha"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {cultivosResumen.map((c) => (
                  <div
                    key={c.nombre}
                    className="group rounded-2xl border border-stone-200/80 bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-[0_8px_30px_-12px_rgba(5,150,105,0.12)]"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600">
                        {cultivoIcons[c.nombre]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-stone-800">
                          {c.nombre}
                        </p>
                        <p className="text-xs text-stone-400 font-mono">
                          {c.hectareas.toLocaleString("es-AR")} ha
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-stone-400">Rinde</span>
                        <span className="font-mono text-sm font-semibold text-stone-800">
                          {c.rindePromedio.toLocaleString("es-AR", {
                            maximumFractionDigits: 1,
                          })}{" "}
                          qq/ha
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-stone-400">Produccion</span>
                        <span className="font-mono text-sm text-stone-600">
                          {c.produccionTn.toLocaleString("es-AR", {
                            maximumFractionDigits: 0,
                          })}{" "}
                          tn
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between pt-1 border-t border-stone-100">
                        <span className="text-xs text-stone-400">vs. campana anterior</span>
                        <span
                          className={`flex items-center gap-1 font-mono text-sm font-medium ${
                            c.variacionAnual >= 0
                              ? "text-emerald-600"
                              : "text-red-500"
                          }`}
                        >
                          {c.variacionAnual >= 0 ? (
                            <TrendUp size={14} weight="bold" />
                          ) : (
                            <TrendDown size={14} weight="bold" />
                          )}
                          {c.variacionAnual >= 0 ? "+" : ""}
                          {c.variacionAnual}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ESTABLECIMIENTOS */}
      <section className="py-20 px-6 md:px-12 border-t border-stone-200">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
              Detalle
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-stone-900 mb-12">
              Rendimiento por establecimiento
            </h2>
          </AnimatedSection>

          <StaggerContainer className="space-y-6">
            {establecimientos.map((est) => (
              <StaggerItem key={est.nombre}>
                <div className="rounded-2xl border border-stone-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-stone-100">
                        <MapPin size={18} weight="duotone" className="text-stone-500" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-stone-800">
                          {est.nombre}
                        </h3>
                        <p className="text-xs text-stone-400">
                          {est.localidad}, {est.provincia}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-sm text-stone-500 bg-stone-50 px-3 py-1 rounded-lg self-start sm:self-auto">
                      {est.hectareas.toLocaleString("es-AR")} ha totales
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-xs uppercase tracking-wide text-stone-400 border-b border-stone-100">
                          <th className="text-left font-medium px-6 py-3">Cultivo</th>
                          <th className="text-right font-medium px-6 py-3">Superficie</th>
                          <th className="text-right font-medium px-6 py-3">Rinde</th>
                          <th className="text-right font-medium px-6 py-3">Produccion</th>
                        </tr>
                      </thead>
                      <tbody>
                        {est.cultivos.map((c) => (
                          <tr
                            key={c.cultivo}
                            className="border-b border-stone-50 last:border-0 hover:bg-stone-50/60 transition-colors"
                          >
                            <td className="px-6 py-3 font-medium text-stone-700 flex items-center gap-2">
                              {cultivoIcons[c.cultivo]}
                              {c.cultivo}
                            </td>
                            <td className="px-6 py-3 text-right font-mono text-stone-500">
                              {c.hectareas.toLocaleString("es-AR")} ha
                            </td>
                            <td className="px-6 py-3 text-right font-mono font-semibold text-stone-800">
                              {c.rinde.toLocaleString("es-AR", {
                                maximumFractionDigits: 1,
                              })}{" "}
                              qq/ha
                            </td>
                            <td className="px-6 py-3 text-right font-mono text-stone-500">
                              {c.produccion.toLocaleString("es-AR", {
                                maximumFractionDigits: 0,
                              })}{" "}
                              tn
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* EVOLUCION */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 md:gap-20">
            <AnimatedSection>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
                Historico
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-stone-900 mb-4">
                Produccion total por campana
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed max-w-[52ch] mb-10">
                La campana 2025/26 registra el maximo historico de produccion
                para Los Recentales, superando las 22.600 toneladas. El
                rendimiento promedio ponderado alcanzo 42,8 qq/ha, consolidando
                la tendencia alcista de los ultimos tres ciclos.
              </p>
              <VerticalBarChart
                data={evolucionAnual.map((e) => ({
                  label: e.campana,
                  value: e.produccionTotal,
                  highlight: e.campana === "2025/26",
                }))}
              />
              <p className="text-xs text-stone-400 mt-3">Produccion total en toneladas</p>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="md:pt-20 space-y-6">
                {evolucionAnual.map((e) => (
                  <div
                    key={e.campana}
                    className={`flex items-center justify-between py-3 border-b border-stone-100 ${
                      e.campana === "2025/26" ? "border-emerald-200" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {e.campana === "2025/26" && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      )}
                      <span
                        className={`text-sm ${
                          e.campana === "2025/26"
                            ? "font-semibold text-stone-800"
                            : "text-stone-500"
                        }`}
                      >
                        {e.campana}
                      </span>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="font-mono text-sm text-stone-500">
                        {e.rindePromedio.toLocaleString("es-AR", {
                          maximumFractionDigits: 1,
                        })}{" "}
                        qq/ha
                      </span>
                      <span
                        className={`font-mono text-sm font-medium ${
                          e.campana === "2025/26"
                            ? "text-emerald-600"
                            : "text-stone-700"
                        }`}
                      >
                        {e.produccionTotal.toLocaleString("es-AR")} tn
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* OBSERVACIONES */}
      <section className="py-20 px-6 md:px-12 border-t border-stone-200">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
          <AnimatedSection>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400 mb-2">
              Contexto
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-stone-900">
              Notas de la campana
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="space-y-6 text-sm text-stone-600 leading-relaxed">
              <div className="flex gap-4">
                <ArrowRight size={16} weight="bold" className="text-emerald-600 mt-1 shrink-0" />
                <p>
                  Las precipitaciones acumuladas durante el ciclo alcanzaron los
                  847 mm, distribuidas de forma favorable entre octubre y febrero.
                  La recarga hidrica invernal fue determinante para los rindes de
                  trigo en Pergamino y Rufino.
                </p>
              </div>
              <div className="flex gap-4">
                <ArrowRight size={16} weight="bold" className="text-emerald-600 mt-1 shrink-0" />
                <p>
                  El maiz de primera en San Martin registro el pico de
                  rendimiento del lote con 108,4 qq/ha, asociado a la
                  combinacion de hibridos de ciclo completo y buena oferta
                  termica durante el periodo critico.
                </p>
              </div>
              <div className="flex gap-4">
                <ArrowRight size={16} weight="bold" className="text-emerald-600 mt-1 shrink-0" />
                <p>
                  El girasol en El Porvenir y Don Ernesto mostro una recuperacion
                  significativa respecto a la campana anterior (+11,4%),
                  beneficiado por la ausencia de heladas tempranas y el buen
                  control sanitario de la roya negra.
                </p>
              </div>
              <div className="flex gap-4">
                <ArrowRight size={16} weight="bold" className="text-emerald-600 mt-1 shrink-0" />
                <p>
                  El trigo fue el unico cultivo con variacion negativa
                  interanual (-2,1%), atribuible a un episodio de helada tardia
                  en septiembre que afecto parcialmente los lotes de Venado
                  Tuerto.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 py-10 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Plant size={18} weight="bold" className="text-emerald-600" />
            <span className="text-sm font-semibold tracking-tight text-stone-700">
              Los Recentales
            </span>
            <span className="text-xs text-stone-400 ml-2">
              Sociedad familiar agropecuaria
            </span>
          </div>
          <p className="text-xs text-stone-400">
            Zona nucleo, Argentina — Datos correspondientes a la campana {CAMPANA}
          </p>
        </div>
      </footer>
    </main>
  );
}
