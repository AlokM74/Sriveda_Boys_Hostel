import { useState } from "react";
import { get } from "../../api";
import { Badge, ErrorBox, Loading, btnGhost, btnNavy, inputCls, label, useFetch } from "../../components/ui";
import { NEXT_STATUSES } from "../constants";
import { Table, Title } from "../components/AdminUi";
import BookingDetails from "../components/BookingDetails";

export default function Bookings() {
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
          <option value="">All statuses</option>{Object.keys(NEXT_STATUSES).map((s) => <option key={s} value={s}>{label(s)}</option>)}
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
              <td className="px-4 py-2 text-right"><button className={btnGhost + " px-3! py-1!"} onClick={() => setSel(b)}>View</button></td>
            </tr>
          ))}
        </Table>
      )}
      {sel && <BookingDetails booking={sel} onClose={() => setSel(null)} onChanged={() => { setSel(null); reload(); }} />}
    </>
  );
}
