import { get } from "../../api";
import { ErrorBox, Loading, useFetch } from "../../components/ui";
import { Bar, Card, Title } from "../components/AdminUi";

export default function Dashboard() {
  const { data: d, loading, error } = useFetch(() => get("/admin/dashboard"), []);
  if (loading) return <Loading />;
  if (error) return <ErrorBox msg={error} />;
  const stats = [
    ["Total rooms", d.totalRooms], ["Total beds", d.totalBeds], ["Occupied beds", d.occupiedBeds], ["Available beds", d.availableBeds],
    ["Total enquiries", d.totalEnquiries], ["Pending enquiries", d.pendingEnquiries], ["Confirmed bookings", d.confirmedBookings], ["Occupancy", d.occupancyPercentage + "%"],
  ];
  const maxM = Math.max(1, ...d.monthlyOverview.map((m) => m.enquiries));
  return (
    <>
      <Title>Dashboard</Title>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([k, v]) => <Card key={k} className="border-l-4 border-gold"><p className="text-3xl font-extrabold text-navy">{v}</p><p className="text-sm text-gray-600">{k}</p></Card>)}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 font-bold text-navy">Occupancy by room type</h3>
          <div className="space-y-3">
            {d.occupancyBySharing.map((o) => (
              <div key={o.sharingCapacity}>
                <div className="mb-1 flex justify-between text-sm"><span>{o.label}</span><span className="text-gray-600">{o.occupiedBeds}/{o.totalBeds} beds · {o.occupancyPercentage}%</span></div>
                <Bar pct={o.occupancyPercentage} color="bg-gold" />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 font-bold text-navy">Enquiries · last 6 months</h3>
          <div className="flex h-48 items-end gap-3">
            {d.monthlyOverview.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs text-gray-600">{m.enquiries}/{m.confirmed}</span>
                <div className="flex h-36 w-full items-end gap-1">
                  <div className="flex-1 rounded-t bg-navy" style={{ height: `${(m.enquiries / maxM) * 100}%` }} title="Enquiries" />
                  <div className="flex-1 rounded-t bg-gold" style={{ height: `${(m.confirmed / maxM) * 100}%` }} title="Confirmed" />
                </div>
                <span className="text-[10px] text-gray-500">{m.month}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500"><span className="text-navy">■</span> enquiries <span className="ml-2 text-gold">■</span> confirmed</p>
        </Card>
      </div>
    </>
  );
}
