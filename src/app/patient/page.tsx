import { PatientOverview } from "@/components/patient/patient-overview";
import { requirePatient } from "@/lib/auth/session";

/**
 * The real Patient Portal overview (M22), replacing M21's proof-of-gate
 * stub. Each page re-checks `requirePatient()` itself — the layout's check
 * doesn't re-run on client-side navigation between sibling pages.
 */
export default async function PatientPage() {
  const user = await requirePatient("/patient");
  return <PatientOverview name={user.name} email={user.email} />;
}
