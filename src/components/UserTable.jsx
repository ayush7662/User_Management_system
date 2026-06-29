function SortButton({ label, active, order, onClick }) {

  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-slate-700 select-none " +
        (active ? "text-slate-900" : "text-slate-700")
      }
    >
      {label}
      <span className="text-xs text-slate-500">{active ? (order === "asc" ? "▲" : "▼") : ""}</span>
    </button>
  );
}

export default function UserTable({
  users,
  onEdit,
  onDelete,
  sortField,
  sortOrder,
  onSort,
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-[900px] w-full text-left">
        <thead className="bg-slate-50">
          <tr className="text-xs uppercase tracking-wide text-slate-600">
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">
              <SortButton
                label="First Name"
                active={sortField === "firstName"}
                order={sortOrder}
                onClick={() => onSort("firstName")}
              />
            </th>
            <th className="px-4 py-3">
              <SortButton
                label="Last Name"
                active={sortField === "lastName"}
                order={sortOrder}
                onClick={() => onSort("lastName")}
              />
            </th>
            <th className="px-4 py-3">
              <SortButton
                label="Email"
                active={sortField === "email"}
                order={sortOrder}
                onClick={() => onSort("email")}
              />
            </th>
            <th className="px-4 py-3">
              <SortButton
                label="Department"
                active={sortField === "department"}
                order={sortOrder}
                onClick={() => onSort("department")}
              />
            </th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((u) => (
            <tr key={u.id} className="text-sm">
              <td className="px-4 py-3 text-slate-900">{u.id}</td>
              <td className="px-4 py-3">{u.firstName}</td>
              <td className="px-4 py-3">{u.lastName}</td>
              <td className="px-4 py-3">{u.email}</td>
              <td className="px-4 py-3">{u.department}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    onClick={() => onEdit(u)}
                  >
                    Edit
                  </button>
                  <button
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                    onClick={() => onDelete(u)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-600">
                No users match your criteria.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

