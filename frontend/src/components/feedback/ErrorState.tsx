export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-[28px] border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700 shadow-sm">
      {message}
    </div>
  );
}
