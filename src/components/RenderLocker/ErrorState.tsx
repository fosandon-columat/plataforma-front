
export function ErrorState({ message = "Ha ocurrido un error. (i18n)" }: { message?: string }) {
  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
      {message}
    </div>
  );
}
