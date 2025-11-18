export const TableStyle = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">

                {children}
            </div>
    );
};