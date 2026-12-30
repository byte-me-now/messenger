export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 text-2xl font-bold tracking-tight">
      <img alt="Волна" height="42" src="/wave.svg" width="42" />
      {!compact && "Волна"}
    </span>
  );
}
