"use client";

import type { Table } from "@tanstack/react-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Event } from "@/lib/events";

interface EventsFiltersProps {
  table: Table<Event>;
  selectedType: string;
  selectedStatus: string;
  eventTypeOptions: string[];
  eventStatusOptions: string[];
}

export const EventsFilters = ({
  table,
  selectedType,
  selectedStatus,
  eventTypeOptions,
  eventStatusOptions,
}: EventsFiltersProps) => {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-foreground/70">
          Filter by:
        </span>
      </div>
      <div className="flex-1 flex flex-wrap gap-3">
        <Select
          value={selectedType}
          onValueChange={(value) => {
            table
              .getColumn("type")
              ?.setFilterValue(value === "all" ? undefined : value);
          }}
        >
          <SelectTrigger className="w-45 border-border/50 bg-background/50 backdrop-blur-sm hover:bg-muted/20 transition-colors">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {eventTypeOptions.map((eventType) => (
              <SelectItem
                key={eventType}
                value={eventType}
                className="capitalize"
              >
                {eventType}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={selectedStatus}
          onValueChange={(value) => {
            table
              .getColumn("status")
              ?.setFilterValue(value === "all" ? undefined : value);
          }}
        >
          <SelectTrigger className="w-45 border-border/50 bg-background/50 backdrop-blur-sm hover:bg-muted/20 transition-colors">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {eventStatusOptions.map((eventStatus) => (
              <SelectItem
                key={eventStatus}
                value={eventStatus}
                className="capitalize"
              >
                {eventStatus}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
