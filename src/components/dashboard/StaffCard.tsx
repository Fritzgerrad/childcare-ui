import Link from "next/link";
import { StaffMember } from "@/lib/staff";

export default function StaffCard({ staff }: { staff: StaffMember }) {
  return (
    <Link
      href={`/dashboard/staff/${staff.id}`}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-blue-700">{staff.role}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">{staff.name}</h3>
        </div>
        <div className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {staff.status}
        </div>
      </div>
      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p>
          <span className="font-semibold text-slate-900">Class:</span> {staff.classGroup}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Email:</span> {staff.email}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Phone:</span> {staff.phone}
        </p>
      </div>
    </Link>
  );
}
