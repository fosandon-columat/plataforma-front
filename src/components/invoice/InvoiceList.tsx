import React, { useMemo, useState } from "react";
import { TableStyle } from "../ui/TableStyle";
import { HeaderTable } from "../ui/HeaderTable";
import { SearchTable } from "../ui/SearchTable";
import { SwitchTable } from "../ui/SwitchTable";
import { SecondaryButton } from "../ui/SecondaryButton";
import { FilterMenu } from "../ui/FilterMenu";
import { useTranslation } from "react-i18next";

interface Invoice {
  id: number;
  number: string;
  customer: string;
  creationDate: string;
  dueDate: string;
  total: number;
  status: "Paid" | "Unpaid" | "Draft";
}

interface SortState {
  sortBy: "number" | "customer" | "creationDate" | "dueDate" | "total";
  sortDirection: "asc" | "desc";
}

const initialInvoices: Invoice[] = [
  { id: 1, number: "#323534", customer: "Lindsey Curtis", creationDate: "August 7, 2028", dueDate: "February 28, 2028", total: 999, status: "Paid" },
  { id: 2, number: "#323535", customer: "John Doe", creationDate: "July 1, 2028", dueDate: "January 1, 2029", total: 1200, status: "Unpaid" },
  { id: 3, number: "#323536", customer: "Jane Smith", creationDate: "June 15, 2028", dueDate: "December 15, 2028", total: 850, status: "Draft" },
  { id: 4, number: "#323537", customer: "Michael Brown", creationDate: "May 10, 2028", dueDate: "November 10, 2028", total: 1500, status: "Paid" },
  { id: 5, number: "#323538", customer: "Emily Davis", creationDate: "April 5, 2028", dueDate: "October 5, 2028", total: 700, status: "Unpaid" },
  { id: 6, number: "#323539", customer: "Chris Wilson", creationDate: "March 1, 2028", dueDate: "September 1, 2028", total: 1100, status: "Paid" },
  { id: 7, number: "#323540", customer: "Jessica Lee", creationDate: "February 20, 2028", dueDate: "August 20, 2028", total: 950, status: "Draft" },
  { id: 8, number: "#323541", customer: "David Kim", creationDate: "January 15, 2028", dueDate: "July 15, 2028", total: 1300, status: "Paid" },
  { id: 9, number: "#323542", customer: "Sarah Clark", creationDate: "December 10, 2027", dueDate: "June 10, 2028", total: 800, status: "Unpaid" },
  { id: 10, number: "#323543", customer: "Matthew Lewis", creationDate: "November 5, 2027", dueDate: "May 5, 2028", total: 1400, status: "Paid" },
  { id: 11, number: "#323544", customer: "Olivia Walker", creationDate: "October 1, 2027", dueDate: "April 1, 2028", total: 1200, status: "Draft" },
  { id: 12, number: "#323545", customer: "Daniel Hall", creationDate: "September 20, 2027", dueDate: "March 20, 2028", total: 1000, status: "Paid" },
  { id: 13, number: "#323546", customer: "Sophia Allen", creationDate: "August 15, 2027", dueDate: "February 15, 2028", total: 900, status: "Unpaid" },
  { id: 14, number: "#323547", customer: "James Young", creationDate: "July 10, 2027", dueDate: "January 10, 2028", total: 1600, status: "Paid" },
  { id: 15, number: "#323548", customer: "Ava Hernandez", creationDate: "June 5, 2027", dueDate: "December 5, 2027", total: 1050, status: "Draft" },
  { id: 16, number: "#323549", customer: "William King", creationDate: "May 1, 2027", dueDate: "November 1, 2027", total: 1150, status: "Paid" },
  { id: 17, number: "#323550", customer: "Mia Wright", creationDate: "April 20, 2027", dueDate: "October 20, 2027", total: 980, status: "Unpaid" },
  { id: 18, number: "#323551", customer: "Benjamin Lopez", creationDate: "March 15, 2027", dueDate: "September 15, 2027", total: 1250, status: "Paid" },
  { id: 19, number: "#323552", customer: "Charlotte Hill", creationDate: "February 10, 2027", dueDate: "August 10, 2027", total: 890, status: "Draft" },
  { id: 20, number: "#323553", customer: "Elijah Scott", creationDate: "January 5, 2027", dueDate: "July 5, 2027", total: 1350, status: "Paid" },
  { id: 21, number: "#323554", customer: "Amelia Green", creationDate: "December 1, 2026", dueDate: "June 1, 2027", total: 1020, status: "Unpaid" },
  { id: 22, number: "#323555", customer: "Lucas Adams", creationDate: "November 20, 2026", dueDate: "May 20, 2027", total: 1120, status: "Paid" },
  { id: 23, number: "#323556", customer: "Harper Nelson", creationDate: "October 15, 2026", dueDate: "April 15, 2027", total: 970, status: "Draft" },
  { id: 24, number: "#323557", customer: "Henry Carter", creationDate: "September 10, 2026", dueDate: "March 10, 2027", total: 1280, status: "Paid" },
  { id: 25, number: "#323558", customer: "Evelyn Mitchell", creationDate: "August 5, 2026", dueDate: "February 5, 2027", total: 1080, status: "Unpaid" },
];

