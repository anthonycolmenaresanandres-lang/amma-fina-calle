import { VenueMenuSection } from "@/venue-menu/VenueMenuSection";

// The holiday board has no verified prices and does not describe Gingerbread
// Chai. This shared, editorial section is separate from Holland's reviewed
// control catalog; no availability or pricing is inferred for these drinks.
const holidayLattes = [
  {
    name: "Santa’s Cookie",
    description: "Cookie butter syrup, Biscoff cookie butter, cold foam and Biscoff cookie crumbs.",
  },
  {
    name: "White Xmas",
    description: "White mocha, toasted marshmallow and cold foam.",
  },
  {
    name: "Coquito",
    description: "Cinnamon, nutmeg, vanilla, coconut and cinnamon cold foam.",
  },
  { name: "Polar Express", description: "Peppermint mocha." },
  { name: "Gingerbread Chai" },
];

export function HolidayLattes({ id = "holiday-lattes" }: { id?: string }) {
  return (
    <VenueMenuSection
      id={id}
      title="Holiday Lattes"
      note="Ask us for sizes and prices."
      items={holidayLattes}
    />
  );
}
