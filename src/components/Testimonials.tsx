import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Deanna W.',
    area: 'Bartlett',
    text: 'Lawnsavers completely transformed our front yard. They showed up on time, did an amazing job with the mulch and flowerbed cleanup, and the price was more than fair. Highly recommend!',
  },
  {
    name: 'Marcus T.',
    area: 'Cordova',
    text: 'Best lawn service in Memphis, hands down. Been using them for regular maintenance and my yard has never looked better. Reliable and professional every single time.',
  },
  {
    name: 'Sarah J.',
    area: 'Collierville',
    text: 'We needed sod installed fast before a family event and Lawnsavers delivered. The new lawn looks incredible — you\'d never know it was just installed. True professionals.',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-24 sm:py-32 bg-dark-900/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            What Memphis Homeowners Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-2xl border border-white/5 bg-dark-950/80 p-8 hover:border-brand-500/15 transition-colors duration-300"
            >
              <Quote className="h-8 w-8 text-brand-500/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
                ))}
              </div>

              <p className="text-dark-300 text-sm leading-relaxed mb-6">"{t.text}"</p>

              <div className="border-t border-white/5 pt-4">
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-xs text-dark-500">{t.area}, Memphis</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
