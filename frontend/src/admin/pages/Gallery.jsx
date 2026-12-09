import { useState } from "react";
import { del, errMsg, get, img, upload } from "../../api";
import { ErrorBox, Field, Loading, btnDanger, btnGold, inputCls, useFetch } from "../../components/ui";
import { Title } from "../components/AdminUi";

export default function Gallery() {
  const { data, loading, error, reload } = useFetch(() => get("/gallery"), []);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const add = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(); fd.append("file", file); if (title) fd.append("title", title);
    try { await upload("/gallery", fd); setFile(null); setTitle(""); e.target.reset(); reload(); } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };
  const remove = async (g) => { if (window.confirm("Delete this photo?")) { await del(`/gallery/${g.id}`); reload(); } };

  return (
    <>
      <Title>Manage Gallery</Title>
      <form onSubmit={add} className="mb-6 flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
        <Field label="Photo"><input required type="file" accept="image/jpeg,image/png,image/webp" className={inputCls} onChange={(e) => setFile(e.target.files[0])} /></Field>
        <Field label="Title (optional)"><input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <button disabled={busy || !file} className={btnGold}>{busy ? "Uploading…" : "Upload"}</button>
      </form>
      {err && <ErrorBox msg={err} />}
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : data.length === 0 ? <p className="text-gray-600">No photos yet.</p> : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {data.map((g) => (
            <div key={g.id} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <img src={img(g.imageUrl)} alt={g.title || ""} className="h-36 w-full object-cover" />
              <div className="flex items-center justify-between gap-2 p-2"><span className="truncate text-xs">{g.title || "Untitled"}</span><button className={btnDanger + " px-2! py-0.5! text-xs"} onClick={() => remove(g)}>Delete</button></div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
