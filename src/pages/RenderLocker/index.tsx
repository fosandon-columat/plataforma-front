import { HeaderPage } from "../../components/HeaderPage";
import  LockerPage  from "../../components/RenderLocker";
import { useTranslation } from "react-i18next";


export default function RenderLocker() {

    const { t } = useTranslation("locker-render");

    return (
        <>
             <HeaderPage>
                 {t("title_page")}
             </HeaderPage>
            <LockerPage lockerId="DEMO-001"/>
        </>
    );
}


