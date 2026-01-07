"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { ArrowLeft, CalendarDays, Users, Mail, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AttendeeForm } from "@/components/AttendeeForm";
import { EventDetailSkeleton } from "@/components/LoadingSkeleton";
import { ErrorMessage } from "@/components/ErrorBoundary";
import { EmptyState } from "@/components/EmptyState";

interface Attendee {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  capacity: number;
  createdAt: string;
  attendees: Attendee[];
  _count: {
    attendees: number;
  };
}

/**
 * Event Detail Page
 * 
 * Displays event information with:
 * - Event details (title, description, date, capacity)
 * - Attendee list with ability to remove attendees
 * - Registration form for new attendees
 * - Loading and error states
 */
export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;
  const queryClient = useQueryClient();

  // Fetch event details with attendees
  const {
    data: event,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<Event>({
    queryKey: ["event", eventId],
    queryFn: async () => {
      const response = await fetch(`/api/events/${eventId}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Event not found");
        }
        throw new Error("Failed to fetch event");
      }
      return response.json();
    },
    enabled: !!eventId,
  });

  // Mutation for removing an attendee
  const removeAttendeeMutation = useMutation({
    mutationFn: async (attendeeId: string) => {
      const response = await fetch(`/api/attendees?id=${attendeeId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to remove attendee");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["event", eventId] });
      toast.success("Attendee removed successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to remove attendee");
    },
  });

  // Mutation for deleting the event
  const deleteEventMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/events/${eventId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to delete event");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      toast.success("Event deleted successfully");
      window.location.href = "/";
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete event");
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Button>
        </Link>
        <EventDetailSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Button>
        </Link>
        <ErrorMessage
          title="Failed to load event"
          message={error?.message || "An unexpected error occurred"}
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="space-y-6">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Button>
        </Link>
        <ErrorMessage
          title="Event not found"
          message="The event you're looking for doesn't exist or has been deleted."
        />
      </div>
    );
  }

  const formattedDate = format(new Date(event.date), "EEEE, MMMM d, yyyy 'at' h:mm a");
  const spotsLeft = event.capacity - event._count.attendees;

  return (
    <div className="space-y-8">
      {/* Back Navigation */}
      <div className="flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Button>
        </Link>
        <Button
          variant="destructive"
          size="sm"
          className="gap-2"
          onClick={() => {
            if (confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
              deleteEventMutation.mutate();
            }
          }}
          disabled={deleteEventMutation.isPending}
        >
          <Trash2 className="h-4 w-4" />
          {deleteEventMutation.isPending ? "Deleting..." : "Delete Event"}
        </Button>
      </div>

      {/* Event Info */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">{event.title}</h1>
        <p className="text-lg text-muted-foreground">{event.description}</p>
        
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-muted-foreground" />
            <span>
              {event._count.attendees}/{event.capacity} registered
              {spotsLeft > 0 ? ` • ${spotsLeft} spots left` : " • Full"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attendee List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Attendees ({event._count.attendees})
          </h2>
          
          {event.attendees.length > 0 ? (
            <div className="space-y-3">
              {event.attendees.map((attendee) => (
                <Card key={attendee.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold">
                          {attendee.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{attendee.name}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {attendee.email}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => {
                        if (confirm(`Remove ${attendee.name} from this event?`)) {
                          removeAttendeeMutation.mutate(attendee.id);
                        }
                      }}
                      disabled={removeAttendeeMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8">
              <EmptyState
                title="No attendees yet"
                description="Be the first to register for this event!"
              />
            </Card>
          )}
        </div>

        {/* Registration Form */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Register</h2>
          <AttendeeForm
            eventId={eventId}
            eventCapacity={event.capacity}
            currentAttendees={event._count.attendees}
          />
        </div>
      </div>
    </div>
  );
}
