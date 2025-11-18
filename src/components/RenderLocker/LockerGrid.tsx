import type { LockerDto, CubeDto } from "./types";
import { Cube } from "./Cube";

type Props = {
  locker: LockerDto;
  onCubeClick?: (id: string) => void;
};

export function LockerGrid({ locker, onCubeClick }: Props) {
  const cols: Map<number, CubeDto[]> = new Map();
  locker.cubes.forEach((c) => {
    if (!cols.has(c.column)) cols.set(c.column, []);
    cols.get(c.column)!.push(c);
  });

  for (const [, arr] of cols) {
    arr.sort((a, b) => a.row - b.row);
  }

  const orderedCols = Array.from(cols.keys()).sort((a, b) => a - b);

  return (
    <div
      className="
        inline-block rounded-[12px] p-3
        bg-gray-25 border border-gray-400
        dark:bg-gray-900 dark:border-gray-700
      "
    >
      <div className="flex gap-[2px]">
        {orderedCols.map((col) => (
          <div key={col} className="flex flex-col gap-[2px]">
            {cols.get(col)!.map((cube) => (
              <Cube key={cube.id} cube={cube} onClick={onCubeClick} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
