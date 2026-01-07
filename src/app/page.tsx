"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/EventCard";
import { EmptyState } from "@/components/EmptyState";
import { EventListSkeleton } from "@/components/LoadingSkeleton";
import { ErrorMessage } from "@/components/ErrorBoundary";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  capacity: number;
  createdAt: string;
  _count: {
    attendees: number;
  };
}

/**
 * Home Page - Dashboard
 * 
 * Displays all events in a responsive grid with:
 * - Loading skeleton state
 * - Empty state when no events exist
 * - Error handling with retry option
 * - CTA to create new events
 */
export default function HomePage() {
  // Fetch all events using TanStack Query
  const {
    data: events,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      const response = await fetch("/api/events");
      if (!response.ok) {
        throw new Error("Failed to fetch events");
      }
      return response.json();
    },
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Events</h1>
          <p className="text-muted-foreground mt-1">
            Manage and explore all your events
          </p>
        </div>
        <Link href="/events/new">
          <Button size="lg" className="gap-2">
            <Plus className="h-5 w-5" />
            Create Event
          </Button>
        </Link>
      </div>

      {/* Content */}
      {isLoading ? (
        <EventListSkeleton count={6} />
      ) : isError ? (
        <ErrorMessage
          title="Failed to load events"
          message={error?.message || "An unexpected error occurred"}
          onRetry={() => refetch()}
        />
      ) : events && events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              title={event.title}
              description={event.description}
              date={event.date}
              capacity={event.capacity}
              attendeeCount={event._count.attendees}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No events yet"
          description="Get started by creating your first event. Events you create will appear here."
          action={
            <Link href="/events/new">
              <Button size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Create Your First Event
              </Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
