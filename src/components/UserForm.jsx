import { useEffect, useMemo, useState } from "react";
import { validateUserForm } from "../utils/validators";

export default function UserForm({

  open,
  mode,
  initialData,
  onCancel,
  onSubmit,
  submitLoading,
}) {
  const isEdit = mode === "edit";
  const [form, setForm] = useState(initialData);
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (!open) return;
    // Set on next tick to avoid cascading renders warning.
    queueMicrotask(() => {
      setForm(initialData);
      setTouched({});
    });
  }, [open, initialData]);



  const errors = useMemo(() => validateUserForm(form), [form]);
  const hasErrors = Object.keys(errors).length > 0;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onCancel} />
      <div className="absolute right-4 top-4 w-[min(560px,calc(100vw-32px))] rounded-xl bg-white shadow-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">{isEdit ? "Edit user" : "Add user"}</h2>
          <button onClick={onCancel} className="text-slate-600 hover:text-slate-900">✕</button>
        </div>

        <form
          className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const nextTouched = { firstName: true, lastName: true, email: true, department: true };
            setTouched(nextTouched);
            if (hasErrors) return;
            onSubmit(form);
          }}
        >
          <label className="block">
            <span className="text-xs font-medium text-slate-700">First name</span>
            <input
              className={
                "mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none " +
                (touched.firstName && errors.firstName
                  ? "border-red-400 focus:border-red-400"
                  : "border-slate-200 focus:border-slate-400")
              }
              value={form.firstName}
              onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
            />
            {touched.firstName && errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">Last name</span>
            <input
              className={
                "mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none " +
                (touched.lastName && errors.lastName
                  ? "border-red-400 focus:border-red-400"
                  : "border-slate-200 focus:border-slate-400")
              }
              value={form.lastName}
              onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
            />
            {touched.lastName && errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-slate-700">Email</span>
            <input
              className={
                "mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none " +
                (touched.email && errors.email
                  ? "border-red-400 focus:border-red-400"
                  : "border-slate-200 focus:border-slate-400")
              }
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            />
            {touched.email && errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-slate-700">Department</span>
            <input
              className={
                "mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none " +
                (touched.department && errors.department
                  ? "border-red-400 focus:border-red-400"
                  : "border-slate-200 focus:border-slate-400")
              }
              value={form.department}
              onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, department: true }))}
            />
            {touched.department && errors.department && <p className="mt-1 text-xs text-red-600">{errors.department}</p>}
          </label>

          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              onClick={onCancel}
              disabled={submitLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800 disabled:opacity-50"
              disabled={submitLoading || hasErrors}
            >
              {submitLoading ? "Saving..." : isEdit ? "Save changes" : "Add user"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

