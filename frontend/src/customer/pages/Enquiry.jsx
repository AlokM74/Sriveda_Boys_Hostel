import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { post, errMsg } from "../../api";
import { SHARING_TYPES } from "../../constants";
import { ErrorBox, Field, Section, btnGhost, btnGold, btnNavy, inputCls } from "../../components/ui";

export default function Enquiry() {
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
        <FaCheckCircle size={48} className="mx-auto text-green-600" />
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
          <select className={inputCls} value={f.sharingType} onChange={set("sharingType")}>{SHARING_TYPES.map((t) => <option key={t} value={t}>{t} Sharing</option>)}</select>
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
