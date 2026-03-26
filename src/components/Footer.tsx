import { TreePine } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-dark-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <TreePine className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Lawn<span className="text-brand-400">savers</span>
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-8">
            {['Services', 'About', 'Reviews', 'Contact'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="text-sm text-dark-500 hover:text-dark-300 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-sm text-dark-600">
            &copy; {new Date().getFullYear()} Lawnsavers. Memphis, TN.
          </p>
        </div>
      </div>
    </footer>
  )
}
