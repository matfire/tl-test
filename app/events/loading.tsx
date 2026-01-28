import { Card } from "@/components/ui/card";

const statSkeletons = ["total", "upcoming", "live", "past"];
const rowSkeletons = [
  "row-1",
  "row-2",
  "row-3",
  "row-4",
  "row-5",
  "row-6",
  "row-7",
];

export default function EventsLoading() {
  return (
    <div className="min-h-screen px-6 py-12 md:px-12 lg:px-20 max-w-400 mx-auto">
      <div className="mb-16">
        <div className="h-12 w-72 max-w-full bg-muted/50 rounded-md animate-pulse mb-4" />
        <div className="h-5 w-130 max-w-full bg-muted/40 rounded-md animate-pulse" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statSkeletons.map((key) => (
          <Card
            key={key}
            className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm"
          >
            <div className="px-6 pt-6">
              <div className="h-3 w-24 bg-muted/40 rounded-full animate-pulse" />
            </div>
            <div className="px-6 pb-6 pt-4">
              <div className="h-12 w-16 bg-muted/50 rounded-md animate-pulse" />
              <div className="mt-3 h-1 w-12 bg-muted/40 rounded-full animate-pulse" />
            </div>
          </Card>
        ))}
      </div>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg">
        <div className="px-6">
          <div className="h-10 w-full bg-muted/40 rounded-md animate-pulse" />
        </div>
        <div className="mt-6 space-y-4 px-6 pb-6">
          {rowSkeletons.map((key) => (
            <div
              key={key}
              className="h-6 w-full bg-muted/30 rounded-md animate-pulse"
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
