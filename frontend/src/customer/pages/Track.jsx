import { useState } from "react";
import { get, errMsg } from "../../api";
import { Badge, ErrorBox, Field, Section, btnNavy, inputCls } from "../../components/ui";

export default function Track() {
  const [ref, setRef] = useState("");
  const [mobile, setMobile] = useState("");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr(""); setRes(null);
    try { setRes(await get("/bookings/track", { reference: ref.trim(), mobile: mobile.trim() })); }
    catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };

  return (
    <Section title="Track Your Enquiry" subtitle="Enter the reference number you received and your mobile number.">
      <form onSubmit={submit} className="grid max-w-xl gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <Field label="Reference number"><input required className={inputCls + " uppercase"} placeholder="SBH-20260101-ABC123" value={ref} onChange={(e) => setRef(e.target.value)} /></Field>
        <Field label="Mobile number"><input required inputMode="numeric" className={inputCls} value={mobile} onChange={(e) => setMobile(e.target.value)} /></Field>
        <button disabled={busy} className={btnNavy}>{busy ? "Checking…" : "Check Status"}</button>
      </form>
      {err && <div className="max-w-xl"><ErrorBox msg={err} /></div>}
      {res && (
        <div className="mt-6 max-w-xl rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between"><h3 className="text-lg font-bold text-navy">{res.referenceNumber}</h3><Badge s={res.bookingStatus} /></div>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <dt className="text-gray-500">Name</dt><dd>{res.customerName}</dd>
            <dt className="text-gray-500">Room type</dt><dd>{res.sharingType} Sharing · {res.bedsRequired} bed(s)</dd>
            <dt className="text-gray-500">Joining date</dt><dd>{res.joiningDate}</dd>
            <dt className="text-gray-500">Submitted</dt><dd>{new Date(res.createdAt).toLocaleString()}</dd>
            {res.remarks && (<><dt className="text-gray-500">Remarks</dt><dd>{res.remarks}</dd></>)}
          </dl>
        </div>
      )}
    </Section>
  );
}
