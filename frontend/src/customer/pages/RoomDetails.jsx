import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { get } from "../../api";
import { getPref, setPref } from "../../cookies";
import { Badge, ErrorBox, Loading, RoomImage, btnGold, rupee, useFetch } from "../../components/ui";

export default function RoomDetails() {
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
