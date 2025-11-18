import { useTranslation } from "react-i18next";
import { PrimaryButton } from "../../ui/PrimaryButton";

export default function LockerMetrics() {

  const { t } = useTranslation("locker-list");

  return (
    <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-800 dark:text-white/90">
            {t("metrics.resum_locker")}
          </h2>
        </div>
        <div>
          <PrimaryButton link="/add-product" name={t("header.add_locker")} />
        </div>
      </div>
      <div className="grid grid-cols-1 rounded-xl border border-gray-200 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0 dark:divide-gray-800 dark:border-gray-800">
        <div className="border-b p-5 sm:border-r lg:border-b-0">
          <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
            {t("metrics.total_locker")}
          </p>
          <h3 className="text-3xl text-gray-800 dark:text-white/90">339</h3>
        </div>
        <div className="border-b p-5 lg:border-b-0">
          <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
            {t("metrics.active_locker")}
          </p>
          <h3 className="text-3xl text-gray-800 dark:text-white/90">337</h3>
        </div>
        <div className="border-b p-5 sm:border-r sm:border-b-0">
          <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
            {t("metrics.inactive_locker")}
          </p>
          <h3 className="text-3xl text-gray-800 dark:text-white/90">2</h3>
        </div>
        <div className="p-5">
          <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
            {t("metrics.last_locker")}
          </p>
          <h3 className="text-3xl text-gray-800 dark:text-white/90">
            1 día
          </h3>
        </div>
      </div>
    </div>
  );
}
