import { Phone, ArrowDown, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/40 via-dark-950/80 to-dark-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-brand-900)_0%,_transparent_60%)] opacity-30" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-sm text-brand-400 mb-8">
          <Star className="h-3.5 w-3.5 fill-brand-400" />
          <span>Neighborhood Favorite in 11 Areas · Memphis, TN</span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
          style={{ animationDelay: '0.1s' }}
        >
          Memphis's Lawn
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">
            Rescue Team
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-up mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-dark-400 leading-relaxed"
          style={{ animationDelay: '0.2s' }}
        >
          Professional lawn maintenance, landscaping, and sod installation trusted
          by neighborhoods across Memphis. Your yard deserves the best.
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="tel:+19012655221"
            className="inline-flex items-center gap-2.5 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white hover:bg-brand-500 transition-colors shadow-xl shadow-brand-600/30 hover:shadow-brand-500/40"
          >
            <Phone className="h-5 w-5" />
            Call for Free Estimate
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors"
          >
            View Services
          </a>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-up mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          style={{ animationDelay: '0.4s' }}
        >
          {[
            { value: '11', label: 'Neighborhoods' },
            { value: '8+', label: 'Services' },
            { value: '5★', label: 'Rated' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-dark-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in mt-16" style={{ animationDelay: '1s' }}>
          <a href="#services" className="inline-flex flex-col items-center gap-2 text-dark-600 hover:text-dark-400 transition-colors">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
