import { MapPreview } from "@/components/map-preview"
import { IntroSection } from "@/components/intro-section"
import { Flower2 } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <div className="fixed inset-0 z-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/d37919f820ebd196b9f29da410e658e8-16J1Fd20cSHIBRiXGyX14E0Fi5dWaf.jpg"
          alt="Background"
          className="w-full h-full object-cover blur-sm"
        />
      </div>

      <div className="relative z-10">
        <header className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-lime-500/90 rounded-xl shadow-lg">
              <Flower2 className="w-8 h-8 text-green-900" />
            </div>
            <h1 className="text-3xl font-bold text-white drop-shadow-lg">Bloom Tracker</h1>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8 space-y-12">
          <IntroSection />
          <MapPreview />
        </main>
      </div>
    </div>
  )
}
