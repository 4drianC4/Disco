import type { Prisma } from "@/generated/prisma/client";

export const admissionSelect = { id: true, holderName: true, eventId: true, checkedInAt: true } as const satisfies Prisma.AdmissionSelect;
