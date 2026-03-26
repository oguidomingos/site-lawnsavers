import { TreePine, CheckCircle } from 'lucide-react'

const highlights = [
  'Locally owned & operated in Memphis',
  'Neighborhood Favorite on Nextdoor',
  'Free estimates, no obligation',
  'Residential & commercial properties',
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto lg:mx-0 rounded-3xl bg-gradient-to-br from-brand-900/40 to-dark-900 border border-white/5 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-800)_0%,_transparent_70%)] opacity-20" />
              <TreePine className="h-32 w-32 text-brand-500/30" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 sm:bottom-8 sm:right-0 lg:-right-4 rounded-2xl border border-white/10 bg-dark-900/90 backdrop-blur-md px-6 py-4 shadow-xl">
              <div className="text-3xl font-bold text-brand-400">11</div>
              <div className="text-sm text-dark-400">Nextdoor Favorites</div>
            </div>
          </div>

          {/* Right — content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-3">
              About Lawnsavers
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Your Neighbors' Favorite<br />Lawn Care Team
            </h2>
            <p className="mt-5 text-dark-400 leading-relaxed">
              Lawnsavers is a Memphis-based lawn care specialist dedicated to keeping
              your yard healthy, clean, and beautiful year-round. From routine
              maintenance to complete landscape transformations, we bring the
              expertise and attention to detail that's made us a Neighborhood
              Favorite across 11 Memphis communities on Nextdoor.
            </p>
            <p className="mt-4 text-dark-400 leading-relaxed">
              We believe every lawn deserves professional care at an honest price.
              That's why we offer free estimates with transparent, upfront pricing
              — no surprises, just great results.
            </p>

            {/* Highlights */}
            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-dark-300">
                  <CheckCircle className="h-5 w-5 text-brand-500 shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
