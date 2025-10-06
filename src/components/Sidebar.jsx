import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/admin/vehicles", label: "Vehicles" },
    { to: "/add-vehicle", label: "Add Vehicle" },
    { to: "/search-book", label: "Search & Book" },
    { to: "/bookings", label: "My Bookings" },
    
   
  ];

  return (
    <aside className="w-64 bg-blue-700 text-white flex flex-col min-h-screen fixed left-0 top-0">
      <div className="p-6 text-2xl font-bold border-b border-blue-500">
        FleetLink
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map(({ to, label }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`block px-4 py-2 rounded-md transition ${
                active
                  ? "bg-blue-500 text-white font-semibold"
                  : "hover:bg-blue-600 hover:text-white"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
