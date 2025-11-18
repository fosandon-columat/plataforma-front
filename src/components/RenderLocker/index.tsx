import { useCallback, useEffect, useMemo, useState } from "react";

import { LockerGrid } from "./LockerGrid";
import { LockerHeader } from "./LockerHeader";
import { LockerToolBar } from "./LockerToolBar";
import { StatusLegend } from "./StatusLegend";
import { LoadingSkeleton } from "./LoadingSkeleton";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { CubeDetails } from "./CubeDetails";

import type { LockerDto, CubeDto, CubeState, CubeSize } from "./types";

type Props = {
  lockerId: string;
};

export default function LockerPage({ lockerId }: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [locker, setLocker] = useState<LockerDto | null>(null);
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState<CubeState | "all">("all");
  const [selectedCube, setSelectedCube] = useState<CubeDto | null>(null);

  const buildMockLocker = useCallback(
    (id: string): LockerDto => {
      const columns = 4;
      const rowsPerColumn = 8;

      const sizePattern: CubeSize[] = [
        "x1y1", 
        "x1y1", 
        "x1y2", 
        "x1y1",
        "x1y1",
        "x1y2", 
        "x1y1", 
        "x1y1", 
      ];

      const cubes: CubeDto[] = [];

      for (let col = 0; col < columns; col++) {
        for (let row = 0; row < rowsPerColumn; row++) {
          const index = col * rowsPerColumn + row; // 0..31
          const cubeId = `C${index}`;
          const size = sizePattern[row] ?? "x1y1";

          let state: CubeState = "empty";


          if (cubeId === "C9") state = "screen";    
          if (cubeId === "C11") state = "waiting";    
          if (cubeId === "C17") state = "reserved";    
          if (cubeId === "C18") state = "blocked";     
          if (cubeId === "C22") state = "maintenance"; 
          if (cubeId === "C29") state = "delivered";  

          cubes.push({
            id: cubeId,
            size,
            state,
            temp: null,
            articleId: state === "delivered" ? `PKG-${index}` : null,
            column: col,
            row,
          });
        }
      }

      return {
        id,
        name: `Locker ${id}`,
        columns,
        rows: rowsPerColumn,
        cubes,
      };
    },
    []
  );


  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await new Promise((r) => setTimeout(r, 150));
      const data = buildMockLocker(lockerId);
      setLocker(data);
    } catch (e: any) {
      setError(e?.message ?? "Error al cargar el locker (i18n)");
    } finally {
      setLoading(false);
    }
  }, [buildMockLocker, lockerId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await refresh();
      if (cancelled) return;
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh]);


  useEffect(() => {
    if (!locker) return;
    let alive = true;

    const cycleNext: Record<CubeState, CubeState> = {
      empty: "reserved",
      reserved: "delivered",
      delivered: "blocked",
      blocked: "waiting",
      waiting: "maintenance",
      maintenance: "empty",
      screen: "screen",
    };

    const iv = setInterval(() => {
      setLocker((prev) => {
        if (!prev || !alive) return prev;

        const map = new Map(prev.cubes.map((c) => [c.id, c]));
        let changed = false;

        const candidates = Array.from(map.values()).filter((c) => c.state !== "screen");
        for (let i = 0; i < 2; i++) {
          const target = candidates[Math.floor(Math.random() * candidates.length)];
          if (!target) continue;
          const next: CubeDto = { ...target, state: cycleNext[target.state] };
          if (next.state !== target.state) {
            map.set(next.id, next);
            changed = true;
          }
        }

        return changed ? { ...prev, cubes: Array.from(map.values()) } : prev;
      });
    }, 5000);

    return () => {
      alive = false;
      clearInterval(iv);
    };
  }, [locker]);

  const filtered = useMemo(() => {
    if (!locker) return null;
    const q = query.trim().toLowerCase();
    const cubes = locker.cubes.filter((c) => {
      const byState = stateFilter === "all" ? true : c.state === stateFilter;
      const byQuery = !q ? true : c.id.toLowerCase().includes(q);
      return byState && byQuery;
    });
    return { ...locker, cubes };
  }, [locker, query, stateFilter]);

  const handleCubeClick = (cubeId: string) => {
    const cube = locker?.cubes.find((c) => c.id === cubeId) || null;
    setSelectedCube(cube);
  };

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorState message={error} />;
  if (!locker || (filtered && filtered.cubes.length === 0)) {
    return <EmptyState title="Sin cubos  (i18n)" subtitle="No hay datos para mostrar.  (i18n)" />;
  }

  return (
    <div className="flex flex-col gap-4">
      <LockerHeader lockerName={locker.name ?? locker.id} onRefresh={refresh} />

      <LockerToolBar
        query={query}
        onQueryChange={setQuery}
        stateFilter={stateFilter}
        onStateFilterChange={setStateFilter}
        counters={{
          total: locker.cubes.length,
          visibles: filtered!.cubes.length,
        }}
      />

      <StatusLegend />

      <LockerGrid locker={filtered!} onCubeClick={handleCubeClick} />

      <CubeDetails
        cube={selectedCube}
        onClose={() => setSelectedCube(null)}
        onAction={(action) => {
          console.log("acción", action, selectedCube?.id);
        }}
      />
    </div>
  );
}
