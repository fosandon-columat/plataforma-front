import type { CubeState } from "./types";
import { useTranslation } from "react-i18next";

export function StatusLegend() {
  const { t } = useTranslation("locker-render");

  const legendItems: Array<{ state: CubeState; label: string; bg: string }> = [
    // ordenado como en la imagen: espera, entregado, bloqueado, reservado, mantenimiento, pantalla
    { state: "waiting",     label: t("legend.waiting"),     bg: "var(--color-error-400)" },
    { state: "delivered",   label: t("legend.delivered"),   bg: "var(--color-success-400)" },
    { state: "blocked",     label: t("legend.blocked"),     bg: "var(--color-warning-400)" },
    { state: "reserved",    label: t("legend.reserved"),    bg: "var(--color-info-400)" },
    { state: "maintenance", label: t("legend.mantainance"), bg: "var(--color-neutral-300)" },
    { state: "screen",      label: t("legend.screen"),      bg: "var(--color-neutral-700)" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      {legendItems.map((item) => (
        <div key={item.state} className="inline-flex items-center gap-2">
          <span
            className="inline-block h-3 w-3 rounded-full"
            style={{ backgroundColor: item.bg }}
          />
          <span className="text-gray-700 dark:text-gray-200">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
