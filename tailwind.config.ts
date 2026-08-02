import type {Config} from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0C',
        surface: '#131316',
        border: '#232326',
        ink: '#F2F2F0',
        'ink-muted': '#8B8B90',
        signal: '#34D399'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)']
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 30% 20%, rgba(242,242,240,0.06), transparent 60%)',
        'avatar-ring':
          'conic-gradient(from 0deg, rgba(242,242,240,0.35), transparent 55%, rgba(242,242,240,0.35))'
      }
    }
  },
  plugins: [
    plugin(({addUtilities}) => {
      addUtilities({
        '.pulse-dot': {
          '@media (prefers-reduced-motion: no-preference)': {
            animation: 'pulse-dot 2.4s ease-in-out infinite'
          }
        }
      });
    })
  ]
};
export default config;
