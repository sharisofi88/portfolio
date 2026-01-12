import { Github } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Avatar */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
              <img
                src="/images/young-woman-web-designer-professional-portrait.jpg"
                alt="Шарипова Резеда"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Name and title */}
        <div className="space-y-4 mb-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance">
            Шарипова Резеда
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium">Веб-дизайнер</p>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            21 год • Создаю современные и функциональные веб-интерфейсы. Превращаю идеи в pixel-perfect дизайн с
            вниманием к деталям и пользовательскому опыту.
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/sharisofi88"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-foreground"
          >
            <Github className="w-5 h-5" />
            <span className="font-medium">GitHub</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
