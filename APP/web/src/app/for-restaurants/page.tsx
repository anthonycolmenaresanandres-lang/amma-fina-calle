import RestaurantOffer, { restaurantMetadata } from "./RestaurantOffer";

export const metadata = restaurantMetadata("en");

export default function ForRestaurantsPage() {
  return <RestaurantOffer locale="en" />;
}
