import { staffMembers } from "@/lib/staff";
import StaffCard from "@/components/dashboard/StaffCard";

export default function StaffDashboardPage() {
  const activeStaff = staffMembers.filter((staff) => staff.status === "Active");
  const onLeaveCount = staffMembers.filter((staff) => staff.status !== "Active").length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Staff management</p>
          <h1 className="text-3xl font-semibold text-slate-900">Staff dashboard</h1>
          <p className="mt-2 text-slate-600 max-w-xl">
            Review staff assignments, current status, and individual profiles for the nursery team.
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total team members</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{staffMembers.length}</p>
          <p className="mt-2 text-sm text-slate-500">Teachers, operations staff, and support personnel.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active staff</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{activeStaff.length}</p>
          <p className="mt-2 text-sm text-slate-500">Currently on duty in classes and operations.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Staff on leave</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{onLeaveCount}</p>
          <p className="mt-2 text-sm text-slate-500">Staff currently away from their duties.</p>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Staff roster</h2>
          <p className="mt-1 text-sm text-slate-600">Click a staff card to view the full profile.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {staffMembers.map((staff) => (
            <StaffCard key={staff.id} staff={staff} />
          ))}
        </div>
      </section>
    </div>
  );
}
