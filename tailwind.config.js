/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand': '#BF1F2F',
        'brand-soft': '#D64555',
        'brand-dark': '#8F1622',
        'brand-teal': '#00B2A9',
        'brand-teal-soft': '#33C6BE',
        'surface-0': '#0b1326',
        'surface-1': '#131b2e',
        'surface-2': '#1b2438',
        'surface-3': '#2d3449',
        'border-subtle': 'rgba(255,255,255,0.06)',
        'border-default': 'rgba(255,255,255,0.12)',
        'border-strong': 'rgba(255,255,255,0.18)',
        'text-primary': '#FFFFFF',
        'text-secondary': '#95979A',
        'text-muted': '#6b748a',
        'text-disabled': '#3b445a',
        'success': '#3ddc97',
        'warning': '#ffb020',
        'danger': '#ff4d4d',
        'info': '#4da3ff',
      },
      fontFamily: {
        ui: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'elevation-low': '0 2px 8px rgba(0,0,0,0.2)',
        'elevation-md': '0 8px 20px rgba(0,0,0,0.3)',
        'elevation-high': '0 16px 40px rgba(0,0,0,0.4)',
        'elevation-float': '0 20px 60px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
};
