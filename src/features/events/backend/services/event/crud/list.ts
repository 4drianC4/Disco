import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { eventSelect } from "@/features/events/backend/dtos/event.dto";

export function listEvents() {
  return prisma.event.findMany({
    select: eventSelect,
    orderBy: [{ startsAt: "desc" }, { id: "asc" }],
    take: 50,
  });
}
