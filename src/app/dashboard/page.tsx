import Link from "next/link";
import { parents } from "@/lib/parents";
import { staffMembers } from "@/lib/staff";

export default function DashboardPage() {
  const activeStaff = staffMembers.filter((staff) => staff.status === "Active").length;
  const activeParents = parents.filter((parent) => parent.status === "Active").length;
  const pendingParents = parents.filter((parent) => parent.status !== "Active").length;
  const totalPeople = staffMembers.length + parents.length;
  const recentStaff = staffMembers.slice(0, 3);
  const recentParents = parents.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Nursery Operations</p>
          <h1 className="text-3xl font-semibold text-slate-900">General dashboard</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Monitor overall nursery people data across staff and families in a single view.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard/staff"
            className="inline-flex items-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Staff roster
          </Link>
          <Link
            href="/dashboard/parent"
            className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
          >
            Parent roster
          </Link>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total people</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{totalPeople}</p>
          <p className="mt-2 text-sm text-slate-500">All staff and parent records in the portal.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total staff</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{staffMembers.length}</p>
          <p className="mt-2 text-sm text-slate-500">Team members supporting nursery operations.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total parents</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{parents.length}</p>
          <p className="mt-2 text-sm text-slate-500">Parent and guardian contacts linked to enrolled children.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active families</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{activeParents}</p>
          <p className="mt-2 text-sm text-slate-500">Families with active enrollment status.</p>
        </div>
      </div>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Staff summary</h2>
              <p className="mt-1 text-sm text-slate-600">Latest staff on record and current on-duty count.</p>
            </div>
            <Link href="/dashboard/staff" className="text-sm font-semibold text-blue-700 transition hover:text-blue-900">
              View staff
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {recentStaff.map((staff) => (
              <div key={staff.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">{staff.name}</p>
                <p className="mt-1 text-sm text-slate-600">{staff.role}</p>
                <p className="mt-3 text-sm text-slate-500">{staff.classGroup}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Parent summary</h2>
              <p className="mt-1 text-sm text-slate-600">Recent parent contacts and pending follow-ups.</p>
            </div>
            <Link href="/dashboard/parent" className="text-sm font-semibold text-blue-700 transition hover:text-blue-900">
              View parents
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {recentParents.map((parent) => (
              <div key={parent.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{parent.name}</p>
                <p className="mt-1 text-sm text-slate-600">{parent.relation} of {parent.childName}</p>
                <p className="mt-2 text-sm text-slate-500">Meeting: {parent.nextMeeting}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active staff</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{activeStaff}</p>
          <p className="mt-2 text-sm text-slate-500">Staff currently available for duty.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Pending parents</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{pendingParents}</p>
          <p className="mt-2 text-sm text-slate-500">Parents with pending registration or follow-up status.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">People data</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{totalPeople}</p>
          <p className="mt-2 text-sm text-slate-500">Combined staff and parent records.</p>
        </div>
      </div>
    </div>
  );
}
