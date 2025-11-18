import type { CubeDto, CubeState, CubeSize } from "./types";

const sizeUnits: Record<CubeSize, number> = {
  x1y1: 1,
  x1y2: 2,
  x1y3: 3,
  x1y4: 4,
  x1y5: 5,
  x1y7: 7,
};


const palette: Record<CubeState, { bg: string; border: string; text: string }> = {
  empty: {
    bg: "#ffffff",                       
    border: "var(--color-neutral-600)", 
    text: "var(--color-neutral-600)",
  },


  maintenance: {
    bg: "var(--color-neutral-100)",      
    border: "var(--color-neutral-600)",
    text: "var(--color-neutral-600)",
  },


  reserved: {
    bg: "var(--color-info-100)",          
    border: "var(--color-info-500)",      
    text: "var(--color-info-500)",
  },

 
  delivered: {
    bg: "var(--color-success-100)",       
    border: "var(--color-success-700)",   
    text: "var(--color-success-700)",
  },


  blocked: {
    bg: "var(--color-warning-100)",      
    border: "var(--color-warning-700)",   
    text: "var(--color-warning-700)",
  },


  waiting: {
    bg: "var(--color-error-100)",         
    border: "var(--color-error-700)",     
    text: "var(--color-error-700)",
  },


  screen: {
    bg: "var(--color-neutral-700)",       
    border: "var(--color-neutral-700)",
    text: "#ffffff",
  },
};

type Props = {
  cube: CubeDto;
  onClick?: (id: string) => void;
};

export function Cube({ cube, onClick }: Props) {
  const colors = palette[cube.state] ?? palette.empty;
  const units = sizeUnits[cube.size] ?? 1;
  const baseHeight = 44;
  const height = baseHeight * units;

  return (
    <button
      onClick={() => onClick?.(cube.id)}
      className={`
        relative
        flex items-start justify-start
        w-[96px]
        rounded-[8px]
        border
        text-[11px] font-medium
        px-3 pt-2
        select-none
        transition-[border-color,background-color]
        focus:outline-none focus:ring-0
        hover:border-[color:var(--color-neutral-700)]
      `}
      style={{
        height,
        backgroundColor: colors.bg,
        borderColor: colors.border,
        color: colors.text,
      }}
      aria-label={`Compartimento ${cube.id} (${cube.state})`}
      title={cube.id}
    >
      <span>{cube.id}</span>


      {cube.state === "screen" && (
        <span
          className="absolute inset-2 rounded-[6px] border"
          style={{ borderColor: "var(--color-neutral-600)" }}
          aria-hidden
        />
      )}
    </button>
  );
}
