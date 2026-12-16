import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { ApiError } from "@/shared/lib/api-error";
import { eventSelect } from "@/features/events/backend/dtos/event.dto";
import type { UpdateEventInput } from "@/features/events/shared/schemas/event.schema";

// Solo se editan eventos en borrador.
export async function updateDraftEvent(id: string, input: UpdateEventInput) {
  return prisma.$transaction(async (tx) => {
    const changed = await tx.event.updateMany({
      where: { id, status: "DRAFT" },
      data: {
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.capacity !== undefined ? { capacity: input.capacity } : {}),
        ...(input.startsAt !== undefined ? { startsAt: new Date(input.startsAt) } : {}),
      },
    });
    if (changed.count !== 1) throw new ApiError(409, "Evento inexistente o fuera de edición");
    return tx.event.findUniqueOrThrow({ where: { id }, select: eventSelect });
  });
}
