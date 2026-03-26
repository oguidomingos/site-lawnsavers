import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/30 via-brand-900/20 to-dark-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-brand-900)_0%,_transparent_70%)] opacity-20" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Ready for a Yard You'll
          <br />
          <span className="text-brand-400">Actually Love?</span>
        </h2>
        <p className="mt-5 text-lg text-dark-400 max-w-2xl mx-auto">
          Get a free, no-obligation estimate today. One call is all it takes to
          start your lawn's transformation.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+19012655221"
            className="inline-flex items-center gap-2.5 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white hover:bg-brand-500 transition-colors shadow-xl shadow-brand-600/30"
          >
            <Phone className="h-5 w-5" />
            (901) 265-5221
          </a>
          <a
            href="mailto:lawnsaversmemphis@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Email Us
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
