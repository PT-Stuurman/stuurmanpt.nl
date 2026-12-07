import { lazy, Suspense, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { Button } from '../components/Button'
import { copy, contact, type IntakePlan } from '../content'

const Booking = lazy(() => import('../components/Booking'))

const steps = ['you', 'goal', 'body', 'week'] as const
const titles = ['who are you?', 'what is your goal?', 'your body', 'your week']
const nextLabels = ['next: your goal', 'next: your body', 'next: your week']

const goals = ['get stronger', 'move better', 'less pain', 'lose weight', 'sports performance', 'restart after a break']
const prefs = ['whatsapp', 'email', 'call'] as const
const experiences = ['new', 'now and then', 'already training']
const whens = ['morning', 'evening', 'weekend']
const planOptions: IntakePlan[] = ['1-on-1', '2+ per week', 'duo', 'online', 'not sure yet']

type Form = {
  name: string
  phone: string
  email: string
  pref: (typeof prefs)[number]
  goals: string[]
  twelve: string
  discuss: '' | 'no' | 'yes'
  experience: string
  when: string[]
  plan: IntakePlan | ''
  consent: boolean
}

const empty: Form = { name: '', phone: '', email: '', pref: 'whatsapp', goals: [], twelve: '', discuss: '', experience: '', when: [], plan: '', consent: false }

type Errors = Partial<Record<keyof Form, string>>

function validate(step: number, f: Form): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (f.name.trim().split(/\s+/).filter(Boolean).length < 1 || f.name.trim().length < 2) e.name = 'Enter your name'
    const digits = f.phone.replace(/\D/g, '')
    const ok = (digits.startsWith('0') && digits.length === 10) || (digits.startsWith('31') && digits.length === 11) || (f.phone.trim().startsWith('+') && digits.length >= 8 && digits.length <= 15)
    if (!ok) e.phone = 'Enter a full number, 10 digits'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter an email address like name@example.com'
  }
  if (step === 1 && f.goals.length === 0) e.goals = 'Pick at least one goal'
  if (step === 2 && !f.discuss) e.discuss = 'Choose no or yes'
  if (step === 3) {
    if (!f.experience) e.experience = 'Choose your experience'
    if (!f.consent) e.consent = 'Tick the box so Jaap may contact you'
  }
  return e
}

function message(f: Form) {
  return [
    'hi jaap, i would like to book my free intro.',
    '',
    `name: ${f.name}`,
    `phone: ${f.phone}`,
    `email: ${f.email}`,
    `contact me by: ${f.pref}`,
    `goal: ${f.goals.join(', ')}`,
    f.twelve ? `in 3 months: ${f.twelve}` : '',
    `discuss injuries or a condition in person: ${f.discuss}`,
    `experience: ${f.experience}`,
    f.when.length ? `when: ${f.when.join(', ')}` : '',
    f.plan ? `plan: ${f.plan}` : '',
  ]
    .filter((l) => l !== '')
    .join('\n')
}

function Chip({ active, children, onClick, role = 'checkbox' }: { active: boolean; children: ReactNode; onClick: () => void; role?: 'checkbox' | 'radio' }) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={active}
      onClick={onClick}
      className={`label min-h-[44px] px-4 text-[15px] transition-transform duration-150 active:scale-95 ${active ? 'chamfer text-white [--cut:8px] [--fill:var(--colour-black)]' : 'chamfer-line'}`}
    >
      {children}
    </button>
  )
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-cobalt animate-[shake_0.4s_ease-out]">
      <span aria-hidden="true">⚠</span>
      {msg}
    </p>
  )
}

function Field({ label, error, children, id }: { label: string; error?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-medium">
        {label}
      </label>
      {children}
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  )
}

function Group({ label, error, children, id, kind = 'group' }: { label: string; error?: string; children: ReactNode; id: string; kind?: 'group' | 'radiogroup' }) {
  return (
    <div role={kind} aria-labelledby={`${id}-label`} aria-describedby={error ? `${id}-err` : undefined}>
      <p id={`${id}-label`} className="mb-2 text-[12px] font-medium">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">{children}</div>
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  )
}

const inputClass = (err?: string) =>
  `h-[52px] w-full border bg-white px-4 text-[16px] outline-none placeholder:text-black/40 focus:border-2 focus:border-cobalt ${err ? 'border-2 border-cobalt' : 'border-black'}`

