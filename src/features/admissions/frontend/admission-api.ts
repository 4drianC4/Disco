import { fetchJson } from "@/shared/lib/api-client";
import { admissionListSchema } from "../shared/schemas/admission.schema";

export function fetchAdmissions(signal?: AbortSignal) {
  return fetchJson("/api/admissions", admissionListSchema, { signal });
}
