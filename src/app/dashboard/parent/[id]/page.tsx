import { notFound } from "next/navigation";
import Link from "next/link";
import { parents } from "@/lib/parents";

export default function ParentProfilePage({ params }: { params: { id: string } }) {
  const parent = parents.find((record) => record.id === params.id);

  if (!parent) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">{parent.name}</h1>
          <p className="mt-2 text-slate-600">{parent.relation} of {parent.childName}</p>
        </div>
        <Link
          href="/dashboard/parent"
          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Back to parent dashboard
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,_1fr)]">
        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="rounded-3xl bg-blue-50 p-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Contact details</p>
            <div className="mt-4 space-y-3 text-slate-700">
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p>{parent.email}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p>{parent.phone}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Address</p>
                <p>{parent.address}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-900">Next meeting</p>
            <p className="mt-2 text-slate-700">{parent.nextMeeting}</p>
          </div>
        </section>

        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Family overview</h2>
            <p className="mt-2 text-slate-600">Child and family notes for the nursery team.</p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-5 text-slate-700">
            <p>{parent.notes}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Child</p>
              <p className="mt-2 text-slate-700">{parent.childName}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Class</p>
              <p className="mt-2 text-slate-700">{parent.childClass}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