export function Intake() {
  const [step, setStep] = useState(0)
  const [f, setF] = useState<Form>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<null | 'whatsapp' | 'email'>(null)
  const uid = useId()
  const titleRef = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  const i = copy.intake

  useEffect(() => {
    const onChoose = (e: Event) => setF((s) => ({ ...s, plan: (e as CustomEvent<IntakePlan>).detail }))
    window.addEventListener('plan:choose', onChoose)
    return () => window.removeEventListener('plan:choose', onChoose)
  }, [])

  useEffect(() => {
    if (started.current) titleRef.current?.focus()
    started.current = true
  }, [step])

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const toggle = (k: 'goals' | 'when', v: string) => set(k, f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v])

  const next = () => {
    const e = validate(step, f)
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setStep((s) => s + 1)
  }

  const send = (via: 'whatsapp' | 'email') => {
    const e = validate(3, f)
    setErrors(e)
    if (Object.keys(e).length) return
    const text = message(f)
    const url =
      via === 'whatsapp'
        ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${contact.email}?subject=${encodeURIComponent('book my intro · ' + f.name)}&body=${encodeURIComponent(text)}`
    if (via === 'whatsapp') window.open(url, '_blank', 'noopener')
    else window.location.href = url
    setSent(via)
  }

  const fid = (k: keyof Form) => `${uid}-${k}`
  const desc = (k: keyof Form) => (errors[k] ? { 'aria-describedby': `${fid(k)}-err`, 'aria-invalid': true as const } : {})

  return (
    <section id="intake" aria-label="book your intro" className="border-t border-black/10">
      <div className="px-page mx-auto grid max-w-[1440px] gap-10 py-14 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-4">
          <Eyebrow parts={i.eyebrow} />
          <RampHeadline text={i.headline} className="mt-3 max-w-[6ch] text-[clamp(48px,13vw,64px)] lg:text-[clamp(80px,7.6vw,110px)]" />
          <p className="mt-5 max-w-[320px] text-[15px] text-black/80">{contact.calLink ? i.calLine : i.line}</p>
          <ol className="mt-10 hidden space-y-3 text-[14px] lg:block">
            {(contact.calLink ? i.calHow : i.how).map((h, n) => (
              <li key={h} className="flex gap-6">
                <span className="eyebrow pt-0.5">0{n + 1}</span>
                <span>{h}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 hidden text-[13px] lg:block">
            <p className="eyebrow mb-2">rather go direct?</p>
            <p>
              WhatsApp {contact.phoneDisplay}
              <br />
              {contact.email}
            </p>
          </div>
        </div>

        {contact.calLink ? (
          <div className="lg:col-span-7 lg:col-start-6">
            <Eyebrow parts={i.calEyebrow} />
            {/* One sage panel: black label strip on top, the calendar blends into it below. */}
            <div className="clip-chamfer mt-3 bg-sage [--cut:24px] lg:[--cut:40px]">
              <p className="label flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-black px-5 py-3 text-[16px] text-white lg:px-8 lg:pl-14">
                <span>{i.calTitle}</span>
                <span className="text-sage">{i.calMeta}</span>
              </p>
              <div className="px-1 pb-6 pt-2 lg:px-4 lg:pb-10">
                <Suspense fallback={<p className="px-5 py-20 text-[15px] text-black/70">Loading the calendar…</p>}>
                  <Booking calLink={contact.calLink} />
                </Suspense>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-7 lg:col-start-6">
            {/* progress */}
            <ol className="grid grid-cols-4 gap-2" aria-label="steps">
              {steps.map((s, n) => (
                <li key={s} aria-current={n === step ? 'step' : undefined}>
                  <div className="h-[3px] bg-black/15">
                    <div className={`h-full origin-left bg-black transition-transform duration-500 ease-out ${n <= step || sent ? 'scale-x-100' : 'scale-x-0'}`} />
                  </div>
                  <p className={`mt-2 text-[12px] ${n === step ? 'font-medium' : 'text-black/50'}`}>
                    0{n + 1} {s}
                  </p>
                </li>
              ))}
            </ol>

            {sent ? (
              <div className="mt-10" role="status">
                <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="mb-5 animate-[pop_0.5s_ease-out_both]">
                  <path d="M12 0H48V36L36 48H0V12Z" className="fill-sage" />
                  <path d="M14 25l7 7 14-15" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="60" className="animate-[draw_0.5s_ease-out_0.35s_both]" />
                </svg>
                <RampHeadline as="h3" text="thank you" className="text-[48px]" animate />
                <p className="mt-4 max-w-[420px] text-[15px]">
                  Your {sent === 'whatsapp' ? 'WhatsApp message' : 'email'} is ready to send. Press send in the app and Jaap gets back to you within 24 hours.
                </p>
                <button type="button" className="mt-6 min-h-[44px] text-[14px] underline underline-offset-4" onClick={() => setSent(null)}>
                  back to the form
                </button>
              </div>
            ) : (
              <form
                noValidate
                className="mt-8"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (step < 3) next()
                  else send('whatsapp')
                }}
              >
                <div ref={titleRef} tabIndex={-1} className="outline-none">
                  <RampHeadline as="h3" text={titles[step]} className="text-[32px] lg:text-[40px]" from={300} />
                </div>

                <div key={step} className="mt-8 space-y-6 animate-[step-in_0.4s_cubic-bezier(0.2,0.7,0.2,1)]">
                  {step === 0 && (
                    <>
                      <Field id={fid('name')} label="name *" error={errors.name}>
                        <input id={fid('name')} className={inputClass(errors.name)} autoComplete="name" placeholder="first and last name" value={f.name} onChange={(e) => set('name', e.target.value)} {...desc('name')} />
                      </Field>
                      <Field id={fid('phone')} label="phone *" error={errors.phone}>
                        <input id={fid('phone')} className={inputClass(errors.phone)} type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={f.phone} onChange={(e) => set('phone', e.target.value)} {...desc('phone')} />
                      </Field>
                      <Field id={fid('email')} label="email *" error={errors.email}>
                        <input id={fid('email')} className={inputClass(errors.email)} type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" value={f.email} onChange={(e) => set('email', e.target.value)} {...desc('email')} />
                      </Field>
                      <Group id={fid('pref')} label="how should jaap contact you?" kind="radiogroup">
                        {prefs.map((p) => (
                          <Chip key={p} role="radio" active={f.pref === p} onClick={() => set('pref', p)}>
                            {p}
                          </Chip>
                        ))}
                      </Group>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <Group id={fid('goals')} label="your goal *" error={errors.goals}>
                        {goals.map((g) => (
                          <Chip key={g} active={f.goals.includes(g)} onClick={() => toggle('goals', g)}>
                            {g}
                          </Chip>
                        ))}
                      </Group>
                      <Field id={fid('twelve')} label="what do you want to be able to do in 3 months?">
                        <textarea id={fid('twelve')} rows={4} className={`${inputClass()} h-auto py-3`} placeholder="for example: carry my kids up the stairs without back pain" value={f.twelve} onChange={(e) => set('twelve', e.target.value)} />
                      </Field>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Group id={fid('discuss')} label="any injuries, pain or a medical condition? *" error={errors.discuss} kind="radiogroup">
                        <Chip role="radio" active={f.discuss === 'no'} onClick={() => set('discuss', 'no')}>
                          no
                        </Chip>
                        <Chip role="radio" active={f.discuss === 'yes'} onClick={() => set('discuss', 'yes')}>
                          yes, i would like to discuss it
                        </Chip>
                      </Group>
                      <p className="max-w-[460px] text-[13px] text-black/70">
                        {f.discuss === 'yes' ? i.healthNote : 'No details here, please. I go through it with you in person.'}
                      </p>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <Group id={fid('experience')} label="experience *" error={errors.experience} kind="radiogroup">
                        {experiences.map((x) => (
                          <Chip key={x} role="radio" active={f.experience === x} onClick={() => set('experience', x)}>
                            {x}
                          </Chip>
                        ))}
                      </Group>
                      <Group id={fid('when')} label="when suits you?">
                        {whens.map((x) => (
                          <Chip key={x} active={f.when.includes(x)} onClick={() => toggle('when', x)}>
                            {x}
                          </Chip>
                        ))}
                      </Group>
                      <Group id={fid('plan')} label="which plan?" kind="radiogroup">
                        {planOptions.map((x) => (
                          <Chip key={x} role="radio" active={f.plan === x} onClick={() => set('plan', x)}>
                            {x}
                          </Chip>
                        ))}
                      </Group>
                      <div>
                        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[14px]">
                          <input
                            id={fid('consent')}
                            type="checkbox"
                            checked={f.consent}
                            onChange={(e) => set('consent', e.target.checked)}
                            className="mt-0.5 h-5 w-5 shrink-0 appearance-none border border-black bg-white checked:bg-black checked:[background-image:linear-gradient(45deg,transparent_45%,rgb(var(--colour-white))_45%,rgb(var(--colour-white))_55%,transparent_55%)]"
                            {...desc('consent')}
                          />
                          <span>{i.consent}</span>
                        </label>
                        <FieldError id={`${fid('consent')}-err`} msg={errors.consent} />
                      </div>
                    </>
                  )}
                </div>

                <p className="mt-8 text-[12px] text-black/60">{i.privacy}</p>

                <div className="mt-4 flex flex-col gap-3 lg:flex-row-reverse lg:justify-end">
                  {step < 3 ? (
                    <Button type="submit" variant="dark" full className="lg:w-auto lg:min-w-[280px]" icon={<ArrowIcon />}>
                      {nextLabels[step]}
                    </Button>
                  ) : (
                    <>
                      <Button type="submit" full className="lg:w-auto lg:min-w-[240px]">
                        send via whatsapp
                      </Button>
                      <Button type="button" variant="line" full className="lg:w-auto lg:min-w-[220px]" onClick={() => send('email')}>
                        send by email
                      </Button>
                    </>
                  )}
                  {step > 0 && (
                    <button type="button" onClick={() => setStep((s) => s - 1)} className="label flex min-h-[44px] items-center gap-2 text-[16px] lg:mr-4">
                      <ArrowIcon dir="w" /> back
                    </button>
                  )}
                </div>

                {step === 0 && (
                  <div className="mt-10 lg:hidden">
                    <p className="eyebrow mb-2">rather go direct?</p>
                    <div className="flex gap-2">
                      <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="chamfer label flex min-h-[44px] flex-1 items-center px-4 text-[15px] [--cut:8px]">
                        whatsapp
                      </a>
                      <a href={`mailto:${contact.email}`} className="chamfer-line label flex min-h-[44px] flex-1 items-center px-4 text-[15px]">
                        email
                      </a>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
