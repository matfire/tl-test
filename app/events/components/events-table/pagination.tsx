import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  pageIndex: number;
  totalResults: number;
  shownResults: number;
  totalPages: number;
  handlePreviousPage: () => void;
  canPreviousPage: boolean;
  handleNextPage: () => void;
  canNextPage: boolean;
}

export const Pagination = ({
  pageIndex,
  totalPages,
  shownResults,
  totalResults,
  canNextPage,
  canPreviousPage,
  handleNextPage,
  handlePreviousPage,
}: PaginationProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 py-4">
      <div className="flex flex-col gap-1">
        <div className="text-sm font-medium text-foreground">
          Page <span className="font-semibold">{pageIndex}</span> of{" "}
          <span className="font-semibold">{totalPages}</span>
        </div>
        <div className="text-xs text-muted-foreground">
          Showing {shownResults} of {totalResults} events
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePreviousPage}
          disabled={!canPreviousPage}
          className="border-border/50 hover:bg-muted/50 transition-all disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleNextPage}
          disabled={!canNextPage}
          className="border-border/50 hover:bg-muted/50 transition-all disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};
