import { Award, Wrench, Clock, DollarSign } from 'lucide-react'

const reasons = [
  {
    icon: Award,
    title: '11 Neighborhood Favorites',
    description:
      'Voted Neighborhood Favorite on Nextdoor across 11 Memphis communities — real trust from real neighbors.',
  },
  {
    icon: Wrench,
    title: 'Complete Lawn Care',
    description:
      'From routine maintenance to full landscaping, one team handles everything your yard needs.',
  },
  {
    icon: Clock,
    title: 'Reliable Service',
    description:
      'Show up on time, every time. Consistent schedules and clear communication you can count on.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description:
      'Premium results without the premium price tag. Free estimates with no hidden fees.',
  },
]

export default function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32 bg-dark-900/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Memphis Trusts
              <br />
              <span className="text-brand-400">Lawnsavers</span>
            </h2>
            <p className="mt-4 text-lg text-dark-400 max-w-md">
              We've earned our reputation one yard at a time. Here's why Memphis homeowners keep coming back.
            </p>
          </div>

          {/* Right — cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-2xl border border-white/5 bg-dark-950/80 p-6 hover:border-brand-500/20 transition-colors duration-300"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                  <reason.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1.5">{reason.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
