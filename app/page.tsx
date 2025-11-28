import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Features from "@/components/features"
import HowItWorks from "@/components/how-it-works"
import Pricing from "@/components/pricing"
import Benefits from "@/components/benefits"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Navigation />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <Benefits />
      <Footer />
    </div>
  )
}
