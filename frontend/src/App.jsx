import { Navigate, Route, Routes } from "react-router-dom";

// Website (customer) layout + pages
import Layout from "./customer/Layout";
import Home from "./customer/pages/Home";
import About from "./customer/pages/About";
import Rooms from "./customer/pages/Rooms";
import RoomDetails from "./customer/pages/RoomDetails";
import Facilities from "./customer/pages/Facilities";
import Gallery from "./customer/pages/Gallery";
import Enquiry from "./customer/pages/Enquiry";
import Track from "./customer/pages/Track";
import Contact from "./customer/pages/Contact";
import Privacy from "./customer/pages/Privacy";

// Admin layout + pages (reachable only by typing /admin in the address bar)
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/pages/Dashboard";
import AdminRooms from "./admin/pages/Rooms";
import AdminBookings from "./admin/pages/Bookings";
import AdminFacilities from "./admin/pages/Facilities";
import AdminGallery from "./admin/pages/Gallery";
import AdminSettings from "./admin/pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="rooms/:id" element={<RoomDetails />} />
        <Route path="facilities" element={<Facilities />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="enquiry" element={<Enquiry />} />
        <Route path="track" element={<Track />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
      </Route>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="rooms" element={<AdminRooms />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="facilities" element={<AdminFacilities />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
