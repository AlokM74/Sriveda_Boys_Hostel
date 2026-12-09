import { useState } from "react";
import { errMsg, post, put, upload } from "../../api";
import { ErrorBox, Field, Modal, btnGhost, btnGold, inputCls } from "../../components/ui";

const emptyRoom = { roomNumber: "", sharingCapacity: 3, totalBeds: 3, occupiedBeds: 0, monthlyRent: "", amenities: "", description: "" };

export default function RoomForm({ room, onClose, onSaved }) {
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
