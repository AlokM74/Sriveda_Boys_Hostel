import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams, useSearchParams } from "react-router-dom";
import * as Fa from "react-icons/fa";
import { get, post, errMsg, img } from "../api";
import { getPref, setPref } from "../cookies";
import { Badge, ErrorBox, Field, Loading, RoomImage, Section, btnGold, btnGhost, btnNavy, inputCls, rupee, useFetch } from "../components/ui";

const TYPES = [2, 3, 4, 5, 6];
const FAQ = [
  ["Do I need to create an account?", "No. Browse rooms, check availability and send an enquiry without registering."],
  ["How do I book a bed?", "Submit the booking enquiry form. We contact you to confirm; beds are reserved when the booking is confirmed."],
  ["How can I check my enquiry status?", "Use Track Enquiry with your reference number and the mobile number you gave."],
  ["Which room types are available?", "2, 3, 4, 5 and 6 sharing rooms. Live bed availability is shown on the Rooms page."],
  ["Are meals included?", "See the Facilities page, or call us for the current meal plan and rent details."],
];


 function Map() {
  const latitude = 17.5963084;
  const longitude = 78.490313;

  const mapUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&z=20&output=embed`;

  const directionsUrl =
    "https://maps.app.goo.gl/hZ53RbEjRY7XUgEG7";

  return (
    <div className="w-full space-y-4">
    

      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
        <iframe
          title="Sriveda Boys Hostel Location"
          src={mapUrl}
          width="100%"
          height="350"
          style={{
            border: 0,
            display: "block",
          }}
          loading="eager"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-[#181818] px-6 py-3 font-semibold text-white transition hover:bg-[#7a1f1f]"
      >
        <Fa.FaMapMarkerAlt />
        Get Directions
      </a>
    </div>
  );
}

function FacilityIcon({ name }) {
  const Icon = Fa[name] || Fa.FaCheckCircle;
  return <Icon size={26} className="text-gold" />;
}

function FacilityGrid({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <div key={f.id} className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">
          <FacilityIcon name={f.icon} />
          <h3 className="mt-3 font-bold text-navy">{f.name}</h3>
          <p className="text-sm text-gray-600">{f.description}</p>
        </div>
      ))}
    </div>
  );
}

export function Home() {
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
        <Gallery/>
      <Section title="Find Us"><Map/></Section>
    </>
  );
}

export function About() {
  const { info } = useOutletContext();
  return (
    <Section title={`About ${info?.hostelName || "Us"}`}>
      <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{info?.description}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[["Safe & Secure", "CCTV surveillance and controlled entry."], ["Comfortable Rooms", "2 to 6 sharing rooms with essential furniture."], ["Great Value", "Transparent monthly rent, no hidden charges."]].map(([t, d]) => (
          <div key={t} className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-bold text-navy">{t}</h3><p className="text-sm text-gray-600">{d}</p></div>
        ))}
      </div>
    </Section>
  );
}

function RoomCard({ r }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md">
      <RoomImage url={r.imageUrl} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-navy">{r.sharingLabel} · Room {r.roomNumber}</h3>
          <Badge s={r.availabilityStatus} />
        </div>
        <p className="mt-1 text-2xl font-extrabold">{rupee(r.monthlyRent)}<span className="text-xs font-normal text-gray-500"> /month</span></p>
        <p className="mt-2 text-sm text-gray-600">Capacity {r.sharingCapacity} · Occupied {r.occupiedBeds} · <b>{r.availableBeds} available</b></p>
        <div className="mt-3 flex flex-wrap gap-1">{r.amenities.slice(0, 4).map((a) => <span key={a} className="rounded bg-gray-100 px-2 py-0.5 text-xs">{a}</span>)}</div>
        <div className="mt-4 flex gap-2">
          <Link to={`/rooms/${r.id}`} className={btnNavy + " flex-1 py-1.5! text-sm"}>Details</Link>
          <Link to={`/enquiry?sharing=${r.sharingCapacity}`} className={btnGold + " flex-1 py-1.5! text-sm"}>Enquire</Link>
        </div>
      </div>
    </div>
  );
}

export function Rooms() {
  const [sp, setSp] = useSearchParams();
  const sharing = sp.get("sharing") ?? getPref("sharing", "");
  const { data, loading, error, reload } = useFetch(() => get("/rooms", { sharing: sharing || undefined }), [sharing]);
  const recent = getPref("recent", []);

  useEffect(() => { const t = setInterval(reload, 30000); return () => clearInterval(t); }, [reload]); // keep availability fresh
  const pick = (v) => { setPref("sharing", v); setSp(v ? { sharing: v } : {}); };

  return (
    <Section title="Our Rooms" subtitle="Availability updates live from our records.">
      <div className="mb-6 flex flex-wrap gap-2">
        {["", ...TYPES].map((t) => (
          <button key={t} onClick={() => pick(String(t))}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold cursor-pointer ${String(sharing) === String(t) ? "bg-navy text-white" : "bg-white hover:bg-gray-100"}`}>
            {t ? `${t} Sharing` : "All"}
          </button>
        ))}
      </div>
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : data.length === 0 ? <p className="text-gray-600">No rooms found for this filter.</p> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.map((r) => <RoomCard key={r.id} r={r} />)}</div>
      )}
      {recent.length > 0 && (
        <div className="mt-10">
          <h3 className="font-bold text-navy">Recently viewed</h3>
          <div className="mt-2 flex flex-wrap gap-2">{recent.map((x) => <Link key={x.id} to={`/rooms/${x.id}`} className="rounded-full bg-white px-3 py-1 text-sm shadow-sm">{x.name}</Link>)}</div>
        </div>
      )}
    </Section>
  );
}

