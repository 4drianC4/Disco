import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { reservationSelect } from "@/features/reservations/backend/dtos/reservation.dto";

export function listReservations() {
  return prisma.reservation.findMany({ select: reservationSelect, orderBy: [{ createdAt: "desc" }], take: 50 });
}
