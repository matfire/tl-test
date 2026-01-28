"use client";

import type { Row } from "@tanstack/react-table";
import { Calendar, Clock, Globe, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Event } from "@/lib/events";

interface EventDialogProps {
  row: Row<Event> | null;
  handleClose: () => void;
}

const DetailRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) => (
  <div className="flex items-start gap-4 py-4 border-b border-border/30 last:border-0">
    <div className="p-2 rounded-lg bg-primary/5 text-primary">
      <Icon className="h-4 w-4" />
    </div>
    <div className="flex-1">
      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
        {label}
      </div>
      <div className="text-sm font-medium text-foreground">{value}</div>
    </div>
  </div>
);

export const EventDialog = ({ row, handleClose }: EventDialogProps) => {
  if (!row) {
    return null;
  }

  const event = row.original;
  const date = new Date(event.date);
  const percentage = (event.booked / event.capacity) * 100;

  const statusStyles = {
    upcoming: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    live: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    past: "bg-slate-500/10 text-slate-600 border-slate-500/20",
  };

  const typeIcons = {
    dinner: "🍽️",
    drink: "🍹",
    run: "🏃",
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-display font-bold tracking-tight">
            Event Details
          </DialogTitle>
          <div className="flex items-center gap-3 mt-4">
            <span
              className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${statusStyles[event.status]} capitalize`}
            >
              {event.status === "live" && (
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
              {event.status}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary/50 text-secondary-foreground capitalize border border-border/30">
              <span>{typeIcons[event.type]}</span>
              {event.type}
            </span>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-0">
          <DetailRow
            icon={Calendar}
            label="Event ID"
            value={<span className="font-mono text-xs">{event.id}</span>}
          />

          <DetailRow
            icon={Clock}
            label="Date & Time"
            value={
              <div>
                <div>
                  {date.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {date.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZoneName: "short",
                  })}
                </div>
              </div>
            }
          />

          <DetailRow
            icon={MapPin}
            label="Location"
            value={
              <div>
                <div className="font-semibold">{event.zone.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {event.zone.city.name}, {event.zone.city.country.name}
                </div>
              </div>
            }
          />

          <DetailRow
            icon={Users}
            label="Attendance"
            value={
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-display font-bold">
                    {event.booked}
                  </span>
                  <span className="text-muted-foreground">
                    / {event.capacity} capacity
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2.5 bg-secondary/50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-primary to-primary/60 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    {percentage.toFixed(0)}% full
                  </span>
                </div>
              </div>
            }
          />

          <DetailRow
            icon={Globe}
            label="Zone Information"
            value={
              <div className="space-y-1">
                <div>
                  Zone ID:{" "}
                  <span className="font-mono text-xs">{event.zone.id}</span>
                </div>
                <div>
                  City ID:{" "}
                  <span className="font-mono text-xs">
                    {event.zone.city.id}
                  </span>
                </div>
                <div>
                  Country ID:{" "}
                  <span className="font-mono text-xs">
                    {event.zone.city.country.id}
                  </span>
                </div>
              </div>
            }
          />
        </div>

        <DialogFooter className="mt-6">
          <DialogClose asChild>
            <Button variant="outline" className="border-border/50">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
