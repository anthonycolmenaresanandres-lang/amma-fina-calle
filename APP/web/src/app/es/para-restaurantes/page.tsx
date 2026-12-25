import RestaurantOffer, { restaurantMetadata } from "../../for-restaurants/RestaurantOffer";

export const metadata = restaurantMetadata("es");

export default function ParaRestaurantesPage() {
  return <RestaurantOffer locale="es" />;
}
