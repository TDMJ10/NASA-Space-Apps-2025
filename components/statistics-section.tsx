"use client"

import { Card } from "@/components/ui/card"
import { MapPin, Clock, Percent } from "lucide-react"

export function StatisticsSection() {
  const stats = [
    {
      title: "High Probability Blooms",
      value: "24",
      description: "Above 85% confidence",
      icon: Percent,
      color: "bg-chart-1/10 text-chart-1",
      detail: "Next 30 days",
    },
    {
      title: "Active Locations",
      value: "156",
      description: "Regions with predictions",
      icon: MapPin,
      color: "bg-chart-2/10 text-chart-2",
      detail: "Across 42 countries",
    },
    {
      title: "Peak Bloom Season",
      value: "Spring",
      description: "March - May 2025",
      icon: Clock,
      color: "bg-chart-3/10 text-chart-3",
      detail: "Northern Hemisphere",
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Prediction Statistics</h3>
      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="p-6 bg-card/90 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="font-semibold text-foreground">{stat.title}</h4>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.detail}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
