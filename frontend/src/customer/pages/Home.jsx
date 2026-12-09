import { Link, useOutletContext } from "react-router-dom";
import { get } from "../../api";
import { Badge, ErrorBox, Loading, Section, btnGhost, btnGold, rupee, useFetch } from "../../components/ui";
import FacilityGrid from "../../components/FacilityGrid";
import LocationMap from "../../components/LocationMap";
import Gallery from "./Gallery";

export default function Home() {
  const { info } = useOutletContext();
  const av = useFetch(() => get("/rooms/availability"), []);
  const fac = useFetch(() => get("/facilities"), []);
  return (
    <>
      <div className="bg-linear-to-br from-navy via-navy-light to-navy text-white">
        <div className="fade-up mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="font-semibold uppercase tracking-widest text-gold">Welcome to</p>
          <h1 className="mt-2 text-4xl font-extrabold md:text-6xl">{info?.hostelName || "Sriveda Boys Hostel"}</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-200">{info?.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/enquiry" className={btnGold}>Book a Bed</Link>
            <Link to="/rooms" className={btnGhost + " text-navy!"}>View Rooms</Link>
          </div>
        </div>
      </div>

      <Section title="Rooms & Live Availability" subtitle={info?.monthlyRentInfo}>
        {av.loading ? <Loading /> : av.error ? <ErrorBox msg={av.error} /> : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {av.data.map((t) => (
              <Link key={t.sharingCapacity} to={`/rooms?sharing=${t.sharingCapacity}`} className="rounded-xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-xl font-bold text-navy">{t.sharingLabel}</h3>
                <p className="mt-1 text-2xl font-extrabold">{t.minMonthlyRent ? rupee(t.minMonthlyRent) : "—"}<span className="text-xs font-normal text-gray-500"> /month</span></p>
                <p className="mt-2 text-sm text-gray-600">{t.availableBeds} of {t.totalBeds} beds free</p>
                <div className="mt-3"><Badge s={t.availabilityStatus} /></div>
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section title="Facilities & Amenities">
        {fac.loading ? <Loading /> : fac.error ? <ErrorBox msg={fac.error} /> : <FacilityGrid items={fac.data.slice(0, 6)} />}
        <Link to="/facilities" className="mt-4 inline-block font-semibold text-navy underline">See all facilities →</Link>
      </Section>
      <Gallery />
      <Section title="Find Us"><LocationMap /></Section>
    </>
  );
}
