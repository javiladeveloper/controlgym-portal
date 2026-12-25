import { useEffect, useState } from 'react'
import { FitCoreLogo, WhatsAppIcon } from '../components/icons.jsx'
import { ROOT_DOMAIN } from '../lib/tenant.js'
import { LEADIA_VISIBLE } from '../lib/features.js'
import { PLANES_GYM, planPorSlug } from '../config/planesComerciales.js'

// Landing de la PLATAFORMA (fitcorecenter.com): dark premium.
// Tokens: bg #141B2E · surface #1F293D · primary #FF6B35 · muted #8E9AA8 · radius 8px
// En producción el panel vive en app.fitcorecenter.com; en dev (localhost) nos
// quedamos en el mismo origen para no saltar a producción al hacer clic.
const IS_DEV_HOST = ['localhost', '127.0.0.1'].includes(window.location.hostname)
const APP_URL = IS_DEV_HOST ? '' : `https://app.${ROOT_DOMAIN}`
// Contacto oficial de la plataforma
const WA_NUM = '+51 986 110 558'
const WA_LINK = 'https://wa.me/51986110558?text=' + encodeURIComponent('Hola, quiero información sobre FitCore para mi gimnasio')
const MAIL_HOLA = `hola@${ROOT_DOMAIN}`
const MAIL_SOPORTE = `soporte@${ROOT_DOMAIN}`
const C = {
  bg: '#141B2E', surface: '#1F293D', primary: '#FF6B35',
  muted: '#8E9AA8', border: '1px solid rgba(255,255,255,0.08)',
}

// ── Mockup del panel en código (nítido, sin imágenes) ───────────────────────
// Check-ins que van "llegando" en el mockup del hero: refuerzan el badge EN VIVO.
const CHECKINS_MOCK = [
  ['CM', 'Carlos Mendoza', 'Huella verificada'],
  ['LR', 'Lucía Ramos', 'Check-in recepción'],
  ['JT', 'Jorge Tapia', 'Carnet QR'],
  ['MV', 'María Vega', 'Huella verificada'],
  ['DS', 'Diego Salas', 'Check-in recepción'],
]

