"use client";
import { useResource } from "@/shared/hooks/use-resource";
import { formatEventDate } from "@/shared/lib/dates";
import { fetchEvents } from "./event-api";

export function EventList({ revision }: { revision: number }) {
  const { loading, error, data: events = [] } = useResource(fetchEvents, revision);

  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (events.length === 0) return <p>No hay eventos.</p>;
  return (
    <ul className="grid gap-2">
      {events.map((event) => (
        <li key={event.id}>
          {event.name} · {formatEventDate(event.startsAt)} · {event.capacity} plazas · <span>{event.status}</span>
        </li>
      ))}
    </ul>
  );
}
