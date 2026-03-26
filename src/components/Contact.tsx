import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(901) 265-5221',
    href: 'tel:+19012655221',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'lawnsaversmemphis@gmail.com',
    href: 'mailto:lawnsaversmemphis@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Memphis, TN & surrounding areas',
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat · 7 AM – 6 PM',
    href: undefined,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-dark-900/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-3">
              Get In Touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Let's Talk About<br />Your Lawn
            </h2>
            <p className="mt-4 text-dark-400 max-w-md">
              Ready for a free estimate? Have questions about our services? Reach out
              — we'd love to hear from you.
            </p>
          </div>

          {/* Right — contact cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactInfo.map((item) => {
              const Wrapper = item.href ? 'a' : 'div'
              return (
                <Wrapper
                  key={item.label}
                  {...(item.href ? { href: item.href } : {})}
                  className="rounded-2xl border border-white/5 bg-dark-950/80 p-6 hover:border-brand-500/20 transition-colors duration-300"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="text-xs text-dark-500 uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="text-sm font-medium text-white">{item.value}</div>
                </Wrapper>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
