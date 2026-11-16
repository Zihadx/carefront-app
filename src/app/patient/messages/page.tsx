import { PatientMessages } from "@/components/patient/patient-messages";
import { requirePatient } from "@/lib/auth/session";

export default async function PatientMessagesPage() {
  await requirePatient("/patient/messages");
  return <PatientMessages />;
}
