import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  const clientLinks = [
    { to: "/home", label: "Home" },
    { to: "/goals", label: "Goals" },
    { to: "/sessions", label: "Sessions" },
  ];

  const coachLinks = [{ to: "/coach", label: "Dashboard" }];

  const links = user?.role === "coach" ? coachLinks : clientLinks;

  return (
    <aside className="hidden md:flex flex-col w-48 bg-white border-r border-gray-100 py-6 px-3 gap-1">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-gray-50"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}
