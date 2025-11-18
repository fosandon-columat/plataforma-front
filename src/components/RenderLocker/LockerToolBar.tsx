import type { CubeState } from "./types";
import { useTranslation } from 'react-i18next';



export function LockerToolBar({
    query,
    onQueryChange,
    stateFilter,
    onStateFilterChange,
    counters,
}: {
    query: string;
    onQueryChange: (v: string) => void;
    stateFilter: CubeState | "all";
    onStateFilterChange: (v: CubeState | "all") => void;
    counters?: {
        total: number;
        visibles: number;
    };
}) {
    const { t } = useTranslation("locker-render");
    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
                <input
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder={t("table.header.searcher")}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm"
                />
                <select
                    value={stateFilter}
                    onChange={(e) => onStateFilterChange(e.target.value as any)}
                    className="rounded-full border border-slate-300 px-3 py-2 text-sm"
                >
                    <option value="all">{t("table.header.filter.select_all")}</option>
                    <option value="empty">{t("table.header.filter.select_default")}</option>
                    <option value="maintenance">{t("table.header.filter.select_mantainance")}</option>
                    <option value="reserved">{t("table.header.filter.select_reserved")}</option>
                    <option value="delivered">{t("table.header.filter.select_delivered")}</option>
                    <option value="blocked">{t("table.header.filter.select_blocked")}</option>
                    <option value="waiting">{t("table.header.filter.select_waiting")}</option>
                    <option value="screen">{t("table.header.filter.select_screen")}</option>
                </select>
            </div>
            <div className="text-sm text-slate-600">
                {t("table.footer.showing")}{" "}<span className="font-semibold">{counters?.visibles ?? 0}</span> {t("table.footer.of")}{" "}
                <span className="font-semibold">{counters?.total ?? 0}</span>
            </div>
        </div>
    );
}
