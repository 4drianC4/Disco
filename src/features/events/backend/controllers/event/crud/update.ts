import "server-only";
import { eventIdSchema, updateEventSchema } from "@/features/events/shared/schemas/event.schema";
import { updateDraftEvent } from "@/features/events/backend/services/event/crud/update";
import { requireRoles } from "@/shared/lib/access";
import { requireSameOrigin } from "@/shared/lib/origin";
import { apiError } from "@/shared/lib/api-error";

type IdContext = { params: Promise<{ id: string }> };

export async function patchEvent(request: Request, context: IdContext) {
  try {
    await requireRoles(["ADMIN"]);
    requireSameOrigin(request);
    const { id } = await context.params;
    const eventId = eventIdSchema.parse(id);
    const input = updateEventSchema.parse(await request.json());
    return Response.json(await updateDraftEvent(eventId, input));
  } catch (error: unknown) { return apiError(error); }
}
