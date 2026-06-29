import { useEffect, useMemo, useState } from "react";
import { userService } from "../api/userService";
import { mapJsonPlaceholderUserToUiUser } from "../utils/helpers";

export function useUsers({ fallbackDepartment = "IT" } = {}) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiUsersCount = useMemo(() => users.length, [users]);

  useEffect(() => {
    let alive = true;

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);
        const response = await userService.getAll();
        if (!alive) return;
        const mapped = response.data.map((u) => mapJsonPlaceholderUserToUiUser(u, fallbackDepartment));
        setUsers(mapped);
      } catch {

        if (!alive) return;
        setError("Failed to load users. Please check your connection and try again.");
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchUsers();

    return () => {
      alive = false;
    };
  }, [fallbackDepartment]);

  return {
    users,
    setUsers,
    loading,
    error,
    apiUsersCount,
  };
}

