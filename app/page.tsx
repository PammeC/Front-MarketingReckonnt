import { DashboardNav } from "@/components/dashboard-nav";
import { ContentGenerator } from "@/components/content-generator";
import { CalendarView } from "@/components/calendar-view";
import { ApprovalQueue } from "@/components/approval-queue";
import { StatsOverview } from "@/components/stats-overview";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">
            Marketing Intelligence
          </h1>
          <p className="text-muted-foreground text-lg">
            Genera, aprueba y programa contenido con IA para tus redes sociales
          </p>
        </div>

        <StatsOverview />

        <div className="grid lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <ContentGenerator />
            <ApprovalQueue />
          </div>
          <div>
            <CalendarView />
          </div>
        </div>
      </main>
    </div>
  );
}