function DashboardMockup() {
  const barras = [28, 42, 35, 24, 18, 30, 55, 88, 72, 40]
  // Los check-ins entran de a uno, en loop, como si llegaran en tiempo real.
  // Mantenemos una ventana de los 2 más recientes.
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIdx((i) => (i + 1) % CHECKINS_MOCK.length), 2600)
    return () => clearInterval(t)
  }, [])
  const visibles = [CHECKINS_MOCK[idx], CHECKINS_MOCK[(idx + 1) % CHECKINS_MOCK.length]]
  const hora = (n) => { const m = 5 - n; return `6:${m < 10 ? '0' + m : m} pm` }

  return (
    <div className="dm-card w-full max-w-[520px] overflow-hidden"
      style={{ background: C.surface, border: C.border, borderRadius: 14, boxShadow: '0 40px 100px rgba(0,0,0,0.5), 0 20px 60px rgba(255,107,53,0.12)' }}>
      <style>{`
        @keyframes dmBarGrow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        @keyframes dmLivePulse { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
        @keyframes dmCheckIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
        .dm-bar { transform-origin: bottom; animation: dmBarGrow .7s cubic-bezier(.34,1.56,.64,1) backwards; }
        .dm-live-dot { animation: dmLivePulse 1.4s ease-in-out infinite; }
        .dm-checkin { animation: dmCheckIn .5s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .dm-bar { animation: none; }
          .dm-live-dot { animation: none; }
          .dm-checkin { animation: none; }
        }
      `}</style>
      {/* barra de ventana */}
      <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: C.border }}>
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full" style={{ background: C.primary }} />
        <span className="ml-2 text-[11px] font-bold" style={{ color: C.muted }}>FitCore · Panel</span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white" style={{ background: C.primary }}>
          <span className="dm-live-dot h-1.5 w-1.5 rounded-full bg-white" /> En vivo
        </span>
      </div>
      <div className="p-4">
        {/* métricas */}
        <div className="grid grid-cols-3 gap-2.5">
          {[['Socios activos', '312', '+18 este mes'], ['Ingresos del mes', 'S/ 24,830', '+9%'], ['Hora pico', '7:00 pm', '34 en sede']].map(([l, v, d]) => (
            <div key={l} className="rounded-lg p-3" style={{ border: C.border }}>
              <div className="text-[9px] font-extrabold uppercase tracking-wider" style={{ color: C.muted }}>{l}</div>
              <div className="mt-1 text-[17px] font-extrabold text-white">{v}</div>
              <div className="text-[9.5px] font-bold" style={{ color: C.primary }}>{d}</div>
            </div>
          ))}
        </div>
        {/* gráfico — las barras crecen al cargar, escalonadas */}
        <div className="mt-3 rounded-lg p-3" style={{ border: C.border }}>
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-extrabold text-white">Asistencia de hoy</span>
            <span className="text-[9px] font-bold" style={{ color: C.muted }}>6am — 9pm</span>
          </div>
          <div className="mt-2.5 flex h-[64px] items-end gap-1.5">
            {barras.map((h, i) => (
              <div key={i} className="dm-bar flex-1 rounded-t"
                style={{ height: `${h}%`, background: h > 60 ? C.primary : 'rgba(255,107,53,0.35)', animationDelay: `${0.15 + i * 0.06}s` }} />
            ))}
          </div>
        </div>
        {/* check-ins — entran de a uno, en loop, como en vivo */}
        <div className="mt-3 rounded-lg p-3" style={{ border: C.border }}>
          {visibles.map(([ini, n, d], pos) => (
            <div key={`${ini}-${idx}`} className={`flex items-center gap-2.5 py-1.5 ${pos === 0 ? 'dm-checkin' : ''}`}>
              <span className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-extrabold" style={{ background: 'rgba(255,107,53,0.25)', color: C.primary }}>{ini}</span>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-white">{n}</div>
                <div className="text-[9px] font-semibold" style={{ color: C.muted }}>{d} · {hora(pos)}</div>
              </div>
              <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: '#3FCB9C' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Mockup de la página web de un gym (navegador con landing en miniatura) ──
function GymPageMockup() {
  return (
    <div className="w-full max-w-[460px] overflow-hidden"
      style={{ background: C.surface, border: C.border, borderRadius: 14, boxShadow: '0 40px 100px rgba(0,0,0,0.5)' }}>
      {/* barra del navegador */}
      <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: C.border }}>
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-2 rounded-md px-3 py-1 text-[10px] font-bold" style={{ background: 'rgba(255,255,255,0.06)', color: C.muted }}>
          🔒 powergym.{ROOT_DOMAIN}
        </span>
      </div>
      {/* landing del gym en miniatura */}
      <div className="bg-white">
        <div className="flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded" style={{ background: '#D32F2F' }} />
            <span className="text-[9px] font-extrabold text-slate-900">POWERGYM</span>
          </div>
          <span className="rounded-full px-2.5 py-1 text-[8px] font-extrabold text-white" style={{ background: '#D32F2F' }}>INSCRÍBETE</span>
        </div>
        <div className="relative flex h-[110px] flex-col items-center justify-center px-6 text-center" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #3a0d0d 100%)' }}>
          <div className="text-[13px] font-extrabold tracking-tight text-white">ENTRENA SIN EXCUSAS</div>
          <div className="mt-1 text-[8px] font-semibold text-white/70">3 sedes en Lima · Desde S/ 79 al mes</div>
          <span className="mt-2 rounded-full px-3 py-1 text-[8px] font-extrabold text-white" style={{ background: '#D32F2F' }}>Empieza hoy →</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {[['Mensual', 'S/ 79'], ['Trimestral', 'S/ 210'], ['Anual', 'S/ 750']].map(([n, p]) => (
            <div key={n} className="rounded-lg border border-slate-200 p-2 text-center">
              <div className="text-[7.5px] font-extrabold text-slate-500">{n}</div>
              <div className="text-[11px] font-extrabold text-slate-900">{p}</div>
              <div className="mx-auto mt-1.5 h-[10px] w-12 rounded-full" style={{ background: '#D32F2F' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Botones de descarga de la app (Play Store / App Store) ─────────────────
// Los logos van en SVG INLINE, no como imagen: el CSP del sitio bloquea recursos
// externos, así que los badges oficiales servidos desde Google/Apple no cargarían.
// Se respeta la forma de cada marca (triángulo de Play a 4 colores, manzana) para
// que se reconozcan al instante, dentro de un botón con el estilo del landing.
const TIENDAS = [
  {
    id: 'android',
    url: 'https://play.google.com/store/apps/details?id=pe.fitcore.app',
    arriba: 'Disponible en',
    tienda: 'Google Play',
    logo: (
      // Triángulo de Play: cuatro caras, cada una su color de marca.
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M3.6 1.8a1.2 1.2 0 0 0-.4.9v18.6c0 .36.15.68.4.9l10-10.2-10-10.2Z" fill="#00D4FF" />
        <path d="M17.1 8.4 13.6 12l3.5 3.6 4-2.3c.9-.5.9-1.8 0-2.3l-4-2.6Z" fill="#FFCE00" />
        <path d="M3.6 1.8 13.6 12l3.5-3.6L5.4 1.6c-.6-.36-1.3-.3-1.8.2Z" fill="#00F076" />
        <path d="M3.6 22.2c.5.5 1.2.56 1.8.2l11.7-6.8L13.6 12 3.6 22.2Z" fill="#FF3A44" />
      </svg>
    ),
  },
  {
    id: 'ios',
    // ID numérico real de la ficha (App Store no resuelve fichas por nombre:
    // `/app/fitcore` devolvía 404 y el botón no llevaba a ninguna parte).
    url: 'https://apps.apple.com/pe/app/fitcore-gym/id6788892159',
    arriba: 'Descárgala en el',
    tienda: 'App Store',
    logo: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true">
        <path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.15-2.8.85-3.5.85-.7 0-1.85-.83-3.05-.8-1.55.02-3 .9-3.8 2.3-1.63 2.82-.42 7 1.16 9.3.77 1.12 1.7 2.38 2.9 2.34 1.17-.05 1.6-.75 3.02-.75 1.4 0 1.8.75 3.03.73 1.25-.02 2.05-1.14 2.8-2.27.89-1.3 1.25-2.56 1.27-2.62-.03-.01-2.43-.93-2.46-3.7ZM14.1 5.9c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.6-2.67 1.37-.58.68-1.09 1.77-.95 2.8 1.02.08 2.05-.51 2.68-1.27Z" />
      </svg>
    ),
  },
]

function BotonesTienda({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {TIENDAS.map((t) => (
        <a
          key={t.id}
          href={t.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 rounded-xl px-4 py-2.5 transition-transform hover:-translate-y-0.5"
          style={{ background: '#000', border: '1px solid rgba(255,255,255,0.22)' }}
        >
          {t.logo}
          <span className="flex flex-col leading-none text-left">
            <span className="text-[9px] font-medium tracking-wide text-white/70">{t.arriba}</span>
            <span className="mt-0.5 text-[15px] font-semibold text-white">{t.tienda}</span>
          </span>
        </a>
      ))}
    </div>
  )
}

// ── Mockup de la app del socio: rutina con ejercicio animado (guía visual) ──
// El "GIF" es una figura que hace sentadilla en loop, dibujada en CSS puro
// (coherente con los otros mockups en código; sin imágenes externas por el CSP).
function EjercicioMockup() {
  return (
    <div className="w-full max-w-[300px] overflow-hidden"
      style={{ background: C.surface, border: C.border, borderRadius: 26, boxShadow: '0 40px 100px rgba(0,0,0,0.5), 0 20px 60px rgba(255,107,53,0.12)' }}>
      <style>{`
        @keyframes sq-fig { 0%,100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(14px) scaleY(.82); } }
        @keyframes sq-thigh { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-38deg); } }
        @keyframes sq-shin { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(46deg); } }
        .em-fig { animation: sq-fig 2.2s ease-in-out infinite; transform-origin: bottom center; }
        .em-thigh { animation: sq-thigh 2.2s ease-in-out infinite; transform-origin: top center; }
        .em-shin { animation: sq-shin 2.2s ease-in-out infinite; transform-origin: top center; }
        @media (prefers-reduced-motion: reduce) { .em-fig,.em-thigh,.em-shin { animation: none; } }
      `}</style>
      {/* barra de estado del teléfono */}
      <div className="flex items-center justify-between px-5 py-2.5 text-[9px] font-bold" style={{ color: C.muted }}>
        <span>9:41</span><span className="flex gap-1 opacity-70">●●● ▮</span>
      </div>
      {/* "GIF" del ejercicio: silueta que hace sentadilla en loop (SVG animado) */}
      <div className="relative mx-4 mt-1 flex h-[168px] items-end justify-center overflow-hidden rounded-2xl"
        style={{ background: 'radial-gradient(circle at 50% 35%, rgba(255,107,53,0.16), rgba(0,0,0,0.28))' }}>
        <span className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-white" style={{ background: C.primary }}>▶ Guía animada</span>
        {/* piso */}
        <div className="absolute bottom-5 h-px w-40" style={{ background: 'rgba(255,255,255,0.14)' }} />
        {/* atleta: cuerpo que sube y baja (sentadilla) — figura sólida y legible */}
        <svg width="120" height="150" viewBox="0 0 120 150" className="mb-4">
          <g className="em-fig">
            {/* barra sobre los hombros con discos */}
            <rect x="30" y="34" width="60" height="5" rx="2.5" fill={C.primary} />
            <rect x="26" y="28" width="7" height="17" rx="2" fill="#fff" opacity="0.65" />
            <rect x="87" y="28" width="7" height="17" rx="2" fill="#fff" opacity="0.65" />
            {/* cabeza */}
            <circle cx="60" cy="24" r="8.5" fill="#fff" opacity="0.95" />
            {/* torso */}
            <rect x="54" y="33" width="12" height="30" rx="6" fill="#fff" opacity="0.92" />
            {/* muslos (horizontales en el punto bajo) */}
            <rect x="49" y="60" width="13" height="24" rx="6.5" fill="#fff" opacity="0.8" />
            <rect x="58" y="60" width="13" height="24" rx="6.5" fill="#fff" opacity="0.8" />
            {/* pantorrillas */}
            <rect x="49" y="82" width="10" height="26" rx="5" fill="#fff" opacity="0.7" />
            <rect x="61" y="82" width="10" height="26" rx="5" fill="#fff" opacity="0.7" />
          </g>
        </svg>
      </div>
      {/* datos del ejercicio */}
      <div className="px-5 pb-5 pt-4">
        <div className="text-[15px] font-extrabold text-white">Sentadilla con barra</div>
        <div className="mt-0.5 flex flex-wrap gap-1.5">
          <span className="rounded-full px-2 py-0.5 text-[9px] font-extrabold" style={{ background: 'rgba(255,107,53,0.18)', color: C.primary }}>Cuádriceps</span>
          <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: 'rgba(255,255,255,0.06)', color: C.muted }}>Glúteos</span>
          <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: 'rgba(255,255,255,0.06)', color: C.muted }}>Barra</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[['Series', '4'], ['Reps', '8-12'], ['Descanso', '90s']].map(([l, v]) => (
            <div key={l} className="rounded-lg py-2 text-center" style={{ border: C.border }}>
              <div className="text-[8px] font-extrabold uppercase tracking-wide" style={{ color: C.muted }}>{l}</div>
              <div className="text-[13px] font-extrabold text-white">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg px-3 py-2 text-[10px] font-semibold leading-snug" style={{ background: 'rgba(255,255,255,0.04)', color: C.muted }}>
          Pies al ancho de hombros, espalda recta. Baja hasta que los muslos queden paralelos al piso.
        </div>
      </div>
    </div>
  )
}

const SEGMENTOS = ['🏋️ Gimnasios fitness', '🧘 Yoga y pilates', '💃 Academias de baile', '🥋 Artes marciales', '👦 Academias para niños', '🔥 Entrenamiento funcional']

const ANTES_DESPUES = [
  ['Cuaderno de asistencias en recepción', 'Check-in en un clic, listo para torniquete y huella'],
  ['"¿Quién no ha pagado?" buscando en Excel', 'Vencimientos y cobros a la vista, renovación en segundos'],
  ['Interesados que se pierden en el WhatsApp', 'CRM con cada prospecto y desde qué red social llegó'],
  ['Sin página web o pagando una carísima', 'Tu web con tu marca, gratis, lista en minutos'],
]

const FAQS = [
  ['¿Necesito instalar algo o comprar equipos?', 'No. FitCore funciona desde el navegador de tu compu, tablet o celular. Los torniquetes y lectores de huella son opcionales y se integran cuando los necesites.'],
  ['¿Cómo funciona la página web de mi gimnasio?', 'Al registrarte eliges tu dirección (tugym.' + ROOT_DOMAIN + ') y tu página se genera sola con tus planes, horario, fotos y colores. Eliges entre 8 diseños y todo lo editas desde el panel, sin programadores.'],
  ['¿Cómo cobro a mis socios?', 'Como siempre lo has hecho: Yape, Plin, efectivo o tarjeta. FitCore registra cada cobro, aplica promociones automáticamente y te cuadra la caja. No nos llevamos comisión de tus membresías.'],
  ['¿Sirve si solo doy clases (yoga, baile, box, dojo)?', 'Sí, con plan propio: Academia a S/49/mes con un panel a tu medida — clases, alumnos, reservas y tu página web, sin módulos que no usas.'],
  ['Soy personal trainer, ¿me sirve?', 'Sí — es nuestro plan más accesible (S/29/mes): tus clientes, tus paquetes de sesiones, tus cobros y tu página personal (tunombre.fitcorecenter.com) para captar desde tus redes. Y en la app apareces en las búsquedas de tu zona sin costo extra.'],
  ['¿Qué incluye la app para socios y cuánto cuesta?', 'Tus alumnos reservan clases, ven su rutina, su dieta y el estado de su membresía desde su celular. En los planes de gimnasio (Estudio, Crecimiento y Pro) va INCLUIDA, sin costo extra y para todos tus socios. En Trainer, Academia y Niños es un adicional fijo por negocio (no por socio). Ya está disponible en Google Play y App Store.'],
  ['¿Qué pasa cuando termina mi mes de prueba?', 'Eliges el plan que te acomode y sigues donde quedaste. Tus datos nunca se borran ni se bloquean de un día para otro.'],
  ['¿Puedo cambiar de plan o cancelar?', 'Cuando quieras, sin permanencia ni penalidades. Subes o bajas de plan según crece tu gimnasio.'],
]

const VALORES = [
  { icon: '🚪', t: 'Check-ins sin fricción', d: 'Acceso validado al segundo en recepción — y listo para torniquetes con huella. Cero colas, cero cuadernos.' },
  { icon: '📈', t: 'Capta y retén con datos', d: 'Cada interesado de tus redes cae a tu CRM con su origen. Sabes qué red te trae clientes y a quién renovar antes de que se vaya.' },
  { icon: '💳', t: 'Cobros que cuadran solos', d: 'Yape, Plin, efectivo o tarjeta. Promociones que descuentan solas y una caja que siempre cuadra con Finanzas.' },
]

const FEATURES = [
  ['🌐', 'Página web con tu marca', 'tugym.fitcorecenter.com lista en minutos, con tus colores, fotos y planes.'],
  ['📧', 'Avisos automáticos', 'Email al instante con cada nuevo interesado para cerrarlo en minutos.'],
  ['🏋️', 'Clases y servicios', 'Horario semanal, cupos y acceso por plan. Yoga, baile, funcional, lo que tengas.'],
  ['📦', 'Kardex e inventario', 'Stock y ventas de productos conectados a tu caja.'],
  ['🎨', 'Personalización total', '8 diseños de página, colores, tipografías. Tu marca, no la nuestra.'],
  ['📊', 'Reportes en Excel', 'Asistencia, ingresos, por vencer, inventario y prospectos con un clic.'],
]

const PASOS = [
  ['1', 'Regístrate gratis', 'Nombre de tu gym, tu dirección web y el tipo de gimnasio. Un minuto.'],
  ['2', 'Personaliza', 'Logo, colores y fotos. Tus planes y horario ya vienen pre-armados.'],
  ['3', 'Comparte y crece', 'Tu página en WhatsApp e Instagram. Los interesados caen a tu CRM.'],
]

// Carrusel de módulos: un slide por funcionalidad, con un mini-mockup visual.
// Auto-avanza y el visitante puede navegar (flechas, puntos, swipe).
const SLIDES = [
  {
    icon: '👥', clave: 'Gestión de clientes', titulo: 'Todos tus socios en un solo lugar',
    desc: 'Ficha completa por socio: datos, DNI verificado, membresía, asistencia y evolución. Búscalo por nombre o DNI en segundos.',
    puntos: ['Alta con DNI verificado', 'Historial de asistencia', 'Constancia de 8 semanas', 'Cumpleaños del mes'],
    mock: 'clientes',
  },
  {
    icon: '💳', clave: 'Membresías y cobros', titulo: 'Que no se te escape ningún vencimiento',
    desc: 'Cobros pendientes a la vista, renovación en un clic, pagos en partes, congelamientos y el moroso en rojo.',
    puntos: ['Vencidos y por vencer al frente', 'Cobra y renueva en 1 clic', 'Pagos en partes con saldo', 'Recordatorio por WhatsApp'],
    mock: 'membresias',
  },
  {
    icon: '👔', clave: 'Gestión de personal', titulo: 'Tu equipo, turnos y planilla',
    desc: 'Colaboradores con sueldo o pago por clase, turnos, asistencia del staff y planilla del mes en lote. Y premia al más eficiente.',
    puntos: ['Sueldo o pago por clase', 'Turnos y asistencia del staff', 'Planilla del mes en lote', 'Ranking de desempeño'],
    mock: 'personal',
  },
  {
    icon: '📋', clave: 'Rutinas y nutrición', titulo: 'Planes que el socio ve en su celular',
    desc: 'El entrenador arma la rutina y el nutricionista la dieta con detalle, banco de ejercicios con video, y se envían a la app del socio.',
    puntos: ['Rutina por día con series y carga', 'Dieta con suplementos del gym', 'Banco de ejercicios con video', 'Se envía a la app del socio'],
    mock: 'rutinas',
  },
  {
    icon: '📦', clave: 'Kardex e inventario', titulo: 'Stock y ventas conectados a tu caja',
    desc: 'Controla productos y suplementos, registra ventas y compras, y todo se refleja solo en tus finanzas.',
    puntos: ['Stock por sede', 'Ventas y compras', 'Suplementos para recomendar', 'Conectado a la caja'],
    mock: 'kardex',
  },
  {
    icon: '📊', clave: 'Finanzas', titulo: 'Sabes exactamente cuánto entra y sale',
    desc: 'Caja del día, ingresos por membresías y kardex, gastos y planilla, con filtros y reporte de deudores.',
    puntos: ['Caja del día con cuadre', 'Ingresos vs gastos', 'Reporte de deudores', 'Todo exportable a Excel'],
    mock: 'finanzas',
  },
  {
    icon: '🌐', clave: 'Tu propia página web', titulo: 'Tu web con tu marca, no la nuestra',
    desc: 'tugym.fitcorecenter.com con tus colores, fotos, planes y ubicación. Los interesados caen directo a tu CRM.',
    puntos: ['Dirección web propia', 'Tus colores y fotos', 'Planes y horario', 'Interesados directo al CRM'],
    mock: 'web',
  },
  {
    icon: '📱', clave: 'La App para tus socios', titulo: 'Tu gimnasio en el bolsillo del socio',
    desc: 'Carnet QR, su rutina y dieta con video, reserva de clases, saldo y avisos. Con tu marca, en Android y iOS.',
    puntos: ['Carnet QR para el ingreso', 'Rutina y dieta con video', 'Reserva de clases', 'Con la marca de tu gym'],
    mock: 'app',
  },
]

// Precio POR SEDE: cada sede del gimnasio paga su plan. Un gym con 3 sedes paga
// 3× el plan. La calculadora de abajo hace el total. Los planes se diferencian
// por FEATURES (qué tan completo es el gym), no por número de sedes.
//
// Los planes de gym traen la app del socio INCLUIDA: precio único. Aquí vive el
// contenido de marketing; el precio sale de planesComerciales.js (espejo de
// precio_plan() en la BD), nunca duplicado a mano.
const CONTENIDO_PLANES = {
  estudio: {
    foto: '/landing/paso2.jpg',
    para: 'Yoga, pilates, baile y gimnasios pequeños',
    features: [
      'App para tus socios (iOS y Android)',
      'Socios, membresías y cobros',
      'Control de asistencia con QR',
      'Clases y reservas con cupo',
      'Página web propia con tu marca',
      'Tienda de productos en la app',
      'Reportes del día y caja diaria',
      'Hasta 2 usuarios del panel',
    ],
    no: ['CRM y captación desde redes', 'Rutinas y catálogo de ejercicios', 'Kardex, finanzas y máquinas'],
  },
  crecimiento: {
    foto: '/landing/hero.jpg',
    para: 'El gimnasio que quiere captar y crecer',
    features: [
      'Todo lo de Estudio, sin límite de usuarios',
      'Biblioteca de +1,300 ejercicios con video',
      'Rutinas automáticas según el objetivo del socio',
      'Dietas y kardex de progreso del socio',
      'CRM con captación por red (IG, Facebook, TikTok)',
      'Croquis del gym con sus máquinas por piso',
      'Inventario y control de equipos',
      'Finanzas, promociones al cobro y reportes en Excel',
      'Página web con 8 diseños y personalización total',
    ],
    no: ['Control de acceso físico (torniquetes/huella)', 'Cámaras en vivo y KPIs avanzados'],
  },
  pro: {
    foto: '/landing/devices.jpg',
    para: 'Cadenas y gestión avanzada con KPIs',
    features: [
      'Todo lo de Crecimiento',
      'Torniquetes, huella y cámaras en vivo',
      'Aforo por sede en tiempo real con alertas',
      'Verificación por foto en el check-in',
      'KPIs de ventas, cancelación y proyección de ingresos',
      'Metas diarias y ranking de vendedores',
      'Agenda con alertas de leads sin atender',
      'Reactivación automática de ex socios',
      'Cumpleaños y campañas automáticas',
      'Sedes ilimitadas en una cuenta',
      'Soporte prioritario por WhatsApp',
    ],
    no: [],
  },
}

const PLANES = PLANES_GYM.map((p) => ({
  ...CONTENIDO_PLANES[p.slug],
  slug: p.slug,
  nombre: p.nombre,
  precio: p.precio,
  popular: !!p.popular,
}))

// Slide visual: si existe la CAPTURA REAL del módulo en
// /landing/capturas/<tipo>.jpg la muestra (basta con subir el archivo — sin
// tocar código); si no, cae a un mini-mockup dibujado como respaldo.
function SlideMock({ tipo }) {
  const [sinFoto, setSinFoto] = useState(false)
  // La app es captura VERTICAL de celular → marco de teléfono más angosto;
  // los módulos del panel son capturas horizontales anchas.
  const esApp = tipo === 'app'
  if (!sinFoto) {
    if (esApp) {
      return (
        <div className="mx-auto w-[230px] overflow-hidden rounded-[26px] p-1.5" style={{ background: '#0C1220', border: '6px solid #263149', boxShadow: '0 30px 70px rgba(0,0,0,0.5)' }}>
          <img src="/landing/capturas/app.jpg" alt="La app FitCore del socio"
            onError={() => setSinFoto(true)} loading="lazy" className="w-full rounded-[20px]" />
        </div>
      )
    }
    return (
      <img src={`/landing/capturas/${tipo}.jpg`} alt={`Vista de ${tipo} en FitCore`}
        onError={() => setSinFoto(true)} loading="lazy"
        className="w-full max-w-[480px] rounded-xl"
        style={{ border: C.border, boxShadow: '0 30px 70px rgba(0,0,0,0.45)' }} />
    )
  }
  return <SlideMockDibujo tipo={tipo} />
}

// Respaldo dibujado (mientras no haya captura real subida). Cada módulo tiene
// su propio diseño reconocible — nada de listas genéricas repetidas.
function SlideMockDibujo({ tipo }) {
  const Caja = ({ children, className = '' }) => (
    <div className={`w-full max-w-[440px] rounded-xl p-4 ${className}`} style={{ background: C.surface, border: C.border }}>{children}</div>
  )
  const chip = (txt, on) => (
    <span className="rounded-full px-2 py-0.5 text-[8px] font-extrabold"
      style={on ? { background: 'rgba(255,107,53,0.15)', color: C.primary } : { background: 'rgba(255,255,255,0.06)', color: C.muted }}>{txt}</span>
  )

  // ── CLIENTES: ficha de socio con avatar, datos y mini-evolución ───────────
  if (tipo === 'clientes') {
    return (
      <Caja>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full text-[13px] font-extrabold text-white" style={{ background: 'rgba(255,107,53,0.25)', color: C.primary }}>CM</span>
          <div className="flex-1">
            <div className="text-[13px] font-extrabold text-white">Carlos Mendoza</div>
            <div className="text-[9.5px] font-semibold" style={{ color: C.muted }}>DNI 44·· · N.º 0031 · ✓ verificado</div>
          </div>
          {chip('Activo', true)}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[['Asistencias', '18'], ['IMC', '23.4'], ['Antigüedad', '8 m']].map(([l, v]) => (
            <div key={l} className="rounded-lg p-2" style={{ border: C.border }}>
              <div className="text-[7.5px] font-extrabold uppercase" style={{ color: C.muted }}>{l}</div>
              <div className="mt-0.5 text-[13px] font-extrabold text-white">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-end gap-1" style={{ height: 34 }}>
          {[30, 55, 45, 70, 60, 85, 75, 90].map((h, i) => <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: 'rgba(255,107,53,0.5)' }} />)}
        </div>
      </Caja>
    )
  }

  // ── MEMBRESÍAS: lista de cobros con estados (rojo vencido, ámbar por vencer) ─
  if (tipo === 'membresias') {
    const rows = [
      ['Lucía Ramos', 'Premium · vence en 2 días', 'por vencer'],
      ['Diego Soto', 'Vencida hace 3 días · debe S/60', 'vencido'],
      ['Ana Torres', 'Mensual · al día', 'ok'],
    ]
    return (
      <Caja>
        <div className="mb-2.5 text-[10px] font-extrabold uppercase tracking-wide" style={{ color: C.muted }}>Cobros pendientes</div>
        <div className="space-y-2">
          {rows.map(([n, d, st]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
              style={{ background: st === 'vencido' ? 'rgba(226,75,74,0.12)' : 'rgba(255,255,255,0.04)', border: C.border }}>
              <div className="flex-1">
                <div className="text-[11px] font-extrabold text-white">{n}</div>
                <div className="text-[9px] font-semibold" style={{ color: st === 'vencido' ? '#E88' : C.muted }}>{d}</div>
              </div>
              <span className="rounded-md px-2 py-1 text-[8.5px] font-extrabold text-white"
                style={{ background: st === 'ok' ? 'rgba(255,255,255,0.08)' : C.primary }}>{st === 'ok' ? '✓' : 'Cobrar'}</span>
            </div>
          ))}
        </div>
      </Caja>
    )
  }

  // ── PERSONAL: equipo con roles, turno y ranking de desempeño ──────────────
  if (tipo === 'personal') {
    const staff = [['LP', 'Lucía Paredes', 'Entrenadora · presente', '🥇'], ['DR', 'Diego Ramos', 'Entrenador · turno tarde', '🥈'], ['AS', 'Andrés Soto', 'Nutricionista', '🥉']]
    return (
      <Caja>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-wide" style={{ color: C.muted }}>🏅 Desempeño del equipo</span>
        </div>
        <div className="space-y-2">
          {staff.map(([ini, n, r, m]) => (
            <div key={ini} className="flex items-center gap-2.5">
              <span className="w-4 text-center text-[12px]">{m}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full text-[9px] font-extrabold" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>{ini}</span>
              <div className="flex-1">
                <div className="text-[11px] font-extrabold text-white">{n}</div>
                <div className="text-[9px] font-semibold" style={{ color: C.muted }}>{r}</div>
              </div>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.includes('presente') ? '#3FCB9C' : 'rgba(255,255,255,0.2)' }} />
            </div>
          ))}
        </div>
      </Caja>
    )
  }

  // ── RUTINAS: plan del día con ejercicios y video ──────────────────────────
  if (tipo === 'rutinas') {
    const ejs = [['Press banca', '4×10 · 50kg'], ['Jalón al pecho', '4×12 · 35kg'], ['Curl bíceps', '3×12 · 10kg']]
    return (
      <Caja>
        <div className="mb-2.5 flex items-center gap-2">
          <span className="text-[11px] font-extrabold text-white">Lunes · Pecho y espalda</span>
          <span className="ml-auto rounded-full px-2 py-0.5 text-[8px] font-extrabold" style={{ background: 'rgba(255,107,53,0.15)', color: C.primary }}>Enviar a la app ↗</span>
        </div>
        <div className="space-y-2">
          {ejs.map(([n, s]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-lg px-3 py-2" style={{ background: 'rgba(255,255,255,0.04)', border: C.border }}>
              <span className="flex h-7 w-7 items-center justify-center rounded-md text-[11px]" style={{ background: 'rgba(255,107,53,0.15)' }}>▶</span>
              <div className="flex-1">
                <div className="text-[10.5px] font-extrabold text-white">{n}</div>
                <div className="text-[9px] font-semibold" style={{ color: C.muted }}>{s}</div>
              </div>
              <span className="text-[9px]" style={{ color: C.muted }}>🎬</span>
            </div>
          ))}
        </div>
      </Caja>
    )
  }

  // ── KARDEX: productos con stock y precio ──────────────────────────────────
  if (tipo === 'kardex') {
    const prods = [['🥤 Proteína Whey', '12 en stock', 'S/130'], ['🍫 Barra energética', '38 en stock', 'S/8'], ['💊 Creatina', '3 · bajo stock', 'S/95']]
    return (
      <Caja>
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-extrabold uppercase" style={{ color: C.muted }}>
          <span>Inventario</span><span>Vendido hoy: S/ 340</span>
        </div>
        <div className="space-y-2">
          {prods.map(([n, s, p]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-lg px-3 py-2" style={{ background: 'rgba(255,255,255,0.04)', border: C.border }}>
              <div className="flex-1">
                <div className="text-[10.5px] font-extrabold text-white">{n}</div>
                <div className="text-[9px] font-semibold" style={{ color: s.includes('bajo') ? '#E88' : C.muted }}>{s}</div>
              </div>
              <span className="text-[11px] font-extrabold" style={{ color: C.primary }}>{p}</span>
            </div>
          ))}
        </div>
      </Caja>
    )
  }

  // ── FINANZAS: KPIs + gráfico de ingresos vs gastos ────────────────────────
  if (tipo === 'finanzas') {
    const barras = [40, 65, 50, 80, 60, 92, 70]
    return (
      <Caja className="p-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[['Ingresos hoy', 'S/ 2,340'], ['Gastos', 'S/ 810'], ['Neto', 'S/ 1,530']].map(([l, v]) => (
            <div key={l} className="rounded-lg p-2.5" style={{ border: C.border }}>
              <div className="text-[8px] font-extrabold uppercase" style={{ color: C.muted }}>{l}</div>
              <div className="mt-1 text-[15px] font-extrabold text-white">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-[70px] items-end gap-1.5">
          {barras.map((h, i) => <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: h > 75 ? 'rgba(255,107,53,0.75)' : 'rgba(255,255,255,0.12)' }} />)}
        </div>
        <div className="mt-2 flex justify-between text-[8px] font-bold" style={{ color: C.muted }}>
          <span>Caja del día ✓ cuadrada</span><span>Deudores: 4</span>
        </div>
      </Caja>
    )
  }

  if (tipo === 'web') return <GymPageMockup />

  // ── APP: teléfono con carnet QR ───────────────────────────────────────────
  if (tipo === 'app') {
    return (
      <div className="mx-auto w-[190px] overflow-hidden rounded-[26px] p-2.5" style={{ background: '#0C1220', border: '6px solid #263149', boxShadow: '0 30px 70px rgba(0,0,0,0.5)' }}>
        <div className="rounded-[18px] p-3" style={{ background: 'linear-gradient(160deg,#1F293D,#141B2E)' }}>
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
          <div className="mb-2 text-center text-[11px] font-extrabold text-white">Hola, Carlos 👋</div>
          <div className="mb-2.5 rounded-xl p-2.5 text-center" style={{ background: 'rgba(255,107,53,0.18)' }}>
            <div className="text-[8px] font-bold" style={{ color: C.primary }}>TU CARNET</div>
            <div className="mx-auto mt-1.5 grid h-14 w-14 grid-cols-4 grid-rows-4 gap-0.5">
              {Array.from({ length: 16 }).map((_, i) => <span key={i} className="rounded-[1px]" style={{ background: i % 3 ? '#fff' : 'transparent' }} />)}
            </div>
          </div>
          {['🏋️ Mi rutina de hoy', '🥗 Mi dieta', '📅 Reservar clase'].map((t) => (
            <div key={t} className="mb-1.5 rounded-lg px-2.5 py-2 text-[9.5px] font-bold text-white" style={{ background: 'rgba(255,255,255,0.05)' }}>{t}</div>
          ))}
        </div>
      </div>
    )
  }

  return <Caja><div className="py-8 text-center text-[11px] font-semibold" style={{ color: C.muted }}>Vista del módulo</div></Caja>
}

// Carrusel auto-avanzable de módulos (el visitante puede navegar manualmente).
function CarruselModulos() {
  const [i, setI] = useState(0)
  const [pausado, setPausado] = useState(false)
  const touchX = useState({ x: 0 })[0]
  const n = SLIDES.length
  const ir = (idx) => setI((idx + n) % n)

  useEffect(() => {
    if (pausado) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000)
    return () => clearInterval(t)
  }, [pausado, n])

  const s = SLIDES[i]
  return (
    <div onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}
      onTouchStart={(e) => { touchX.x = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.x; if (Math.abs(d) > 40) ir(i + (d < 0 ? 1 : -1)) }}>
      {/* Navegación por módulo: texto discreto, se resalta el activo */}
      <div className="mb-9 flex flex-wrap justify-center gap-x-5 gap-y-2">
        {SLIDES.map((sl, idx) => (
          <button key={sl.clave} onClick={() => ir(idx)}
            className="text-[12px] font-bold transition-colors"
            style={{ color: idx === i ? '#fff' : 'rgba(142,154,168,0.6)' }}>
            {sl.clave}
          </button>
        ))}
      </div>

      <div className="relative grid items-center gap-12 md:grid-cols-[1fr_1.05fr]">
        {/* Texto */}
        <div key={s.clave} className="lp-fade">
          <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[2px]" style={{ color: C.primary }}>
            {s.clave}
          </div>
          <h3 className="text-[25px] font-extrabold leading-[1.15] tracking-[-0.5px]">{s.titulo}</h3>
          <p className="mt-3.5 max-w-[440px] text-[14px] font-medium leading-relaxed" style={{ color: C.muted }}>{s.desc}</p>
          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {s.puntos.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[12.5px] font-semibold" style={{ color: 'rgba(255,255,255,0.82)' }}>
                <span className="text-[11px]" style={{ color: C.primary }}>✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        {/* Mockup */}
        <div key={s.mock} className="lp-fade flex justify-center">
          <SlideMock tipo={s.mock} />
        </div>

        {/* Flechas discretas */}
        <button onClick={() => ir(i - 1)} aria-label="Anterior"
          className="absolute -left-1 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[16px] font-bold transition-colors hover:text-white md:flex"
          style={{ color: 'rgba(142,154,168,0.5)' }}>‹</button>
        <button onClick={() => ir(i + 1)} aria-label="Siguiente"
          className="absolute -right-1 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[16px] font-bold transition-colors hover:text-white md:flex"
          style={{ color: 'rgba(142,154,168,0.5)' }}>›</button>
      </div>

      {/* Puntos de progreso finos */}
      <div className="mt-8 flex justify-center gap-1.5">
        {SLIDES.map((_, idx) => (
          <button key={idx} onClick={() => ir(idx)} aria-label={`Ir al módulo ${idx + 1}`}
            className="h-1 rounded-full transition-all"
            style={{ width: idx === i ? 20 : 6, background: idx === i ? C.primary : 'rgba(255,255,255,0.14)' }} />
        ))}
      </div>
    </div>
  )
}

// Calculadora de precio de los planes fijos: se cobra POR SEDE, así que el gym
// elige plan y cuántas sedes tiene → total = precio × nº de sedes. El plan
// Miembros no entra aquí: en la landing se presenta solo como "empieza gratis"
// (sus condiciones se muestran cuando el gym ya está adentro armando su gym).
function CalculadoraPrecio() {
  const [slug, setSlug] = useState('crecimiento')
  const [sedes, setSedes] = useState(1)
  const plan = planPorSlug(slug)
  const total = plan.precio * sedes

  return (
    <div className="mx-auto mt-10 max-w-[720px] rounded-xl p-6" style={{ background: C.surface, border: C.border }}>
      <div className="text-center text-[16px] font-extrabold">Calcula tu precio</div>
      <p className="mt-1 text-center text-[12.5px] font-semibold" style={{ color: C.muted }}>
        Cobramos por sede. Elige tu plan y cuántas sedes tienes. La app para tus socios va incluida.
      </p>

      {/* Plan */}
      <div className="mt-5">
        <div className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.5px]" style={{ color: C.muted }}>Plan</div>
        <div className="grid grid-cols-3 gap-2">
          {PLANES_GYM.map((p) => (
            <button key={p.slug} onClick={() => setSlug(p.slug)}
              className="rounded-lg px-3 py-2.5 text-[13px] font-extrabold transition-colors"
              style={p.slug === slug
                ? { background: C.primary, color: '#fff' }
                : { border: C.border, color: C.muted }}>
              {p.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* Sedes */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.5px]" style={{ color: C.muted }}>Número de sedes</span>
          <span className="text-[15px] font-extrabold" style={{ color: C.primary }}>{sedes} {sedes === 1 ? 'sede' : 'sedes'}</span>
        </div>
        <input type="range" min="1" max="10" value={sedes} onChange={(e) => setSedes(Number(e.target.value))}
          className="w-full cursor-pointer accent-orange-500" style={{ accentColor: C.primary }} />
        <div className="mt-1 flex justify-between text-[10px] font-semibold" style={{ color: C.muted }}><span>1</span><span>10+</span></div>
      </div>

      {/* Total */}
      <div className="mt-5 rounded-lg p-4 text-center" style={{ background: C.primary }}>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.5px] text-white/80">Tu total mensual</div>
        <div className="text-[34px] font-extrabold tracking-[-1px] text-white">
          S/ {total.toLocaleString('es-PE')}<span className="text-[14px] font-semibold text-white/80">/mes</span>
        </div>
        <div className="text-[12px] font-semibold text-white/90">
          {plan.nombre} · S/ {plan.precio}/sede × {sedes} {sedes === 1 ? 'sede' : 'sedes'}
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] font-semibold" style={{ color: C.muted }}>
        ¿Más de 10 sedes o varias marcas? <a href={`${APP_URL}/registro`} className="font-extrabold" style={{ color: C.primary }}>Hablemos de un precio especial →</a>
      </p>
    </div>
  )
}

export default function PlataformaLanding() {
  // Menú móvil del header
  const [menu, setMenu] = useState(false)
  // Aparición suave de secciones al hacer scroll
  useEffect(() => {
    const els = document.querySelectorAll('.lp-rev')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('lp-rev-in'); io.unobserve(e.target) }
      }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-screen text-white" style={{ background: C.bg, fontFamily: "'Manrope', system-ui, sans-serif" }}>
      <style>{`
        html { scroll-behavior: smooth; }
        .lp-rev { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .lp-rev-in { opacity: 1; transform: none; }
        .lp-fade { animation: lpFade .5s ease; }
        @keyframes lpFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        details.lp-faq summary::-webkit-details-marker { display: none; }
        details.lp-faq[open] .lp-faq-chevron { transform: rotate(180deg); }
      `}</style>
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur" style={{ background: 'rgba(20,27,46,0.85)', borderBottom: C.border }}>
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <FitCoreLogo size={36} />
            <span className="text-[17px] font-extrabold tracking-[-0.3px]">FitCore</span>
          </div>
          <nav className="hidden items-center gap-1 md:flex">
            {[['Funciones', '#funciones'], ['Tu página web', '#pagina-web'], ['Precios', '#precios'], ['La app', '#app'], ['Preguntas', '#faq']].map(([l, h]) => (
              <a key={h} href={h} className="px-3 py-2 text-[13px] font-bold transition-colors hover:text-white" style={{ color: C.muted }}>{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`${APP_URL}/login`} className="hidden px-3 py-2 text-[13.5px] font-extrabold transition-colors hover:text-white sm:block" style={{ color: C.muted }}>Entrar</a>
            <a href={`${APP_URL}/registro`} className="rounded-lg px-4 py-2.5 text-[13.5px] font-extrabold text-white transition-transform hover:scale-[1.03]" style={{ background: C.primary }}>
              Crear mi gimnasio
            </a>
            <button onClick={() => setMenu(!menu)} aria-label="Menú"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[20px] md:hidden" style={{ border: C.border }}>
              {menu ? '✕' : '☰'}
            </button>
          </div>
        </div>
        {/* Menú móvil desplegable */}
        {menu && (
          <nav className="flex flex-col px-6 pb-4 md:hidden" style={{ borderTop: C.border }}>
            {[['Funciones', '#funciones'], ['Tu página web', '#pagina-web'], ['Precios', '#precios'], ['Preguntas', '#faq']].map(([l, h]) => (
              <a key={h} href={h} onClick={() => setMenu(false)}
                className="border-b border-white/5 py-3.5 text-[14.5px] font-extrabold" style={{ color: C.muted }}>{l}</a>
            ))}
            <a href={`${APP_URL}/login`} className="py-3.5 text-[14.5px] font-extrabold" style={{ color: C.primary }}>Entrar al panel →</a>
          </nav>
        )}
      </header>

      {/* Hero: foto real de gimnasio de fondo + copy + mockup del panel */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/landing/hero.jpg')" }} />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(20,27,46,0.96) 0%, rgba(20,27,46,0.86) 45%, rgba(20,27,46,0.62) 100%)' }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28" style={{ background: 'linear-gradient(180deg, transparent, #141B2E)' }} />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full opacity-[0.14] blur-3xl" style={{ background: C.primary }} />
        <div className="relative mx-auto grid max-w-[1100px] items-center gap-12 px-6 py-20 md:grid-cols-[1.05fr_1fr] md:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[1.5px]" style={{ border: C.border, color: C.muted }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: C.primary }} /> El sistema operativo del fitness
            </div>
            <h1 className="text-[44px] font-extrabold leading-[1.06] tracking-[-1.5px]">
              Control total.<br />
              <span style={{ color: C.primary }}>Máxima retención.</span>
            </h1>
            <p className="mt-5 max-w-[480px] text-[16px] font-semibold leading-relaxed" style={{ color: C.muted }}>
              Gimnasios, academias, gyms para niños y personal trainers: accesos, cobros,
              clientes y tu página web en una sola plataforma. Y pronto, la app donde
              las personas te encuentran y entrenan contigo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`${APP_URL}/registro`}
                className="rounded-lg px-7 py-3.5 text-[15px] font-extrabold text-white transition-transform hover:scale-[1.03]"
                style={{ background: C.primary, boxShadow: '0 12px 36px rgba(255,107,53,0.35)' }}>
                Empieza gratis
              </a>
              <a href={`https://powergym.${ROOT_DOMAIN}`} target="_blank" rel="noreferrer"
                className="rounded-lg px-6 py-3.5 text-[14.5px] font-extrabold text-white transition-colors hover:bg-white/5"
                style={{ border: C.border }}>
                Ver un gym de ejemplo →
              </a>
            </div>
            <p className="mt-4 text-[12px] font-semibold" style={{ color: C.muted }}>1 mes de prueba · sin tarjeta · listo hoy</p>
          </div>
          <div className="flex justify-center md:justify-end">
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* Para todo tipo de gimnasio */}
      <section className="lp-rev mx-auto max-w-[1100px] px-6 pb-2 pt-2">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {SEGMENTOS.map((s) => (
            <span key={s} className="rounded-full px-4 py-2 text-[12.5px] font-bold" style={{ border: C.border, color: C.muted }}>{s}</span>
          ))}
        </div>
      </section>

      {/* 3 propuestas de valor */}
      <section className="lp-rev mx-auto max-w-[1100px] px-6 pb-6 pt-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {VALORES.map((v) => (
            <div key={v.t} className="rounded-lg p-6" style={{ background: C.surface, border: C.border }}>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg text-[20px]"
                style={{ background: 'rgba(255,107,53,0.12)', boxShadow: '0 0 24px rgba(255,107,53,0.15)' }}>{v.icon}</div>
              <div className="mt-4 text-[16px] font-extrabold">{v.t}</div>
              <div className="mt-2 text-[13px] font-semibold leading-relaxed" style={{ color: C.muted }}>{v.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Antes / Con FitCore */}
      <section className="lp-rev mx-auto max-w-[1100px] px-6 pt-14">
        <h2 className="text-center text-[28px] font-extrabold tracking-[-0.5px]">Deja el cuaderno y el Excel</h2>
        <div className="mx-auto mt-9 grid max-w-[900px] grid-cols-1 gap-3">
          {ANTES_DESPUES.map(([antes, despues]) => (
            <div key={antes} className="grid grid-cols-1 overflow-hidden rounded-lg md:grid-cols-2" style={{ border: C.border }}>
              <div className="flex items-center gap-3 px-5 py-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <span className="text-[15px] opacity-50">✕</span>
                <span className="text-[13.5px] font-semibold line-through decoration-white/25" style={{ color: C.muted }}>{antes}</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-4" style={{ background: 'rgba(255,107,53,0.07)' }}>
                <span className="text-[15px] font-extrabold" style={{ color: C.primary }}>✓</span>
                <span className="text-[13.5px] font-bold text-white">{despues}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features compactos */}
      <section id="funciones" className="lp-rev mx-auto max-w-[1100px] px-6 py-16">
        <h2 className="text-center text-[28px] font-extrabold tracking-[-0.5px]">Todo lo que tu gimnasio necesita, en un solo lugar</h2>
        <p className="mx-auto mt-3 max-w-[560px] text-center text-[14px] font-semibold" style={{ color: C.muted }}>
          Recórrelo módulo por módulo — o déjalo pasar solo.
        </p>
        <div className="mt-10">
          <CarruselModulos />
        </div>
      </section>

      {/* Tu página web en minutos */}
      <section id="pagina-web" className="lp-rev relative overflow-hidden py-16">
        <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full opacity-[0.10] blur-3xl" style={{ background: C.primary }} />
        <div className="relative mx-auto grid max-w-[1100px] items-center gap-12 px-6 md:grid-cols-[1fr_1.05fr]">
          <div className="flex justify-center md:justify-start">
            <GymPageMockup />
          </div>
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[1.5px]" style={{ border: C.border, color: C.primary }}>
              Incluido en todos los planes
            </div>
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.8px]">
              Tu página web profesional,<br />sin pagar un diseñador
            </h2>
            <p className="mt-4 max-w-[460px] text-[14.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>
              Cada gimnasio en FitCore recibe su propia página con dirección propia,
              lista para compartir en redes y recibir interesados directo a tu CRM.
            </p>
            <p className="mt-3 max-w-[460px] rounded-lg px-4 py-3 text-[13px] font-semibold leading-relaxed" style={{ background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.25)' }}>
              <b style={{ color: C.primary }}>Ningún otro sistema en Perú te da esto:</b>{' '}
              otros muestran una ficha genérica con la marca de ellos. Aquí la página es <b>tuya</b>:
              tu dirección, tus colores, tu estilo — tu gimnasio con identidad propia en internet.
            </p>
            <ul className="mt-6 space-y-2.5 text-[13.5px] font-semibold" style={{ color: C.muted }}>
              {[
                ['🌐', <span key="d">Dirección propia: <b className="text-white">tugym.{ROOT_DOMAIN}</b></span>],
                ['🎨', <span key="e">8 diseños — de sobrios a extravagantes — con tus colores y fotos</span>],
                ['🎲', <span key="f">Botón aleatorio: prueba combinaciones hasta dar con la tuya</span>],
                ['📥', <span key="g">Cada "Inscríbete" cae a tu CRM con la red social de origen</span>],
              ].map(([ic, txt]) => (
                <li key={ic} className="flex items-start gap-3"><span className="text-[16px]">{ic}</span>{txt}</li>
              ))}
            </ul>
            <a href={`https://powergym.${ROOT_DOMAIN}`} target="_blank" rel="noreferrer"
              className="mt-7 inline-block rounded-lg px-6 py-3 text-[14px] font-extrabold text-white transition-colors hover:bg-white/5"
              style={{ border: `1px solid ${C.primary}`, color: C.primary }}>
              Ver una página real →
            </a>
          </div>
        </div>
      </section>

      {/* Entrenamiento: catálogo de ejercicios + rutinas + app del socio */}
      <section id="entrenamiento" className="lp-rev relative overflow-hidden py-16" style={{ background: C.surface }}>
        <div className="pointer-events-none absolute -right-40 top-10 h-[440px] w-[440px] rounded-full opacity-[0.10] blur-3xl" style={{ background: C.primary }} />
        <div className="relative mx-auto grid max-w-[1100px] items-center gap-12 px-6 md:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[1.5px]" style={{ border: C.border, color: C.primary }}>
              Entrenamiento incluido
            </div>
            <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.8px]">
              1,300+ ejercicios con video.<br />Rutinas que se arman solas.
            </h2>
            <p className="mt-4 max-w-[470px] text-[14.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>
              Tu gimnasio no solo cobra y controla accesos: entrena a tu socio.
              Una biblioteca de más de mil trescientos ejercicios con guía animada,
              y un generador que arma la rutina por objetivo en un clic.
            </p>
            <p className="mt-3 max-w-[470px] rounded-lg px-4 py-3 text-[13px] font-semibold leading-relaxed" style={{ background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.25)' }}>
              <b style={{ color: C.primary }}>El resto te vende un software de gestión.</b>{' '}
              FitCore además le pone a tu socio un entrenador en el bolsillo — con
              cada ejercicio en video, sus series y cómo hacerlo bien.
            </p>
            <ul className="mt-6 space-y-2.5 text-[13.5px] font-semibold" style={{ color: C.muted }}>
              {[
                ['🎬', <span key="a"><b className="text-white">1,300+ ejercicios</b> con video animado, músculos y equipo</span>],
                ['⚡', <span key="b"><b className="text-white">Rutinas automáticas</b> por objetivo (masa, fuerza, bajar peso…)</span>],
                ['📱', <span key="c">Tu socio ve su rutina en la app <b className="text-white">con la guía en video</b></span>],
                ['🏋️', <span key="d">Filtra por el equipo que tiene tu sede — nada que no puedas hacer</span>],
              ].map(([ic, txt]) => (
                <li key={ic} className="flex items-start gap-3"><span className="text-[16px]">{ic}</span>{txt}</li>
              ))}
            </ul>
            {/* Descarga de la app: va junto al mockup del celular, que es donde el
                visitante ya está mirando la app y quiere probarla. */}
            <p className="mt-7 text-[13px] font-semibold" style={{ color: C.muted }}>
              Descarga la app y pruébala gratis:
            </p>
            <BotonesTienda className="mt-3" />
          </div>
          <div className="flex justify-center md:justify-end">
            <EjercicioMockup />
          </div>
        </div>
      </section>

      {/* Asistente de IA que responde tus redes — oculto hasta resolver la
          conexión con Meta/WhatsApp (features.js LEADIA_VISIBLE) */}
      {LEADIA_VISIBLE && (
      <section id="asistente-ia" className="lp-rev relative overflow-hidden py-16">
        <div className="pointer-events-none absolute -left-32 top-8 h-[400px] w-[400px] rounded-full opacity-[0.10] blur-3xl" style={{ background: C.primary }} />
        <div className="relative mx-auto max-w-[1100px] px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[1.5px]" style={{ background: 'rgba(255,107,53,0.12)', color: C.primary }}>
              🤖 Muy pronto
            </span>
            <h2 className="mt-4 text-[30px] font-extrabold tracking-[-0.8px]">Una IA que responde tus redes por ti</h2>
            <p className="mx-auto mt-2 max-w-[600px] text-[14.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>
              Ya no pierdas al interesado que escribe a medianoche. Un asistente de IA
              contesta al instante en WhatsApp, Instagram, Messenger y TikTok, resuelve
              sus dudas de precios y horarios, y solo te avisa cuando está listo para inscribirse.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['💬', 'Contesta en todas tus redes', 'WhatsApp, Instagram, Messenger y TikTok respondidos al instante, 24/7 — como si tuvieras a alguien atento a los mensajes toda la noche.'],
              ['🎯', 'Separa al que sí va', 'La IA distingue al curioso del que quiere inscribirse. Al interesado caliente te lo pasa con un resumen y una respuesta lista para enviar.'],
              ['🔁', 'No deja enfriar a nadie', 'Al que preguntó y no volvió, le da seguimiento solo con mensajes de WhatsApp — y reactiva a los socios que dejaron de venir.'],
              ['📋', 'Todo cae en tu CRM', 'Cada conversación queda registrada como un interesado en tu CRM de FitCore, con su estado y de qué red llegó. Nada se pierde.'],
            ].map(([ic, t, d]) => (
              <div key={t} className="rounded-lg p-5" style={{ background: C.surface, border: C.border }}>
                <div className="text-[26px]">{ic}</div>
                <div className="mt-2.5 text-[14.5px] font-extrabold">{t}</div>
                <div className="mt-1.5 text-[12.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>{d}</div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-[13px] font-semibold" style={{ color: C.muted }}>
            Se integra con tu FitCore: los interesados que capta llegan directo a tu CRM.
            Un <b className="text-white">adicional opcional</b> — actívalo cuando esté listo y págalo solo si lo usas.
          </p>
        </div>
      </section>
      )}

      {/* Pasos */}
      <section className="lp-rev py-16" style={{ background: C.surface }}>
        <div className="mx-auto max-w-[960px] px-6">
          <h2 className="text-center text-[28px] font-extrabold tracking-[-0.5px]">Empieza en 3 pasos</h2>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PASOS.map(([n, t, d]) => (
              <div key={n} className="overflow-hidden rounded-lg" style={{ background: C.bg, border: C.border }}>
                <div className="h-[140px] overflow-hidden">
                  <img src={`/landing/paso${n}.jpg`} alt={t} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-6 pt-5 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg text-[16px] font-extrabold text-white" style={{ background: C.primary }}>{n}</div>
                  <div className="mt-3.5 text-[15px] font-extrabold">{t}</div>
                  <div className="mt-1.5 text-[12.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="lp-rev mx-auto max-w-[1100px] px-6 py-18 pt-16">
        <h2 className="text-center text-[28px] font-extrabold tracking-[-0.5px]">Un plan para cada tipo de gimnasio</h2>
        <p className="mt-2 text-center text-[14px] font-semibold" style={{ color: C.muted }}>
          Estudio de yoga, gym de barrio o cadena multi-sede: paga solo por lo que necesitas.
        </p>

        {/* Plan Miembros: la puerta de entrada. Va ANTES de los planes fijos —
            es la oferta que hace que un gym chico se anime a probar. */}
        <div className="mx-auto mt-8 max-w-[1000px] overflow-hidden rounded-xl"
          style={{ background: C.surface, border: `2px solid ${C.primary}` }}>
          <div className="flex flex-wrap items-center justify-between gap-5 p-8">
            <div className="min-w-[280px] flex-1">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide"
                  style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>
                  Sin tarjeta · empieza hoy
                </span>
              </div>
              <div className="mt-3 text-[40px] font-extrabold leading-[1] tracking-[-1.5px]" style={{ color: '#22c55e' }}>
                Empieza GRATIS
              </div>
              <p className="mt-3 max-w-[540px] text-[14px] font-semibold leading-relaxed" style={{ color: C.muted }}>
                Arma tu gimnasio completo — socios, cobros, clases, check-in y tu página web —
                sin pagar nada por adelantado y sin tarjeta.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                {['Sin cuota fija', 'Sin tarjeta', 'Cancela cuando quieras'].map((n) => (
                  <span key={n} className="text-[12.5px] font-bold" style={{ color: C.ink }}>✓ {n}</span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <a href={`${APP_URL}/registro`}
                className="block rounded-lg px-9 py-3.5 text-center text-[15px] font-extrabold text-white transition-transform hover:scale-[1.03]"
                style={{ background: C.primary }}>
                Crear mi gimnasio gratis
              </a>
              <div className="mt-2 text-[11px] font-semibold" style={{ color: C.muted }}>
                Listo en 1 minuto
              </div>
            </div>
          </div>
        </div>

        <p className="mt-9 text-center text-[12px] font-extrabold uppercase tracking-[1px]" style={{ color: C.muted }}>
          O elige un plan con más funciones — con la app para tus socios incluida
        </p>

        <div className="mx-auto mt-10 grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3">
          {PLANES.map((p) => (
            <div key={p.nombre} className="relative flex flex-col overflow-hidden rounded-xl pt-0"
              style={{
                background: C.surface,
                border: p.popular ? `2px solid ${C.primary}` : C.border,
                boxShadow: p.popular ? '0 24px 60px rgba(255,107,53,0.18)' : 'none',
              }}>
              <div className="h-[110px] w-full overflow-hidden">
                <img src={p.foto} alt={`Plan ${p.nombre}`} loading="lazy" className="h-full w-full object-cover opacity-90" />
              </div>
              <div className="flex flex-1 flex-col p-7 pt-5">
              {p.popular && (
                <div className="absolute left-1/2 top-2.5 z-10 -translate-x-1/2 rounded-full px-4 py-1 text-[10.5px] font-extrabold tracking-[0.5px] text-white" style={{ background: C.primary, boxShadow: '0 4px 14px rgba(0,0,0,0.35)' }}>
                  MÁS POPULAR
                </div>
              )}
              <div className="text-[15px] font-extrabold">{p.nombre}</div>
              <div className="mt-0.5 text-[12px] font-semibold" style={{ color: C.muted }}>{p.para}</div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[38px] font-extrabold tracking-[-2px]">S/ {p.precio}</span>
                <span className="text-[14px] font-semibold" style={{ color: C.muted }}>/ mes</span>
              </div>
              <div className="text-[12px] font-extrabold" style={{ color: C.primary }}>por cada sede</div>
              <div className="mt-1 text-[11.5px] font-semibold" style={{ color: C.muted }}>
                Todo por cada sede · sin permanencia
              </div>
              <ul className="mt-5 flex-1 space-y-[9px] text-[13px] font-semibold" style={{ color: C.ink }}>
                {/* El primer beneficio de cada plan es su gancho: se destaca. */}
                {p.features.map((x, i) => (
                  <li key={x} className={`flex items-start gap-2 ${i === 0 ? 'font-extrabold text-white' : ''}`}>
                    <span className="mt-[3px] flex-shrink-0" style={{ color: C.primary }}>✓</span>
                    <span>{x}</span>
                  </li>
                ))}
                {p.no.length > 0 && (
                  <li className="mt-1 pt-2 text-[11px] font-bold uppercase tracking-wide" style={{ color: C.faint, borderTop: C.border }}>
                    No incluye
                  </li>
                )}
                {p.no.map((x) => (
                  <li key={x} className="flex items-start gap-2" style={{ color: C.faint }}>
                    <span className="mt-[3px] flex-shrink-0">✕</span><span>{x}</span>
                  </li>
                ))}
              </ul>
              {/* No dice "Empezar gratis": el precio está justo arriba y ser­ía
                  contradictorio. El mes de prueba se explica bajo la grilla. */}
              <a href={`${APP_URL}/registro`}
                className="mt-6 block rounded-lg py-3 text-center text-[14px] font-extrabold text-white transition-transform hover:scale-[1.02]"
                style={p.popular ? { background: C.primary } : { border: `1px solid ${C.primary}`, color: C.primary }}>
                Probar 1 mes gratis
              </a>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[12px] font-semibold" style={{ color: C.muted }}>
          Los planes fijos incluyen 1 mes de prueba gratis, sin tarjeta. En Miembros no hay cuota: pagas por tus
          socios activos desde el primer mes. Cambia de plan cuando quieras.
        </p>

        {/* Calculadora: cuánto pagarías según plan y nº de sedes (o socios, en
            el plan por miembro) */}
        <CalculadoraPrecio />

        {/* Segmentos especiales: no todo negocio fitness es un gimnasio clásico */}
        <div className="mx-auto mt-10 max-w-[1000px] rounded-xl p-6" style={{ background: C.surface, border: C.border }}>
          <div className="text-center text-[16px] font-extrabold">¿No eres un gimnasio clásico? También tenemos tu plan</div>
          <p className="mt-1 text-center text-[12.5px] font-semibold" style={{ color: C.muted }}>
            Un panel a tu medida, sin módulos que no usas — con tu página web incluida.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['💪', 'Personal Trainer', 29, 'Tus clientes, tus paquetes de sesiones y tu página personal'],
              ['🥋', 'Academia / Estudio', 49, 'Dojos, yoga, baile, box: clases, alumnos y reservas'],
              ['👦', 'Gym para Niños', 69, 'Alumnos con apoderados y clases por edades'],
            ].map(([ic, t, precio, d]) => (
              <a key={t} href={`${APP_URL}/registro`} className="rounded-lg p-4 transition-colors hover:bg-white/5" style={{ border: C.border }}>
                <div className="text-[22px]">{ic}</div>
                <div className="mt-1.5 text-[14px] font-extrabold">{t}</div>
                <div className="text-[18px] font-extrabold" style={{ color: C.primary }}>S/ {precio}<span className="text-[11px] font-semibold" style={{ color: C.muted }}>/mes</span></div>
                <div className="mt-1 text-[11.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>{d}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* La app que viene: marketplace + app del socio */}
      <section id="app" className="lp-rev relative overflow-hidden py-16" style={{ background: C.surface }}>
        <div className="pointer-events-none absolute -right-32 top-10 h-[380px] w-[380px] rounded-full opacity-[0.10] blur-3xl" style={{ background: C.primary }} />
        <div className="relative mx-auto max-w-[1100px] px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[1.5px]" style={{ background: 'rgba(255,107,53,0.12)', color: C.primary }}>
              📱 Próximamente
            </span>
            <h2 className="mt-4 text-[30px] font-extrabold tracking-[-0.8px]">La app que cambia el juego</h2>
            <p className="mx-auto mt-2 max-w-[560px] text-[14.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>
              Una sola app para todo el fitness: las personas encuentran dónde entrenar,
              y tus clientes viven tu negocio desde su celular.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['🗺️', 'Te encuentran a ti', 'Las personas buscarán gimnasios, academias y personal trainers cerca de ellas. Con la app activa en tu plan, apareces en el mapa.'],
              ['📲', 'Tu negocio en su bolsillo', 'Tus socios ven su rutina, su dieta, su membresía y reservan tus clases — con tu marca y tus colores.'],
              ['🎥', 'Papás tranquilos', 'En gyms para niños, el apoderado verá la asistencia de su hijo y las cámaras de la clase en vivo.'],
              ['🏋️', 'Modo entrenador', 'Tus trainers y nutricionistas asignan rutinas y dietas desde su celular, en el piso del gym.'],
            ].map(([ic, t, d]) => (
              <div key={t} className="rounded-lg p-5" style={{ background: C.bg, border: C.border }}>
                <div className="text-[26px]">{ic}</div>
                <div className="mt-2.5 text-[14.5px] font-extrabold">{t}</div>
                <div className="mt-1.5 text-[12.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>{d}</div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-[13px] font-semibold" style={{ color: C.muted }}>
            La app va <b className="text-white">incluida</b> en Estudio, Crecimiento y Pro — sin costo extra y para todos
            tus socios. En Trainer, Academia y Niños es un adicional; en el plan Miembros no está disponible.
            Ya está disponible para descargar:
          </p>
          <BotonesTienda className="mt-4 justify-center" />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="lp-rev mx-auto max-w-[760px] px-6 pb-16 pt-16">
        <h2 className="text-center text-[28px] font-extrabold tracking-[-0.5px]">Preguntas frecuentes</h2>
        <div className="mt-8 space-y-2.5">
          {FAQS.map(([q, a]) => (
            <details key={q} className="lp-faq rounded-lg" style={{ background: C.surface, border: C.border }}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[14.5px] font-extrabold">
                {q}
                <span className="lp-faq-chevron text-[12px] transition-transform" style={{ color: C.primary }}>▼</span>
              </summary>
              <p className="px-5 pb-5 text-[13.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-center text-[13.5px] font-semibold" style={{ color: C.muted }}>
          ¿Tienes otra duda?{' '}
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="font-extrabold underline decoration-2 underline-offset-4" style={{ color: '#25D366' }}>
            Escríbenos por WhatsApp
          </a>
          {' '}o a{' '}
          <a href={`mailto:${MAIL_HOLA}`} className="font-extrabold" style={{ color: C.primary }}>{MAIL_HOLA}</a>
        </p>
      </section>

      {/* CTA final: panel + app en dispositivos reales */}
      <section className="lp-rev px-6 pb-20 pt-4">
        <div className="relative mx-auto max-w-[1000px] overflow-hidden rounded-xl" style={{ border: C.border }}>
          <div className="absolute inset-0 bg-cover" style={{ backgroundImage: "url('/landing/devices.jpg')", backgroundPosition: 'right center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(24,32,52,0.97) 30%, rgba(24,32,52,0.72) 60%, rgba(24,32,52,0.15) 100%)' }} />
          <div className="relative max-w-[560px] px-8 py-14 md:px-12 md:py-16">
            <h2 className="text-[26px] font-extrabold tracking-[-0.5px]">Tu gimnasio, en control esta misma tarde</h2>
            <p className="mt-2 max-w-[420px] text-[14px] font-semibold" style={{ color: C.muted }}>
              Panel + página web + captación de clientes. Sin instalaciones, sin técnicos, sin permanencia.
            </p>
            <a href={`${APP_URL}/registro`}
              className="mt-7 inline-block rounded-lg px-8 py-4 text-[15.5px] font-extrabold text-white transition-transform hover:scale-[1.03]"
              style={{ background: C.primary, boxShadow: '0 12px 36px rgba(255,107,53,0.35)' }}>
              Crear mi gimnasio gratis
            </a>
          </div>
        </div>
      </section>

      {/* Footer completo */}
      <footer className="px-6 pb-8 pt-14" style={{ borderTop: C.border }}>
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <FitCoreLogo size={34} />
              <span className="text-[16px] font-extrabold">FitCore</span>
            </div>
            <p className="mt-3 max-w-[240px] text-[12.5px] font-semibold leading-relaxed" style={{ color: C.muted }}>
              El sistema operativo del fitness: gimnasios, academias, gyms para niños y personal trainers en una sola plataforma.
            </p>
            <p className="mt-3 text-[12px] font-semibold" style={{ color: C.muted }}>🇵🇪 Hecho en Perú</p>
          </div>

          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-[1.2px]" style={{ color: C.muted }}>Producto</div>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] font-bold">
              {[['Funciones', '#funciones'], ['Tu página web', '#pagina-web'], ['Precios', '#precios'], ['Preguntas frecuentes', '#faq']].map(([l, h]) => (
                <li key={h}><a href={h} className="transition-colors hover:text-white" style={{ color: C.muted }}>{l}</a></li>
              ))}
              <li>
                <a href={`https://powergym.${ROOT_DOMAIN}`} target="_blank" rel="noreferrer" className="transition-colors hover:text-white" style={{ color: C.muted }}>
                  Gym de ejemplo ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-[1.2px]" style={{ color: C.muted }}>Contacto</div>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] font-bold">
              <li>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-white" style={{ color: C.muted }}>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: '#25D366' }}><WhatsAppIcon size={11} /></span>
                  {WA_NUM}
                </a>
              </li>
              <li><a href={`mailto:${MAIL_HOLA}`} className="transition-colors hover:text-white" style={{ color: C.muted }}>{MAIL_HOLA}</a></li>
              <li><a href={`mailto:${MAIL_SOPORTE}`} className="transition-colors hover:text-white" style={{ color: C.muted }}>{MAIL_SOPORTE}</a></li>
              <li className="text-[13px] font-bold" style={{ color: C.muted }}>📍 Lima, Perú</li>
              <li className="text-[12px] font-semibold" style={{ color: 'rgba(142,154,168,0.6)' }}>Ventas: hola@ · Ayuda técnica: soporte@</li>
            </ul>
          </div>

          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-[1.2px]" style={{ color: C.muted }}>Tu cuenta</div>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] font-bold">
              <li><a href={`${APP_URL}/login`} className="transition-colors hover:text-white" style={{ color: C.muted }}>Entrar al panel</a></li>
              <li><a href={`${APP_URL}/registro`} className="transition-colors hover:text-white" style={{ color: C.primary }}>Crear mi gimnasio gratis</a></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1100px] flex-col items-center justify-between gap-3 pt-6 sm:flex-row" style={{ borderTop: C.border }}>
          <div className="text-[11.5px] font-semibold" style={{ color: 'rgba(142,154,168,0.5)' }}>© 2026 FitCore. Todos los derechos reservados. Un producto de{' '}
            <a href="https://www.noraclabs.com/es" target="_blank" rel="noopener" className="underline transition-colors hover:text-white">Norac Labs</a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] font-bold">
            <a href="/terminos" className="transition-colors hover:text-white" style={{ color: C.muted }}>Términos y condiciones</a>
            <a href="/privacidad" className="transition-colors hover:text-white" style={{ color: C.muted }}>Privacidad</a>
            <a href="/devoluciones" className="transition-colors hover:text-white" style={{ color: C.muted }}>Cambios y devoluciones</a>
            <a href="/reclamaciones" className="transition-colors hover:text-white" style={{ color: C.muted }}>📖 Libro de Reclamaciones</a>
          </div>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a href={WA_LINK} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-[54px] w-[54px] items-center justify-center rounded-full transition-transform hover:scale-110"
        style={{ background: '#25D366', boxShadow: '0 10px 30px rgba(37,211,102,0.45)' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.62 15.07L2 22l5.09-1.33A10 10 0 1 0 12 2Zm0 18.18c-1.5 0-2.97-.4-4.25-1.15l-.3-.18-3.02.79.8-2.94-.2-.31a8.18 8.18 0 1 1 6.97 3.79Zm4.49-6.13c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.77.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.21 7.4 7.4 0 0 1-1.36-1.7c-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.43.12-.14.16-.24.24-.4.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.6.19 1.13.16 1.56.1.47-.07 1.45-.6 1.65-1.17.2-.57.2-1.06.15-1.17-.06-.1-.23-.16-.47-.28Z" />
        </svg>
      </a>
    </div>
  )
}
