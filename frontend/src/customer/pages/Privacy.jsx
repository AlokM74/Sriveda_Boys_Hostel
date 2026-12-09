import { Section } from "../../components/ui";

export default function Privacy() {
  return (
    <Section title="Privacy Policy">
      <div className="max-w-3xl space-y-3 text-gray-700">
        <p>We collect only the details you submit in the enquiry form (name, mobile number, optional email, preferences) to respond to your enquiry. We do not sell or share them.</p>
        <p>Essential cookies remember your cookie choice. Optional preference cookies and local storage remember your room filter and recently viewed rooms; they contain no personal details and can be rejected or changed any time from "Cookie settings" in the footer.</p>
        <p>To request deletion of your enquiry, contact the hostel using the details on the Contact page. This policy may be updated from time to time.</p>
      </div>
    </Section>
  );
}
