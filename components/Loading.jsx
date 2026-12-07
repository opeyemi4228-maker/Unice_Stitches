export default function Loading({ label = "Loading" }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border border-ink/15 border-t-ink" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
