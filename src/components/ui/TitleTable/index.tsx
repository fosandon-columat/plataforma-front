export const TitleTable = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                {children}
            </h3>
        </div>
    );
};
