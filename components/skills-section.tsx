import { Palette, Code, Layout, Figma } from "lucide-react"

const skills = [
  {
    icon: Palette,
    title: "UI/UX Дизайн",
    description: "Создание интуитивных интерфейсов с фокусом на пользовательский опыт",
  },
  {
    icon: Code,
    title: "Frontend",
    description: "HTML, CSS, JavaScript, React, Next.js",
  },
  {
    icon: Layout,
    title: "Вёрстка",
    description: "Адаптивная кроссбраузерная вёрстка с Tailwind CSS",
  },
  {
    icon: Figma,
    title: "Прототипирование",
    description: "Figma, интерактивные прототипы и дизайн-системы",
  },
]

export function SkillsSection() {
  return (
    <section className="py-20 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12 text-center">Навыки и компетенции</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-secondary/50 border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <skill.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{skill.title}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
