export const DescriptionTable = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
                {children}
            </p>
        </div>
    );
};