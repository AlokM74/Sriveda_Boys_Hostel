import { useState } from "react";
import { del, errMsg, get } from "../../api";
import { Badge, ErrorBox, Loading, RoomImage, btnDanger, btnGhost, btnGold, rupee, useFetch } from "../../components/ui";
import { Table, Title } from "../components/AdminUi";
import RoomForm from "../components/RoomForm";

export default function Rooms() {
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
