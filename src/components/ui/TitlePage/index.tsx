export const TitlePage = ({ children }: { children: React.ReactNode }) => {
    return (

        <div>
            <h2
                className="text-xl font-semibold text-gray-800 dark:text-white/90"
                x-text="pageName"
            >
                {children}
            </h2>

            <ol className="flex items-center gap-1.5">  </ol>
        </div>
    );
};
