import { NavLink, Outlet, Link } from "react-router-dom";
import { FaChartPie, FaBed, FaClipboardList, FaConciergeBell, FaImages, FaCog, FaHome } from "react-icons/fa";

const nav = [
  ["/admin", "Dashboard", FaChartPie], ["/admin/rooms", "Rooms", FaBed], ["/admin/bookings", "Bookings", FaClipboardList],
  ["/admin/facilities", "Facilities", FaConciergeBell], ["/admin/gallery", "Gallery", FaImages], ["/admin/settings", "Hostel Settings", FaCog],
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-navy text-white md:min-h-screen md:w-60">
        <div className="px-4 py-4 text-lg font-extrabold">Sriveda <span className="text-gold">Admin</span></div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 md:flex-col md:overflow-visible">
          {nav.map(([to, name, Icon]) => (
            <NavLink key={to} to={to} end={to === "/admin"} className={({ isActive }) => `flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${isActive ? "bg-gold text-navy font-semibold" : "hover:bg-white/10"}`}>
              <Icon /> {name}
            </NavLink>
          ))}
          <Link to="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/10"><FaHome /> View website</Link>
        </nav>
      </aside>
      <div className="flex-1">
        <div className="p-4 md:p-8"><Outlet /></div>
      </div>
    </div>
  );
}
