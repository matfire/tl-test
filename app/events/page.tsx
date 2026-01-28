import { type } from "arktype";
import { Card } from "@/components/ui/card";
import { fetchEvents } from "@/lib/http";
import { EventsTable } from "./components/events-table/events-table";
import { StatCard } from "./components/stat-card";

export default async function Events() {
  const events = await fetchEvents();

  if (events instanceof type.errors) {
    throw new Error(events.summary);
  }
  const totalEvents = events.length;
  const upcomingEvents = events.filter((event) => event.status === "upcoming");
  const liveEvents = events.filter((event) => event.status === "live");
  const pastEvents = events.filter((event) => event.status === "past");
  return (
    <div className="min-h-screen px-6 py-12 md:px-12 lg:px-20 max-w-400 mx-auto">
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-4">
          Event Dashboard
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Comprehensive overview of past, live, and upcoming events across all
          locations
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          title="Total Events"
          value={totalEvents}
          gradient="from-primary/5 to-transparent"
          barColor="bg-gradient-to-r from-primary to-primary/50"
        />
        <StatCard
          title="Upcoming"
          value={upcomingEvents.length}
          gradient="from-blue-500/5 to-transparent"
          barColor="bg-gradient-to-r from-blue-500 to-blue-300"
        />
        <StatCard
          title="Live Now"
          value={liveEvents.length}
          gradient="from-emerald-500/5 to-transparent"
          barColor="bg-gradient-to-r from-emerald-500 to-emerald-300"
        />
        <StatCard
          title="Past Events"
          value={pastEvents.length}
          gradient="from-slate-500/5 to-transparent"
          barColor="bg-gradient-to-r from-slate-400 to-slate-300"
        />
      </div>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg">
        <EventsTable data={events} />
      </Card>
    </div>
  );
}
