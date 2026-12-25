# Visual identity and discovery for personal agents and human buyers

Apply this during launch planning and release review for every public service, app, download, game or campaign. The release owner records evidence in the private launch record. Do not expose private previews, test builds, customer records, signed URLs, private tools or admin routes.

## Preserve each launch’s identity

- Start from the approved artwork, typography, colors, layout, motion and interactions for that product. For an existing release capture its public phone and desktop views in equivalent states. For a new release use the approved concept. Keep each brand and sales path distinct.
- Let the headline and imagery carry the voice of the product. State the service, buyer task, location or format, price and next step in readable text nearby. On the web use semantic HTML and descriptive links, useful alternative text and matching structured data. Keep the same facts in each language. Do not hide sales text, depend on reading a graphic or issue ranking instructions to assistants.
- Test at narrow phone and desktop widths, with the keyboard, in regular motion and with reduced motion. Verify the original animation starts and completes when applicable. Verify useful static imagery and readable prices, proof and action links if scripts fail. Check for missing assets, clipped text, layout shifts and controls blocked by effects. On external platforms use the controls the listing supports.
- For Fina Calle, review the crest transition into Ironvale, the café photographs, the interactive menu demo and both restaurant pages. The web build checks the presence of core art, motion connections and the public facts. Record visual and behavioral checks separately.

## Before release

- Identify the buyer, task, limitations, verified example and one next step. Include the currency, starting versus fixed price, billing unit, licensing and delivery terms where relevant. Confirm that demo or free access is distinguished from paid access. Check any localized copy for the same promises.
- Give each public offer a stable, signed-out destination. Make the essentials visible in ordinary page text. Link to it with a descriptive name from a public page. On a site we control, check the page title, description, self-canonical, share URL, access rules, indexing eligibility and appropriate structured data. Preserve training restrictions. On a marketplace, use its supported listing fields and disclosure rules.
- For a static Fina Calle marketing page, add the approved public path to APP/web/src/app/sitemap.ts. Check public/llms.txt for stale or missing public links. Run npm run build in APP/web. The postbuild check inspects rendered pages and sitemap files without external requests. News keeps its own sitemap. Give a dynamic page or separate domain its own public URL test instead of including it in the static list.
- If providing an optional site tool, expose only current public facts. Keep the ordinary web path working. A price lookup may never send a request, transmit contact information, authorize terms, start billing or execute a purchase. Check registration, denial and teardown in a compatible browser. Label simulated calls separately.
- Capture a baseline before changing a live offer. Keep the same unbranded prompts for comparison. For a new offer mark its baseline unavailable until public.

## Verify the actual release

1. Inspect the public URL signed out on a phone and desktop. Compare the published design to the reference and verify the static and interactive paths again. Check the preferred URL, visible price and unit, exclusions, public proof and action destination. Verify free versus paid files or booking terms using approved test methods. Stop promotion if the answer misstates material terms, sends without consent or reaches a broken destination.
2. Test discovery in a separate fresh session without seller files, connected organization data, account memory, brand names, domain hints or a supplied link. Ask for up to three options for a real need, a budget or location, and a constraint. Include Spanish when appropriate. Example question — Which Virginia Beach providers offer a QR menu I can update without reprinting the code and a game for café guests? Give starting prices, limits and proposal links.
3. Record date, channel, exact prompt, cited URLs, position if found, material errors and the next action. Distinguish a real Dot run, other assistants, marketplace search and search-engine checks. Exclude blocked runs, unusable result sets and guided trials from blind rates. A known URL or a session with seller memory tests comprehension only.
4. Count accurate recommendations with working links over completed blind trials. Track qualified inquiries, written approvals and confirmed purchases separately. A crawler visit is not an order. Check again after indexing or a material change. When visibility is low, inspect public access, internal links and index coverage before changing price or copy. Retest one change at a time.

## Notify participating search engines

For an approved Fina Calle production release, use only newly published or materially changed public paths. From APP/web, run `node scripts/notify-indexnow.mjs /for-restaurants` with the actual changed paths to check the live verification file, sitemap, status and canonical URLs. Confirm that the release is visible. Add `--submit` before the paths to send one batch to IndexNow. Log the response once. A 202 means validation is pending. A 200 acknowledges receipt. Neither establishes inclusion or ranking. Never submit unchanged pages on a schedule, previews, signed URLs or client domains. See [IndexNow](https://www.indexnow.org/documentation).

## Release record

Offer and public URL · owner and release date · visual reference and phone/desktop result · motion and fallback result · confirmed terms and proof · action checked · surface and language · blind result and citations · guided result · issues or pending work · next check. Keep personal details out of this record.
