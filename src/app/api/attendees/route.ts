import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { attendeeSchema } from "@/validators/attendee.schema";

/**
 * POST /api/attendees
 * Register a new attendee for an event
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input using Zod
    const validationResult = attendeeSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, eventId } = validationResult.data;

    // Check if event exists
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        _count: {
          select: { attendees: true },
        },
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    // Check if event has capacity
    if (event._count.attendees >= event.capacity) {
      return NextResponse.json(
        { error: "Event is at full capacity" },
        { status: 400 }
      );
    }

    // Check if attendee is already registered
    const existingAttendee = await prisma.attendee.findFirst({
      where: {
        email,
        eventId,
      },
    });

    if (existingAttendee) {
      return NextResponse.json(
        { error: "You are already registered for this event" },
        { status: 400 }
      );
    }

    // Create the attendee
    const attendee = await prisma.attendee.create({
      data: {
        name,
        email,
        eventId,
      },
    });

    return NextResponse.json(attendee, { status: 201 });
  } catch (error) {
    console.error("Error creating attendee:", error);
    return NextResponse.json(
      { error: "Failed to register attendee" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/attendees?id=xxx
 * Remove an attendee from an event
 */
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Attendee ID is required" },
        { status: 400 }
      );
    }

    const attendee = await prisma.attendee.findUnique({
      where: { id },
    });

    if (!attendee) {
      return NextResponse.json(
        { error: "Attendee not found" },
        { status: 404 }
      );
    }

    await prisma.attendee.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Attendee removed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error removing attendee:", error);
    return NextResponse.json(
      { error: "Failed to remove attendee" },
      { status: 500 }
    );
  }
}
