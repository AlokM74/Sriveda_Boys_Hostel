import { FaMapMarkerAlt } from "react-icons/fa";

export default function LocationMap() {
  const latitude = 17.5963084;
  const longitude = 78.490313;

  const mapUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&z=20&output=embed`;

  const directionsUrl =
    "https://maps.app.goo.gl/hZ53RbEjRY7XUgEG7";

  return (
    <div className="w-full space-y-4">
    

      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
        <iframe
          title="Sriveda Boys Hostel Location"
          src={mapUrl}
          width="100%"
          height="350"
          style={{
            border: 0,
            display: "block",
          }}
          loading="eager"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-[#181818] px-6 py-3 font-semibold text-white transition hover:bg-[#7a1f1f]"
      >
        <FaMapMarkerAlt />
        Get Directions
      </a>
    </div>
  );
}
