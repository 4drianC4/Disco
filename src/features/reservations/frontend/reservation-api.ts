import { fetchJson } from "@/shared/lib/api-client";
import { reservationListSchema } from "../shared/schemas/reservation.schema";

export function fetchReservations(signal?: AbortSignal) {
  return fetchJson("/api/reservations", reservationListSchema, { signal });
}
