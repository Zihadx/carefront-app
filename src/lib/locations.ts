import { getServiceIdsForProvider } from "@/data/service-details";
import type { LocationSummary, PracticeConfig, ProviderSummary, ServiceSummary } from "@/types/practice";

/**
 * Location derivation helpers (brief §54, M20).
 *
 * "Services Available" and "Care Team" on a location's detail page are
 * derived from the providers stationed there (`provider.locationIds`,
 * M03) and the services those providers deliver (`ServiceDetail.providerIds`,
 * M08) rather than hand-authored per location. That keeps one place —
 * `service-details.ts` — as the source of truth for who does what, the
 * same reasoning `getServiceIdsForProvider` already applies to a
 * provider's own profile. `LocationSummary.serviceIds` remains available
 * as an explicit override for the rare case a location offers something
 * no provider record currently reflects.
 */

export function getProvidersForLocation(
  practice: PracticeConfig,
  locationId: string
): ProviderSummary[] {
  return practice.providers.filter((p) => p.locationIds.includes(locationId));
}

export function getServicesForLocation(
  practice: PracticeConfig,
  location: LocationSummary
): ServiceSummary[] {
  if (location.serviceIds && location.serviceIds.length > 0) {
    return location.serviceIds
      .map((id) => practice.services.find((s) => s.id === id))
      .filter((s): s is ServiceSummary => s !== undefined);
  }

  const providers = getProvidersForLocation(practice, location.id);
  const serviceIds = new Set<string>();
  providers.forEach((provider) => {
    getServiceIdsForProvider(practice.id, provider.id).forEach((id) => serviceIds.add(id));
  });

  return practice.services.filter((s) => serviceIds.has(s.id));
}

/** Which of a practice's locations offer a given service — for the AI's "which location has X" answers. */
export function getLocationsForService(practice: PracticeConfig, serviceId: string): LocationSummary[] {
  return practice.locations.filter((location) =>
    getServicesForLocation(practice, location).some((s) => s.id === serviceId)
  );
}

/** Fuzzy-matches free text against a practice's real location names/cities — never a guessed location. */
export function findMentionedLocation(
  input: string,
  practice: PracticeConfig
): LocationSummary | undefined {
  const lower = input.toLowerCase();
  return practice.locations.find(
    (l) => lower.includes(l.name.toLowerCase()) || lower.includes(l.city.toLowerCase().split(",")[0].trim())
  );
}

/** Effective contact number for a location — its own direct line, falling back to the practice's main number. */
export function getLocationPhone(practice: PracticeConfig, location: LocationSummary): string {
  return location.phone ?? practice.phone;
}
