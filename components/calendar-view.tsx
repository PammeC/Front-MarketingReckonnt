"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useState } from "react"
import { Facebook, Instagram, Linkedin } from "lucide-react"

const scheduledPosts = [
  { id: 1, date: new Date(2025, 0, 26), platform: "linkedin", title: "Webinar announcement" },
  { id: 2, date: new Date(2025, 0, 27), platform: "instagram", title: "Product showcase" },
  { id: 3, date: new Date(2025, 0, 28), platform: "facebook", title: "Company update" },
  { id: 4, date: new Date(2025, 0, 29), platform: "linkedin", title: "Industry insights" },
]

const platformIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
}

export function CalendarView() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  const postsForSelectedDate = scheduledPosts.filter((post) => post.date.toDateString() === date?.toDateString())

  return (
    <Card className="h-fit sticky top-4">
      <CardHeader>
        <CardTitle>Calendario de Publicaciones</CardTitle>
        <CardDescription>Publicaciones programadas para los próximos días</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />

        <div>
          <h4 className="font-semibold text-sm mb-3">
            Publicaciones para {date?.toLocaleDateString("es-ES", { month: "long", day: "numeric" })}
          </h4>
          <ScrollArea className="h-[200px]">
            <div className="space-y-2">
              {postsForSelectedDate.length > 0 ? (
                postsForSelectedDate.map((post) => {
                  const PlatformIcon = platformIcons[post.platform as keyof typeof platformIcons]
                  return (
                    <div key={post.id} className="flex items-center gap-2 p-2 border border-border rounded-md">
                      <PlatformIcon className="w-4 h-4" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{post.title}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs capitalize">
                        {post.platform}
                      </Badge>
                    </div>
                  )
                })
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No hay publicaciones programadas</p>
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="pt-4 border-t">
          <h4 className="font-semibold text-sm mb-2">Próximas publicaciones</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Esta semana</span>
              <Badge variant="outline">12</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Próxima semana</span>
              <Badge variant="outline">8</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Este mes</span>
              <Badge variant="outline">23</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
