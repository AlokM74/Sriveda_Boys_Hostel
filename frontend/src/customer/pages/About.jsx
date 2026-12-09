import { useOutletContext } from "react-router-dom";
import { Section } from "../../components/ui";

export default function About() {
  const { info } = useOutletContext();
  return (
    <Section title={`About ${info?.hostelName || "Us"}`}>
      <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{info?.description}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[["Safe & Secure", "CCTV surveillance and controlled entry."], ["Comfortable Rooms", "2 to 6 sharing rooms with essential furniture."], ["Great Value", "Transparent monthly rent, no hidden charges."]].map(([t, d]) => (
          <div key={t} className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-bold text-navy">{t}</h3><p className="text-sm text-gray-600">{d}</p></div>
        ))}
      </div>
    </Section>
  );
}
