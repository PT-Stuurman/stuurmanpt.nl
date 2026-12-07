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
  studio: 'Iconic Studio',
  street: 'Visseringstraat 33',
  city: 'Amsterdam',
  /**
   * Cal.com booking link for the free intro, e.g. 'jaap-stuurman-sksgta/free-intro'.
   * Empty = the site keeps the WhatsApp/email intake form. Set it and the booking calendar replaces the form.
   */
  calLink: 'jaap-stuurman-sksgta/free-intro',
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
    id: '2-per-week',
    name: '2 or more sessions per week',
    price: '€ 95',
    priceNote: 'including vat, per session',
    sub: '2 or more sessions per week',
    bullets: ['60 minutes, just you and Jaap', 'Programme built on your goal', '3 or 6 months commitment'],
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
    sub: '60 minutes, just you and Jaap',
    bullets: ['60 minutes, just you and Jaap', 'Programme built on your goal', '3 or 6 months commitment'],
    group: 'single',
    tag: '01 · strength',
    intake: '1-on-1',
  },
  {
    id: 'duo-training',
    name: 'duo training',
    price: '€ 157,50',
    priceNote: 'per session (€ 78,75 each)',
    sub: 'With a partner, family or colleague',
    bullets: ['Two people, one coach', '60 minutes at your level', 'Great with a partner, family or colleague', '3 or 6 months commitment'],
    group: 'single',
    tag: '02 · together',
    intake: 'duo',
  },
  {
    id: 'online-coaching',
    name: 'online coaching',
    price: '€ 180',
    priceNote: 'including vat, per 4 weeks',
    sub: 'Plan and check-ins remotely',
    bullets: [
      'Plan in the app',
      'Weekly check-in via WhatsApp',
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
    sub: 'Only available in Jan 2027',
    bullets: ['Only available in Jan 2027', '10 sessions of 60 minutes', 'Valid for 4 months', 'Free intake and assessment', 'Share it with a regular training buddy'],
    group: 'single',
    tag: '04 · strength',
    intake: '10-session pass',
  },
]