const InvoiceListTable: React.FC = () => {
  const { t } = useTranslation("user-list");
  const { t: tc } = useTranslation("common");

  type TabId = "0" | "1"

  const [invoices] = useState<Invoice[]>(initialInvoices);
  const [activeTab, setActiveTab] = useState<TabId>("1");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);
  const [sort, setSort] = useState<SortState>({ sortBy: "number", sortDirection: "asc" });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [filterStatus] = useState<"All" | "Unpaid" | "Draft" | "Paid">("All");
  const [search] = useState<string>("");
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const itemsPerPage = 10;

  const handleSwitch = (index: string) => {
    setActiveTab(index as TabId);
    setPage(1);
  };


  const filteredInvoices = useMemo(
    () => (filterStatus === "All" ? invoices : invoices.filter((i) => i.status === filterStatus)),
    [invoices, filterStatus]
  );

  const searchedInvoices = useMemo(
    () =>
      filteredInvoices.filter(
        (invoice) =>
          invoice.number.toLowerCase().includes(search.toLowerCase()) ||
          invoice.customer.toLowerCase().includes(search.toLowerCase())
      ),
    [filteredInvoices, search]
  );

  const sortedInvoices = useMemo(() => {
    return [...searchedInvoices].sort((a, b) => {
      let valA: string | number = a[sort.sortBy];
      let valB: string | number = b[sort.sortBy];
      if (sort.sortBy === "total") {
        valA = Number(valA);
        valB = Number(valB);
      } else {
        valA = typeof valA === "string" ? valA.toLowerCase() : valA;
        valB = typeof valB === "string" ? valB.toLowerCase() : valB;
      }
      if (valA < valB) return sort.sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sort.sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [searchedInvoices, sort]);

  const paginatedInvoices = sortedInvoices.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalPages = Math.ceil(sortedInvoices.length / itemsPerPage) || 1;
  const startEntry = sortedInvoices.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endEntry = Math.min(currentPage * itemsPerPage, sortedInvoices.length);

  const visiblePages = useMemo(() => {
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [currentPage, totalPages]);


  const sortBy = (field: SortState["sortBy"]) => {
    setSort((prev) => ({
      sortBy: field,
      sortDirection: prev.sortBy === field && prev.sortDirection === "asc" ? "desc" : "asc",
    }));
    setCurrentPage(1);
  };

  const goToPage = (page: number) => page >= 1 && page <= totalPages && setCurrentPage(page);
  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const previousPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <TableStyle>
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <div>
          <HeaderTable title={t("header.table_title")} description={t("header.table_description")} />
        </div>
        <div className="flex gap-3.5">
          <SwitchTable labels={[
            <span key="0">{t("header.table_user")}</span>,
            <span key="1">{t("header.table_freq_user")}</span>,
          ]}

            active={activeTab}
            onChange={handleSwitch}
          />
          <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
            <SearchTable />
            <FilterMenu
              showFilter={showFilter}
              setShowFilter={setShowFilter}
              title={t("header.table_filter.title")}
              firstLabel={t("header.table_filter.first_camp")}
              firstPlaceholder={t("header.table_filter.first_camp_placeholder")}
              secondLabel={t("header.table_filter.second_camp")}
              secondPlaceholder={t("header.table_filter.second_camp_placeholder")}
              applyText={t("header.table_filter.apply")}
            />
            <SecondaryButton>{t("header.table_export")}</SecondaryButton>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              <th className="p-4">
                <div className="flex w-full cursor-pointer items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center text-sm font-medium text-gray-700 select-none dark:text-gray-400" />
                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">ID</p>
                  </div>
                </div>
              </th>

              <th className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400" onClick={() => sortBy("customer")}>
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">{t("header.table_camp.name")}</p>
                  <span className="flex flex-col gap-0.5">
                    <svg className={sort.sortBy === "customer" && sort.sortDirection === "asc" ? "text-gray-500" : "text-gray-300"} width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor" />
                    </svg>
                    <svg className={sort.sortBy === "customer" && sort.sortDirection === "desc" ? "text-gray-500" : "text-gray-300"} width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
              </th>

              <th className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400" onClick={() => sortBy("creationDate")}>
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">{t("header.table_camp.role")}</p>
                  <span className="flex flex-col gap-0.5">
                    <svg className={sort.sortBy === "creationDate" && sort.sortDirection === "asc" ? "text-gray-500" : "text-gray-300"} width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor" />
                    </svg>
                    <svg className={sort.sortBy === "creationDate" && sort.sortDirection === "desc" ? "text-gray-500" : "text-gray-300"} width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
              </th>

              <th className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400" onClick={() => sortBy("dueDate")}>
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">{t("header.table_camp.createdAt")}</p>
                  <span className="flex flex-col gap-0.5">
                    <svg className={sort.sortBy === "dueDate" && sort.sortDirection === "asc" ? "text-gray-500" : "text-gray-300"} width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor" />
                    </svg>
                    <svg className={sort.sortBy === "dueDate" && sort.sortDirection === "desc" ? "text-gray-500" : "text-gray-300"} width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
              </th>
            </tr>
          </thead>

          <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
            {paginatedInvoices.map((invoice) => (
              <tr key={invoice.id} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
                <td className="p-4 whitespace-nowrap">
                  <div className="group flex items-center gap-3">
                    <label className="flex cursor-pointer items-center text-sm font-medium text-gray-700 select-none dark:text-gray-400">
                      <span className="relative">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={selected.includes(invoice.id)}
                          onChange={() =>
                            setSelected((prev) =>
                              prev.includes(invoice.id)
                                ? prev.filter((i) => i !== invoice.id)
                                : [...prev, invoice.id]
                            )
                          }
                        />
                      </span>
                    </label>
                    <p className="text-theme-xs font-medium text-gray-700 group-hover:underline dark:text-gray-400">
                      {invoice.number}
                    </p>
                  </div>
                </td>

                <td className="p-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-400">{invoice.customer}</span>
                </td>

                <td className="p-4 whitespace-nowrap">
                  <p className="text-sm text-gray-700 dark:text-gray-400">
                    <span
                      className={`text-theme-xs rounded-full px-2 py-0.5 font-medium ${invoice.status === "Paid"
                          ? "bg-success-50 dark:bg-success-500/15 text-success-700 dark:text-success-500"
                          : invoice.status === "Unpaid"
                            ? "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500"
                            : "bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400"
                        }`}
                    >
                      {invoice.status}
                    </span>
                  </p>
                </td>

                <td className="p-4 whitespace-nowrap">
                  <p className="text-sm text-gray-700 dark:text-gray-400">{invoice.dueDate}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / paginación */}
      <div className="flex items-center flex-col sm:flex-row justify-between border-t border-gray-200 px-5 py-4 dark:border-gray-800">
        <div className="pb-3 sm:pb-0">
          <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            {tc("table.footer.showing")} <span className="text-gray-800 dark:text-white/90">{startEntry}</span>{" "}
            {tc("table.footer.to")} <span className="text-gray-800 dark:text-white/90">{endEntry}</span>{" "}
            {tc("table.footer.of")} <span className="text-gray-800 dark:text-white/90">{sortedInvoices.length}</span>
          </span>
        </div>

        <div className="flex items-center justify-between p-4 sm:p-0 rounded-lg w-full sm:w-auto bg-gray-50 dark:bg-white/[0.03] dark:sm:bg-transparent sm:bg-transparent gap-2 sm:justify-normal">
          <button
            className={`shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            onClick={previousPage}
            disabled={currentPage === 1}
          >
            <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20">
              <path fillRule="evenodd" clipRule="evenodd" d="M2.58203 9.99868C2.58174 10.1909 2.6549 10.3833 2.80152 10.53L7.79818 15.5301C8.09097 15.8231 8.56584 15.8233 8.85883 15.5305C9.15183 15.2377 9.152 14.7629 8.85921 14.4699L5.13911 10.7472L16.6665 10.7472C17.0807 10.7472 17.4165 10.4114 17.4165 9.99715C17.4165 9.58294 17.0807 9.24715 16.6665 9.24715L5.14456 9.24715L8.85919 5.53016C9.15199 5.23717 9.15184 4.7623 8.85885 4.4695C8.56587 4.1767 8.09099 4.17685 7.79819 4.46984L2.84069 9.43049C2.68224 9.568 2.58203 9.77087 2.58203 9.99715C2.58203 9.99766 2.58203 9.99817 2.58203 9.99868Z" />
            </svg>
          </button>

          <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
            Page {currentPage} of {totalPages}
          </span>

          <ul className="hidden items-center gap-0.5 sm:flex">
            {visiblePages.map((page) => (
              <li key={page}>
                <button
                  onClick={() => goToPage(page)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium ${page === currentPage
                      ? "bg-brand-500 text-white"
                      : "hover:bg-brand-500 text-gray-700 hover:text-white dark:text-gray-400 dark:hover:text-white"
                    }`}
                >
                  {page}
                </button>
              </li>
            ))}
            {visiblePages[visiblePages.length - 1] < totalPages && (
              <>
                <li>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium text-gray-700 dark:text-gray-400">
                    ...
                  </span>
                </li>
                <li>
                  <button
                    onClick={() => goToPage(totalPages)}
                    className="hover:bg-brand-500 flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium text-gray-700 hover:text-white dark:text-gray-400 dark:hover:text-white"
                  >
                    {totalPages}
                  </button>
                </li>
              </>
            )}
          </ul>

          <button
            className={`shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
              }`}
            onClick={nextPage}
            disabled={currentPage === totalPages}
          >
            <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20">
              <path fillRule="evenodd" clipRule="evenodd" d="M17.4165 9.9986C17.4168 10.1909 17.3437 10.3832 17.197 10.53L12.2004 15.5301C11.9076 15.8231 11.4327 15.8233 11.1397 15.5305C10.8467 15.2377 10.8465 14.7629 11.1393 14.4699L14.8594 10.7472L3.33203 10.7472C2.91782 10.7472 2.58203 10.4114 2.58203 9.99715C2.58203 9.58294 2.91782 9.24715 3.33203 9.24715L14.854 9.24715L11.1393 5.53016C10.8465 5.23717 10.8467 4.7623 11.1397 4.4695C11.4327 4.1767 11.9075 4.17685 12.2003 4.46984L17.1578 9.43049C17.3163 9.568 17.4165 9.77087 17.4165 9.99715C17.4165 9.99763 17.4165 9.99812 17.4165 9.9986Z" />
            </svg>
          </button>
        </div>
      </div>
    </TableStyle>
  );
};

export default InvoiceListTable;
