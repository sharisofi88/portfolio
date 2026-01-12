import { HeroSection } from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { FeaturedProject } from "@/components/featured-project"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ThemeToggle />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <FeaturedProject />
      <ContactSection />
      <Footer />
    </main>
  )
}
