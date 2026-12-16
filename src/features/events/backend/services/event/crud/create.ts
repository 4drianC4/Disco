import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { eventSelect } from "@/features/events/backend/dtos/event.dto";
import type { CreateEventInput } from "@/features/events/shared/schemas/event.schema";

export function createEvent(input: CreateEventInput) {
  return prisma.event.create({
    data: { name: input.name, capacity: input.capacity, startsAt: new Date(input.startsAt) },
    select: eventSelect,
  });
}
