import { Pulse, SkeletonShell } from "@/components/skeleton";

export default function ContextFileLoading() {
  return (
    <SkeletonShell>
      <Pulse className="h-4 w-40 rounded bg-slate-200" />
      <div className="gong-panel rounded-xl p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <Pulse className="h-10 rounded bg-slate-100" />
          <Pulse className="h-10 rounded bg-slate-100" />
          <Pulse className="h-10 rounded bg-slate-100" />
        </div>
        <div className="mt-6 space-y-3">
          <Pulse className="h-6 w-64 rounded bg-slate-200" />
          <Pulse className="h-4 w-full rounded bg-slate-100" />
          <Pulse className="h-4 w-5/6 rounded bg-slate-100" />
          <Pulse className="h-4 w-2/3 rounded bg-slate-100" />
        </div>
      </div>
    </SkeletonShell>
  );
}
