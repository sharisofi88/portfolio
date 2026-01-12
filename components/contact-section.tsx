import { Mail, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section className="py-20 px-6" id="contact">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <MessageCircle className="w-4 h-4" />
          Связаться со мной
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Есть проект или идея?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Я всегда открыта для интересных проектов и сотрудничества. Напишите мне, и мы обсудим вашу идею!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
          >
            <a href="mailto:example@mail.ru">
              <Mail className="w-4 h-4 mr-2" />
              Написать на почту
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-8 border-border hover:bg-secondary bg-transparent"
          >
            <a href="https://t.me/username" target="_blank" rel="noopener noreferrer">
              <Send className="w-4 h-4 mr-2" />
              Telegram
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
