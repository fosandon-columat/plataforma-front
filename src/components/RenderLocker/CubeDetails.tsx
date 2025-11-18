
import type { CubeDto } from "./types";
import { useTranslation } from "react-i18next";

export function CubeDetails({
  cube,
  onClose,
  onAction,
}: {
  cube: CubeDto | null;
  onClose: () => void;
  onAction?: (action: "open" | "reserve" | "release") => void;
}) {

    const { t } = useTranslation("locker-render");
  if (!cube) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">{t("modal.compartment")}{cube.id}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">✕</button>
        </div>

        <div className="space-y-1 text-sm">
          <div><span className="text-slate-500">{t("modal.status")}</span> <b>{cube.state}</b></div>
          <div><span className="text-slate-500">{t("modal.size")}</span> <b>{cube.size}</b></div>
          {typeof cube.temp === "number" && (
            <div><span className="text-slate-500">{t("modal.temperature")}</span> <b>{cube.temp}º</b></div>
          )}
          {cube.articleId && (
            <div><span className="text-slate-500">{t("modal.article")}</span> <b>{cube.articleId}</b></div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => onAction?.("open")}
            className="rounded-full bg-slate-900 text-white px-4 py-2 text-sm"
          >
            {t("modal.open")}
          </button>
          <button
            onClick={() => onAction?.("reserve")}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm"
          >
            {t("modal.reserved")}
          </button>
          <button
            onClick={() => onAction?.("release")}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm"
          >
           {t("modal.liberate")}
          </button>
        </div>
      </div>
    </div>
  );
}
