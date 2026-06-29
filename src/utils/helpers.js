export function mapJsonPlaceholderUserToUiUser(apiUser, fallbackDepartment = "IT") {
  const parts = String(apiUser?.name || "").trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] || "";
  const lastName = parts.slice(1).join(" ") || "";

  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email || "",
    department: fallbackDepartment,
  };
}

export function mapUiUserToJsonPlaceholderPayload(uiUser) {
  const fullName = `${(uiUser.firstName || "").trim()} ${(uiUser.lastName || "").trim()}`.trim();

  // JSONPlaceholder expects `name` for users. Department isn't supported by the API,
  // so we keep our `department` only in UI state. For API payload, we send `name` and `email`.
  return {
    id: uiUser.id,
    name: fullName,
    email: uiUser.email,
    username: fullName ? fullName.split(" ")[0] : "user",
  };
}

export function compareLex(a, b) {
  return String(a ?? "").toLowerCase().localeCompare(String(b ?? "").toLowerCase());
}

