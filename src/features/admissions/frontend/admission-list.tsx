"use client";
import { useResource } from "@/shared/hooks/use-resource";
import { fetchAdmissions } from "./admission-api";

export function AdmissionList({ revision }: { revision: number }) {
  const { loading, error, data: items = [] } = useResource(fetchAdmissions, revision);

  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (items.length === 0) return <p>No hay registros.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.holderName} · {item.checkedInAt ? "dentro" : "pendiente"}</li>
      ))}
    </ul>
  );
}
