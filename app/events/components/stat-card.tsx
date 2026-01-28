import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: number;
  gradient: string;
  barColor: string;
}

export const StatCard = ({
  title,
  value,
  gradient,
  barColor,
}: StatCardProps) => {
  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm ">
      <div
        className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <CardHeader>
        <CardTitle className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/80">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-5xl font-display font-bold tracking-tight text-foreground relative">
          {value}
        </div>
        <div className={`mt-2 h-1 w-12 ${barColor} rounded-full`} />
      </CardContent>
    </Card>
  );
};
