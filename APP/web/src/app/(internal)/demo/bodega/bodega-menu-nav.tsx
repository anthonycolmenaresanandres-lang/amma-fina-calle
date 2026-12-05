import { VenueMenuNav, type VenueMenuNavSection } from "@/venue-menu/VenueMenuNav";

const sections: VenueMenuNavSection[] = [
  { id: "bodega-classics", label: "Classics" },
  { id: "signature-cafecito", label: "Cafecito" },
  { id: "matcha", label: "Matcha" },
  { id: "non-coffee", label: "Non-coffee" },
  { id: "morning-bites", label: "Bites" },
  { id: "bakery-case", label: "Bakery" },
  { id: "hours", label: "Visit" },
];

export function BodegaMenuNav({ holidayId }: { holidayId: "holiday-lattes" | "fall-sessions" }) {
  return <VenueMenuNav sections={[{ id: holidayId, label: "Holiday" }, ...sections]} floatingAction={null} />;
}
