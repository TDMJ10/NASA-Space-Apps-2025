import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Search, Bell, Settings } from "lucide-react"

export function NavigationLinks() {
  const links = [
    {
      title: "Documentation",
      description: "Learn about flower species and tracking methods",
      icon: BookOpen,
      href: "/docs",
    },
    {
      title: "Search Database",
      description: "Find specific flowers and locations",
      icon: Search,
      href: "/search",
    },
    {
      title: "Bloom Alerts",
      description: "Get notified about new blooms in your area",
      icon: Bell,
      href: "/alerts",
    },
    {
      title: "Settings",
      description: "Customize your tracking preferences",
      icon: Settings,
      href: "/settings",
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Quick Navigation</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {links.map((link) => (
          <Card key={link.title} className="p-6 hover:border-primary/50 transition-colors group">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <link.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold text-foreground">{link.title}</h4>
                  <p className="text-sm text-muted-foreground text-pretty">{link.description}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="flex-shrink-0">
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
