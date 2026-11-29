'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'

type FormData = {
  nombre: string
  whatsapp: string
  email: string
  personas: string
  horario: string
}

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ReservacionPage() {
  const [form, setForm] = useState<FormData>({
    nombre: '',
    whatsapp: '',
    email: '',
    personas: '2',
    horario: 'Viernes 7 Nov',
  })
  const [state, setState] = useState<FormState>('idle')
  const [codigo, setCodigo] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('loading')
    setErrorMsg('')

    const codigoGenerado = `AROCENA-${Date.now()}`

    const { error } = await supabase.from('reservaciones').insert({
      nombre: form.nombre.trim(),
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim(),
      personas: parseInt(form.personas),
      horario: form.horario,
      experiencia: 'Art & Dine Night - Sensaciones Virreinales',
      codigo_reservacion: codigoGenerado,
    })

    if (error) {
      console.error(error)
      setErrorMsg('Ocurrió un error al guardar tu reservación. Por favor intenta de nuevo.')
      setState('error')
    } else {
      setCodigo(codigoGenerado)
      setState('success')
    }
  }

  /* ——— SUCCESS STATE ——— */
  if (state === 'success') {
    return (
      <div className="min-h-screen bg-[#121315] flex flex-col items-center justify-center px-6 pb-28 text-center">
        {/* Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-sm">
          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shadow-[0_0_40px_rgba(242,202,80,0.25)]">
            <span className="material-symbols-outlined text-primary text-[40px]">check_circle</span>
          </div>

          {/* Title */}
          <div>
            <h1 className="font-display text-3xl text-primary mb-2">¡Reservación Confirmada!</h1>
            <p className="font-body text-on-surface-variant text-sm leading-relaxed">
              Te esperamos para una noche de arte y sabores únicos.
            </p>
          </div>

          {/* Code */}
          <div className="w-full bg-surface-container rounded-2xl p-5 border border-outline/40">
            <p className="font-body text-xs text-on-surface-variant uppercase tracking-widest mb-2">Código de reservación</p>
            <p className="font-display text-primary text-xl tracking-wider break-all">{codigo}</p>
          </div>

          {/* Details */}
          <div className="w-full bg-surface-container rounded-2xl p-5 border border-outline/40 text-left space-y-3">
            <Row icon="person" label="Nombre" value={form.nombre} />
            <Row icon="group" label="Personas" value={`${form.personas} personas`} />
            <Row icon="schedule" label="Horario" value={form.horario} />
            <Row icon="theater_comedy" label="Experiencia" value="Art & Dine Night" />
          </div>

          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            Recibirás confirmación vía WhatsApp al número proporcionado. Presenta este código al llegar.
          </p>

          <Link
            href="/"
            className="w-full py-4 rounded-2xl bg-primary text-on-primary font-body font-bold text-center tracking-wide shadow-[0_4px_24px_rgba(242,202,80,0.3)] hover:bg-primary/90 transition-colors"
          >
            Ver Carta & Experiencias
          </Link>
        </div>

        <BottomNav active="reservacion" />
      </div>
    )
  }

  /* ——— FORM ——— */
  return (
    <div className="min-h-screen bg-[#121315] flex flex-col pb-28">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#121315]/85 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.45)]">
        <div className="h-16 px-5 flex items-center gap-3">
          <Link
            href="/"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors"
            aria-label="Volver"
          >
            <span className="material-symbols-outlined text-on-surface text-[20px]">arrow_back</span>
          </Link>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-base text-primary tracking-wide leading-none truncate">Art & Dine Night</span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest leading-tight font-body font-bold">Reservación</span>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-20 px-5">
        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden mb-6 h-44">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1208] via-[#1c1612] to-[#121315]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-[20px]">local_dining</span>
              <span className="font-body text-xs text-secondary uppercase tracking-widest font-bold">Experiencia Exclusiva</span>
              <span className="material-symbols-outlined text-primary text-[20px]">local_dining</span>
            </div>
            <h1 className="font-display text-2xl text-on-surface leading-tight">Art & Dine Night</h1>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">Sensaciones Virreinales — Nov 7 & 8</p>
            <div className="mt-1 px-3 py-1 rounded-full border border-primary/40 bg-primary/10">
              <span className="font-body text-primary text-xs font-bold">Lugares Limitados</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Horario chips */}
          <section>
            <label className="block font-body text-xs text-on-surface-variant uppercase tracking-widest mb-3 font-bold">
              Selecciona tu noche
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['Viernes 7 Nov', 'Sábado 8 Nov'].map(opt => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setForm(p => ({ ...p, horario: opt }))}
                  className={`py-4 rounded-2xl border font-body text-sm font-semibold transition-all ${
                    form.horario === opt
                      ? 'bg-primary/15 border-primary text-primary shadow-[0_0_16px_rgba(242,202,80,0.2)]'
                      : 'bg-surface-container border-outline/40 text-on-surface-variant hover:border-primary/50'
                  }`}
                >
                  <span className="block text-xs opacity-70 mb-0.5">🌙</span>
                  {opt}
                </button>
              ))}
            </div>
          </section>

          {/* Personas */}
          <section>
            <label className="block font-body text-xs text-on-surface-variant uppercase tracking-widest mb-3 font-bold">
              Número de personas
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['2', '4', '6', '8'].map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm(p => ({ ...p, personas: n }))}
                  className={`py-3 rounded-2xl border font-body text-sm font-bold transition-all ${
                    form.personas === n
                      ? 'bg-primary/15 border-primary text-primary shadow-[0_0_12px_rgba(242,202,80,0.2)]'
                      : 'bg-surface-container border-outline/40 text-on-surface-variant hover:border-primary/50'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </section>

          {/* Text inputs */}
          <section className="space-y-3">
            <label className="block font-body text-xs text-on-surface-variant uppercase tracking-widest mb-1 font-bold">
              Tus datos
            </label>

            <Field
              icon="person"
              name="nombre"
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <Field
              icon="phone"
              name="whatsapp"
              placeholder="WhatsApp (10 dígitos)"
              value={form.whatsapp}
              onChange={handleChange}
              type="tel"
              required
            />
            <Field
              icon="mail"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              type="email"
              required
            />
          </section>

          {/* Experience badge */}
          <div className="bg-secondary/10 border border-secondary/30 rounded-2xl p-4 flex items-start gap-3">
            <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5 flex-shrink-0">theater_comedy</span>
            <div>
              <p className="font-body text-xs text-secondary font-bold uppercase tracking-wide mb-0.5">Experiencia incluida</p>
              <p className="font-body text-sm text-on-surface">Art & Dine Night - Sensaciones Virreinales</p>
              <p className="font-body text-xs text-on-surface-variant mt-1">Maridaje · Recorrido nocturno · Performance en vivo</p>
            </div>
          </div>

          {/* Error */}
          {state === 'error' && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4">
              <p className="font-body text-sm text-red-400">{errorMsg}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={state === 'loading'}
            className="w-full py-4 rounded-2xl bg-primary text-on-primary font-body font-bold text-base tracking-wide shadow-[0_4px_24px_rgba(242,202,80,0.3)] hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {state === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                Procesando…
              </span>
            ) : (
              'Confirmar Reservación'
            )}
          </button>

          <p className="font-body text-xs text-on-surface-variant text-center leading-relaxed pb-2">
            Al confirmar aceptas nuestras políticas de cancelación. Te contactaremos por WhatsApp para confirmar disponibilidad.
          </p>
        </form>
      </main>

      <BottomNav active="reservacion" />
    </div>
  )
}

/* ——— Helpers ——— */

function Field({
  icon,
  name,
  placeholder,
  value,
  onChange,
  type = 'text',
  required,
}: {
  icon: string
  name: string
  placeholder: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  required?: boolean
}) {
  return (
    <div className="flex items-center gap-3 bg-surface-container border border-outline/40 rounded-2xl px-4 py-3 focus-within:border-primary/60 transition-colors">
      <span className="material-symbols-outlined text-on-surface-variant text-[20px] flex-shrink-0">{icon}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="flex-1 bg-transparent font-body text-sm text-on-surface placeholder:text-on-surface-variant/50 outline-none"
      />
    </div>
  )
}

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary text-[18px] flex-shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="font-body text-xs text-on-surface-variant">{label}</p>
        <p className="font-body text-sm text-on-surface font-medium truncate">{value}</p>
      </div>
    </div>
  )
}
