import { useState } from "react";
import { del, errMsg, get, img, post, put, upload } from "../api";
import { Badge, ErrorBox, Field, Loading, Modal, RoomImage, btnDanger, btnGhost, btnGold, btnNavy, inputCls, label, rupee, useFetch } from "../components/ui";

const Title = ({ children, action }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-bold text-navy">{children}</h1>{action}</div>
);
const Card = ({ children, className = "" }) => <div className={`rounded-xl bg-white p-5 shadow-sm ${className}`}>{children}</div>;
const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
    <table className="w-full text-left text-sm">
      <thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr>{head.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
      <tbody className="divide-y">{children}</tbody>
    </table>
  </div>
);
const Bar = ({ pct, color = "bg-navy" }) => <div className="h-2.5 w-full rounded bg-gray-200"><div className={`h-2.5 rounded ${color}`} style={{ width: `${Math.min(100, pct)}%` }} /></div>;

/* ---------------- Dashboard ---------------- */
export function Dashboard() {
  const { data: d, loading, error } = useFetch(() => get("/admin/dashboard"), []);
  if (loading) return <Loading />;
  if (error) return <ErrorBox msg={error} />;
  const stats = [
    ["Total rooms", d.totalRooms], ["Total beds", d.totalBeds], ["Occupied beds", d.occupiedBeds], ["Available beds", d.availableBeds],
    ["Total enquiries", d.totalEnquiries], ["Pending enquiries", d.pendingEnquiries], ["Confirmed bookings", d.confirmedBookings], ["Occupancy", d.occupancyPercentage + "%"],
  ];
  const maxM = Math.max(1, ...d.monthlyOverview.map((m) => m.enquiries));
  return (
    <>
      <Title>Dashboard</Title>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([k, v]) => <Card key={k} className="border-l-4 border-gold"><p className="text-3xl font-extrabold text-navy">{v}</p><p className="text-sm text-gray-600">{k}</p></Card>)}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 font-bold text-navy">Occupancy by room type</h3>
          <div className="space-y-3">
            {d.occupancyBySharing.map((o) => (
              <div key={o.sharingCapacity}>
                <div className="mb-1 flex justify-between text-sm"><span>{o.label}</span><span className="text-gray-600">{o.occupiedBeds}/{o.totalBeds} beds · {o.occupancyPercentage}%</span></div>
                <Bar pct={o.occupancyPercentage} color="bg-gold" />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 font-bold text-navy">Enquiries · last 6 months</h3>
          <div className="flex h-48 items-end gap-3">
            {d.monthlyOverview.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs text-gray-600">{m.enquiries}/{m.confirmed}</span>
                <div className="flex h-36 w-full items-end gap-1">
                  <div className="flex-1 rounded-t bg-navy" style={{ height: `${(m.enquiries / maxM) * 100}%` }} title="Enquiries" />
                  <div className="flex-1 rounded-t bg-gold" style={{ height: `${(m.confirmed / maxM) * 100}%` }} title="Confirmed" />
                </div>
                <span className="text-[10px] text-gray-500">{m.month}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500"><span className="text-navy">■</span> enquiries <span className="ml-2 text-gold">■</span> confirmed</p>
        </Card>
      </div>
    </>
  );
}

/* ---------------- Rooms ---------------- */
const emptyRoom = { roomNumber: "", sharingCapacity: 3, totalBeds: 3, occupiedBeds: 0, monthlyRent: "", amenities: "", description: "" };

function RoomForm({ room, onClose, onSaved }) {
  const [f, setF] = useState(room ? { ...room, amenities: room.amenities.join(", ") } : emptyRoom);
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    const body = { roomNumber: f.roomNumber, sharingCapacity: +f.sharingCapacity, totalBeds: +f.totalBeds, occupiedBeds: +f.occupiedBeds,
      monthlyRent: +f.monthlyRent, amenities: f.amenities, description: f.description };
    try {
      const saved = room ? await put(`/rooms/${room.id}`, body) : await post("/rooms", body);
      if (file) { const fd = new FormData(); fd.append("file", file); await upload(`/rooms/${saved.id}/image`, fd); }
      onSaved();
    } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };

  return (
    <Modal title={room ? `Edit room ${room.roomNumber}` : "Add room"} onClose={onClose} wide>
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
        <Field label="Room number"><input required className={inputCls} value={f.roomNumber} onChange={set("roomNumber")} /></Field>
        <Field label="Sharing capacity">
          <select className={inputCls} value={f.sharingCapacity} onChange={set("sharingCapacity")}>{[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} Sharing</option>)}</select>
        </Field>
        <Field label="Total beds"><input type="number" min={1} max={f.sharingCapacity} required className={inputCls} value={f.totalBeds} onChange={set("totalBeds")} /></Field>
        <Field label="Occupied beds"><input type="number" min={0} max={f.totalBeds} required className={inputCls} value={f.occupiedBeds} onChange={set("occupiedBeds")} /></Field>
        <Field label="Monthly rent (₹)"><input type="number" min={1} required className={inputCls} value={f.monthlyRent} onChange={set("monthlyRent")} /></Field>
        <Field label="Room image (JPG/PNG/WEBP)"><input type="file" accept="image/jpeg,image/png,image/webp" className={inputCls} onChange={(e) => setFile(e.target.files[0])} /></Field>
        <Field label="Amenities (comma separated)" className="md:col-span-2"><input className={inputCls} value={f.amenities} onChange={set("amenities")} /></Field>
        <Field label="Description" className="md:col-span-2"><textarea rows={2} className={inputCls} value={f.description || ""} onChange={set("description")} /></Field>
        {err && <div className="md:col-span-2"><ErrorBox msg={err} /></div>}
        <p className="text-xs text-gray-500 md:col-span-2">Available beds and availability status are calculated automatically.</p>
        <div className="flex gap-2 md:col-span-2"><button disabled={busy} className={btnGold}>{busy ? "Saving…" : "Save room"}</button><button type="button" onClick={onClose} className={btnGhost}>Cancel</button></div>
      </form>
    </Modal>
  );
}

