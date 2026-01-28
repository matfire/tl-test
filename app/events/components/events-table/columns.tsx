import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Event } from "@/lib/events";

const StatusBadge = ({ status }: { status: Event["status"] }) => {
  const styles = {
    upcoming: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    live: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    past: "bg-slate-500/10 text-slate-600 border-slate-500/20",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${styles[status]} capitalize`}
    >
      {status === "live" && (
        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      )}
      {status}
    </span>
  );
};

const TypeBadge = ({ type }: { type: Event["type"] }) => {
  const icons = {
    dinner: "🍽️",
    drink: "🍹",
    run: "🏃",
  };

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium bg-secondary/50 text-secondary-foreground capitalize border border-border/30">
      <span>{icons[type]}</span>
      {type}
    </span>
  );
};

export const columns: ColumnDef<Event>[] = [
  {
    accessorKey: "id",
    header: "#",
    cell: ({ row }) => (
      <div className="font-mono text-xs text-muted-foreground">
        {row.getValue("id")}
      </div>
    ),
  },
  {
    accessorKey: "type",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent -ml-4"
        >
          Type
          <ArrowUpDown className="ml-2 h-3.5 w-3.5 opacity-50" />
        </Button>
      );
    },
    cell: ({ row }) => <TypeBadge type={row.getValue("type")} />,
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent -ml-4"
        >
          Status
          <ArrowUpDown className="ml-2 h-3.5 w-3.5 opacity-50" />
        </Button>
      );
    },
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "location",
    accessorFn: (row) => `${row.zone.name}, ${row.zone.city.name}`,
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent -ml-4"
        >
          <MapPin className="mr-2 h-3.5 w-3.5 opacity-50" />
          Location
          <ArrowUpDown className="ml-2 h-3.5 w-3.5 opacity-50" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const event = row.original;
      return (
        <div className="flex flex-col gap-0.5">
          <div className="font-medium text-sm">{event.zone.name}</div>
          <div className="text-xs text-muted-foreground">
            {event.zone.city.name}, {event.zone.city.country.name}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent -ml-4"
        >
          <Calendar className="mr-2 h-3.5 w-3.5 opacity-50" />
          Date
          <ArrowUpDown className="ml-2 h-3.5 w-3.5 opacity-50" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue("date"));
      return (
        <div className="flex flex-col gap-0.5">
          <div className="font-medium text-sm">
            {date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </div>
          <div className="text-xs text-muted-foreground">
            {date.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "booked",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent -ml-4"
        >
          <Users className="mr-2 h-3.5 w-3.5 opacity-50" />
          Attendance
          <ArrowUpDown className="ml-2 h-3.5 w-3.5 opacity-50" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const booked = row.getValue("booked") as number;
      const capacity = row.original.capacity;
      const percentage = (booked / capacity) * 100;

      return (
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <div className="font-semibold text-sm">
              {booked} / {capacity}
            </div>
            <div className="text-xs text-muted-foreground">
              {percentage.toFixed(0)}% full
            </div>
          </div>
          <div className="w-16 h-2 bg-secondary/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-primary to-primary/60 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      );
    },
  },
];
