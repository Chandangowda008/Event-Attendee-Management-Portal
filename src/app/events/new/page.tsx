import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EventForm } from "@/components/EventForm";

export const metadata: Metadata = {
  title: "Create Event | Event Management Portal",
  description: "Create a new event",
};

/**
 * Create Event Page
 * 
 * Page for creating new events with:
 * - Back navigation
 * - Event creation form
 */
export default function NewEventPage() {
  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <Link href="/">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Events
        </Button>
      </Link>

      {/* Event Form */}
      <EventForm />
    </div>
  );
}
