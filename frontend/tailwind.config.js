/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F172A',
          dark: '#020617',
          light: '#1E40AF',
        },
        sapphire: {
          DEFAULT: '#1E40AF',
          light: '#2563EB',
          dark: '#1E3A8A',
          soft: '#EFF6FF',
        },
        teal: {
          DEFAULT: '#0F766E',
          light: '#14B8A6',
          dark: '#115E59',
          soft: '#F0FDFA',
        },
        saffron: {
          DEFAULT: '#1E40AF',
          light: '#3B82F6',
          dark: '#1E3A8A',
        },
        heritage: {
          green: '#0F766E',
          light: '#14B8A6',
          dark: '#115E59',
        },
        alabaster: {
          DEFAULT: '#F8FAFC',
          card: '#FFFFFF',
          dark: '#F1F5F9',
        },
        charcoal: {
          DEFAULT: '#0F172A',
          dark: '#020617',
          light: '#475569',
        },
        govborder: '#CBD5E1',
        govmuted: '#64748B',
        govsuccess: '#0F766E',
        govwarning: '#B45309',
        goverror: '#B91C1C',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