export function RoomDetails() {
  const { id } = useParams();
  const { data: r, loading, error } = useFetch(() => get(`/rooms/${id}`), [id]);
  useEffect(() => {
    if (!r) return;
    const list = getPref("recent", []).filter((x) => x.id !== r.id);
    setPref("recent", [{ id: r.id, name: `${r.sharingLabel} · ${r.roomNumber}` }, ...list].slice(0, 5));
  }, [r]);

  if (loading) return <Loading />;
  if (error) return <div className="mx-auto max-w-3xl px-4 py-10"><ErrorBox msg={error} /></div>;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link to="/rooms" className="text-sm text-navy underline">← All rooms</Link>
      <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm">
        <RoomImage url={r.imageUrl} className="h-72" />
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-3xl font-bold text-navy">{r.sharingLabel} · Room {r.roomNumber}</h1>
            <Badge s={r.availabilityStatus} />
          </div>
          <p className="mt-2 text-3xl font-extrabold">{rupee(r.monthlyRent)}<span className="text-sm font-normal text-gray-500"> /month</span></p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[["Total beds", r.totalBeds], ["Occupied", r.occupiedBeds], ["Available", r.availableBeds]].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-surface p-3"><p className="text-2xl font-bold text-navy">{v}</p><p className="text-xs text-gray-600">{k}</p></div>
            ))}
          </div>
          {r.description && <p className="mt-4 text-gray-700">{r.description}</p>}
          <h3 className="mt-4 font-bold text-navy">Amenities</h3>
          <div className="mt-2 flex flex-wrap gap-2">{r.amenities.map((a) => <span key={a} className="rounded bg-gray-100 px-3 py-1 text-sm">{a}</span>)}</div>
          <Link to={`/enquiry?sharing=${r.sharingCapacity}`} className={btnGold + " mt-6"}>Enquire about this room type</Link>
        </div>
      </div>
    </div>
  );
}

export function Facilities() {
  const { data, loading, error } = useFetch(() => get("/facilities"), []);
  return <Section title="Hostel Facilities" subtitle="Everything you need for a comfortable stay.">{loading ? <Loading /> : error ? <ErrorBox msg={error} /> : <FacilityGrid items={data} />}</Section>;
}

export function Gallery() {
  const { data, loading, error } = useFetch(() => get("/gallery"), []);
  const [big, setBig] = useState(null);
  return (
    <Section title="Gallery">
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : data.length === 0 ? <p className="text-gray-600">Photos will appear here soon.</p> : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {data.map((g) => <img key={g.id} src={img(g.imageUrl)} alt={g.title || "Hostel"} loading="lazy" onClick={() => setBig(g)} className="h-48 w-full cursor-pointer rounded-xl object-cover transition hover:scale-[1.02]" />)}
        </div>
      )}
      {big && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setBig(null)}>
          <img src={img(big.imageUrl)} alt={big.title || ""} className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </Section>
  );
}

