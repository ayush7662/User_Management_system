export default function Header({ title }) {

  return (
    <header className="w-full">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-600">Manage users with search, filters, sorting, pagination and CRUD.</p>
        </div>
      </div>
    </header>
  );
}

