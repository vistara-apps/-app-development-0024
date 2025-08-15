/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'hsl(220 20% 98%)',
          dark: 'hsl(220 14% 10%)'
        },
        surface: {
          DEFAULT: 'hsl(0 0% 100%)',
          dark: 'hsl(220 13% 18%)'
        },
        primary: {
          DEFAULT: 'hsl(220 70% 50%)',
          dark: 'hsl(220 70% 60%)'
        },
        accent: {
          DEFAULT: 'hsl(145 70% 50%)',
          dark: 'hsl(145 70% 45%)'
        },
        border: {
          DEFAULT: 'hsl(220 13% 91%)',
          dark: 'hsl(220 13% 25%)'
        },
        muted: {
          DEFAULT: 'hsl(220 14% 96%)',
          dark: 'hsl(220 14% 16%)'
        },
        'muted-foreground': {
          DEFAULT: 'hsl(220 8.9% 46.1%)',
          dark: 'hsl(220 8.9% 60%)'
        },
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      fontSize: {
        'display': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '600' }],
        'heading': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.75rem' }],
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.08)',
        'card-dark': '0 2px 8px hsla(0, 0%, 0%, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  variants: {
    extend: {
      backgroundColor: ['dark'],
      textColor: ['dark'],
      borderColor: ['dark'],
    },
  },
}
