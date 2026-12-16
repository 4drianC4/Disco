"use client";
import { useResource } from "@/shared/hooks/use-resource";
import { fetchDrinks } from "./drink-api";

export function DrinkList({ revision }: { revision: number }) {
  const { loading, error, data: items = [] } = useResource(fetchDrinks, revision);

  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (items.length === 0) return <p>No hay registros.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name} · {(item.priceCents / 100).toFixed(2)} Bs</li>
      ))}
    </ul>
  );
}
