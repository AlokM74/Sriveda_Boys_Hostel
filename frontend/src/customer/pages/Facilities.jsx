import { get } from "../../api";
import { ErrorBox, Loading, Section, useFetch } from "../../components/ui";
import FacilityGrid from "../../components/FacilityGrid";

export default function Facilities() {
  const { data, loading, error } = useFetch(() => get("/facilities"), []);
  return <Section title="Hostel Facilities" subtitle="Everything you need for a comfortable stay.">{loading ? <Loading /> : error ? <ErrorBox msg={error} /> : <FacilityGrid items={data} />}</Section>;
}
