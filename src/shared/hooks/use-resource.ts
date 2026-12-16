"use client";
import { useEffect, useState } from "react";

type Snapshot<T> = { revision: number; data?: T; error?: string };

// Carga datos cada vez que cambia `revision`. El estado guarda a qué revisión
// pertenece: si no coincide con la actual, está cargando. Así un error viejo
// nunca se queda pegado y no hace falta reiniciar estado dentro del efecto.
// `fetcher` debe ser estable (una función de módulo, no una flecha en línea).
export function useResource<T>(fetcher: (signal: AbortSignal) => Promise<T>, revision: number) {
  const [snapshot, setSnapshot] = useState<Snapshot<T>>({ revision: -1 });

  useEffect(() => {
    const controller = new AbortController();
    fetcher(controller.signal)
      .then((data) => { if (!controller.signal.aborted) setSnapshot({ revision, data }); })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setSnapshot({ revision, error: err instanceof Error ? err.message : "Error de conexión" });
      });
    return () => controller.abort();
  }, [fetcher, revision]);

  const current = snapshot.revision === revision;
  return { loading: !current, error: current ? snapshot.error : undefined, data: current ? snapshot.data : undefined };
}
