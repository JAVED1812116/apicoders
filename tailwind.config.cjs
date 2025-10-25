module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brandRed: '#c71b23',
        deepRed: '#b01016',
        dark: '#222429'
      },
      backgroundImage: {
        'hero-curve': 'linear-gradient(135deg,#d92a2f 0%, #b71c21 60%, #551017 100%)'
      }
    }
  },
  plugins: []
}
