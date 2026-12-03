/**
 * All website copy and every placeholder in one place.
 * Copy comes word for word from context/03-copy-deck.md.
 * Anything marked PLACEHOLDER needs real data from jaap before launch.
 */

export const contact = {
  email: 'jaap.stuurman@gmail.com',
  phoneDisplay: '06 53 41 60 66',
  /** WhatsApp number, digits only with country code, no +. */
  whatsapp: '31653416066',
  instagram: '@jaapstuurman',
  instagramUrl: 'https://www.instagram.com/jaapstuurman',
  kvk: '34350826',
  studio: 'iconic studio',
  street: 'visseringstraat 33',
  city: 'amsterdam',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Iconic+Studio+Visseringstraat+33+Amsterdam',
}

export type PlanGroup = 'programme' | 'single' | 'alongside'
export type IntakePlan = '1-on-1' | 'duo' | '2+ per week' | 'online' | '10-session pass' | 'not sure yet'

export type Plan = {
  id: string
  name: string
  /** PLACEHOLDER prices. */
  price: string
  priceNote: string
  sub: string
  bullets: string[]
  group: PlanGroup
  tag: string
  featured?: boolean
  intake: IntakePlan
}

export const plans: Plan[] = [
  {
    id: '12-week-plan',
    name: '2 or more sessions per week',
    price: '€ 95',
    priceNote: 'including vat, per session',
    sub: '2 or more sessions per week',
    bullets: ['60 minutes, just you and jaap', 'programme built on your goal', '3 or 6 months commitment'],
    group: 'programme',
    tag: 'most chosen · programme',
    featured: true,
    intake: '2+ per week',
  },
  {
    id: '1-on-1-session',
    name: '1-on-1 session',
    price: '€ 105',
    priceNote: 'including vat, per session',
    sub: '60 minutes, just you and jaap',
    bullets: ['60 minutes, just you and jaap', 'programme built on your goal', '3 or 6 months commitment'],
    group: 'single',
    tag: '01 · strength',
    intake: '1-on-1',
  },
  {
    id: 'duo-training',
    name: 'duo training',
    price: '€ 157,50',
    priceNote: 'per session (€ 78,75 each)',
    sub: 'with a partner, family or colleague',
    bullets: ['two people, one coach', '60 minutes at your level', 'great with a partner, family or colleague', '3 or 6 months commitment'],
    group: 'single',
    tag: '02 · together',
    intake: 'duo',
  },
  {
    id: 'online-coaching',
    name: 'online coaching',
    price: '€ 180',
    priceNote: 'including vat, per 4 weeks',
    sub: 'plan and check-ins remotely',
    bullets: [
      'plan in the app',
      'weekly check-in via whatsapp',
      '2 weekly video feedback on your technique',
      '1 studio workout per 4 weeks (if possible)',
      '3 or 6 months commitment',
    ],
    group: 'alongside',
    tag: '03 · online',
    intake: 'online',
  },
]

/**
 * Parked offers: not shown on the site. Move an entry back into `plans`
 * (and into the desktop order / mobile group in Plans.tsx) to bring it back.
 */
export const parkedPlans: Plan[] = [
  {
    id: '10-session-pass',
    name: 'fit 2027 10-session pass',
    price: '€ 750',
    priceNote: '€ 75 per session',
    sub: 'only available in jan 2027',
    bullets: ['only available in jan 2027', '10 sessions of 60 minutes', 'valid for 4 months', 'free intake and assessment', 'share it with a regular training buddy'],
    group: 'single',
    tag: '04 · strength',
    intake: '10-session pass',
  },
]

export const planFilters: { id: 'all' | PlanGroup; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'programme', label: 'programme' },
  { id: 'single', label: 'single sessions' },
  { id: 'alongside', label: 'alongside your training' },
]

