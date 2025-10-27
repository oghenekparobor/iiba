import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary-purple': '#8B5CF6',
        'primary-blue': '#3B82F6',
        'accent-pink': '#EC4899',
        'accent-gold': '#F59E0B',
        
        // Dark Theme Base
        'bg-dark': '#0A0A0F',
        'bg-darker': '#050508',
        'bg-card': '#1A1A24',
        'bg-card-hover': '#252533',
        
        // Text Colors
        'text-primary': '#FFFFFF',
        'text-secondary': '#A1A1B5',
        'text-muted': '#6B6B80',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #EC4899 100%)',
        'gradient-card': 'linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
        'gradient-cta': 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 100%)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

