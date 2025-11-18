import {useTranslation} from "react-i18next"; 

export function LockerHeader({
  lockerName,
  onRefresh,
}: {
  lockerName: string;
  onRefresh: () => void;
}) {
const { t } = useTranslation("locker-render");
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold">{lockerName}</h1>
        <p className="text-sm text-slate-500">{t("table.header.description")}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onRefresh}
          className="rounded-full bg-slate-900 text-white px-4 py-2 text-sm hover:opacity-90"
        >
          {t("table.header.refresh")}
        </button>
      </div>
    </div>
  );
}
