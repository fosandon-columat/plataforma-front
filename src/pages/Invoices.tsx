import Invoice from "../components/invoice/Invoice";
import { HeaderPage } from "../components/HeaderPage";
import InvoiceMetrics from "../components/invoice/InvoiceMetrics";
import { useTranslation } from "react-i18next";

export default function Invoices() {

  const { t } = useTranslation("user-list");

  return (
    <div>

      <HeaderPage>
        {t("title_page")}
      </HeaderPage>
      <InvoiceMetrics />
      <Invoice />
    </div>
  );
}
