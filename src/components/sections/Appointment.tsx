import { motion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Clock } from 'lucide-react'
import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { businessTypes, legalRequirements, timeSlots } from '../../data/content'
import { Button } from '../ui/Button'
import { Reveal, SectionHeading } from '../ui/SectionHeading'

const inputClass =
  'w-full rounded-xl border border-navy/10 dark:border-white/15 bg-white/80 dark:bg-navy/40 px-4 py-3 text-sm text-navy dark:text-cream placeholder:text-navy-muted/60 dark:placeholder:text-cream/40 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all'

function buildCalendarDays(year: number, month: number) {
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const startPad = first.getDay()
  const days: (number | null)[] = []
  for (let i = 0; i < startPad; i++) days.push(null)
  for (let d = 1; d <= last.getDate(); d++) days.push(d)
  return days
}

export function Appointment() {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())
  const [selectedDay, setSelectedDay] = useState<number | null>(today.getDate())
  const [selectedTime, setSelectedTime] = useState<string>(timeSlots[2])
  const [consultationType, setConsultationType] = useState<'online' | 'office'>('online')
  const [submitted, setSubmitted] = useState(false)

  const days = useMemo(() => buildCalendarDays(year, month), [year, month])
  const monthLabel = new Date(year, month).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const preferredDate =
    selectedDay != null
      ? `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`
      : ''

  const shiftMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1)
    setMonth(next.getMonth())
    setYear(next.getFullYear())
    setSelectedDay(null)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="appointment"
      className="section-padding bg-navy text-cream relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(201,162,39,0.12),transparent_55%)]" />

      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Engagement"
          title="Book a Consultation"
          description="Share a few details and select your preferred schedule. Our team will confirm within one business day."
          light
        />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center glass-dark rounded-3xl p-10 border border-gold/30"
          >
            <CheckCircle2 className="h-14 w-14 text-gold mx-auto mb-4" />
            <h3 className="font-display text-2xl font-semibold mb-2">Request Received</h3>
            <p className="text-cream/70 mb-6">
              Thank you. We will contact you shortly to confirm your consultation.
            </p>
            <Button type="button" onClick={() => setSubmitted(false)}>
              Book Another
            </Button>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid lg:grid-cols-5 gap-8 lg:gap-10 items-start"
          >
            <Reveal className="lg:col-span-3 space-y-5" direction="left">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" htmlFor="fullName" required>
                  <input id="fullName" name="fullName" required className={inputClass} placeholder="Your full name" />
                </Field>
                <Field label="Email" htmlFor="email" required>
                  <input id="email" name="email" type="email" required className={inputClass} placeholder="you@company.com" />
                </Field>
                <Field label="Phone" htmlFor="phone" required>
                  <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="+91 98765 43210" />
                </Field>
                <Field label="Company Name" htmlFor="company">
                  <input id="company" name="company" className={inputClass} placeholder="Organisation" />
                </Field>
                <Field label="Business Type" htmlFor="businessType">
                  <select id="businessType" name="businessType" className={inputClass}>
                    {businessTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Legal Requirement" htmlFor="legalReq">
                  <select id="legalReq" name="legalReq" className={inputClass}>
                    {legalRequirements.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div>
                <p className="mb-3 text-sm font-medium text-cream/80">Consultation Type</p>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: 'online', label: 'Online' },
                      { id: 'office', label: 'Office Visit' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConsultationType(opt.id)}
                      className={`rounded-xl px-4 py-3 text-sm font-semibold border transition-all ${
                        consultationType === opt.id
                          ? 'border-gold bg-gold/15 text-gold'
                          : 'border-white/15 text-cream/70 hover:border-gold/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="consultationType" value={consultationType} />
              </div>

              <Field label="Message" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Briefly describe your matter…"
                />
              </Field>

              <input type="hidden" name="preferredDate" value={preferredDate} />
              <input type="hidden" name="preferredTime" value={selectedTime} />
            </Reveal>

            <Reveal className="lg:col-span-2" direction="right" delay={0.1}>
              <div className="glass-dark rounded-3xl p-5 md:p-6 border border-white/10 sticky top-28">
                <div className="flex items-center gap-2 mb-5 text-gold">
                  <CalendarDays className="h-5 w-5" />
                  <h3 className="font-display text-lg font-semibold text-cream">Select Date & Time</h3>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    className="h-8 w-8 rounded-lg border border-white/15 hover:border-gold text-cream/80"
                    aria-label="Previous month"
                  >
                    ‹
                  </button>
                  <p className="font-medium text-sm text-cream">{monthLabel}</p>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    className="h-8 w-8 rounded-lg border border-white/15 hover:border-gold text-cream/80"
                    aria-label="Next month"
                  >
                    ›
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs text-cream/50 mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <span key={d} className="py-1">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 mb-6">
                  {days.map((day, i) => {
                    if (day == null) return <span key={`e-${i}`} />
                    const isPast =
                      new Date(year, month, day) <
                      new Date(today.getFullYear(), today.getMonth(), today.getDate())
                    const isSelected = selectedDay === day
                    return (
                      <button
                        key={`${year}-${month}-${day}`}
                        type="button"
                        disabled={isPast}
                        onClick={() => setSelectedDay(day)}
                        className={`aspect-square rounded-lg text-sm transition-all ${
                          isSelected
                            ? 'bg-gold text-navy font-semibold'
                            : isPast
                              ? 'text-cream/25 cursor-not-allowed'
                              : 'text-cream/80 hover:bg-white/10'
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>

                <div className="flex items-center gap-2 mb-3 text-gold">
                  <Clock className="h-4 w-4" />
                  <p className="text-sm font-medium text-cream">Preferred Time</p>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`rounded-lg px-2 py-2 text-xs font-medium border transition-all ${
                        selectedTime === slot
                          ? 'border-gold bg-gold/15 text-gold'
                          : 'border-white/10 text-cream/65 hover:border-gold/40'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                <Button type="submit" className="w-full !py-4 text-base">
                  Book Appointment
                </Button>
              </div>
            </Reveal>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-cream/80">
        {label}
        {required && <span className="text-gold ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}
