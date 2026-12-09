import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { get } from "../../api";
import { getPref, setPref } from "../../cookies";
import { SHARING_TYPES } from "../../constants";
import { ErrorBox, Loading, Section, useFetch } from "../../components/ui";
import RoomCard from "../../components/RoomCard";

export default function Rooms() {
  const [sp, setSp] = useSearchParams();
  const sharing = sp.get("sharing") ?? getPref("sharing", "");
  const { data, loading, error, reload } = useFetch(() => get("/rooms", { sharing: sharing || undefined }), [sharing]);
  const recent = getPref("recent", []);

  useEffect(() => { const t = setInterval(reload, 30000); return () => clearInterval(t); }, [reload]); // keep availability fresh
  const pick = (v) => { setPref("sharing", v); setSp(v ? { sharing: v } : {}); };

  return (
    <Section title="Our Rooms" subtitle="Availability updates live from our records.">
      <div className="mb-6 flex flex-wrap gap-2">
        {["", ...SHARING_TYPES].map((t) => (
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
