import { Button } from "@/components/ui/button"

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">R</span>
          </div>
          <span className="font-bold text-lg text-foreground">Rafeeq</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Features
          </a>
          <a href="#pricing" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Pricing
          </a>
          <a href="#contact" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Contact
          </a>
          <Button className="rounded-full" size="sm">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  )
}
