import { useCallback, useMemo, useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterPopup from "./components/FilterPopup";
import Pagination from "./components/Pagination";
import ConfirmDelete from "./components/ConfirmDelete";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import { useUsers } from "./hooks/useUsers";
import { userService } from "./api/userService";
import { mapUiUserToJsonPlaceholderPayload } from "./utils/helpers";

const DEFAULT_DEPARTMENT = "IT";

function normalize(s) {
  return String(s ?? "").trim().toLowerCase();
}

export default function App() {
  const { users, setUsers, loading, error } = useUsers({ fallbackDepartment: DEFAULT_DEPARTMENT });

  const [searchText, setSearchText] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [sortField, setSortField] = useState("firstName");
  const [sortOrder, setSortOrder] = useState("asc");

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("add");
  const [formData, setFormData] = useState({
    id: null,
    firstName: "",
    lastName: "",
    email: "",
    department: DEFAULT_DEPARTMENT,
  });

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteUser, setDeleteUser] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const applySearchFilter = useCallback(
    (list) => {
      const q = normalize(searchText);
      const f = filters;

      return list.filter((u) => {
        const matchesSearch =
          q === "" ||
          normalize(u.firstName).includes(q) ||
          normalize(u.lastName).includes(q) ||
          normalize(u.email).includes(q) ||
          normalize(u.department).includes(q);

        const matchesFirst =
          normalize(f.firstName) === "" || normalize(u.firstName).includes(normalize(f.firstName));
        const matchesLast =
          normalize(f.lastName) === "" || normalize(u.lastName).includes(normalize(f.lastName));
        const matchesEmail =
          normalize(f.email) === "" || normalize(u.email).includes(normalize(f.email));
        const matchesDept =
          normalize(f.department) === "" || normalize(u.department).includes(normalize(f.department));

        return matchesSearch && matchesFirst && matchesLast && matchesEmail && matchesDept;
      });
    },
    [searchText, filters]
  );

  const sortedUsers = useMemo(() => {
    const copy = [...users];
    copy.sort((a, b) => {
      const va = normalize(a[sortField]);
      const vb = normalize(b[sortField]);
      const cmp = va.localeCompare(vb);
      return sortOrder === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [users, sortField, sortOrder]);

  const filteredUsers = useMemo(() => applySearchFilter(sortedUsers), [applySearchFilter, sortedUsers]);

  const totalPages = useMemo(() => {
    const pages = Math.ceil(filteredUsers.length / pageSize);
    return Math.max(1, pages);
  }, [filteredUsers.length, pageSize]);

  const pagedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, currentPage, pageSize]);

  const onSort = useCallback(
    (field) => {
      if (sortField === field) {
        setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
      } else {
        setSortField(field);
        setSortOrder("asc");
      }
    },
    [sortField]
  );

  const openAdd = () => {
    setFormMode("add");
    setFormData({
      id: null,
      firstName: "",
      lastName: "",
      email: "",
      department: DEFAULT_DEPARTMENT,
    });
    setFormOpen(true);
  };

  const openEdit = (u) => {
    setFormMode("edit");
    setFormData({ ...u });
    setFormOpen(true);
  };

  const onSubmitForm = async (uiUser) => {
    try {
      if (formMode === "add") {
        const payload = mapUiUserToJsonPlaceholderPayload(uiUser);
        const res = await userService.create(payload);

        // jsonplaceholder returns the created object with an id.
        const createdApiUser = res.data;
        const created = {
          id: createdApiUser.id,
          firstName: uiUser.firstName,
          lastName: uiUser.lastName,
          email: uiUser.email,
          department: uiUser.department,
        };

        setUsers((prev) => [created, ...prev]);
        toast.success("User added successfully.");
        setFormOpen(false);
        setCurrentPage(1);
      } else {
        const id = uiUser.id;
        const payload = mapUiUserToJsonPlaceholderPayload(uiUser);
        await userService.update(id, payload);

        setUsers((prev) => prev.map((x) => (x.id === id ? { ...uiUser } : x)));
        toast.success("User updated successfully.");
        setFormOpen(false);
      }
    } catch {
      toast.error("Unable to save user. Please check your connection and try again.");
    }

  };

  const requestDelete = (u) => {
    setDeleteUser(u);
    setDeleteOpen(true);
  };

  const confirmDelete = async (u) => {
    setDeleteLoading(true);
    try {
      await userService.delete(u.id);
      setUsers((prev) => prev.filter((x) => x.id !== u.id));
      toast.success("User deleted successfully.");

      setDeleteOpen(false);
      setDeleteUser(null);

      // keep page in range
      setCurrentPage((p) => {
        const nextTotal = Math.max(1, Math.ceil((filteredUsers.length - 1) / pageSize));
        return Math.min(p, nextTotal);
      });
    } catch {
      toast.error("Unable to delete user. Please check your connection.");
    } finally {

      setDeleteLoading(false);
    }
  };

  const onApplyFilters = (draft) => {
    setFilters(draft);
    setFilterOpen(false);
    setCurrentPage(1);
  };

  const startPaginationReset = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto p-4 sm:p-6">
        <Header title="User Management Dashboard" />

        <ToastContainer position="top-right" autoClose={2500} />

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-4">
            <SearchBar value={searchText} onChange={(v) => { setSearchText(v); startPaginationReset(); }} />
          </div>

          <div className="lg:col-span-4 flex gap-2">
            <button
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 hover:bg-slate-50"
              onClick={() => setFilterOpen(true)}
            >
              Filter
            </button>

            <button
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 hover:bg-slate-50"
              onClick={() => {
                setFilters({ firstName: "", lastName: "", email: "", department: "" });
                setSearchText("");
                setCurrentPage(1);
              }}
            >
              Reset
            </button>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              onClick={openAdd}
            >
              + Add user
            </button>
          </div>
        </div>

        <FilterPopup
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          initialValue={filters}
          onApply={onApplyFilters}
        />

        <div className="mt-5">
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
              Loading users...
            </div>
          ) : (
            <UserTable
              users={pagedUsers}
              onEdit={openEdit}
              onDelete={requestDelete}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={onSort}
            />
          )}
        </div>

        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            onPageSizeChange={(n) => {
              setPageSize(n);
              setCurrentPage(1);
            }}
            onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
            onNext={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            onGoTo={(p) => setCurrentPage(p)}
          />
        </div>

        <UserForm
          open={formOpen}
          mode={formMode}
          initialData={formData}
          onCancel={() => setFormOpen(false)}
          onSubmit={onSubmitForm}
          submitLoading={false}
        />

        <ConfirmDelete
          open={deleteOpen}
          user={deleteUser}
          loading={deleteLoading}
          onCancel={() => {
            setDeleteOpen(false);
            setDeleteUser(null);
          }}
          onConfirm={confirmDelete}
        />

        <div className="mt-6 text-xs text-slate-500">
          Data is fetched from JSONPlaceholder (<span className="font-mono">/users</span>) and updates are
          simulated; UI is kept in sync using local state.
        </div>
      </div>
    </div>
  );
}

