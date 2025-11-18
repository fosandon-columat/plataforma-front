import React, { useState } from "react";
import Button from "../../ui/button/Button";
import { productsListMock } from "../../../utils/productsListMock";
import { ProductsTable } from "../ProductsTable";
import { FilterMenu } from "../../ui/FilterMenu";
import { HeaderTable } from "../../ui/HeaderTable";
import { TableStyle } from "../../ui/TableStyle";
import { SearchTable } from "../../ui/SearchTable";
import { PrimaryButton } from "../../ui/PrimaryButton";
import { useTranslation } from "react-i18next";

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

export const ProductListTable: React.FC = () => {
  const { t } = useTranslation("locker-list");
  const { t: tc } = useTranslation("common");

  const [products] = useState<Product[]>(productsListMock);
  const [selected] = useState<number[]>([]);
  const [sort, setSort] = useState<Sort>({ key: "name", asc: true });
  const [page, setPage] = useState(1);
  const [perPage] = useState(7);
  const [showFilter, setShowFilter] = useState(false);

  const sortedProducts = () => {
    return [...products].sort((a, b) => {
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
  };

  const paginatedProducts = () => {
    const start = (page - 1) * perPage;
    return sortedProducts().slice(start, start + perPage);
  };

  const totalPages = () => Math.ceil(products.length / perPage);
  const goToPage = (n: number) => { if (n >= 1 && n <= totalPages()) setPage(n); };
  const prevPage = () => { if (page > 1) setPage(page - 1); };
  const nextPage = () => { if (page < totalPages()) setPage(page + 1); };

  const startItem = () => (products.length === 0 ? 0 : (page - 1) * perPage + 1);
  const endItem = () => Math.min(page * perPage, products.length);


  const sortBy = (key: string) => {
    setSort(prev => ({ key, asc: prev.key === key ? !prev.asc : true }));
  };

  return (
    <TableStyle>
      <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
        <div>
          <HeaderTable
            title={t("header.table_title")}
            description={t("header.table_description")}
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            (Solo Icono mapa)
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16.667 13.3333V15.4166C16.667 16.1069 16.1074 16.6666 15.417 16.6666H4.58295C3.89259 16.6666 3.33295 16.1069 3.33295 15.4166V13.3333M10.0013 13.3333L10.0013 3.33325M6.14547 9.47942L9.99951 13.331L13.8538 9.47942" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
        </div>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <ProductsTable
          paginatedProducts={paginatedProducts()}
          sortBy={(key) => sortBy(key as string)}
          sort={{ key: sort.key as any, asc: sort.asc }}
          selected={selected}
        />
      </div>

      <div className="flex items-center flex-col sm:flex-row justify-between border-t border-gray-200 px-5 py-4 dark:border-gray-800">
        <div className="pb-3 sm:pb-0">
          <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            {tc("table.footer.showing")}{" "}
            <span className="text-gray-800 dark:text-white/90">{startItem()}</span>{" "}
            {tc("table.footer.to")}{" "}
            <span className="text-gray-800 dark:text-white/90">{endItem()}</span>{" "}
            {tc("table.footer.of")}{" "}
            <span className="text-gray-800 dark:text-white/90">{products.length}</span>
          </span>
        </div>
        <div className="flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:rounded-none sm:bg-transparent sm:p-0 dark:bg-gray-900 dark:sm:bg-transparent">
          <button onClick={prevPage} disabled={page === 1} className="shadow-sm flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200">
            <span>
              <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M2.58203 9.99868c-.00029.19222.07287.38462.21949.53129l4.99666 5.0001c.29279.2929.76766.2931 1.06065.0003.29299-.2928.29316-.7676.00037-1.0606L5.13911 10.7472h11.52739c.4142 0 .75-.3358.75-.75005s-.3358-.75-.75-.75H5.14456l3.71463-3.71704c.2928-.29299.29265-.76786-.00034-1.06066-.29298-.2928-.76786-.29265-1.06066.00034L2.84069 9.43049c-.15845.13751-.25866.34038-.25866.56666 0 .00051 0 .00102 0 .00153z" />
              </svg>
            </span>
          </button>
          <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
            Page <span>{page}</span> of <span>{totalPages()}</span>
          </span>
          <ul className="hidden items-center gap-0.5 sm:flex">
            {Array.from({ length: totalPages() }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <a href="#" onClick={(e) => { e.preventDefault(); goToPage(n); }} className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium ${page === n ? "bg-brand-500 text-white" : "text-gray-700 dark:text-gray-400 hover:bg-brand-500 hover:text-white dark:hover:text-white"}`}>
                  <span>{n}</span>
                </a>
              </li>
            ))}
          </ul>
          <button onClick={nextPage} disabled={page === totalPages()} className="shadow-sm flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200">
            <span>
              <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M17.4165 9.9986c.0003.1923-.0728.3846-.2195.5314l-4.9966 5.0001c-.2928.293- .7677.2932-1.0607.0004-.293-.2928-.2932-.7676-.0004-1.0606l3.7201-3.7129H3.33203c-.41421 0-.75-.3358-.75-.75005s.33579-.75.75-.75h11.5220l-3.7147-3.71704c-.2928-.29299-.2926-.76786.0004-1.06066.2929-.2928.7678-.29265 1.0606.00034l4.9575 4.96133c.1585.13751.2587.34038.2587.56666 0 .00048 0 .00097 0 .00145z" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </TableStyle>
  );
};