export const copy = {
  hero: {
    headline: 'stronger than you think',
    eyebrow: ['what is', 'stuurman'],
    line: 'personal training in amsterdam west. strength and mobility, one on one, in a plan that grows with you.',
    side: 'every rep counts. every week a step stronger than the last. that is the plan.',
  },
  mission: {
    eyebrow: ['my mission', ''],
    headline: 'small reps for big steps in your life.',
    line: 'making you strong for real life: the stairs, the bags, your back. with a plan, patience and real attention.',
  },
  plans: {
    eyebrow: ['plans', '4 options'],
    headline: 'choose your plan',
    line: 'always start with a free intro. then choose what fits.',
    footnote: 'tap a plan for all details.',
    sheetFootnote: 'intro first? it is free.',
  },
  thePlan: {
    eyebrow: ['the stuurman plan', '12 weeks'],
    /** Ramp headline kept to 4 words (brand rule: 2 to 5); the rest of the line sits underneath. */
    headline: 'a plan that grows',
    subline: 'with you, week by week.',
    k: 'strength first. heavy where it counts, light where it can be. every session builds on the last.',
    m: 'mobility too. hips, back and shoulders that move with you, so strength works outside the studio. two minutes per side, every day.',
    strength: {
      headline: 'strength you can feel',
      paragraphs: [
        "strength isn't about the heaviest lift in the room. it's carrying the shopping up the stairs, picking up your kids and still having energy left. that's what i build with you.",
        'i start with your goal and test where you stand: your squat, your hinge, your push and your pull. then i know what to load and what to fix first.',
        'heavy where it counts, light where it can be. every session builds on the last, so you feel it week by week.',
        'no ego lifting, no random workouts. just a plan that makes you stronger for the life you live.',
      ],
    },
    /** Mobility approach, in jaap's own words, based on his betere mobiliteit course. */
    mobility: {
      headline: 'mobility you can use',
      paragraphs: [
        "mobility isn't something you stretch into. it's what you get when strength, control and range work together. making you \"looser\" feels good for a day; building capacity lasts.",
        "so i start with your goal: a deep squat, a pull-up, reaching overhead without that pinch in your shoulder. i test what that movement asks of you and find what's missing.",
        'first you learn to own the range you already have, with active control, slow and fast, before you chase more.',
        'where you need more range, i build it with strength at the end of it: slow, loaded lengthening and holds, step by step.',
        'and the movement you came for stays in your plan from day one. lighter, smaller or at another angle, until you can do the real thing.',
        'no quick fix, no magic foam roller. just joints that do what you ask, for the long run.',
      ],
    },
  },
  founder: {
    eyebrow: ['about jaap', ''],
    name: 'jaap stuurman',
    role: 'nsca-certified personal trainer, iconic studio amsterdam',
    quote: '“i started with one question for every client: where do you want to be stronger a year from now?”',
    lines: [
      'jaap has trained people who want to get stronger for years.',
      'from first deadlift to marathon, from office to building site.',
      'one plan, one coach and a step every week.',
    ],
    approach: ['intro, free', 'strength and mobility assessment', 'your plan, week by week'],
    story: {
      headline: 'strength that lasts',
      paragraphs: [
        "i'm jaap. i've been lifting since i was fifteen, mostly because i wanted to look less like a two-metre beanpole. building muscle never came easy for me, and that taught me patience and a lot about what actually works.",
        "for years i worked as a freelance marketing and communications consultant in entertainment and media. it was fun and fast-paced, with too little sleep. at 48 it caught up with me, and i started thinking about what i wanted to do with my days. at 50 i changed course: i trained as a personal trainer and started at omnia personal training in amsterdam. i haven't looked back since.",
        "what i love most about this job is the people. someone who couldn't do a single push-up now does ten. a client finally feels their hips move freely in a squat. a shoulder that used to catch now moves smoothly through the whole range. someone realises they're stronger than they were last month. moments like that make my day.",
        "my own training shows what's possible. in the past two years, in my early fifties, i've added almost 5 kg of lean muscle through better food, smart programming and mobility work that builds real capacity. strength and mobility keep you capable for the long run, and you can start at any point.",
        "i'm an nsca-certified personal trainer and have completed several mobility courses with betere mobiliteit. in practice, i start by testing where you stand and finding what's holding you back. then i build you up step by step: heavy where it can be, careful where it needs to be. and there's always room for a good laugh along the way.",
        "since october i've been working independently from iconic studio in amsterdam. i'd love to help you get stronger.",
      ],
      cta: 'book a free strength and mobility test',
    },
  },
  longRun: {
    headline: 'strong for the long run',
    intro: 'strength and mobility decide how well you keep moving, year after year.',
    paragraphs: [
      "muscle doesn't just stay. from your thirties on, you slowly lose it unless you give your body a reason to keep it, and strength fades faster than muscle does. you notice it in small things first: a heavy suitcase, a low chair, getting up off the floor. the good news is that your body responds to training at any age. people in their nineties have doubled their strength in a few months of serious lifting.",
      "strength alone isn't the whole story. if a joint has lost its range, you end up working around it until something gives. so i look for where your movement gets stuck, in the hips, the ankles, the shoulders or the spine, and i fix it. mobility work isn't a separate stretching session with me. it's built into every workout, between the heavy sets.",
      "the rest is simple and measurable. i test where you stand, you train with progressive load and i track your numbers, so you can see yourself getting stronger.",
      "i'm in my fifties, i'm two metres tall, and i train the way i coach. i want you to be able to carry your own groceries, play on the floor with the kids, and say yes to whatever comes next.",
    ],
    close: 'curious where you stand?',
  },
  quote: 'trained by jaap. no tricks, just a plan that fits your week and makes you a step stronger every week.',
  poster: {
    top: ['breathe better', 'train smarter', '&', 'sleep better.'],
    lines: ['strong', 'stronger', 'strongest'],
    bottom: 'between stimulus & response is space to grow.',
  },
  intake: {
    eyebrow: ['intake', '2 minutes'],
    headline: 'book your intro',
    line: 'jaap gets back to you within 24 hours by whatsapp or email.',
    how: ['you fill in this form.', 'jaap texts or emails within 24 hours.', 'free intro and intake in the studio.'],
    privacy: 'i only use your details to contact you. health questions wait for the intake, not this form.',
    healthNote: 'if yes, i do the health check (par-q+) with you at your first session. sometimes i ask your gp first.',
    consent: 'i agree that stuurman pt may use my details to contact me.',
  },
}
