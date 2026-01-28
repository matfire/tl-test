"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EventsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function EventsError({ error, reset }: EventsErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen px-6 py-12 md:px-12 lg:px-20 max-w-400 mx-auto">
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl  font-display font-bold tracking-tight text-foreground mb-4">
          Event Dashboard
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          We ran into a problem loading events. Please try again in a moment.
        </p>
      </div>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg">
        <div className="px-6">
          <div className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground/80">
            Events Feed
          </div>
          <div className="mt-3 text-2xl font-display font-semibold text-foreground">
            Something went wrong
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Refresh the data to retry the request. If the issue persists, check
            the console for details.
          </p>
          {error.message ? (
            <div className="mt-4 rounded-md border border-border/60 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              {error.message}
            </div>
          ) : null}
          <div className="mt-6 pb-6">
            <Button onClick={reset}>Try again</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
