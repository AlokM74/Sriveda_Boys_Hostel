import { useCallback, useEffect, useState } from "react";
import { errMsg } from "../api";
import { FaBed } from "react-icons/fa";
import { img } from "../api";

export function useFetch(fn, deps = []) {
  const [s, setS] = useState({ data: null, loading: true, error: null });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const load = useCallback(() => {
    fn().then((data) => setS({ data, loading: false, error: null }))
        .catch((e) => setS({ data: null, loading: false, error: errMsg(e) }));
  }, deps);
  useEffect(() => { load(); }, [load]);
  return { ...s, reload: load };
}

export const rupee = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const label = (s) => String(s).replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

const STYLE = {
  AVAILABLE: "bg-green-100 text-green-800", LIMITED_AVAILABILITY: "bg-amber-100 text-amber-800",
  FULLY_OCCUPIED: "bg-red-100 text-red-800", PENDING: "bg-amber-100 text-amber-800",
  ACCEPTED: "bg-blue-100 text-blue-800", REJECTED: "bg-red-100 text-red-800",
  CONFIRMED: "bg-green-100 text-green-800", CANCELLED: "bg-gray-200 text-gray-700",
};
export const Badge = ({ s }) => (
  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${STYLE[s] || ""}`}>{label(s)}</span>
);

export const inputCls = "w-full border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-gold";
export const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold transition disabled:opacity-50 cursor-pointer";
export const btnNavy = `${btn} bg-navy text-white hover:bg-navy-light`;
export const btnGold = `${btn} bg-gold text-navy hover:brightness-95`;
export const btnGhost = `${btn} border border-gray-300 bg-white hover:bg-gray-50`;
export const btnDanger = `${btn} bg-red-600 text-white hover:bg-red-700`;

export const Loading = () => <p className="py-10 text-center text-gray-500">Loading…</p>;
export const ErrorBox = ({ msg }) => <p className="my-4 rounded-lg bg-red-50 p-3 text-red-700">{msg}</p>;

export function Field({ label: l, children, className = "" }) {
  return (
    <label className={`block text-sm font-medium text-gray-700 ${className}`}>
      {l}
      <div className="mt-1">{children}</div>
    </label>
  );
}

export function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4" onClick={onClose}>
      <div className={`mt-8 w-full ${wide ? "max-w-2xl" : "max-w-lg"} rounded-2xl bg-white p-6 shadow-xl`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-navy">{title}</h3>
          <button onClick={onClose} className="text-2xl leading-none text-gray-500 cursor-pointer" aria-label="Close">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function RoomImage({ url, className = "h-48" }) {
  const src = img(url);
  return src ? (
    <img src={src} alt="Room" className={`${className} w-full object-cover`} loading="lazy" />
  ) : (
    <div className={`${className} flex w-full items-center justify-center bg-linear-to-br from-navy to-navy-light text-gold/80`}>
      <FaBed size={44} />
    </div>
  );
}

export const Section = ({ title, subtitle, children }) => (
  <section className="mx-auto max-w-6xl px-4 py-12">
    <h2 className="text-3xl font-bold text-navy">{title}</h2>
    {subtitle && <p className="mt-1 text-gray-600">{subtitle}</p>}
    <div className="mt-6">{children}</div>
  </section>
);
