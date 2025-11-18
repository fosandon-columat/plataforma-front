import { TitleTable } from "../TitleTable";
import { DescriptionTable } from "../DescriptionTable";

type HeaderTableProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
};

export const HeaderTable = ({ title, description }: HeaderTableProps ) => {
    return (
        <>
        
            <TitleTable>{title}</TitleTable>
            <DescriptionTable>{description}</DescriptionTable>
        </>
    );
};