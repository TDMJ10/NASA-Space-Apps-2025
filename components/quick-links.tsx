import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Flower, BarChart3, Bell, Settings } from "lucide-react"

export function QuickLinks() {
  const links = [
    {
      icon: Calendar,
      title: "Bloom Calendar",
      description: "View upcoming bloom schedules",
      iconBg: "bg-green-700/20",
      iconColor: "text-green-700",
    },
    {
      icon: MapPin,
      title: "Regional Forecasts",
      description: "Explore predictions by location",
      iconBg: "bg-green-600/20",
      iconColor: "text-green-600",
    },
    {
      icon: Flower,
      title: "Flower Database",
      description: "Browse species and bloom info",
      iconBg: "bg-lime-600/20",
      iconColor: "text-lime-700",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "View bloom trends and statistics",
      iconBg: "bg-green-700/20",
      iconColor: "text-green-700",
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Set alerts for your favorite blooms",
      iconBg: "bg-green-600/20",
      iconColor: "text-green-600",
    },
    {
      icon: Settings,
      title: "Preferences",
      description: "Customize your experience",
      iconBg: "bg-lime-600/20",
      iconColor: "text-lime-700",
    },
  ]

  return (
    <div className="space-y-6 pb-12">
      <h2 className="text-3xl font-bold text-white drop-shadow-lg text-center">Quick Navigation</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map((link) => {
          const Icon = link.icon
          return (
            <Card
              key={link.title}
              className="p-6 bg-white/80 backdrop-blur-md border-2 border-white/40 shadow-lg hover:shadow-xl hover:scale-105 transition-all cursor-pointer group"
            >
              <div className="space-y-4">
                <div className={`p-4 ${link.iconBg} rounded-xl w-fit group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 ${link.iconColor}`} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-green-900">{link.title}</h3>
                  <p className="text-sm text-green-700">{link.description}</p>
                </div>
                <Button className="w-full bg-green-700 hover:bg-green-800 text-white shadow-md">Explore</Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
