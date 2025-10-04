import { Card } from "@/components/ui/card"
import { MapPin, Clock, TrendingUp } from "lucide-react"

export function OverviewSection() {
  const predictions = [
    {
      species: "Cherry Blossom",
      location: "Tokyo, Japan",
      probability: "92%",
      bloomTime: "March 25-30, 2025",
      icon: TrendingUp,
      color: "text-chart-1",
    },
    {
      species: "Tulips",
      location: "Amsterdam, Netherlands",
      probability: "87%",
      bloomTime: "April 10-20, 2025",
      icon: TrendingUp,
      color: "text-chart-2",
    },
    {
      species: "Lavender",
      location: "Provence, France",
      probability: "95%",
      bloomTime: "June 15-30, 2025",
      icon: TrendingUp,
      color: "text-chart-3",
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Upcoming Bloom Predictions</h3>
      <div className="grid grid-cols-1 gap-4">
        {predictions.map((prediction) => (
          <Card key={prediction.species} className="p-6 bg-card/90 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="text-lg font-semibold text-foreground">{prediction.species}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{prediction.location}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full bg-primary/10 ${prediction.color} font-semibold`}>
                  {prediction.probability}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{prediction.bloomTime}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
