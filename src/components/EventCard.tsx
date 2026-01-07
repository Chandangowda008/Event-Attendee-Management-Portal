import Link from "next/link";
import { format } from "date-fns";
import { CalendarDays, Users } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  date: string;
  capacity: number;
  attendeeCount: number;
}

/**
 * EventCard Component
 * 
 * Displays an event summary card with:
 * - Title and description
 * - Date and time
 * - Capacity and registration status
 * - Link to event details
 */
export function EventCard({
  id,
  title,
  description,
  date,
  capacity,
  attendeeCount,
}: EventCardProps) {
  const formattedDate = format(new Date(date), "PPP 'at' p");
  const spotsLeft = capacity - attendeeCount;
  const isFull = spotsLeft <= 0;

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="line-clamp-1">{title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-3">
          {/* Date */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            <span>{formattedDate}</span>
          </div>
          
          {/* Capacity */}
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4" />
            <span
              className={isFull ? "text-red-500 font-medium" : "text-muted-foreground"}
            >
              {attendeeCount}/{capacity} registered
              {isFull ? " (Full)" : ` • ${spotsLeft} spots left`}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/events/${id}`} className="w-full">
          <Button variant="outline" className="w-full">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
