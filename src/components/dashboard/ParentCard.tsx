import Link from "next/link";
import { Parent } from "@/lib/parents";

export default function ParentCard({ parent }: { parent: Parent }) {
  return (
    <Link
      href={`/dashboard/parent/${parent.id}`}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-blue-700">{parent.relation}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">{parent.name}</h3>
        </div>
        <div className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {parent.status}
        </div>
      </div>
      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p>
          <span className="font-semibold text-slate-900">Child:</span> {parent.childName}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Class:</span> {parent.childClass}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Email:</span> {parent.email}
        </p>
      </div>
    </Link>
  );
}
