import { Scissors, Leaf, Flower2, TreeDeciduous, Axe, Layers } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Lawn Maintenance',
    description: 'Regular mowing, edging, and trimming to keep your lawn pristine all season long.',
  },
  {
    icon: Leaf,
    title: 'Leaf Removal',
    description: 'Thorough leaf cleanup that protects your lawn from damage and keeps your yard looking sharp.',
  },
  {
    icon: Flower2,
    title: 'Mulch & Flowerbed',
    description: 'Fresh mulch installation and flowerbed cleanup and design to elevate your curb appeal.',
  },
  {
    icon: TreeDeciduous,
    title: 'Landscaping',
    description: 'Custom landscape design and installation that transforms your outdoor space completely.',
  },
  {
    icon: Axe,
    title: 'Shrub Removal',
    description: 'Safe, clean removal of overgrown shrubs and hedges with full debris hauling.',
  },
  {
    icon: Layers,
    title: 'Sod Installation',
    description: 'Premium sod installed for an instant, lush green lawn — no waiting for seed to grow.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      {/* Subtle top gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Complete Lawn &amp; Landscape Services
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            From weekly mowing to full landscape overhauls — we handle it all so you don't have to.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-brand-500/20 transition-all duration-300"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Icon */}
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                <service.icon className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-dark-400 leading-relaxed">{service.description}</p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
