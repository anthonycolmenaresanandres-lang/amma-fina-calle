// The two ads share one destination. Ads Manager matches a genuine click to its ad.
// A link alone identifies a campaign visit, never a verified paid conversion.
export type MeasurementMode = "off" | "local" | "validate" | "live";

const tags = {
  utm_source: "chatgpt",
  utm_medium: "paid",
  utm_campaign: "fina_calle_qr_menus",
};

export function restaurantCampaign(query: URLSearchParams) {
  if (["traffic_test", "internal_test", "qa", "e2e", "traffic_qa"].some(key => query.has(key))) return null;
  for (const [key, value] of Object.entries(tags)) {
    if (query.getAll(key).length !== 1 || query.get(key) !== value) return null;
  }
  const clickIds = query.getAll("oppref");
  if (clickIds.length > 1) return null;
  const click = clickIds[0];
  // Preserve the original opaque reference. Never accept arbitrary URLs or contact info.
  if (click !== undefined && !/^[A-Za-z0-9._~+/=-]{1,2048}$/.test(click)) return null;
  const clean = new URLSearchParams(tags);
  if (click) clean.set("oppref", click);
  return clean;
}
