import Link from "next/link";

export default function Forbidden() {
  return (
    <main className="grid gap-3 p-4">
      <h1 className="text-2xl font-semibold">Sin permiso</h1>
      <p>Tu rol no tiene acceso a esta sección.</p>
      <Link href="/dashboard/events">Volver a eventos</Link>
    </main>
  );
}
