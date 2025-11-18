import { HeaderPage } from "../../components/HeaderPage";
import { ReservationListTable } from "../../components";
import { useTranslation } from "react-i18next";
import ReservationMetrics from "../../components/Reservation/ReservationMetrics";




export default function ReservationList() {

    const { t } = useTranslation("reservation-list");

    return (
        <>
             <HeaderPage>
                 {t('title_page')}
             </HeaderPage>
            <ReservationMetrics/>
            <ReservationListTable />
        </>
    );
}


