export const privateRoutes: { to: string; label: string }[] = [
  { to: "/todos", label: "Todos" },
  { to: "/expenses-config", label: "Expenses Configuration" },
];

export const protectedRoutes = ["/expenses-config", "/todos"];
export const publicRoutes = ["/", "/signup"];
