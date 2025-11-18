import { HeaderPage } from "../../components/HeaderPage";
import { ProductListTable} from "../../components";
import { useTranslation } from "react-i18next";
import LockerMetrics from "../../components/Products/LockerMetrics";


export default function ProductList() {

    const { t } = useTranslation("locker-list");

    return (
        <>
             <HeaderPage>
                 {t("title_page")}
             </HeaderPage>
            <LockerMetrics/>
            <ProductListTable />
        </>
    );
}


