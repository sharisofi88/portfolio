"use client"

import { useState } from "react"
import { ExternalLink, Maximize2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FeaturedProject() {
  const [isHovered, setIsHovered] = useState(false)
  const projectUrl = "https://rezeda18.github.io/Administrirovanya/"

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Избранный проект
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Artisora</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Мой главный проект — современный веб-сайт с продуманным дизайном и функциональностью
          </p>
        </div>

        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative rounded-2xl overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-500 shadow-2xl shadow-black/50">
            {/* Browser mockup header */}
            <div className="bg-secondary px-4 py-3 flex items-center gap-3 border-b border-border">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-md bg-muted/50 text-xs text-muted-foreground truncate max-w-md">
                  {projectUrl}
                </div>
              </div>
            </div>

            {/* Preview iframe */}
            <div className="relative aspect-[16/9] bg-background overflow-hidden">
              <iframe
                src={projectUrl}
                title="Artisora Preview"
                className="w-full h-full border-0 pointer-events-none"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div
                className={`absolute inset-0 bg-primary/10 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">
                  <Maximize2 className="w-5 h-5" />
                  Открыть сайт
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </a>

        <div className="mt-8 flex justify-center">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
          >
            <a href={projectUrl} target="_blank" rel="noopener noreferrer">
              Перейти к Artisora
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
