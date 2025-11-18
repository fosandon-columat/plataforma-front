import React, { useMemo, useState } from "react";
import Button from "../../ui/button/Button";
import { productsListMock } from "../../../utils/productsListMock";
import { ReservationTable } from "../ReservationTable";
import { FilterMenu } from "../../ui/FilterMenu";
import { HeaderTable } from "../../ui/HeaderTable";
import { TableStyle } from "../../ui/TableStyle";
import { SearchTable } from "../../ui/SearchTable";
import { useTranslation } from "react-i18next";
import { SwitchTable } from "../../ui/SwitchTable";
import { SecondaryButton } from "../../ui/SecondaryButton";

interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  brand: string;
  price: string;
  stock: string;
  createdAt: string;
}

type Sort = {
  key: string;
  asc: boolean;
};

// ---- pestañas / filtros
type Status = "All" | "Unpaid" | "New";
type TabId = "0" | "1" | "2";

type TabFilters = {
  status: Status;
  // cuando quieras más filtros (category, brand, fechas...), añádelos aquí:
  // category?: string;
  // brand?: string;
};

export const ReservationListTable: React.FC = () => {
  const { t } = useTranslation("reservation-list");
  const { t: tc } = useTranslation("common");

  // datos y estado general
  const [products] = useState<Product[]>(productsListMock);
  const [selected] = useState<number[]>([]);
  const [sort, setSort] = useState<Sort>({ key: "name", asc: true });
  const [page, setPage] = useState(1);
  const [perPage] = useState(7);
  const [showFilter, setShowFilter] = useState(false);

  // ---- pestaña activa (solo controla la UI)
  const [activeTab, setActiveTab] = useState<TabId>("1"); // por defecto "Order"
  // ---- filtros por pestaña (cada pestaña recuerda lo suyo)
  const [filtersByTab, setFiltersByTab] = useState<Record<TabId, TabFilters>>({
    "0": { status: "All" },     // Storage
    "1": { status: "Unpaid" },  // Order
    "2": { status: "New" },     // Devoluciones
  });

  // cambiar de pestaña y resetear paginación
  const handleSwitch = (index: string) => {
    setActiveTab(index as TabId);
    setPage(1);
  };

  const currentFilters = filtersByTab[activeTab];

  // ---- lista base filtrada por la pestaña activa (ejemplo con "status")
  const baseList = useMemo(() => {
    return products.filter((p) => {
      // Mapea tu lógica real:
      if (currentFilters.status === "Unpaid" && p.stock !== "Out of Stock") return false;
      if (currentFilters.status === "New" && p.createdAt !== "New") return false; // ajusta a tu dato real
      return true;
    });
  }, [products, currentFilters]);

  // ---- ordenación + paginado
  const sortedProducts = useMemo(() => {
    const copy = [...baseList];
    copy.sort((a, b) => {
      let valA: unknown = a[sort.key as keyof Product];
      let valB: unknown = b[sort.key as keyof Product];
      if (sort.key === "price") {
        valA = parseFloat(String(valA).replace(/[^\d.]/g, ""));
        valB = parseFloat(String(valB).replace(/[^\d.]/g, ""));
      }
      if ((valA as any) < (valB as any)) return sort.asc ? -1 : 1;
      if ((valA as any) > (valB as any)) return sort.asc ? 1 : -1;
      return 0;
    });
    return copy;
  }, [baseList, sort]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * perPage;
    return sortedProducts.slice(start, start + perPage);
  }, [sortedProducts, page, perPage]);

  const totalPages = useMemo(() => Math.ceil(baseList.length / perPage) || 1, [baseList.length, perPage]);

  const goToPage = (n: number) => { if (n >= 1 && n <= totalPages) setPage(n); };
  const prevPage = () => { if (page > 1) setPage(page - 1); };
  const nextPage = () => { if (page < totalPages) setPage(page + 1); };

  const startItem = () => (baseList.length === 0 ? 0 : (page - 1) * perPage + 1);
  const endItem = () => Math.min(page * perPage, baseList.length);

  const sortBy = (key: string) => {
    setSort((prev) => ({ key, asc: prev.key === key ? !prev.asc : true }));
  };

  return (
    <TableStyle>
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
        <div>
          <HeaderTable
            title={t("header.table_title")}
            description={t("header.table_description")}
          />
        </div>

        <div className="flex gap-3">
          <SwitchTable
            labels={[
              <span key="0">{t("header.table_storage")}</span>,
              <span key="1">{t("header.table_order")}</span>,
              <span key="2">{t("header.table_devolution")}</span>,
            ]}
            active={activeTab}
            onChange={handleSwitch}
          />
          <Button variant="outline" aria-label="Export / Map">
            (Solo Icono mapa)
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M16.667 13.3333V15.4166C16.667 16.1069 16.1074 16.6666 15.417 16.6666H4.58295C3.89259 16.6666 3.33295 16.1069 3.33295 15.4166V13.3333M10.0013 13.3333L10.0013 3.33325M6.14547 9.47942L9.99951 13.331L13.8538 9.47942"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </Button>
        </div>
        <div className="flex gap-3 sm:justify-between">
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

      {/* Tabla */}
      <div className="overflow-x-auto custom-scrollbar">
        <ReservationTable
          paginatedProducts={paginatedProducts}
          sortBy={sortBy}
          sort={sort}
          selected={selected}
        />
      </div>

      {/* Footer / paginación */}
      <div className="flex items-center flex-col sm:flex-row justify-between border-t border-gray-200 px-5 py-4 dark:border-gray-800">
        <div className="pb-3 sm:pb-0">
          <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            {tc("table.footer.showing")}{" "}
            <span className="text-gray-800 dark:text-white/90">{startItem()}</span>{" "}
            {tc("table.footer.to")}{" "}
            <span className="text-gray-800 dark:text-white/90">{endItem()}</span>{" "}
            {tc("table.footer.of")}{" "}
            <span className="text-gray-800 dark:text-white/90">{baseList.length}</span>
          </span>
        </div>

        <div className="flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:rounded-none sm:bg-transparent sm:p-0 dark:bg-gray-900 dark:sm:bg-transparent">
          <button
            onClick={prevPage}
            disabled={page === 1}
            className="shadow-sm flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200"
          >
            <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20">
              <path fillRule="evenodd" clipRule="evenodd" d="M2.58203 9.99868C2.58174 10.1909 2.6549 10.3833 2.80152 10.53L7.79818 15.5301C8.09097 15.8231 8.56584 15.8233 8.85883 15.5305C9.15183 15.2377 9.152 14.7629 8.85921 14.4699L5.13911 10.7472L16.6665 10.7472C17.0807 10.7472 17.4165 10.4114 17.4165 9.99715C17.4165 9.58294 17.0807 9.24715 16.6665 9.24715L5.14456 9.24715L8.85919 5.53016C9.15199 5.23717 9.15184 4.7623 8.85885 4.4695C8.56587 4.1767 8.09099 4.17685 7.79819 4.46984L2.84069 9.43049C2.68224 9.568 2.58203 9.77087 2.58203 9.99715C2.58203 9.99766 2.58203 9.99817 2.58203 9.99868Z" />
            </svg>
          </button>

          <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
            Page <span>{page}</span> of <span>{totalPages}</span>
          </span>

          <ul className="hidden items-center gap-0.5 sm:flex">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); goToPage(n); }}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium ${page === n
                    ? "bg-brand-500 text-white"
                    : "text-gray-700 dark:text-gray-400 hover:bg-brand-500 hover:text-white dark:hover:text-white"
                    }`}
                >
                  <span>{n}</span>
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={nextPage}
            disabled={page === totalPages}
            className="shadow-sm flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200"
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
