
export function EmptyState({ title = "Sin datos (i18n)", subtitle = "No hay elementos para mostrar. (i18n)" }: { title?: string; subtitle?: string; }) {
  return (
    <div className="text-center py-16">
      <p className="text-lg font-semibold">{title}</p>
      <p className="text-slate-500">{subtitle}</p>
    </div>
  );
}
