import { Card } from "@/components/ui/card"
import { TrendingUp, Clock, CheckCircle, Send } from "lucide-react"

export function StatsOverview() {
  const stats = [
    {
      label: "Contenido generado",
      value: "127",
      change: "+12%",
      icon: TrendingUp,
      color: "text-chart-1",
    },
    {
      label: "Pendientes de aprobación",
      value: "8",
      change: "2 nuevos",
      icon: Clock,
      color: "text-chart-2",
    },
    {
      label: "Publicaciones aprobadas",
      value: "45",
      change: "+8 esta semana",
      icon: CheckCircle,
      color: "text-chart-3",
    },
    {
      label: "Programadas",
      value: "23",
      change: "Próximos 7 días",
      icon: Send,
      color: "text-chart-4",
    },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </div>
        </Card>
      ))}
    </div>
  )
}
