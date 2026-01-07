"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  attendeeFormSchema,
  type AttendeeFormInput,
} from "@/validators/attendee.schema";

interface AttendeeFormProps {
  eventId: string;
  eventCapacity: number;
  currentAttendees: number;
  onSuccess?: () => void;
}

/**
 * AttendeeForm Component
 * 
 * A reusable form for registering attendees with:
 * - React Hook Form for form state management
 * - Zod validation with inline error messages
 * - Capacity checking
 * - Toast notifications for feedback
 */
export function AttendeeForm({
  eventId,
  eventCapacity,
  currentAttendees,
  onSuccess,
}: AttendeeFormProps) {
  const queryClient = useQueryClient();
  const isFull = currentAttendees >= eventCapacity;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AttendeeFormInput>({
    resolver: zodResolver(attendeeFormSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  // Mutation for registering an attendee
  const registerAttendeeMutation = useMutation({
    mutationFn: async (data: AttendeeFormInput) => {
      const response = await fetch("/api/attendees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, eventId }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to register");
      }

      return response.json();
    },
    onSuccess: () => {
      // Invalidate event query to refresh attendee list
      queryClient.invalidateQueries({ queryKey: ["event", eventId] });
      toast.success("Successfully registered for the event!");
      reset();
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to register");
    },
  });

  const onSubmit = (data: AttendeeFormInput) => {
    registerAttendeeMutation.mutate(data);
  };

  if (isFull) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-xl">Registration Closed</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This event has reached its maximum capacity. No more registrations
            are available.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl">Register for this Event</CardTitle>
        <p className="text-sm text-muted-foreground">
          {eventCapacity - currentAttendees} spots remaining
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Your full name"
              {...register("name")}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              {...register("email")}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || registerAttendeeMutation.isPending}
          >
            {registerAttendeeMutation.isPending ? "Registering..." : "Register"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
