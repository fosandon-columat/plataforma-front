import { useTranslation } from "react-i18next";

interface TableHeaderProps {
  sortBy: (key: string) => void;
  sort: { key: string; asc: boolean; };
}

export const  TableHeader = ({ sortBy, sort }: TableHeaderProps) => {

    const {t} = useTranslation("reservation-list")

    return (
       <thead>
            <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                <th className="lg:w-14 px-5 py-4 text-left whitespace-nowrap"> </th>
                <th
                    className="px-5 whitespace-nowrap py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        ID
                    </p>

                    <path
                        d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                        fill="currentColor"
                    />
                    </div>
                </th>
                <th
                    onClick={() => sortBy("category")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        {t("header.table_camp.property")}
                    </p>
                    <span className="flex flex-col gap-0.5">
                        <svg
                        className={
                            sort.key === "category" && sort.asc
                            ? "text-gray-500 dark:text-gray-400"
                            : "text-gray-300 dark:text-gray-400/50"
                        }
                        width="8"
                        height="5"
                        viewBox="0 0 8 5"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        >
                        <path
                            d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                            fill="currentColor"
                        />
                        </svg>
                        <svg
                            className={
                                sort.key === "category" && !sort.asc
                                ? "text-gray-500 dark:text-gray-400"
                                : "text-gray-300 dark:text-gray-400/50"
                            }
                            width="8"
                            height="5"
                            viewBox="0 0 8 5"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                fill="currentColor"
                            />
                        </svg>
                    </span>
                    </div>
                </th>
                <th
                    onClick={() => sortBy("brand")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        {t("header.table_camp.locker")}
                    </p>
                    <span className="flex flex-col gap-0.5">
                        <svg
                            className={
                                sort.key === "brand" && sort.asc
                                ? "text-gray-500 dark:text-gray-400"
                                : "text-gray-300 dark:text-gray-400/50"
                            }
                            width="8"
                            height="5"
                            viewBox="0 0 8 5"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                                fill="currentColor"
                            />
                        </svg>
                        <svg
                            className={
                                sort.key === "brand" && !sort.asc
                                ? "text-gray-500 dark:text-gray-400"
                                : "text-gray-300 dark:text-gray-400/50"
                            }
                            width="8"
                            height="5"
                            viewBox="0 0 8 5"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                fill="currentColor"
                            />
                        </svg>
                    </span>
                    </div>
                </th>
                <th
                    onClick={() => sortBy("stock")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            {t("header.table_camp.delivery")}
                        </p>
                        <span className="flex flex-col gap-0.5">
                            <svg
                                className={
                                    sort.key === "stock" && sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className={
                                    sort.key === "stock" && !sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </span>
                    </div>
                </th>
                <th
                    onClick={() => sortBy("stock")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            {t("header.table_camp.customer")}
                        </p>
                        <span className="flex flex-col gap-0.5">
                            <svg
                                className={
                                    sort.key === "stock" && sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className={
                                    sort.key === "stock" && !sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </span>
                    </div>
                </th>
                <th
                    onClick={() => sortBy("createdAt")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            {t("header.table_camp.deliveryDate")}
                        </p>
                        <span className="flex flex-col gap-0.5">
                            <svg
                                className={
                                    sort.key === "createdAt" && sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className={
                                    sort.key === "createdAt" && !sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </span>
                    </div>
                </th>
                <th
                    onClick={() => sortBy("stock")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            {t("header.table_camp.pickupDate")}
                        </p>
                        <span className="flex flex-col gap-0.5">
                            <svg
                                className={
                                    sort.key === "stock" && sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className={
                                    sort.key === "stock" && !sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </span>
                    </div>
                </th>
                <th
                    onClick={() => sortBy("stock")}
                    className="cursor-pointer px-5 py-4 whitespace-nowrap text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            {t("header.table_camp.createdAt")}
                        </p>
                        <span className="flex flex-col gap-0.5">
                            <svg
                                className={
                                    sort.key === "stock" && sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className={
                                    sort.key === "stock" && !sort.asc
                                    ? "text-gray-500 dark:text-gray-400"
                                    : "text-gray-300 dark:text-gray-400/50"
                                }
                                width="8"
                                height="5"
                                viewBox="0 0 8 5"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </span>
                    </div>
                </th>
            </tr>
        </thead>
    );
};
