export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(67, 56, 202, 0.22)',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at top, rgba(99, 102, 241, 0.35), transparent 40%)',
        'hero-gradient': 'radial-gradient(circle at top left, rgba(56, 189, 248, 0.2), transparent 25%), radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.18), transparent 25%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
