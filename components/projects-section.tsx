import { ExternalLink, Gamepad2, LayoutDashboard, Database, Copy } from "lucide-react"

const projects = [
  {
    title: "Дашборд",
    description: "Интерактивная панель управления с графиками и аналитикой",
    icon: LayoutDashboard,
    url: "https://dashboard-two-phi-88.vercel.app/",
    tags: ["React", "Dashboard", "Charts"],
  },
  {
    title: "Игра-платформер",
    description: "2D платформер с анимацией и игровой механикой",
    icon: Gamepad2,
    url: "https://game-git-six.vercel.app/",
    tags: ["JavaScript", "Game Dev", "Canvas"],
  },
  {
    title: "CRUD Приложение",
    description: "Полноценное приложение для управления данными",
    icon: Database,
    url: "https://crud-black-nine.vercel.app/",
    tags: ["CRUD", "API", "Database"],
  },
  {
    title: "Копия сайта",
    description: "Pixel-perfect воспроизведение существующего дизайна",
    icon: Copy,
    url: "https://sharisofi88.github.io/copy-site/",
    tags: ["HTML", "CSS", "Вёрстка"],
  },
]

export function ProjectsSection() {
  return (
    <section className="py-20 px-6" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Мои проекты</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Подборка работ, демонстрирующих мои навыки в веб-разработке и дизайне
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
