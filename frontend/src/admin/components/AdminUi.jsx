export const Title = ({ children, action }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-bold text-navy">{children}</h1>{action}</div>
);
export const Card = ({ children, className = "" }) => <div className={`rounded-xl bg-white p-5 shadow-sm ${className}`}>{children}</div>;
export const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
    <table className="w-full text-left text-sm">
      <thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr>{head.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
      <tbody className="divide-y">{children}</tbody>
    </table>
  </div>
);
export const Bar = ({ pct, color = "bg-navy" }) => <div className="h-2.5 w-full rounded bg-gray-200"><div className={`h-2.5 rounded ${color}`} style={{ width: `${Math.min(100, pct)}%` }} /></div>;
