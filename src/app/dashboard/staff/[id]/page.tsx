import Link from "next/link";
import { notFound } from "next/navigation";
import { staffMembers } from "@/lib/staff";

export default function StaffProfilePage({ params }: { params: { id: string } }) {
  const staff = staffMembers.find((member) => member.id === params.id);

  if (!staff) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">{staff.name}</h1>
          <p className="mt-2 text-slate-600">{staff.role} · {staff.classGroup}</p>
        </div>
        <Link
          href="/dashboard/staff"
          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Back to staff dashboard
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,_1fr)]">
        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            <div className="rounded-3xl bg-blue-50 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Staff badge</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900">{staff.badge}</p>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p>{staff.email}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p>{staff.phone}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Joined</p>
                <p>{staff.joinedDate}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Location</p>
                <p>{staff.location}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Profile Summary</h2>
              <p className="mt-2 text-slate-600">Core responsibilities, strengths, and current assignment.</p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-5 text-slate-700">
              <p>{staff.bio}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">Specialty</p>
                <p className="mt-2 text-slate-700">{staff.specialty}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">Office</p>
                <p className="mt-2 text-slate-700">{staff.office}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.24em]">Current assignment</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{staff.classGroup}</p>
            <p className="mt-2 text-slate-600">Responsible for daily learning activities and staff support for this class.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
