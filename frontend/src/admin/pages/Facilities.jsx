import { useState } from "react";
import { del, errMsg, get, post, put } from "../../api";
import { ErrorBox, Field, Loading, Modal, btnDanger, btnGhost, btnGold, inputCls, useFetch } from "../../components/ui";
import { Table, Title } from "../components/AdminUi";

export default function Facilities() {
  const { data, loading, error, reload } = useFetch(() => get("/facilities"), []);
  const [f, setF] = useState(null);
  const [err, setErr] = useState("");

  const save = async (e) => {
    e.preventDefault(); setErr("");
    const body = { name: f.name, description: f.description, icon: f.icon };
    try { f.id ? await put(`/facilities/${f.id}`, body) : await post("/facilities", body); setF(null); reload(); } catch (x) { setErr(errMsg(x)); }
  };
  const remove = async (x) => { if (window.confirm(`Delete "${x.name}"?`)) { await del(`/facilities/${x.id}`); reload(); } };

  return (
    <>
      <Title action={<button className={btnGold} onClick={() => { setErr(""); setF({ name: "", description: "", icon: "" }); }}>+ Add facility</button>}>Manage Facilities</Title>
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : (
        <Table head={["Name", "Description", "Icon", ""]}>
          {data.map((x) => (
            <tr key={x.id}><td className="px-4 py-2 font-medium">{x.name}</td><td className="px-4 py-2">{x.description}</td><td className="px-4 py-2 font-mono text-xs">{x.icon}</td>
              <td className="whitespace-nowrap px-4 py-2 text-right"><button className={btnGhost + " px-3! py-1!"} onClick={() => { setErr(""); setF(x); }}>Edit</button>{" "}<button className={btnDanger + " px-3! py-1!"} onClick={() => remove(x)}>Delete</button></td></tr>
          ))}
        </Table>
      )}
      {f && (
        <Modal title={f.id ? "Edit facility" : "Add facility"} onClose={() => setF(null)}>
          <form onSubmit={save} className="space-y-3">
            <Field label="Name"><input required className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field label="Description"><textarea rows={2} className={inputCls} value={f.description || ""} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
            <Field label="Icon (react-icons/fa name, e.g. FaWifi)"><input className={inputCls} value={f.icon || ""} onChange={(e) => setF({ ...f, icon: e.target.value })} /></Field>
            {err && <ErrorBox msg={err} />}
            <button className={btnGold}>Save</button>
          </form>
        </Modal>
      )}
    </>
  );
}
