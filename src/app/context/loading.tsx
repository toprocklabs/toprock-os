import { Pulse, SkeletonShell } from "@/components/skeleton";

export default function ContextLoading() {
  return (
    <SkeletonShell>
      <div className="gong-panel rounded-xl p-5">
        <Pulse className="h-4 w-3/4 rounded bg-slate-200" />
      </div>
      <div className="gong-panel rounded-xl p-5">
        <Pulse className="h-3 w-20 rounded bg-slate-200" />
        <Pulse className="mt-2 h-5 w-32 rounded bg-slate-200" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2 border-t border-slate-100 pt-3">
              <Pulse className="h-4 w-48 rounded bg-slate-200" />
              <Pulse className="h-3 w-72 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonShell>
  );
}
