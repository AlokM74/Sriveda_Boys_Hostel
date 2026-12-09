import { Link } from "react-router-dom";
import { Badge, RoomImage, btnGold, btnNavy, rupee } from "./ui";

export default function RoomCard({ r }) {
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
