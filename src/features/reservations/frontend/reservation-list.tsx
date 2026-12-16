"use client";
import { useResource } from "@/shared/hooks/use-resource";
import { fetchReservations } from "./reservation-api";

export function ReservationList({ revision }: { revision: number }) {
  const { loading, error, data: items = [] } = useResource(fetchReservations, revision);

  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (items.length === 0) return <p>No hay registros.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.guestName} · mesa {item.tableId.slice(0, 8)}</li>
      ))}
    </ul>
  );
}