export function Enquiry() {
  const [sp] = useSearchParams();
  const blank = { customerName: "", mobileNumber: "", email: "", sharingType: sp.get("sharing") || "3", bedsRequired: 1, joiningDate: "", message: "" };
  const [f, setF] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      setDone(await post("/bookings/enquiry", { ...f, sharingType: +f.sharingType, bedsRequired: +f.bedsRequired, email: f.email.trim() || null }));
      setF(blank);
    } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };

  if (done) return (
    <div className="mx-auto max-w-lg px-4 py-14 text-center">
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <Fa.FaCheckCircle size={48} className="mx-auto text-green-600" />
        <h2 className="mt-4 text-2xl font-bold text-navy">Enquiry submitted!</h2>
        <p className="mt-2 text-gray-600">Save your reference number to track your enquiry:</p>
        <p className="my-3 rounded-lg bg-surface p-3 text-xl font-extrabold tracking-wider text-navy">{done.referenceNumber}</p>
        <div className="flex justify-center gap-2">
          <Link to="/track" className={btnNavy}>Track enquiry</Link>
          <button className={btnGhost} onClick={() => setDone(null)}>New enquiry</button>
        </div>
      </div>
    </div>
  );

  return (
    <Section title="Room Booking Enquiry" subtitle="Tell us what you need and we will get back to you.">
      <form onSubmit={submit} className="grid max-w-2xl gap-4 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2">
        <Field label="Full name *"><input required maxLength={100} className={inputCls} value={f.customerName} onChange={set("customerName")} /></Field>
        <Field label="Mobile number *"><input required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10-digit mobile number" className={inputCls} value={f.mobileNumber} onChange={set("mobileNumber")} /></Field>
        <Field label="Email (optional)"><input type="email" className={inputCls} value={f.email} onChange={set("email")} /></Field>
        <Field label="Preferred sharing *">
          <select className={inputCls} value={f.sharingType} onChange={set("sharingType")}>{TYPES.map((t) => <option key={t} value={t}>{t} Sharing</option>)}</select>
        </Field>
        <Field label="Beds required *"><input type="number" min={1} max={6} required className={inputCls} value={f.bedsRequired} onChange={set("bedsRequired")} /></Field>
        <Field label="Expected joining date *"><input type="date" required min={new Date().toISOString().slice(0, 10)} className={inputCls} value={f.joiningDate} onChange={set("joiningDate")} /></Field>
        <Field label="Message" className="md:col-span-2"><textarea rows={3} maxLength={1000} className={inputCls} value={f.message} onChange={set("message")} /></Field>
        {err && <div className="md:col-span-2"><ErrorBox msg={err} /></div>}
        <button disabled={busy} className={btnGold + " md:col-span-2"}>{busy ? "Submitting…" : "Submit Enquiry"}</button>
      </form>
    </Section>
  );
}

export function Track() {
  const [ref, setRef] = useState("");
  const [mobile, setMobile] = useState("");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr(""); setRes(null);
    try { setRes(await get("/bookings/track", { reference: ref.trim(), mobile: mobile.trim() })); }
    catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };

  return (
    <Section title="Track Your Enquiry" subtitle="Enter the reference number you received and your mobile number.">
      <form onSubmit={submit} className="grid max-w-xl gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <Field label="Reference number"><input required className={inputCls + " uppercase"} placeholder="SBH-20260101-ABC123" value={ref} onChange={(e) => setRef(e.target.value)} /></Field>
        <Field label="Mobile number"><input required inputMode="numeric" className={inputCls} value={mobile} onChange={(e) => setMobile(e.target.value)} /></Field>
        <button disabled={busy} className={btnNavy}>{busy ? "Checking…" : "Check Status"}</button>
      </form>
      {err && <div className="max-w-xl"><ErrorBox msg={err} /></div>}
      {res && (
        <div className="mt-6 max-w-xl rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between"><h3 className="text-lg font-bold text-navy">{res.referenceNumber}</h3><Badge s={res.bookingStatus} /></div>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <dt className="text-gray-500">Name</dt><dd>{res.customerName}</dd>
            <dt className="text-gray-500">Room type</dt><dd>{res.sharingType} Sharing · {res.bedsRequired} bed(s)</dd>
            <dt className="text-gray-500">Joining date</dt><dd>{res.joiningDate}</dd>
            <dt className="text-gray-500">Submitted</dt><dd>{new Date(res.createdAt).toLocaleString()}</dd>
            {res.remarks && (<><dt className="text-gray-500">Remarks</dt><dd>{res.remarks}</dd></>)}
          </dl>
        </div>
      )}
    </Section>
  );
}

export function Contact() {
  const { info } = useOutletContext();
  return (
    <>
      <Section title="Contact Us">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
            <p className="flex gap-3"><Fa.FaMapMarkerAlt className="mt-1 text-gold" />{info?.address}</p>
            <p className="flex gap-3"><Fa.FaPhoneAlt className="mt-1 text-gold" /><a href={`tel:${info?.contactNumber}`}>{info?.contactNumber}</a></p>
            <Link to="/enquiry" className={btnGold}>Send an enquiry</Link>
          </div>
          <Map info={info} />
        </div>
      </Section>
      <Section title="Frequently Asked Questions">
        <div className="max-w-3xl space-y-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="rounded-lg bg-white p-4 shadow-sm"><summary className="cursor-pointer font-semibold text-navy">{q}</summary><p className="mt-2 text-gray-600">{a}</p></details>
          ))}
        </div>
      </Section>
    </>
  );
}

export function Privacy() {
  return (
    <Section title="Privacy Policy">
      <div className="max-w-3xl space-y-3 text-gray-700">
        <p>We collect only the details you submit in the enquiry form (name, mobile number, optional email, preferences) to respond to your enquiry. We do not sell or share them.</p>
        <p>Essential cookies remember your cookie choice. Optional preference cookies and local storage remember your room filter and recently viewed rooms; they contain no personal details and can be rejected or changed any time from "Cookie settings" in the footer.</p>
        <p>To request deletion of your enquiry, contact the hostel using the details on the Contact page. This policy may be updated from time to time.</p>
      </div>
    </Section>
  );
}
