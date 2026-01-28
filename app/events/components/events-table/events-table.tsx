"use client";

import {
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type PaginationState,
  type Row,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type Event, EventStatus, EventType } from "@/lib/events";
import { EventDialog } from "@/app/events/components/event-dialog";
import { columns } from "./columns";
import { Pagination } from "./pagination";
import { parseSorting, serializeSorting } from "./parsers";

interface EventsTableProps {
  data: Event[];
}

const eventTypeOptions = EventType.select("unit").map((unit) =>
  String(unit.unit),
);
const eventStatusOptions = EventStatus.select("unit").map((unit) =>
  String(unit.unit),
);

const defaultPageSize = 10;
const defaultPageIndex = 0;

export const EventsTable = ({ data }: EventsTableProps) => {
  const [{ type, status, sort, page }, setQuery] = useQueryStates(
    {
      type: parseAsString.withDefault("all"),
      status: parseAsString.withDefault("all"),
      sort: parseAsString.withDefault(""),
      page: parseAsInteger.withDefault(1),
    },
    {
      history: "replace",
    },
  );

  const columnFilters = useMemo<ColumnFiltersState>(() => {
    const filters: ColumnFiltersState = [];

    if (type !== "all") {
      filters.push({ id: "type", value: type });
    }

    if (status !== "all") {
      filters.push({ id: "status", value: status });
    }

    return filters;
  }, [type, status]);
  const sorting = useMemo<SortingState>(() => parseSorting(sort), [sort]);
  const pagination = useMemo<PaginationState>(() => {
    const pageIndex = page > 0 ? page - 1 : defaultPageIndex;
    return { pageIndex, pageSize: defaultPageSize };
  }, [page]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: (updater) => {
      const nextFilters =
        typeof updater === "function" ? updater(columnFilters) : updater;
      const nextType = nextFilters.find((filter) => filter.id === "type")
        ?.value as string | undefined;
      const nextStatus = nextFilters.find((filter) => filter.id === "status")
        ?.value as string | undefined;

      setQuery({
        type: nextType ?? null,
        status: nextStatus ?? null,
        page: null,
      });
    },
    onSortingChange: (updater) => {
      const nextSorting =
        typeof updater === "function" ? updater(sorting) : updater;
      const nextSort = serializeSorting(nextSorting);

      setQuery({
        sort: nextSort || null,
        page: null,
      });
    },
    getSortedRowModel: getSortedRowModel(),
    onPaginationChange: (updater) => {
      const nextPagination =
        typeof updater === "function" ? updater(pagination) : updater;
      const nextPage = nextPagination.pageIndex + 1;

      setQuery({ page: nextPage === 1 ? null : nextPage });
    },
    state: {
      columnFilters,
      sorting,
      pagination,
    },
  });
  const totalResults = table.getFilteredRowModel().rows.length;
  const shownResults = table.getRowModel().rows.length;
  const pageIndex = table.getState().pagination.pageIndex + 1;
  const totalPages = table.getPageCount();
  const selectedType =
    (table.getColumn("type")?.getFilterValue() as string | undefined) ?? "all";
  const selectedStatus =
    (table.getColumn("status")?.getFilterValue() as string | undefined) ??
    "all";

  const [selectedEvent, setSelectedEvent] = useState<Row<Event> | null>(null);

  const handleRowClick = (row: Row<Event>) => {
    setSelectedEvent(row);
  };

  return (
    <div className="p-8">
      <EventDialog
        row={selectedEvent}
        handleClose={() => setSelectedEvent(null)}
      />

      {/* Filters Section */}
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

      {/* Table */}
      <div className="rounded-lg border border-border/50 overflow-hidden bg-card/30">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="border-b border-border/50 bg-muted/30 hover:bg-muted/30"
              >
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      className="font-semibold text-foreground/80"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() => handleRowClick(row)}
                  className="border-b border-border/30 hover:bg-muted/20 transition-colors cursor-pointer group"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <div className="text-4xl font-display">∅</div>
                    <div className="text-sm">No events found</div>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="mt-6">
        <Pagination
          pageIndex={pageIndex}
          shownResults={shownResults}
          totalPages={totalPages}
          totalResults={totalResults}
          handleNextPage={() => table.nextPage()}
          handlePreviousPage={() => table.previousPage()}
          canNextPage={table.getCanNextPage()}
          canPreviousPage={table.getCanPreviousPage()}
        />
      </div>
    </div>
  );
};
