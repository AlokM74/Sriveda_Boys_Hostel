import { useState } from "react";
import { get, img } from "../../api";
import { ErrorBox, Loading, Section, useFetch } from "../../components/ui";

export default function Gallery() {
  const { data, loading, error } = useFetch(() => get("/gallery"), []);
  const [big, setBig] = useState(null);
  return (
    <Section title="Gallery">
      {loading ? <Loading /> : error ? <ErrorBox msg={error} /> : data.length === 0 ? <p className="text-gray-600">Photos will appear here soon.</p> : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {data.map((g) => <img key={g.id} src={img(g.imageUrl)} alt={g.title || "Hostel"} loading="lazy" onClick={() => setBig(g)} className="h-48 w-full cursor-pointer rounded-xl object-cover transition hover:scale-[1.02]" />)}
        </div>
      )}
      {big && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setBig(null)}>
          <img src={img(big.imageUrl)} alt={big.title || ""} className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </Section>
  );
}
