"use client";
import { useResource } from "@/shared/hooks/use-resource";
import { fetchBarSales } from "./bar-sale-api";

export function BarSaleList({ revision }: { revision: number }) {
  const { loading, error, data: items = [] } = useResource(fetchBarSales, revision);

  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (items.length === 0) return <p>No hay registros.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{(item.totalCents / 100).toFixed(2)} Bs</li>
      ))}
    </ul>
  );
}
