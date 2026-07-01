import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Today" },
  { to: "/plan", label: "Plan" },
  { to: "/progress", label: "Progress" },
  { to: "/library", label: "Library" },
  { to: "/settings", label: "Settings" }
];

export function PrimaryNavigation() {
  return (
    <nav className="grid grid-cols-5 gap-2 rounded-lg bg-surface-panel p-1">
      {navItems.map((item) => (
        <NavLink
          className={({ isActive }) =>
            [
              "rounded-md px-2 py-3 text-center text-sm font-medium transition",
              isActive ? "bg-zinc-50 text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
            ].join(" ")
          }
          end={item.to === "/"}
          key={item.to}
          to={item.to}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
