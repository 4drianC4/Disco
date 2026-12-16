import "server-only";
import { listEvents } from "@/features/events/backend/services/event/crud/list";
import { requireRoles } from "@/shared/lib/access";
import { apiError } from "@/shared/lib/api-error";

export async function getEvents() {
  try {
    await requireRoles(["ADMIN", "STAFF"]);
    return Response.json(await listEvents());
  } catch (error: unknown) { return apiError(error); }
}
