import { get } from "../../api";
import { ErrorBox, Loading, useFetch } from "../../components/ui";
import SettingsForm from "../components/SettingsForm";

export default function Settings() {
  const { data, loading, error } = useFetch(() => get("/hostel"), []);
  if (loading) return <Loading />;
  if (error) return <ErrorBox msg={error} />;
  return <SettingsForm initial={data} />;
}
