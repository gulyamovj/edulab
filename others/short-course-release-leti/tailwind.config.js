// import { withTV } from 'tailwind-variants/dist/transformer'

/* eslint-disable @typescript-eslint/no-var-requires */
/** @type {import('tailwindcss').Config} */

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    fontFamily: {
      heading: ['Inter', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
      descriptor: ['Inter', 'sans-serif'],
    },
    extend: {
      keyframes: ({ theme }) => ({
        'slide-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-collapsible-content-height)' },
        },
        'slide-up': {
          from: { height: 'var(--radix-collapsible-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'slide-left': {
          '0%': {
            transform: 'translateX(10px)',
            opacity: '0',
          },
          '100%': {
            transform: 'translateX(0px)',
            opacity: '1',
          },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        shimmer: {
          '0%': {
            backgroundPosition: '-700px 0',
          },
          '100%': {
            backgroundPosition: '700px 0',
          },
        },
        'caret-blink': {
          '0%, 70%, 100%': { opacity: '1' },
          '20%, 50%': { opacity: '0' },
        },
      }),
      animation: {
        shimmer: 'shimmer 1.3s linear infinite',
        'fade-in': '300ms cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-out': '300ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-left': 'slide-left 300ms ease both',
        'slide-down': 'slide-down 300ms cubic-bezier(0.87, 0, 0.13, 1)',
        'slide-up': 'slide-up 300ms cubic-bezier(0.87, 0, 0.13, 1)',
        'accordion-down': 'accordion-down 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
        'accordion-up': 'accordion-up 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
        'caret-blink': 'caret-blink 1.25s ease-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('tailwindcss-animate')]
}
