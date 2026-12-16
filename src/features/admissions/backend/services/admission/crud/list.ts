import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { admissionSelect } from "@/features/admissions/backend/dtos/admission.dto";

export function listAdmissions() {
  return prisma.admission.findMany({ select: admissionSelect, orderBy: [{ createdAt: "desc" }], take: 50 });
}
