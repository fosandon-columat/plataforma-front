import type { CubeDto } from "./types";
import { Cube } from "./Cube";

export function LockerColumn({
  cubes,
  onCubeClick,
}: {
  cubes: CubeDto[];
  onCubeClick?: (cubeId: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {cubes.map((c) => (
        <Cube key={c.id} cube={c} onClick={() => onCubeClick?.(c.id)} />
      ))}
    </div>
  );
}
