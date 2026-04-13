import { parents } from "@/lib/parents";
import ParentCard from "@/components/dashboard/ParentCard";

export default function ParentPage() {
  const activeParents = parents.filter((parent) => parent.status === "Active");
  const pendingParents = parents.filter((parent) => parent.status !== "Active").length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Parent management</p>
          <h1 className="text-3xl font-semibold text-slate-900">Parent dashboard</h1>
          <p className="mt-2 text-slate-600 max-w-xl">
            Manage family records, child placement, and parent communications for the nursery.
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total parents</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{parents.length}</p>
          <p className="mt-2 text-sm text-slate-500">Families currently onboarded and in the pipeline.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active families</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{activeParents.length}</p>
          <p className="mt-2 text-sm text-slate-500">Parents with active children enrolled in the nursery.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Pending records</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{pendingParents}</p>
          <p className="mt-2 text-sm text-slate-500">Families with registration or meeting follow-ups pending.</p>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Parent roster</h2>
          <p className="mt-1 text-sm text-slate-600">Select a parent card to review the full profile.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {parents.map((parent) => (
            <ParentCard key={parent.id} parent={parent} />
          ))}
        </div>
      </section>
    </div>
  );
}
