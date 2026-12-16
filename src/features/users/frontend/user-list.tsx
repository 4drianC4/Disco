"use client";
import { useResource } from "@/shared/hooks/use-resource";
import { fetchUsers } from "./user-api";

export function UserList({ revision }: { revision: number }) {
  const { loading, error, data: items = [] } = useResource(fetchUsers, revision);

  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (items.length === 0) return <p>No hay registros.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name} · {item.email} · <span>{item.role}</span></li>
      ))}
    </ul>
  );
}
