import { useState } from "react";
import { errMsg, get, put } from "../../api";
import { Badge, ErrorBox, Field, Modal, btnDanger, btnGold, btnNavy, inputCls, label, useFetch } from "../../components/ui";
import { NEXT_STATUSES } from "../constants";

export default function BookingDetails({ booking: b, onClose, onChanged }) {
  const rooms = useFetch(() => get("/rooms"), []);
  const [remarks, setRemarks] = useState(b.adminRemarks || "");
  const [roomId, setRoomId] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const options = NEXT_STATUSES[b.bookingStatus];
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
