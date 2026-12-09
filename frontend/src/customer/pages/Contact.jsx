import { Link, useOutletContext } from "react-router-dom";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { Section, btnGold } from "../../components/ui";
import LocationMap from "../../components/LocationMap";

const FAQ = [
  ["Do I need to create an account?", "No. Browse rooms, check availability and send an enquiry without registering."],
  ["How do I book a bed?", "Submit the booking enquiry form. We contact you to confirm; beds are reserved when the booking is confirmed."],
  ["How can I check my enquiry status?", "Use Track Enquiry with your reference number and the mobile number you gave."],
  ["Which room types are available?", "2, 3, 4, 5 and 6 sharing rooms. Live bed availability is shown on the Rooms page."],
  ["Are meals included?", "See the Facilities page, or call us for the current meal plan and rent details."],
];

export default function Contact() {
  const { info } = useOutletContext();
  return (
    <>
      <Section title="Contact Us">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
            <p className="flex gap-3"><FaMapMarkerAlt className="mt-1 text-gold" />{info?.address}</p>
            <p className="flex gap-3"><FaPhoneAlt className="mt-1 text-gold" /><a href={`tel:${info?.contactNumber}`}>{info?.contactNumber}</a></p>
            <Link to="/enquiry" className={btnGold}>Send an enquiry</Link>
          </div>
          <LocationMap />
        </div>
      </Section>
      <Section title="Frequently Asked Questions">
        <div className="max-w-3xl space-y-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="rounded-lg bg-white p-4 shadow-sm"><summary className="cursor-pointer font-semibold text-navy">{q}</summary><p className="mt-2 text-gray-600">{a}</p></details>
          ))}
        </div>
      </Section>
    </>
  );
}
