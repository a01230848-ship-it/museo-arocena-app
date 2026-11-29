import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

export const metadata = {
  title: 'Carta & Experiencias — Museo Arocena',
}

export default function CartaPage() {
  return (
    <>
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#121315]/85 backdrop-blur-xl pt-safe shadow-[0_1px_12px_rgba(0,0,0,0.45)]">
        <div className="h-16 px-5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex flex-col min-w-0">
              <span className="font-display text-lg text-primary tracking-wide leading-none truncate">Museo Arocena</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest leading-tight truncate font-body font-bold">Carta &amp; Arte</span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href="/reservacion"
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors relative"
              aria-label="Hacer reservación"
            >
              <span className="material-symbols-outlined text-primary text-[20px]">table_restaurant</span>
              <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-primary"></span>
            </Link>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(242,202,80,0.25)]">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex flex-col relative w-full pt-16 pb-24 bg-surface min-h-screen">
        <div className="flex flex-col w-full px-5 pb-12">

          {/* Banner: Pase Libre con consumo */}
          <section className="mt-4 mb-7">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-secondary-container via-surface-container-high to-surface-container p-4 shadow-[0_4px_24px_rgba(133,42,3,0.25)]">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 opacity-10 pointer-events-none text-primary">
                <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="46" stroke="currentColor" strokeWidth="2" />
                  <circle cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="3,3" strokeWidth="1" />
                  <path d="M50 15 L54 38 L78 38 L58 52 L66 75 L50 60 L34 75 L42 52 L22 38 L46 38 Z" fill="currentColor" />
                  <text fontFamily="serif" fontSize="7" letterSpacing="2" textAnchor="middle" x="50" y="90">AROCENA</text>
                </svg>
              </div>
              <div className="relative z-10 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0d0e10]/80 text-primary text-[10px] font-bold uppercase tracking-widest font-body">
                    <span className="material-symbols-outlined text-[13px]">confirmation_number</span>
                    Cortesía Exclusiva
                  </span>
                  <span className="text-[10px] text-secondary tracking-wider uppercase font-semibold font-body">Pase Libre</span>
                </div>
                <div className="mt-1">
                  <h2 className="font-display text-[22px] leading-7 text-on-surface font-normal">
                    Pase Libre a Salas de Exposición
                  </h2>
                  <p className="text-sm text-on-surface-variant mt-1 font-body">
                    Con tu consumo gastronómico, disfruta acceso sin costo a todas las galerías virreinales y contemporáneas del museo.
                  </p>
                </div>
                <div className="mt-2 pt-2 flex items-center justify-between text-on-surface-variant border-t border-outline-variant/30">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                    <span className="text-[12px] text-on-surface font-semibold font-body">Canjea en Taquilla al finalizar tu velada</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Art & Dine Night Section */}
          <section className="mb-12">
            <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-7 shadow-[0_8px_32px_-4px_rgba(212,175,55,0.12)]">
              <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-primary/10 blur-3xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col">
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] uppercase tracking-wider font-semibold font-body">
                    Experiencia de Noche
                  </span>
                  <span className="flex items-center gap-1 text-primary text-[12px] font-body">
                    <span className="material-symbols-outlined text-[16px]">stars</span>
                    VIP Tour Nocturno
                  </span>
                </div>
                <h3 className="font-display text-[28px] leading-9 text-on-surface font-normal">
                  Art &amp; Dine Night: <span className="italic text-primary">Sensaciones Virreinales</span>
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 font-body">
                  Un viaje gastronómico curado de 5 tiempos acompañado de un recorrido privado crepuscular por las salas barrocas de la Colección Arocena, guiado por nuestro curador residente y el chef ejecutivo.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-1">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                    <span className="material-symbols-outlined text-primary text-[20px]">calendar_today</span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase text-on-surface-variant tracking-wider font-body font-bold">Horario</span>
                      <span className="text-[12px] text-on-surface truncate font-body">Vie. &amp; Sáb. | 20:00 h</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                    <span className="material-symbols-outlined text-secondary text-[20px]">group</span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase text-on-surface-variant tracking-wider font-body font-bold">Capacidad</span>
                      <span className="text-[12px] text-on-surface truncate font-body">Cupo: 16 plazas</span>
                    </div>
                  </div>
                </div>
                <div className="mt-7 flex flex-col gap-1">
                  <Link
                    href="/reservacion"
                    className="w-full h-13 py-3 px-4 rounded-lg bg-primary text-on-primary text-[12px] uppercase tracking-wider font-bold shadow-[0_4px_16px_rgba(242,202,80,0.3)] hover:bg-primary-fixed-dim transition-all flex items-center justify-between font-body"
                  >
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">event_seat</span>
                      Reservar mi lugar
                    </span>
                    <span className="font-display text-lg italic font-normal">$3,800 MXN</span>
                  </Link>
                  <p className="text-center text-[11px] text-on-surface-variant font-body">por persona · incluye maridaje curado</p>
                </div>
              </div>
            </div>
          </section>

          {/* Carta: Entradas */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-outline-variant/40"></div>
              <span className="font-display text-sm text-primary uppercase tracking-widest italic">Entradas &amp; Tapas</span>
              <div className="h-px flex-1 bg-outline-variant/40"></div>
            </div>
            <div className="space-y-3">
              {[
                { nombre: 'Canelón de Huitlacoche con Trufa Negra', desc: 'Pasta fresca rellena de maíz azul y huitlacoche, salsa de trufa negra y queso de cabra curado en bodega.', precio: '$385' },
                { nombre: 'Tártara de Atún Rojo con Aguacate Criollo', desc: 'Atún de aleta azul marinado en salsa de soya y jengibre, aguacate criollo de Uruapan, chips de camote morado.', precio: '$420' },
                { nombre: 'Sopa de Flor de Calabaza con Epazote', desc: 'Crema de flor de calabaza del mercado de San Juan, aceite de epazote fresco, pan de granos artesanal.', precio: '$245' },
              ].map((platillo) => (
                <div key={platillo.nombre} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-surface-container">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-[15px] text-on-surface font-normal">{platillo.nombre}</h4>
                    <p className="text-[13px] text-on-surface-variant mt-0.5 font-body">{platillo.desc}</p>
                  </div>
                  <span className="text-primary font-semibold text-sm flex-shrink-0 font-body">{platillo.precio}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Carta: Platos Fuertes */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-outline-variant/40"></div>
              <span className="font-display text-sm text-primary uppercase tracking-widest italic">Platos Fuertes</span>
              <div className="h-px flex-1 bg-outline-variant/40"></div>
            </div>
            <div className="space-y-3">
              {[
                { nombre: 'Pato en Mole Negro Oaxaqueño', desc: 'Pato de granja al pastor, mole negro con 32 ingredientes ancestrales, arroz rojo y frijoles negros de barro.', precio: '$680' },
                { nombre: 'Filete de Res Angus en Salsa de Chile Ancho', desc: 'Corte prime de 200g de res Angus, salsa de chile ancho, puré de camote asado y esquites de elote azul.', precio: '$820' },
                { nombre: 'Robalo a la Veracruzana', desc: 'Filete de robalo del Golfo, salsa veracruzana con alcaparras, aceitunas y jitomate asado, verduras del día.', precio: '$590' },
              ].map((platillo) => (
                <div key={platillo.nombre} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-surface-container">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-[15px] text-on-surface font-normal">{platillo.nombre}</h4>
                    <p className="text-[13px] text-on-surface-variant mt-0.5 font-body">{platillo.desc}</p>
                  </div>
                  <span className="text-primary font-semibold text-sm flex-shrink-0 font-body">{platillo.precio}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Carta: Postres */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-outline-variant/40"></div>
              <span className="font-display text-sm text-primary uppercase tracking-widest italic">Postres Escultóricos</span>
              <div className="h-px flex-1 bg-outline-variant/40"></div>
            </div>
            <div className="space-y-3">
              {[
                { nombre: 'Nieves de Mezcal con Flor de Jamaica', desc: 'Helado artesanal de mezcal reposado, coulis de flor de jamaica, crocante de amaranto y chocolate Oaxaqueño.', precio: '$195' },
                { nombre: 'Churros Rellenos de Cajeta con Espuma de Tequila', desc: 'Churros de masa artesanal, cajeta de leche de cabra de Celaya, espuma de tequila blanco con vainilla de Papantla.', precio: '$220' },
              ].map((platillo) => (
                <div key={platillo.nombre} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-surface-container">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-[15px] text-on-surface font-normal">{platillo.nombre}</h4>
                    <p className="text-[13px] text-on-surface-variant mt-0.5 font-body">{platillo.desc}</p>
                  </div>
                  <span className="text-primary font-semibold text-sm flex-shrink-0 font-body">{platillo.precio}</span>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Final */}
          <section>
            <div className="p-4 rounded-xl bg-gradient-to-br from-surface-container-low to-surface-container flex flex-col items-center text-center gap-3 border border-outline-variant/20">
              <span className="material-symbols-outlined text-primary text-[32px]">restaurant</span>
              <h3 className="font-display text-xl text-on-surface font-normal italic">¿Listo para vivir la experiencia?</h3>
              <p className="text-sm text-on-surface-variant font-body">Reserva tu mesa o lugar en la velada Art &amp; Dine Night y vive una noche única en el corazón del Museo Arocena.</p>
              <Link
                href="/reservacion"
                className="mt-1 w-full py-3 px-4 rounded-xl bg-primary text-on-primary text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(242,202,80,0.35)] hover:bg-primary-fixed-dim transition-all font-body"
              >
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                Hacer mi Reservación
              </Link>
            </div>
          </section>

        </div>
      </main>

      <BottomNav active="carta" />
    </>
  )
}
