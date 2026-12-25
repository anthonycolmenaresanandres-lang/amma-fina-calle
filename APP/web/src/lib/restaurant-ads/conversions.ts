import "server-only";
import { restaurantCampaign } from "./campaign";

const origin = "https://finacalleos.com";
const paths = new Set(["/for-restaurants", "/es/para-restaurantes"]);

export function measurementEnabled() {
  return process.env.FC_ADS_MODE === "validate" ||
    (process.env.FC_ADS_MODE === "live" && process.env.VERCEL_ENV === "production");
}

// Examine only the consent flag, fixed campaign and browser context. Never give
// the reporting function access to the original request or the inquiry payload.
export function restaurantMeasurement(
  request: Request, form: FormData, sourcePage: string, requestType: string,
) {
  if (!measurementEnabled() || sourcePage !== "for-restaurants package inquiry" ||
      requestType !== "Question for AMMA" || form.getAll("measureAd").length !== 1 ||
      form.get("measureAd") !== "yes") return null;
  const h = request.headers;
  if (h.get("sec-gpc") === "1" || h.get("dnt") === "1" ||
      /(?:^|;\s*)traffic_internal=1(?:;|$)/.test(h.get("cookie") ?? "")) return null;
  const referrer = h.get("referer");
  if (!referrer || !URL.canParse(referrer)) return null;
  const page = new URL(referrer);
  if (page.origin !== origin || h.get("origin") !== origin ||
      !paths.has(page.pathname) || page.username || page.password) return null;
  const campaign = restaurantCampaign(page.searchParams);
  if (!campaign) return null;
  return {
    source_url: origin + page.pathname,
    oppref: campaign.get("oppref") ?? undefined,
  };
}

type Context = NonNullable<ReturnType<typeof restaurantMeasurement>>;

export async function reportRestaurantLead(context: Context, timestamp: number) {
  const pixel = process.env.FC_ADS_PIXEL_ID?.trim();
  const key = process.env.FC_ADS_API_KEY?.trim();
  if (!measurementEnabled() || !pixel || !key) return "disabled";
  const validate = process.env.FC_ADS_MODE !== "live";
  // No other matching identifiers are collected. A copied link by itself
  // can identify a campaign locally but can't tie a request to either ad.
  if (!validate && !context.oppref) return "no_click_reference";
  const endpoint = new URL("https://bzr.openai.com/v1/events");
  endpoint.searchParams.set("pid", pixel);
  // Deduplicate the bounded retry without exposing the internal receipt ID.
  const body = JSON.stringify({
    validate_only: validate,
    events: [{
      id: crypto.randomUUID(),
      timestamp_ms: timestamp,
      type: "lead_created",
      action_source: "web",
      source_url: context.source_url,
      oppref: context.oppref,
      opt_out: true,
      data: { type: "customer_action" },
    }],
  });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(2500),
      });
      if (response.ok) return validate ? "validation_http_ok" : "submission_http_ok";
      if (response.status < 500) return "rejected";
    } catch {
      // No response bodies, click identifiers, URLs, credentials or error objects in logs.
    }
    if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 300));
  }
  return "unavailable";
}
