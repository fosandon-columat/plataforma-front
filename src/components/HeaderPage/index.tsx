import PageBreadcrumb from "../../components/common/PageBreadCrumb";


export const HeaderPage = ({ children }: { children: string }) => {
    return (
            <>
                <PageBreadcrumb pageTitle={children} />
            </>
    );
}