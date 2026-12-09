import * as Fa from "react-icons/fa";

function FacilityIcon({ name }) {
  const Icon = Fa[name] || Fa.FaCheckCircle;
  return <Icon size={26} className="text-gold" />;
}

export default function FacilityGrid({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <div key={f.id} className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">
          <FacilityIcon name={f.icon} />
          <h3 className="mt-3 font-bold text-navy">{f.name}</h3>
          <p className="text-sm text-gray-600">{f.description}</p>
        </div>
      ))}
    </div>
  );
}
