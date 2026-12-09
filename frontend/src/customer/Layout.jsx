import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { FaBars, FaTimes, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { get } from "../api";
import { btnGold, useFetch } from "../components/ui";
import CookieBanner from "../components/CookieBanner";

const links = [
  ["/", "Home"], ["/about", "About"], ["/rooms", "Rooms"], ["/facilities", "Facilities"],
  ["/gallery", "Gallery"], ["/track", "Track Enquiry"], ["/contact", "Contact"],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { data: info } = useFetch(() => get("/hostel"), []);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 bg-navy text-white shadow">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-extrabold tracking-tight">
            Sriveda <span className="text-gold">Boys Hostel</span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex">
            {links.map(([to, name]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `text-sm font-medium hover:text-gold ${isActive ? "text-gold" : ""}`}>{name}</NavLink>
            ))}
            <Link to="/enquiry" className={btnGold + " py-1.5! text-sm"}>Book / Enquire</Link>
          </nav>
          <button className="lg:hidden cursor-pointer" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <FaTimes size={22} /> : <FaBars size={22} />}</button>
        </div>
        {open && (
          <nav className="flex flex-col gap-3 border-t border-white/10 px-4 pb-4 pt-3 lg:hidden">
            {links.map(([to, name]) => <NavLink key={to} to={to} end className="py-1">{name}</NavLink>)}
            <Link to="/enquiry" className={btnGold}>Book / Enquire</Link>
          </nav>
        )}
      </header>

      <main className="flex-1"><Outlet context={{ info }} /></main>

      <footer className="bg-navy text-gray-300">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">{info?.hostelName || "Sriveda Boys Hostel"}</h3>
            <p className="mt-2 text-sm">Safe, clean and comfortable stay for students and professionals.</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="flex items-start gap-2"><FaMapMarkerAlt className="mt-1 text-gold" />{info?.address}</p>
            <p className="flex items-center gap-2"><FaPhoneAlt className="text-gold" />{info?.contactNumber}</p>
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <Link to="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <button className="text-left hover:text-gold cursor-pointer" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>Cookie settings</button>
          </div>
        </div>
        <p className="border-t border-white/10 py-3 text-center text-xs">© {new Date().getFullYear()} Sriveda Boys Hostel. All rights reserved.</p>
      </footer>
      <CookieBanner />
    </div>
  );
}
