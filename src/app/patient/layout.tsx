import { PatientShell } from "@/components/patient/patient-shell";
import { requirePatient } from "@/lib/auth/session";

/**
 * Server-side gate for the whole `/patient/*` tree (in addition to
 * `proxy.ts`). Layouts don't re-render on client-side navigation between
 * sibling pages, so every page below also calls `requirePatient()` itself —
 * this layout supplies the shell, the pages enforce the check per request.
 */
export default async function PatientLayout({ children }: LayoutProps<"/patient">) {
  const user = await requirePatient("/patient");
  return <PatientShell email={user.email}>{children}</PatientShell>;
}
