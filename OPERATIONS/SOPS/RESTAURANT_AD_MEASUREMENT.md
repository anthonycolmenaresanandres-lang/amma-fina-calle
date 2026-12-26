# Restaurant ad pilot · launch checks

The default is off. A build, a preview or a saved campaign does not authorize delivery, deployment or spend.

## Website-only tracking

Set FC_ADS_MODE to local and rebuild to enable optional attribution for the Fina Calle restaurant pilot. This needs no Pixel ID or key. The tagged English and Spanish forms ask to record the campaign with the inquiry. A checked box allows the existing source field to carry the campaign label. Declining leaves the source unchanged. The local mode removes the click reference from language switches and the intake referrer. It never schedules a conversion post, even if credentials are configured.

The consent value must match the current server mode. Switching modes requires a new consent choice on the updated site. Never export previously received inquiries to fill an attribution gap. Revert to local to stop external reporting while retaining website attribution, or to off to disable both. Rebuild to apply the change.

## Before external reporting and ad activation

1. Get approval for the copy, paid use of the café photo, the audience, dates and total budget. Check the public advertiser name and logo, account review, billing, ad review and schedule. Keep all levels paused. Never silently replace a total budget with a daily one.
2. In Ads Manager → Conversions create or reuse one website data source for finacalleos.com. Select the standard Lead created event for that source and associate it with the clicks campaign before measuring. Confirm the association after saving. For server-only tracking use the source's Pixel ID and a dedicated Conversions API key. No browser pixel or advanced contact matching is used.
3. The owner sets FC_ADS_PIXEL_ID and FC_ADS_API_KEY in production server environment settings only. Do not put credentials in chat, a file, frontend variables, logs, or a preview. Set FC_ADS_MODE to validate for an approved validation build. Rebuild after mode changes because the public offer pages are static. Missing credentials prevent event submission.
4. After approval, verify the tagged English offer and its Spanish switch. Confirm a consented test inquiry is saved or delivered once. A production form test really reaches intake, so coordinate it, mark it as a test and exclude it from reports. With validate mode the server asks OpenAI to validate the payload without storing a conversion. Inspect the response status in protected server logs. Resolve errors before enabling live mode. A successful validation cannot establish attribution.
5. Only after approval, switch FC_ADS_MODE to live in Vercel production, rebuild and verify. Confirm receipt on the intended source for the first genuine opted-in ad inquiry. Check matched conversions separately in campaign reporting. Never invent an ad click or send a fake sale. To stop reporting, set FC_ADS_MODE to off and redeploy. Pausing ads is a separate action.

## Scope and limits

Both variants use the [same tagged offer](https://finacalleos.com/for-restaurants?utm_source=chatgpt&utm_medium=paid&utm_campaign=fina_calle_qr_menus). The campaign label in request details and the existing owner notification denotes a consented tagged visit. It cannot identify a specific ad. Deduplicate intake by the private request reference. Count only real decision makers considering the stated monthly price as qualified, and count closed clients separately.

The optional checkbox is unchecked. Only the two restaurant pages and a confirmed receipt qualify. In validate and live modes, a language switch carries the approved tags and optional click reference. No new cookies or storage. A new visit without the tags, stripped referrer, opt-out, browser privacy signal or internal test can leave a request unattributed. A copied campaign link alone cannot trigger a live API event. In live mode, Ads Manager handles matching for a consented event with a click reference. The server sends the public page, click reference, confirmation time, lead type and a random event ID. No form answers, request reference, order value, contact fields, customer IP or user agent are included in the event.

Submission is best effort after responding to the form. One transient retry reuses the event ID and timestamp. Each newly accepted form submission has a new ID. There is no durable background retry queue. Compare unique qualified requests with spend before expanding. Keep unmatched records separate from platform counts.

## Recheck

From APP/web run `npm run traffic:selftest` for offline mocks and `npm run build -- --webpack` for the public launch checks. For local browser QA, build with FC_ADS_MODE=local and no credentials, then check validation behavior with offline fixtures. Intercept the form POST locally. Check both languages, keyboard, decline and allow, missing delivery evidence, retry, DNT, GPC, QA and internal exclusions. No third-party event is needed for local checks.

[OpenAI conversion setup](https://developers.openai.com/ads/conversion-tracking) · [Conversions API](https://developers.openai.com/ads/conversions-api) · [Supported events](https://developers.openai.com/ads/supported-events)
