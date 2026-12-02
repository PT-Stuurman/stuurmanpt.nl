/** Every colour and font comes from src/tokens/tokens.css. No hex values here. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      sand: 'rgb(var(--colour-sand) / <alpha-value>)',
      black: 'rgb(var(--colour-black) / <alpha-value>)',
      cobalt: 'rgb(var(--colour-cobalt) / <alpha-value>)',
      sage: 'rgb(var(--colour-sage) / <alpha-value>)',
      white: 'rgb(var(--colour-white) / <alpha-value>)',
      'photo-fallback': 'rgb(var(--colour-photo-fallback) / <alpha-value>)',
    },
    fontFamily: {
      display: 'var(--font-display)',
      grotesk: 'var(--font-grotesk)',
      narrow: 'var(--font-narrow)',
      ui: 'var(--font-ui)',
    },
    borderRadius: { none: '0', DEFAULT: '0' }, // no rounded corners in the brand
    extend: {},
  },
  plugins: [],
}
