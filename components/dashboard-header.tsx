"use client"

import { Flower2, Globe, MapIcon, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function DashboardHeader() {
  const [activeSection, setActiveSection] = useState("global")

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">Bloom Tracker</h1>
          </div>

          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button
              variant={activeSection === "global" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveSection("global")}
              className={activeSection === "global" ? "bg-primary text-primary-foreground" : ""}
            >
              <Globe className="w-4 h-4 mr-2" />
              Global
            </Button>
            <Button
              variant={activeSection === "local" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveSection("local")}
              className={activeSection === "local" ? "bg-primary text-primary-foreground" : ""}
            >
              <MapIcon className="w-4 h-4 mr-2" />
              Local
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
