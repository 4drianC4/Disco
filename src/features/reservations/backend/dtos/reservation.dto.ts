import type { Prisma } from "@/generated/prisma/client";

export const reservationSelect = { id: true, guestName: true, eventId: true, tableId: true } as const satisfies Prisma.ReservationSelect;
