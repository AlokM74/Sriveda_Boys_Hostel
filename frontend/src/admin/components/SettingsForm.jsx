import { useState } from "react";
import { errMsg, put } from "../../api";
import { Field, btnGold, inputCls } from "../../components/ui";
import { Title } from "./AdminUi";

export default function SettingsForm({ initial }) {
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
