/**
 * Central image manifest for the two flagship homepages.
 *
 * Every photograph used by the Luma and Motion Health landing pages is
 * declared here so it can be swapped for real clinic photography in one
 * place. URLs are Unsplash direct links (https://images.unsplash.com/).
 *
 * IMPORTANT: these IDs have NOT been visually verified in this build
 * environment (it has no outbound access to images.unsplash.com). The
 * <BrandImage> component falls back to a branded gradient if a URL fails,
 * so nothing renders broken — but review each shot and replace any that
 * don't fit. Check the Unsplash licence/attribution terms for production.
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export interface MediaAsset {
  src: (w?: number) => string;
  alt: string;
  /** CSS object-position, for intentional cropping. */
  position?: string;
}

const asset = (id: string, alt: string, position?: string): MediaAsset => ({
  src: (w = 1600) => u(id, w),
  alt,
  position,
});

export const LUMA_MEDIA = {
  heroSmile: asset("photo-1606811841689-23dfddce3e95", "A person smiling warmly", "50% 30%"),
  consult: asset("photo-1588776814546-1ffcf47267a5", "A dental consultation in a modern studio"),
  interior: asset("photo-1629909613654-28e377c37b09", "A bright, modern dental studio interior"),
  equipment: asset("photo-1609840114035-3c981b782dfe", "Dental instruments laid out on a tray"),
  shadeSmile: asset("photo-1598256989800-fe5f95da9787", "Close portrait of a smiling patient", "50% 40%"),
  cta: asset("photo-1606811971618-4486d14f3f99", "A relaxed patient in a dental studio chair"),
  services: {
    veneers: asset("photo-1606811841689-23dfddce3e95", "A natural, even smile", "50% 35%"),
    invisalign: asset("photo-1598256989800-fe5f95da9787", "A patient smiling confidently", "50% 40%"),
    whitening: asset("photo-1588776814546-1ffcf47267a5", "A bright smile"),
    "dental-implants": asset("photo-1609840114035-3c981b782dfe", "Precision dental instruments"),
    "smile-makeovers": asset("photo-1629909613654-28e377c37b09", "A modern dental studio"),
  } as Record<string, MediaAsset>,
  journal: [
    asset("photo-1606811971618-4486d14f3f99", "A patient relaxing before a dental visit"),
    asset("photo-1609840114035-3c981b782dfe", "Dental instruments"),
    asset("photo-1629909613654-28e377c37b09", "A studio treatment room"),
    asset("photo-1588776814546-1ffcf47267a5", "A dentist consulting with a patient"),
  ],
  locations: [
    asset("photo-1629909613654-28e377c37b09", "Studio interior"),
    asset("photo-1606811971618-4486d14f3f99", "Treatment room"),
    asset("photo-1588776814546-1ffcf47267a5", "Consultation space"),
  ],
};

export const MOTION_MEDIA = {
  heroAthlete: asset("photo-1552674605-db6ffd4facb5", "A runner mid-stride", "50% 35%"),
  therapy: asset("photo-1576091160399-112ba8d25d1d", "A physiotherapy session in progress"),
  mobility: asset("photo-1544367567-0f2fcb009e0b", "A person practising a mobility stretch", "50% 40%"),
  strength: asset("photo-1571019613454-1cb2f99b2d8b", "A person training with weights"),
  rehabRoom: asset("photo-1581594693702-fbdc51b2763b", "A bright rehabilitation studio"),
  cta: asset("photo-1530549387789-4c1017266635", "An athlete moving through open water", "50% 50%"),
  services: {
    "sports-injury": asset("photo-1552674605-db6ffd4facb5", "A runner in motion", "50% 35%"),
    "back-and-neck": asset("photo-1544367567-0f2fcb009e0b", "A spine-focused mobility movement", "50% 40%"),
    "post-surgical-rehab": asset("photo-1576091160399-112ba8d25d1d", "A guided rehabilitation session"),
    mobility: asset("photo-1581594693702-fbdc51b2763b", "A bright rehabilitation studio"),
    "strength-and-recovery": asset("photo-1571019613454-1cb2f99b2d8b", "Strength training"),
  } as Record<string, MediaAsset>,
  journal: [
    asset("photo-1576091160399-112ba8d25d1d", "A guided rehab session"),
    asset("photo-1571019613454-1cb2f99b2d8b", "Strength training"),
    asset("photo-1544367567-0f2fcb009e0b", "A mobility stretch"),
    asset("photo-1552674605-db6ffd4facb5", "A runner returning to training"),
    asset("photo-1581594693702-fbdc51b2763b", "A rehabilitation studio"),
  ],
  locations: [
    asset("photo-1581594693702-fbdc51b2763b", "Clinic interior"),
    asset("photo-1576091160399-112ba8d25d1d", "Treatment area"),
    asset("photo-1571019613454-1cb2f99b2d8b", "Training floor"),
    asset("photo-1544367567-0f2fcb009e0b", "Movement studio"),
  ],
};

export const MAISON_MEDIA = {
  hero: asset("photo-1570172619644-dfd03ed5d881", "A person with luminous, healthy skin", "50% 30%"),
  texture: asset("photo-1616394584738-fc6e612e71b9", "A calm, softly lit treatment space"),
  cta: asset("photo-1512290923902-8a9f81dc236c", "Skincare products on a soft backdrop"),
  services: {
    "skin-treatments": asset("photo-1596462502278-27bfdc403348", "A skin treatment in progress", "50% 35%"),
    injectables: asset("photo-1570172619644-dfd03ed5d881", "A portrait with radiant skin", "50% 30%"),
    "facial-treatments": asset("photo-1560750588-73207b1ef5b8", "A relaxing facial treatment", "50% 40%"),
    "body-treatments": asset("photo-1616394584738-fc6e612e71b9", "A calm treatment room"),
    "wellness-programs": asset("photo-1512290923902-8a9f81dc236c", "Wellness and skincare essentials"),
  } as Record<string, MediaAsset>,
  journal: [
    asset("photo-1512290923902-8a9f81dc236c", "Skincare essentials"),
    asset("photo-1570172619644-dfd03ed5d881", "A portrait with healthy skin"),
    asset("photo-1596462502278-27bfdc403348", "A skincare consultation"),
  ],
  locations: [
    asset("photo-1616394584738-fc6e612e71b9", "Clinic treatment space"),
    asset("photo-1560750588-73207b1ef5b8", "Facial treatment room"),
  ],
};