export const copy = {
  hero: {
    headline: 'stronger than you think',
    eyebrow: ['what is', 'stuurman'],
    line: 'Personal training in Amsterdam West. Strength and mobility, one on one, in a plan that grows with you.',
    badge: 'NSCA-certified personal trainer · your first intro is free',
    side: 'Every rep counts. Every week a step stronger than the last. That is the plan.',
  },
  mission: {
    eyebrow: ['my mission', ''],
    headline: 'small reps for big steps in your life.',
    line: 'Making you strong for real life: the stairs, the bags, your back. With a plan, patience and real attention.',
  },
  plans: {
    eyebrow: ['plans', '4 options'],
    headline: 'choose your plan',
    line: 'Always start with a free intro. Then choose what fits.',
    footnote: 'Tap a plan for all details.',
    sheetFootnote: 'Intro first? It is free.',
  },
  thePlan: {
    eyebrow: ['the stuurman plan', '3 or 6 months'],
    /** Ramp headline kept to 4 words (brand rule: 2 to 5); the rest of the line sits underneath. */
    headline: 'a plan that grows',
    subline: 'with you, week by week.',
    k: 'Strength first. Heavy where it counts, light where it can be. Every session builds on the last.',
    m: 'Mobility too. Hips, back and shoulders that move with you, so strength works outside the studio. Two minutes per side, every day.',
    strength: {
      headline: 'strength you can feel',
      paragraphs: [
        "Strength isn't about the heaviest lift in the room. It's carrying the shopping up the stairs, picking up your kids and still having energy left. That's what I build with you.",
        'I start with your goal and test where you stand: your squat, your hinge, your push and your pull. Then I know what to load and what to fix first.',
        'Heavy where it counts, light where it can be. Every session builds on the last, so you feel it week by week.',
        'No ego lifting, no random workouts. Just a plan that makes you stronger for the life you live.',
      ],
    },
    /** Mobility approach, in jaap's own words, based on his betere mobiliteit course. */
    mobility: {
      headline: 'mobility you can use',
      paragraphs: [
        "Mobility isn't something you stretch into. It's what you get when strength, control and range work together. Making you \"looser\" feels good for a day; building capacity lasts.",
        "So I start with your goal: a deep squat, a pull-up, reaching overhead without that pinch in your shoulder. I test what that movement asks of you and find what's missing.",
        'First you learn to own the range you already have, with active control, slow and fast, before you chase more.',
        'Where you need more range, I build it with strength at the end of it: slow, loaded lengthening and holds, step by step.',
        'And the movement you came for stays in your plan from day one. Lighter, smaller or at another angle, until you can do the real thing.',
        'No quick fix, no magic foam roller. Just joints that do what you ask, for the long run.',
      ],
    },
  },
  founder: {
    eyebrow: ['meet jaap', ''],
    name: 'jaap stuurman',
    role: 'NSCA-certified personal trainer, Iconic Studio Amsterdam',
    quote: '“I started with one question for every client: where do you want to be stronger a year from now?”',
    lines: [
      'jaap has trained people who want to get stronger for years.',
      'from first deadlift to marathon, from office to building site.',
      'one plan, one coach and a step every week.',
    ],
    approach: ['Intro, free', 'Strength and mobility assessment', 'Your plan, week by week'],
    story: {
      headline: 'strength that lasts',
      paragraphs: [
        "I'm Jaap. I've been lifting since I was fifteen, mostly because I wanted to look less like a two-metre beanpole. Building muscle never came easy for me, and that taught me patience and a lot about what actually works.",
        "For years I worked as a freelance marketing and communications consultant in entertainment and media. It was fun and fast-paced, with too little sleep. At 48 it caught up with me, recovered from a burnout and I started thinking about what I wanted to do with my working life. At 50 I changed course: I started my internship as a personal trainer at Omnia Personal Training in Amsterdam. I haven't looked back since.",
        "What I love most about this job is the people. Someone who couldn't do a single push-up now does ten. A client finally feels their hips move freely in a squat. A shoulder that used to catch now moves smoothly through the whole range. Someone realises they're stronger than they were last month. Moments like that make my day.",
        "My own training shows what's possible. In the past two years, in my early fifties, I've added almost 5 kg of lean muscle through better food, smart programming and mobility work that builds real capacity. Strength and mobility keep you capable for the long run, and you can start at any point.",
        "I'm an NSCA-certified personal trainer and have completed several mobility courses with Betere Mobiliteit. In practice, I start by testing where you stand and finding what's holding you back. Then I build you up step by step: heavy where it can be, careful where it needs to be. And there's always room for a good laugh along the way.",
        "Since October I've been working independently from Iconic Studio in Amsterdam. I'd love to help you get stronger.",
      ],
      cta: 'book a free strength and mobility test',
    },
  },
  longRun: {
    headline: 'strong for the long run',
    intro: 'Strength and mobility decide how well you keep moving, year after year.',
    paragraphs: [
      "Muscle doesn't just stay. From your thirties on, you slowly lose it unless you give your body a reason to keep it, and strength fades faster than muscle does. You notice it in small things first: a heavy suitcase, a low chair, getting up off the floor. The good news is that your body responds to training at any age. People in their nineties have doubled their strength in a few months of serious lifting.",
      "Strength alone isn't the whole story. If a joint has lost its range, you end up working around it until something gives. So I look for where your movement gets stuck, in the hips, the ankles, the shoulders or the spine, and I fix it. Mobility work isn't a separate stretching session with me. It's built into every workout, between the heavy sets.",
      "The rest is simple and measurable. I test where you stand, you train with progressive load and I track your numbers, so you can see yourself getting stronger.",
      "I'm in my fifties, I'm two metres tall, and I train the way I coach. I want you to be able to carry your own groceries, play on the floor with the kids, and say yes to whatever comes next.",
    ],
    close: 'curious where you stand?',
  },
  quote: 'Trained by Jaap. No tricks, just a plan that fits your week and makes you a step stronger every week.',
  poster: {
    lines: ['strong', 'stronger', 'strongest'],
  },
  stories: {
    eyebrow: ['client stories', '6 clients'],
    headline: 'in their words',
    line: 'What the people I train say, in their own words. Where a review is shortened, you see […].',
    more: 'read all 6 stories',
    less: 'show fewer',
    /** Quotes are verbatim from Jaap's clients. "result" is the short ramped line above each quote. */
    items: [
      {
        name: 'Riley',
        focus: 'strength',
        span: '10 months',
        result: 'as strong as at 18',
        quote: 'I was 44 years old and led a very sedentary life […]. 10 months later I am as strong as I was when I was 18 in the Australian Army. […] Training with Jaap has been an absolute delight.',
      },
      {
        name: 'Kai Jules',
        focus: 'strength',
        span: '6.5 months',
        result: 'pain gone, muscle on',
        quote: "I came […] with a nagging shoulder injury and insecurity about my body. […] 6.5 months on I'm still here training with Jaap. With his knowledge and guidance, I've managed to eradicate my shoulder pain and gained significant muscle mass despite always thinking I was a hard gainer.",
      },
      {
        name: 'Anderson Vila Nova',
        focus: 'mobility',
        span: '',
        result: 'back to strength',
        quote: "Jaap really educated me on how to deal with my shoulder problems through mobility exercises. In a short time we built a very strong basis with mobility so I'm now able to continue with my strength exercises. Jaap communicates well and is very clear on his professional approach. I felt confident that I was in good hands from the first day until the last.",
      },
      {
        name: 'Ilana Bergstrom',
        focus: 'mobility',
        span: '5 sessions',
        result: 'stronger shoulders',
        quote: 'Five stars for Jaap who is a knowledgeable, patient, and enthusiastic trainer […]. Over the course of five sessions (plus lots of homework!) he greatly helped me improve my shoulder strength and mobility, which is exactly what I was hoping for.',
      },
      {
        name: 'Eran Geva',
        focus: 'strength',
        span: '',
        result: 'a plan that stays fresh',
        quote: 'My experience working with Jaap has been outstanding. He understands my goals, keeps me accountable, and regularly refreshes my training plan every couple of weeks so things stay effective and motivating. […] Every session with him is challenging but fun thanks to his great personality and coaching style.',
      },
      {
        name: 'Daniel Bell',
        focus: 'strength',
        span: '',
        result: 'more muscle',
        quote: 'Jaap has given me great programs to help me build muscle and guidance in good eating habits.',
      },
    ],
  },
  faq: {
    eyebrow: ['faq', '8 questions'],
    headline: 'good to know',
    items: [
      {
        q: "I've never lifted weights. Is this for me?",
        a: 'Yes. I start where you are, not where the gym crowd is. I test your squat, your hinge, your push and your pull, then build you up step by step. No ego lifting, no random workouts.',
      },
      {
        q: 'Why strength and mobility together?',
        a: "Because one doesn't work without the other. Strength without range means working around a stiff hip or shoulder until something gives. Range without strength doesn't hold. So mobility isn't a separate stretching session with me: it's built into every workout, between the heavy sets.",
      },
      {
        q: 'I have an injury or pain. Can I still train?',
        a: 'Often, yes. Tell me about it at your free intro. I do a health check (PAR-Q+) with you before your first session, and sometimes I ask your GP first. Then I build your plan around what your body can do today.',
      },
      {
        q: 'Am I too old or too unfit to start?',
        a: "No. Your body responds to strength training at any age. I'm in my fifties myself and still getting stronger. We start from where you are now.",
      },
      {
        q: 'What happens at the free intro?',
        a: "We meet for 60 minutes at Iconic Studio in Amsterdam West. I test your strength and mobility, ask about your goal and tell you which plan fits. It's free and you don't commit to anything. Pick a time in the calendar below.",
      },
      {
        q: 'Which plan fits me?',
        a: 'Training 2 or more times a week gets you there fastest (€ 95 per session). Once a week works too (€ 105). Train with a partner or friend in a duo (€ 78,75 each), or train on your own with online coaching (€ 180 per 4 weeks). Not sure? We decide together at your intro.',
      },
      {
        q: "How do I know I'm getting stronger?",
        a: 'You see it in your numbers. I test where you stand at the start, you train with progressive load and I track your numbers, so you can see your progress week by week. And you feel it: on the stairs, with the bags, in your back.',
      },
      {
        q: 'How long do I commit, and can I cancel?',
        a: 'Plans run for 3 or 6 months, so you have time to see real progress. Need to move a session? Send me a WhatsApp as early as you can.',
      },
    ],
  },
  intake: {
    eyebrow: ['intake', '2 minutes'],
    headline: 'book your intro',
    line: 'Jaap gets back to you within 24 hours by WhatsApp or email.',
    /** Used instead of line/how once contact.calLink is set. */
    calLine: 'Pick a time that suits you. It goes straight into my calendar.',
    calEyebrow: ['pick a time', 'free'],
    calTitle: 'free intro',
    calMeta: '60 minutes · iconic studio, amsterdam west',
    calHow: ['Pick a day and time.', 'Answer a few short questions.', 'Free intro and intake in the studio.'],
    how: ['You fill in this form.', 'Jaap texts or emails within 24 hours.', 'Free intro and intake in the studio.'],
    privacy: 'I only use your details to contact you. Health questions wait for the intake, not this form.',
    healthNote: 'If yes, I do the health check (PAR-Q+) with you at your first session. Sometimes I ask your GP first.',
    consent: 'I agree that Stuurman PT may use my details to contact me.',
  },
}