export function Rooms() {
  const { data, loading, error, reload } = useFetch(() => get("/rooms"), []);
  const [form, setForm] = useState(null); // null | {} (new) | room
  const [msg, setMsg] = useState("");

  const remove = async (r) => {
    if (!window.confirm(`Delete room ${r.roomNumber}?`)) return;
    try { await del(`/rooms/${r.id}`); setMsg(""); reload(); } catch (e) { setMsg(errMsg(e)); }
  };

  return (
    <>
      <Title action={<button className={btnGold} onClick={() => setForm({})}>+ Add room</button>}>Manage Rooms</Title>
      {msg && <ErrorBox msg={msg} />}
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : (
        <Table head={["", "Room", "Type", "Rent", "Beds (occ/total)", "Available", "Status", ""]}>
          {data.map((r) => (
            <tr key={r.id}>
              <td className="w-20 px-4 py-2"><RoomImage url={r.imageUrl} className="h-12 w-16 rounded" /></td>
              <td className="px-4 py-2 font-semibold">{r.roomNumber}</td>
              <td className="px-4 py-2">{r.sharingLabel}</td>
              <td className="px-4 py-2">{rupee(r.monthlyRent)}</td>
              <td className="px-4 py-2">{r.occupiedBeds}/{r.totalBeds}</td>
              <td className="px-4 py-2">{r.availableBeds}</td>
              <td className="px-4 py-2"><Badge s={r.availabilityStatus} /></td>
              <td className="whitespace-nowrap px-4 py-2 text-right">
                <button className={btnGhost + " px-3! py-1!"} onClick={() => setForm(r)}>Edit</button>{" "}
                <button className={btnDanger + " px-3! py-1!"} onClick={() => remove(r)}>Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
      {form && <RoomForm room={form.id ? form : null} onClose={() => setForm(null)} onSaved={() => { setForm(null); reload(); }} />}
    </>
  );
}

/* ---------------- Bookings ---------------- */
const NEXT = {
  PENDING: ["ACCEPTED", "REJECTED", "CANCELLED"], ACCEPTED: ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED"],
  REJECTED: ["PENDING", "ACCEPTED"], CONFIRMED: ["CANCELLED"], CANCELLED: [],
};

function BookingDetails({ booking: b, onClose, onChanged }) {
  const rooms = useFetch(() => get("/rooms"), []);
  const [remarks, setRemarks] = useState(b.adminRemarks || "");
  const [roomId, setRoomId] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const options = NEXT[b.bookingStatus];
  const fits = (rooms.data || []).filter((r) => r.availableBeds >= b.bedsRequired);

  const move = async (status) => {
    setBusy(true); setErr("");
    try { await put(`/bookings/${b.id}/status`, { status, roomId: status === "CONFIRMED" ? +roomId : null, adminRemarks: remarks }); onChanged(); }
    catch (e) { setErr(errMsg(e)); } finally { setBusy(false); }
  };

  return (
    <Modal title={`Booking ${b.referenceNumber}`} onClose={onClose} wide>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {[["Name", b.customerName], ["Mobile", b.mobileNumber], ["Email", b.email || "—"], ["Room type", `${b.sharingType} Sharing`],
          ["Beds required", b.bedsRequired], ["Joining date", b.joiningDate], ["Submitted", new Date(b.createdAt).toLocaleString()],
          ["Allocated room", b.allocatedRoomNumber || "—"]].map(([k, v]) => (<div key={k}><dt className="text-gray-500">{k}</dt><dd className="font-medium">{v}</dd></div>))}
        <div className="col-span-2"><dt className="text-gray-500">Message</dt><dd>{b.message || "—"}</dd></div>
        <div><dt className="text-gray-500">Status</dt><dd><Badge s={b.bookingStatus} /></dd></div>
      </dl>
      {options.length > 0 && (
        <div className="mt-5 space-y-3 border-t pt-4">
          <Field label="Remarks (visible to the customer when tracking)"><textarea rows={2} className={inputCls} value={remarks} onChange={(e) => setRemarks(e.target.value)} /></Field>
          {options.includes("CONFIRMED") && (
            <Field label={`Room to allot (needs ${b.bedsRequired}+ free bed(s))`}>
              <select className={inputCls} value={roomId} onChange={(e) => setRoomId(e.target.value)}>
                <option value="">Select room…</option>
                {fits.map((r) => <option key={r.id} value={r.id}>Room {r.roomNumber} · {r.sharingLabel} · {r.availableBeds} free</option>)}
              </select>
            </Field>
          )}
          {err && <ErrorBox msg={err} />}
          <div className="flex flex-wrap gap-2">
            {options.map((s) => (
              <button key={s} disabled={busy || (s === "CONFIRMED" && !roomId)} onClick={() => move(s)}
                className={s === "REJECTED" || s === "CANCELLED" ? btnDanger : s === "CONFIRMED" ? btnGold : btnNavy}>
                {s === "PENDING" ? "Mark pending" : s === "CONFIRMED" ? "Confirm booking" : label(s)}
              </button>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}

export function Bookings() {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const { data, loading, error, reload } = useFetch(() => get("/bookings", { status: status || undefined, search: q || undefined }), [status, q]);
  const [sel, setSel] = useState(null);

  return (
    <>
      <Title>Enquiries & Bookings</Title>
      <form className="mb-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setQ(search.trim()); }}>
        <input className={inputCls + " w-64!"} placeholder="Search name, mobile, reference" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className={inputCls + " w-44!"} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>{Object.keys(NEXT).map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        <button className={btnNavy}>Search</button>
      </form>
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : data.length === 0 ? <p className="text-gray-600">No enquiries found.</p> : (
        <Table head={["Reference", "Customer", "Mobile", "Type / beds", "Joining", "Status", ""]}>
          {data.map((b) => (
            <tr key={b.id}>
              <td className="px-4 py-2 font-mono text-xs">{b.referenceNumber}</td>
              <td className="px-4 py-2 font-medium">{b.customerName}</td>
              <td className="px-4 py-2">{b.mobileNumber}</td>
              <td className="px-4 py-2">{b.sharingType} Sharing · {b.bedsRequired}</td>
              <td className="px-4 py-2">{b.joiningDate}</td>
              <td className="px-4 py-2"><Badge s={b.bookingStatus} /></td>
              <td className="px-4 py-2 text-right"><button className={btnGhost + "px-3! py-1!"} onClick={() => setSel(b)}>View</button></td>
            </tr>
          ))}
        </Table>
      )}
      {sel && <BookingDetails booking={sel} onClose={() => setSel(null)} onChanged={() => { setSel(null); reload(); }} />}
    </>
  );
}

/* ---------------- Facilities ---------------- */
export function Facilities() {
  const { data, loading, error, reload } = useFetch(() => get("/facilities"), []);
  const [f, setF] = useState(null);
  const [err, setErr] = useState("");

  const save = async (e) => {
    e.preventDefault(); setErr("");
    const body = { name: f.name, description: f.description, icon: f.icon };
    try { f.id ? await put(`/facilities/${f.id}`, body) : await post("/facilities", body); setF(null); reload(); } catch (x) { setErr(errMsg(x)); }
  };
  const remove = async (x) => { if (window.confirm(`Delete "${x.name}"?`)) { await del(`/facilities/${x.id}`); reload(); } };

  return (
    <>
      <Title action={<button className={btnGold} onClick={() => { setErr(""); setF({ name: "", description: "", icon: "" }); }}>+ Add facility</button>}>Manage Facilities</Title>
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : (
        <Table head={["Name", "Description", "Icon", ""]}>
          {data.map((x) => (
            <tr key={x.id}><td className="px-4 py-2 font-medium">{x.name}</td><td className="px-4 py-2">{x.description}</td><td className="px-4 py-2 font-mono text-xs">{x.icon}</td>
              <td className="whitespace-nowrap px-4 py-2 text-right"><button className={btnGhost + " px-3! py-1!"} onClick={() => { setErr(""); setF(x); }}>Edit</button>{" "}<button className={btnDanger + " px-3! py-1!"} onClick={() => remove(x)}>Delete</button></td></tr>
          ))}
        </Table>
      )}
      {f && (
        <Modal title={f.id ? "Edit facility" : "Add facility"} onClose={() => setF(null)}>
          <form onSubmit={save} className="space-y-3">
            <Field label="Name"><input required className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field label="Description"><textarea rows={2} className={inputCls} value={f.description || ""} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
            <Field label="Icon (react-icons/fa name, e.g. FaWifi)"><input className={inputCls} value={f.icon || ""} onChange={(e) => setF({ ...f, icon: e.target.value })} /></Field>
            {err && <ErrorBox msg={err} />}
            <button className={btnGold}>Save</button>
          </form>
        </Modal>
      )}
    </>
  );
}

/* ---------------- Gallery ---------------- */
export function Gallery() {
  const { data, loading, error, reload } = useFetch(() => get("/gallery"), []);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const add = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(); fd.append("file", file); if (title) fd.append("title", title);
    try { await upload("/gallery", fd); setFile(null); setTitle(""); e.target.reset(); reload(); } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };
  const remove = async (g) => { if (window.confirm("Delete this photo?")) { await del(`/gallery/${g.id}`); reload(); } };

  return (
    <>
      <Title>Manage Gallery</Title>
      <form onSubmit={add} className="mb-6 flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
        <Field label="Photo"><input required type="file" accept="image/jpeg,image/png,image/webp" className={inputCls} onChange={(e) => setFile(e.target.files[0])} /></Field>
        <Field label="Title (optional)"><input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <button disabled={busy || !file} className={btnGold}>{busy ? "Uploading…" : "Upload"}</button>
      </form>
      {err && <ErrorBox msg={err} />}
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : data.length === 0 ? <p className="text-gray-600">No photos yet.</p> : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {data.map((g) => (
            <div key={g.id} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <img src={img(g.imageUrl)} alt={g.title || ""} className="h-36 w-full object-cover" />
              <div className="flex items-center justify-between gap-2 p-2"><span className="truncate text-xs">{g.title || "Untitled"}</span><button className={btnDanger + " px-2! py-0.5! text-xs"} onClick={() => remove(g)}>Delete</button></div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------------- Hostel settings ---------------- */
export function Settings() {
  const { data, loading, error } = useFetch(() => get("/hostel"), []);
  if (loading) return <Loading />;
  if (error) return <ErrorBox msg={error} />;
  return <SettingsForm initial={data} />;
}

function SettingsForm({ initial }) {
  const [f, setF] = useState(initial);
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault(); setMsg(null);
    try { await put("/hostel", f); setMsg({ ok: true, t: "Saved. Changes are live on the website." }); } catch (x) { setMsg({ ok: false, t: errMsg(x) }); }
  };
  return (
    <>
      <Title>Hostel Settings</Title>
      <form onSubmit={save} className="grid max-w-3xl gap-4 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2">
        <Field label="Hostel name"><input required className={inputCls} value={f.hostelName} onChange={set("hostelName")} /></Field>
        <Field label="Contact number"><input required className={inputCls} value={f.contactNumber} onChange={set("contactNumber")} /></Field>
        <Field label="Address" className="md:col-span-2"><input required className={inputCls} value={f.address} onChange={set("address")} /></Field>
        <Field label="Monthly rent information" className="md:col-span-2"><textarea rows={2} className={inputCls} value={f.monthlyRentInfo || ""} onChange={set("monthlyRentInfo")} /></Field>
        <Field label="Description" className="md:col-span-2"><textarea rows={4} className={inputCls} value={f.description || ""} onChange={set("description")} /></Field>
        <Field label="Google Maps link" className="md:col-span-2"><input className={inputCls} value={f.googleMapsUrl || ""} onChange={set("googleMapsUrl")} /></Field>
        {msg && <p className={`md:col-span-2 rounded-lg p-3 ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.t}</p>}
        <div className="md:col-span-2"><button className={btnGold}>Save changes</button></div>
      </form>
    </>
  );
}
