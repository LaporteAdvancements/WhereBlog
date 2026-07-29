/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0E', stone: '#15151B', slate: '#22222B',
        mist: '#DAD7D0', dust: '#7C7A76', oxide: '#8E3B27', brass: '#B9A268',
      },
      fontFamily: {
        display: ['Instrument Serif', 'serif'],
        body: ['Newsreader', 'Georgia', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      maxWidth: { shell: '1100px', read: '720px' },
      transitionTimingFunction: { soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
