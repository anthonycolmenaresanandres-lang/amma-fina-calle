# Codex Queue - canonical live queue

## [x] Fina Calle website tracking installation – 2026-12-26

Finish restaurant campaign measurement. Scope the website change to consented source attribution for the two existing restaurant ads. Keep all ads paused. No credential access, new billing, customer submissions or activation of external reporting.

## [x] Fina Calle restaurant ad pilot preflight – 2026-12-25

Prepare two paused ChatGPT ads and tracking for confirmed restaurant plan inquiries, with optional consent, mock tests and a launch checklist. No activation, production deployment, payment, live submissions or credential access.

## [x] Visual identity and discovery – 2026-12-25

Implement the approved homepage and restaurant direction with original art and motion. Carry design verification and agent discovery forward to every release. Ship through a tested PR and verify production.

## [x] Restaurant search and comparison – 2026-12-25

Improve visibility for Virginia Beach restaurant buyers in English and Spanish. Verify published pages, search visibility and comparative fit separately.

## [x] Public offer discovery and agent handoff – 2026-12-25

Approved scope: release public search metadata and a read-only restaurant plan lookup through a protected PR. Include a repeatable discovery check for new launches. Preserve guest links, permissions, billing and form behavior. Test discovery separately from direct reads.

## [ ] Traffic delivery reliability - 2026-10-24

Anthony: "Publish please and fix the traffic reports permanently please".
Scope: isolated codex/traffic-reliability-20261024, report scheduling/date gates,
durable frozen delivery ledger, offline regression tests and scoped PR. Preserve
all site attribution/coverage and established ingestion. El Mariachi release is
concurrent and excluded. PASS: late/DST/cadence/concurrency/retry/partial-data
regressions, lint/build and exact-head CI. Production migration/settings,
merge/deploy and one latest-period Anthony-only verification require coordinated
approval before execution. No mass backfill, new credentials/services or spend.

Local implementation complete:61newreliability groups plus all existing traffic/
mail/drain/presentation regressions, full lint (0errors), TypeScript/production
Webpackbuild/60pages PASS. Integrated published7a9d87f without product/ingestion
diffs. Create scopedPR and wait exact-headCI; release/migration/delivery pending.

October25 reconciliation: PR36376a0547 andPR364b71b0bb are published. Parent
authorizes branch refresh/checks only while Neon access remains pending. Preserve
both releases; no SQL, gate changes, email, PR merge or deployment in this phase.

## [x] Maracaibo full-screen Penalty Rush image release - October 5

**Authority/scope:** Anthony approved fitting the two generated raster images into the saved full-screen Penalty Rush change and merging. Reuse f815418; preserve goal markings, cartoon player/keeper, gameplay, Back to menu, and unrelated work. Isolated sibling worktree. No extra local lint/build, browser QA, tests, new generation, services or secrets.
**Execution:** codex/maracaibo-penalty-images-sol-20261005 from f815418, based on main 178bd13. Exact Library stadium and transparent pitch assets materialized with metadata and visually inspected.
**Acceptance:** Both layers appear behind goal and actors with the primitive fallback intact; no competing Maracaibo PR; automatic CI and deployment metadata observed; merge only through protected PR; exact release receipt recorded.
**State:** Image integration complete in the isolated branch. Stadium and transparent pitch render below markings, goal and characters through optional asset loading; source review and diff check complete. Automatic CI, protected PR merge, and deployment receipt are release gates tracked in the PR.

## [x] Maracaibo viewport-filling Penalty Rush - October 5

**Authority/scope:** Anthony requests Penalty Rush filling the screen with Back to menu. Local layout only, mobile and desktop, preserving score/replay, controls, artwork and actual menu return. Keep table URL/query/hash and native Back/Forward; multiplayer stays unchanged. No browser fullscreen permission, generated-art integration, tests/lint/build/browser captures or publication.
**Execution:** codex/maracaibo-penalty-fullscreen-20261005 from main 178bd13 in C:/dev/amma/worktrees/maracaibo-penalty-fullscreen-20261005. Primary frontend-design; existing AMMA game-visual guardrails and narrow source guideline review. Canonical and generated-art worktrees untouched.
**State:** IMPLEMENTED LOCALLY - viewport-filling solo branch for phones and desktop, compact safe-area Back to menu/score bar, remaining-space canvas, instruction overlay and replay/error state. One same-URL history entry restores menu/solo via Back/Forward while retaining router state; the menu button keeps the existing active-round confirmation. Source/diff and required design-guideline review only; no tests/lint/build/browser QA, so rendered behavior remains unverified. No publication.

## [x] Maracaibo lakefront penalty stadium - October 5

**Authority:** Anthony requests a Maracaibo/Venezuela stadium in the existing cartoon style, implementation with Astra ultra and merge. Explicitly skip tests to save tokens; no local lint/build/browser captures or gameplay checks.
**Scope:** Original lightweight stadium background and Maracaibo-only asset/fit configuration. Preserve tequeno player, keeper/sad expression, goal geometry, scoring, controls, menu, other skins and primitive fallback. No dependencies, services, credentials or generated likenesses.
**Execution:** codex/maracaibo-stadium-20261005 from origin/main e3bf7b5 in C:/dev/amma/worktrees/maracaibo-stadium-20261005. Primary skill: amma-video-game-visuals; required frontend-design and web-design-guidelines source guidance. Canonical dirty checkout untouched.
**State:** IMPLEMENTED - original 5.8 KB SVG with lake, bridge, palms, tricolor terraces and eight stars; existing optional asset loader and 46% turf anchor. Source/diff inspection only; runtime appearance and resizing remain unverified at Anthony's request. Publication/merge handled by parent under explicit authorization. See ASSET_REGISTRY/MARACAIBO/PENALTY_STADIUM_20261005.md.

## [ ] Traffic-only morning report - October 4

**Authority:** Anthony approved publishing the traffic-only isolation fix, daily reports to anthonycolmenaresanandres@gmail.com and one controlled verification email. Scoped branch/PR/CI/merge/existing deployment are authorized. Secret creation/configuration remains an action-time owner handoff; no agent may handle credential values.
**Base/worktree:** main de44790b96d40e5ecd2c81ef47161e3657831e8a; codex/traffic-only-report-20261004; C:/dev/amma/worktrees/traffic-only-report-20261004. Preserve canonical dirty docs and paused/parallel Maracaibo work.
**Scope:** Report-specific Resend key/sender, explicit Square scheduled-refresh opt-in, private no-send readiness metadata, offline isolation tests and secure owner runbook. Preserve traffic collection, per-site attribution, previous Eastern day, daily 12:12 UTC schedule, prices and other workflows.
**PASS:** No report key fallback to shared mail credentials; CRON_SECRET alone cannot refresh Square; private readiness never sends; authentication, partial figures, missing configuration, provider errors and idempotency tested; lint/build and exact-head CI/preview/authorized production receipt recorded.
**STOP:** No secret generation/retrieval/display/copy/entry, access grant, spending or new services. No activation or live send until owner confirms secure production configuration, verified sender domain/key permissions and previous-day readiness. At most one verification email; do not enable Square or customer-request emails.
**State:** CODE PREPARED AND LOCALLY VERIFIED - new offline mail/cron/readiness/Square behavior suite, 42 traffic attribution/store/DST checks and dashboard/format checks pass; scoped lint passes. Webpack production app compiles, then the unchanged BodegaBillingContent named page export blocks its local generated-route type gate. Exact-head clean CI/Vercel builds remain required before authorized merge. Live activation and the sole verification email remain blocked by owner-only secure setup and safe sender/key/previous-day metadata confirmation.

## [x] Maracaibo Venezuelan signwriter design — October 4

**Authority:** Anthony approved the yellow/blue/red generated concept and explicitly requested fainter stars, the existing generated Venezuelan flag beside Play, implementation, push and merge. This supersedes the preceding sample-only boundary for this scoped change.
**Scope:** Custom accessible image lettering, flag-order accents, faint eight-star backdrop, unnumbered arrow-free home actions and distinct Solo Penalty Rush / Multiplayer Table Football choices. Create table membership only after selecting multiplayer; reuse the route's printed-QR table identity. Solo is independent of visit availability. Preserve mobile-only games, visit expiry/leave/reset, existing stadium/kits, real logo, routes, menu prices and preview/payment boundaries.
**Execution:** Isolated Linux data-center worktree codex/maracaibo-signwriter-20261004 from f3a1dca. Product Design asset-only delegation supports generated lettering; no dependencies, schema, credentials, access, billing or unrelated venue changes.
**Acceptance:** Asset fidelity/fallback, same-state mobile screenshots, both game flows including solo without visit API, multiplayer lifecycle, targeted lint, production build, exact-head CI/preview and authorized merge/live receipt.
**State:** Implemented and locally verified. Seventeen transparent lettering assets, faint stars and original flag match the approved direction. Solo has no membership dependency; multiplayer retains protected lifecycle. Production build, lint, rendered 320/390/768/1440 inspection, 55 visit + 47 controls checks and four-player natural-round browser regression pass. Final browser fixture and exact-head release receipts are recorded in the review/PR.

## [x] Maracaibo table visits and two games — October 4

**Authority:** Anthony approved the printed-table-QR visit plan and explicitly requested execution and merge. This authorizes scoped schema/application changes, publication, PR merge and existing deployment; no new credentials, access grants, payments or external messages.
**Scope:** Anonymous per-browser guests associated with the current table visit; refresh/resume, inactivity expiry, leave and authenticated staff reset. Exactly Football and Penalty Shootout under Play, mobile only, no screen QR. Football rooms scoped to visit, positions occupied only during football; existing solo five-shot penalty with approved Maracaibo brand colors/logo and menu return. Bill-close integration remains future because no live check is connected.
**Verification:** Local SQL/RLS/authorization/concurrent join/reset tests, session lifecycle and controls regressions, mobile browser screenshots/game switching/reconnect/isolation/full/expiry; production build and CI; exact-head preview and production receipt.
**State:** Implemented and verified on codex/maracaibo-table-visits-20261004 from c172ce1. 55 visit/boundary checks, 47 football/control checks, 13 penalty checks, production build and full lint pass (six unchanged warnings). The production-server browser suite passes 12 visit/game flows; final four-player football regression and natural round/rematch pass. Additive server-only Supabase migration applied and live catalog/rollback checks pass. See MARACAIBO_TABLE_VISITS_REVIEW_20261004.md. Authorized exact-head publication, CI, merge and deployment receipt tracked in the release PR.


## [x] Maracaibo automatic phone join and gameplay refinement — October 4

**Authority:** Anthony asks to improve gameplay, remove phone connection codes/friction, and merge all current Maracaibo changes. This supersedes the prior local-only release limit for the stadium, Venezuela kits and this scoped game improvement. Publishing the feature branch, opening a PR, merging the verified exact head and observing its existing automatic production release are authorized.
**Base/worktree:** codex/maracaibo-stadium-skin-20261004 at 44db0d6 over main fed86c595eeda0f2f409653f614235d893098c72; same isolated Linux worktree. Live main still matches the base. Preserve unrelated open PRs and canonical work.
**Scope:** Same-table automatic match discovery and stable host election, balanced available seating, no typed codes and lower-friction loading/recovery/invitation. Latest steering specifies a thoughtful mobile-only game and eliminates the Shoot button: one-finger steering controls the player; kicking is automatic in reach, within existing cooldown/physics limits. Desktop visitors receive a QR handoff rather than joining the game. Movement buttons may remain as accessible alternatives. Retain approved stadium, Venezuela kits, 90-second four-role model, routes, transport bounds, table isolation and primitive fallback. Use existing signaling/RTC infrastructure and QR identity; no new services, schema, secrets or dependencies.
**PASS:** Concurrent fresh phone joins, late joins and clock skew, isolation, capacity, reconnect/host departure/visibility, finish/rematch, one-finger steering and bounded automatic kicks, missing-art/offline fallback, phone portrait/landscape and desktop QR handoff, deterministic suite, local RTC signaling/browser checks with network limits stated accurately, source review, scoped/full lint and production build. PR CI and Vercel preview must pass on the exact published head before authorized merge; then verify production version and route.
**State:** IMPLEMENTED AND LOCALLY VERIFIED — mobile automatic table joining, balanced seats, one-finger steering/automatic kicks, desktop QR handoff, recovery and guarded navigation are complete alongside the approved stadium/kits. Thirty controller and seventeen controls checks pass, including 40 isolated rooms / 160 simulated phones; full lint has zero errors and six unchanged warnings; production build/types pass. Three fresh four-phone join trials and the final natural 90-second production browser round/rematch pass, with refresh/handoff/full/isolation/touch/fallback and zero runtime errors/backend writes. Isolated-context Presence/signaling recovery passes with 173 bounded messages and no gameplay broadcast; actual cross-phone RTC remains unverified because Chromium has zero ICE candidates. See MARACAIBO_GAMEPLAY_REVIEW_20261004.md. Combined feature publication and exact-head CI/Vercel/merge/production receipt are tracked in the release PR.

## [x] Maracaibo Venezuela player kits — October 4

**Authority:** Anthony approves the existing stadium and requests cooler Venezuela-style players. Continue the local game-skin implementation; retain the approved stadium exactly.
**Base/worktree:** Local stadium commit 88fbc2679078cf5e79bd08b18e7ecd6145640404 on codex/maracaibo-stadium-skin-20261004 under /workspace/amma/worktrees.
**Scope:** Generate matching original vinotinto/gold and ivory/vinotinto alternate kits with Venezuelan tricolor details, preserve overhead player anatomy and original Maracaibo shirt-badge overlay, optimize transparent sprites, and match Maracaibo team colors to the kits. Preserve names, game mechanics, stadium asset/layout, other venue defaults and previous artwork/evidence.
**PASS:** Image transparency/composition and source provenance; exact stadium hash; desktop/mobile/320px capture, selected teams, controls and art fallback; scoped lint and production build.
**State:** IMPLEMENTED AND LOCALLY VERIFIED — vinotinto/gold home and ivory/vinotinto alternate with Venezuelan tricolor shoulders; exact original Maracaibo shirt badge remains a separate overlay. Two transparent 384px WebP players total 38,336 bytes; full stadium/kit art is 287,194 bytes. Stadium and renderer hashes are unchanged. Five focused Chromium cases at 320/390/1440 widths pass, including both selected teams, controls/cleanup and primitive fallback; scoped lint, production build/types and source visual audit pass. See MARACAIBO_VENEZUELA_KITS_REVIEW_20261004.md and /workspace/shared/maracaibo-venezuela-review. Local feature branch only; no push, PR, merge or deployment.

## [x] Maracaibo stadium and kit skin — October 4

**Authority:** Anthony requested a Bernabéu/Camp Nou-inspired real-looking field, Maracaibo player shirts, generated AI artwork and execution of the skin. This authorizes image generation and reversible local implementation; it does not request production publication or changes to football mechanics.
**Base/worktree:** main fed86c5 (merged concurrent football PR #300); codex/maracaibo-stadium-skin-20261004; /workspace/amma/worktrees/maracaibo-stadium-skin-20261004. The selected Work Mode Linux workspace is the isolated data-center equivalent; the Windows path is not present.
**Scope:** Optional Maracaibo-only overhead stadium and original faceless sports-game player art, Lago orange/charcoal and Rayo green/off-white kits, approved original badge overlay, readable pitch/nets/ball, asset loading and primitive fallback. Preserve stable QR routes, normalized simulation, inputs, multiplayer/session authority, neighboring venues and existing brand UI.
**Boundaries:** No new service/dependency, client logo generation, real-person likeness, club/competition marks, credentials, paid third-party service activation, POS/payment change, external sends, main push, merge or deployment. Generated originals and optimized derivatives retain provenance; publication awaits a separate reviewable release decision.
**PASS:** Same-state before/after desktop/mobile capture; enhanced and blocked-art gameplay; resize, selected-player visibility, loading/cleanup; deterministic football suite; scoped ESLint, TypeScript and production build. State real-device/network limitations accurately.
**State:** IMPLEMENTED AND LOCALLY VERIFIED — generated silver overhead stadium and matching sculpted Lago/Rayo players, optimized to 284,430 bytes; original badge applied separately. Eight focused Chromium cases at 320/390/1440 widths, responsive resize, selected roles, input/Leave cleanup, and blocked/slow-art fallback pass. Production build/types, scoped ESLint and 12 deterministic checks (40 rooms / 160 simulated phones) pass. See MARACAIBO_STADIUM_SKIN_REVIEW_20261004.md and /workspace/shared/maracaibo-skin-review. Local feature branch only; no push, PR, merge or deployment.


## [x] Voice outcome and staff-notification reliability — October 2

**Authority:** Anthony asked to keep improving the prior voice-manager-reporting and call-statistics plan. Parent delegated source edits, synthetic offline tests and a local commit only; fresh approval is required before publication, merge or deployment.
**Base/worktree:** Latest main 8415eea025debb3122b81481d8aef368970833ae, codex/voice-reliability-20261002, C:/dev/amma/worktrees/voice-reliability-20261002. Preserve merged Bodega PRs #295/#296 and all unrelated local changes.
**Scope:** Correct information-only call classification and distinct-call/ended-call metric denominators; record actual staff-webhook outcomes, including absent configuration, HTTP failures and timeouts; eliminate unsupported callback promises. Keep message capture, webhook acceptance and human receipt distinct. Per-call conversational reports remain proposed, not implemented.
**Boundaries:** No new resources, credentials, destinations, live notifications, paid calls/model generation, security/routing changes, push, merge or deployment. Preserve tenant knowledge, number/channel mapping and unsupported-task limits.
**PASS:** Synthetic cases cover greeting-only, caller/assistant exchange, legacy uncertainty, duplicate outcomes, active calls, tenant isolation, missing/2xx/non-2xx/timeout/network webhook results, capture preservation and truthful tool/session wording. Existing voice suites and typecheck pass; exact future impact and owner acceptance are documented.
**State:** PREPARED AND LOCALLY VERIFIED — corrected call/notification semantics with 17 synthetic reliability cases; typecheck, gateway 53, SMS 9/9, check-in 17/17 and VBFH 18/18 pass. README/report definitions and operational acceptance are documented in services/voice-gateway/VOICE_RELIABILITY_REVIEW_2026-10-03.md. Local commit only; publication, production release and real-call/manager acceptance remain gated.

## [x] Bodega October 2 board reconciliation

**Authority:** Anthony supplied the complete Matcha and Signature Drinks boards and asked to ensure the items are in Bodega's menu and add missing items.
**Scope:** Reconcile nine photographed drinks in the existing guest menu; preserve two existing items and add seven missing items with board-backed recipes, one Matcha category link, accurate source provenance and unlisted-price notes. Use a feature branch and PR; validate source and required checks before any release.
**Sources:** 38581.heic (Matcha) and 38582.heic (Signature Drinks), rendered images provided directly in the task.
**Boundaries:** Preserve existing Classics prices, seasonal items, game, shared layout, other venues, owner access and Square data. No guessed sizes/prices, drink artwork, allergen/dietary claims, secrets, spending or messages.
**Branch/base:** `codex/bodega-board-items-20261002` from main `bd7210115e7f3b23e7ff56e463ef180215248b46`.
**State:** DONE — PR #295 merged as `1ff51bc1f771b8912aa419777a3568a82e782dee`; required exact-head GitHub CI/build, Vercel preview and rendered inspection passed. Production Vercel check succeeded and bodegacafe757.com was refreshed and visibly verified with all nine drinks and Matcha navigation on 2026-10-02. Seven additions; no invented prices.

## [ ] 85 - Activate verified production traffic reporting

**Authority:** Anthony requested execution of the 2026-10-01 plan to make the private traffic dashboard reflect verified site-specific numbers.
**Scope:** Review live Vercel configuration, improve feed coverage/status display and partial morning reporting, verify Bodega/Fina Calle/Colattao isolation, and prepare or perform the production activation steps supported by existing access and authorization. Preserve source attribution; do not fabricate historical or missing counts.
**Branch:** `codex/traffic-display-activation-20261001` from merged `origin/main`.
**Prepared:** Dashboard distinguishes missing settings, first-pageview wait, empty period, and query failure. It shows first/latest verified pageviews and labels anonymized device counts accurately. The previous-Eastern-day email includes available site figures and explicit missing coverage, while requiring at least one verified figure. Vercel Pro, no team drains, no dedicated traffic database, no shared variables, and missing AMMA traffic/email env keys were verified. Neon setup is staged at its legal-terms acceptance step. Source self-tests and scoped ESLint pass; Webpack source compiles, then the known unrelated owner-page Next type error stops local build.
**Next:** Review/deploy the code change, have Anthony accept the Neon/Vercel terms and choose the database plan, set production connection/signing credentials, create the Analytics drain, verify site-scoped events, then configure email recipient/sender/cron credentials and inspect one report.

**2026-10-01 activation checkpoint:** Anthony accepted the Neon/Vercel terms and explicitly approved a Production-only connection. The dedicated Free `fina-calle-traffic` Neon resource is connected only to `amma-fina-calle` Production, injecting `TRAFFIC_DATABASE_DATABASE_URL`. PR #293 aligns the app with that integration variable and preserves `TRAFFIC_DATABASE_URL` as fallback; GitHub CI and Vercel Preview passed. Anthony separately approved a Vercel-signed 100% Web Analytics drain for exactly `amma-fina-calle` and `colattao-cafe-rush`; no drain or signing secret has been saved yet. Awaiting Anthony's credential entry and explicit #293 merge decision. Production deployment, real event writes, site separation, and email remain to verify.

## [ ] 84 - Repair live multi-site traffic display

**Authority:** Anthony reported that Vercel is not displaying the information and requested a fix on 2026-10-01.
**Scope:** Diagnose the deployed traffic dashboard and Vercel source, then prepare a source-correct repair on a branch. Keep Bodega, Fina Calle and Colattao separate; do not publish, provision credentials/storage, configure a drain, send email or merge without Anthony's approval.
**Evidence:** Production deployment `e794733` is READY. Vercel native Analytics has project-wide data, but the custom dashboard has no configured project access token and its API filter uses `requestHostname`, which the public Web Analytics query API does not support. The current first-party drain is not configured with a durable production store.
**Prepared result:** Replaced the unusable API query with the existing verified drain/store path, added 30-day and previous-Eastern-day site-scoped reports, replay deduplication, strict production event validation and direct native Vercel project links with hostname guidance. Source tests and scoped lint pass; source compiles, while the existing owner-page Next type gate still fails. Pending Anthony's review/merge and owner-side dedicated database, drain secret, Vercel drain and email activation; live traffic display is not yet restored.

## [ ] 83 - Multi-site production traffic and morning report

**State:** DRAFT PR #290 CHECKS GREEN — review and production configuration pending.
**Authority:** Anthony requested a centralized traffic system and automated morning report, with every client/site kept separate and the live Vercel project/domain inventory verified first.
**Scope:** Refactor the Bodega Web Analytics helper through an explicit production site registry; add a private multi-site view and scheduled per-site morning email; prevent the legacy drain counter from presenting mixed-site totals. Document inclusion/exclusion and setup. No customer outreach, CRM changes, production deployment, or merge requested.
**Boundaries:** Use only verified production hostnames. Exclude preview, localhost, private/admin/API/staging/demo/tool paths. Fail closed on authorization or unattributable events; never infer zero traffic from a failed query or add site visitor counts into a combined number.
**Result:** Vercel production aliases verified for the three sites; legacy Fina landing and newsroom agent excluded. Added per-site registry and admin view, guarded previous-Eastern-day Resend cron, and site-scoped legacy drain/CLI. Source tests, scoped lint and pre-build TypeScript pass. Webpack production compilation passes; its Next-generated type gate hits pre-existing named exports in owner billing/plan pages, and normal Turbopack build cannot follow this worktree's external node_modules junction. No production credentials, recipient or email were set; no report was sent. Activation requires reviewed PR/deploy, Web Analytics credential for both projects, cron secret and explicit report recipient/sender/Resend settings, then live verification.
**PR gate:** Draft PR #290 on exact head `5b509c3` passed GitHub web CI (including the new site-isolation self-test), Vercel preview build, and Preview Comments on 2026-10-01. No merge or production deployment.

## [x] 82 - Seed Rush Halloween landing page

**State:** IMPLEMENTED — RELEASE DETAILS TRACKED IN THE MERGE PR
**Authority:** Anthony requested a Halloween game landing page with spiderwebs and a spooky atmosphere, removal of the Tabi-tabi po line, and preservation of the remaining game. Continuing the authorized execute/merge workflow and no-local-tests preference.
**Scope:** Landing-only charcoal, warm orange, ivory styling and decorative vector webs/spider. Retain the logo, flag, products, three rounds, current speed/hazards, and roof/map playfield. Remove the passage phrase and its explanation. No local test/build/browser runs.
**Result:** Added original lightweight SVG spiderwebs and a hanging spider, a dark plum landing palette, ivory/orange title, and orange start control. The theme is conditional on the intro view, so the café playfield and other game views retain their existing skin. Removed the passage text and aligned existing assertions without running tests. No local tests, build, lint, or browser runs were performed.

## [x] 81 - Project Seed restrained visual cleanup

**State:** IMPLEMENTED — RELEASE DETAILS TRACKED IN THE MERGE PR
**Authority:** Anthony rejected the October cartoon cups and posted flyer, requested the earlier actual product artwork, a restrained red-roof/Philippines-map game backdrop, and the Philippine flag on menu and game. Explicitly requested no tests and merge.
**Scope:** Reuse existing photo-based product cutouts with their original labels; keep October menu entries as text; simplify decorative styling; add a faithful flag asset and geographic Philippines silhouette. Preserve current game speed, hazard rates, shared menu structure, stable routes, and noindex concept state. No local tests or browser test runs for this pass, per the user's instruction.
**Result:** Removed the displayed flyer and all active cartoon October cup references. Restored the six earlier photo-based products in the menu/game without assigning them seasonal names. The menu uses restrained red/white styling and text-only October sections. Both headers display the Philippine flag. Game backdrops contain only the red roof, warm wall, and Natural Earth Philippines silhouette, with portrait/landscape exports and no animated glow. Updated existing asset expectations without running tests. No local lint, build, browser tests, or game playthrough run for this user-requested pass.

## [x] 80 - Project Seed October menu and café visual update

**State:** IMPLEMENTED AND LOCALLY VERIFIED — RELEASE DETAILS TRACKED IN THE MERGE PR
**Authority:** Anthony supplied the café interior, circular Project Seed logo, and October menu artwork, then asked to execute and merge both plans on September 30, 2026.
**Base:** `origin/main` at `99699fe`; branch `codex/project-seed-october-20260930`.
**Scope:** Keep the shared Bodega menu layout; apply Project Seed's supplied red-and-white identity; add the October 1 seasonal menu as accessible source-backed content and poster; update Seed Rush's three rounds to six seasonal collectible names with distinct artwork, faster drops and 30/38/45% Aswang chances; create a café-inspired game backdrop and direct item-to-menu links.
**Boundaries:** Preserve Bodega, stable routes, noindex and pending Project Seed approval, supplied logo integrity, honest uncertainty about foam entries and prices, primitive game fallbacks, and playable mobile/keyboard controls. Do not present October drinks as already on sale before October 1 or re-label old generated art as new products.
**PASS:** Menu text and launch state match the supplied flyer; visual review at mobile/desktop; six game items map to six October menu anchors; mixed hazard runs remain winnable; source checks, scoped lint, production build, PR checks, merge, and live verification pass.
**Local result:** The supplied circular logo, café photo, and October flyer are preserved in the asset registry. The shared Bodega menu layout displays 8 seasonal entries above the regular menu, retains noindex and pending-approval language, and changes its October launch label on October 1 Eastern time. Seed Rush reuses the shared game scene for three faster rounds with six illustrated seasonal catches, 30/38/45% Aswang rates, direct menu links, and primitive fallbacks. Source checks, scoped ESLint, TypeScript/Next production build, 320/390/768/1440 px browser checks, blocked-art fallback, and a complete three-round 390 px browser playthrough passed with zero browser exceptions. Bodega menu geometry matched the pre-change capture at mobile and desktop. Evidence: `C:/dev/amma/evidence/project-seed-october-20260930` and `C:/dev/amma/evidence/shared-menu-20260930`. Exact-head PR checks and live verification are the release gate; Project Seed sign-off remains pending.

## [x] 79 - Share Bodega menu layout with Project Seed and speed up Seed Rush

**State:** IMPLEMENTED AND LOCALLY VERIFIED — RELEASE DETAILS TRACKED IN THE MERGE PR
**Authority:** Anthony asked to execute and merge the plan to use Bodega's finished menu as the shared layout, apply Project Seed's items, colors and theme through a skin, and make Seed Rush fall faster.
**Base:** `origin/main` at `ca80ddab0c81bef25a3206b13e751ec3fb820730`; branch `codex/shared-bodega-seed-menu-20260930`.
**Scope:** Extract Bodega's layout and menu section presentation without changing its visible geometry or behavior; render Project Seed through that template with its source-backed menu data and concept theme; configure Seed Rush with the first three Bodega fall-speed ranges as the pace baseline. Keep three rounds, large generated artwork, and primitive fallbacks.
**Boundaries:** Preserve stable routes, noindex and pending-approval labels, correct venue links, and Bodega's existing data and guest-note behavior. Project Seed's unverified names and prices remain unverified; do not enable Bodega guest intake or rewards for Project Seed.
**PASS:** Bodega before/after captures match at mobile and desktop; Project Seed follows the same layout, all menu anchors and links work, game remains playable across three faster rounds on touch and keyboard, missing art falls back, targeted checks and production build pass, then merge and verify live routes.
**Local result:** Bodega and Project Seed now render the same `VenueMenuLayout`, `VenueMenuNav`, `VenueMenuSection`, and CSS module. Bodega's mobile and desktop document heights, section counts, navigation labels, and geometry match the live baseline; warm screenshot differences are under 1% of pixels and limited to late artwork rendering. Project Seed retains 25 source-backed menu items, noindex, pending-approval language, and official links with no guest form. Seed Rush uses Bodega's first three fall-speed ranges and retains three rounds, 3× display scale, seven generated assets, and primitive fallbacks. Scoped ESLint, source assertions, TypeScript/Next production build, 320/390/768/1440 px browser checks, blocked-art fallback, and a complete three-round 390 px browser playthrough passed with zero relevant errors. Evidence: `C:/dev/amma/evidence/shared-menu-20260930`. Exact-head PR checks and live verification are the release gate; Project Seed sign-off remains pending.

## [x] 78 - Redesign Seed Rush around the six generated products

**State:** DONE — LIVE NOINDEX CONCEPT VERIFIED; PROJECT SEED SIGN-OFF STILL PENDING
**Authority:** Anthony asked Codex to execute the drink-art plan, then asked to merge and redesign the game with three rounds, generated falling items at three times the prior display size, and faster fall speed. The later “Execute plan” authorizes the described work and merge of the Fina Calle noindex concept. It does not constitute Project Seed client approval.
**Base:** `origin/main` at `e814611aef4d9aae9ee3e5c07d3215bed3358c97`; branch `codex/project-seed-drink-art-20260930`.
**Scope:** Keep exactly three rounds. Use two distinct generated product sprites per round, with descriptive labels where exact menu names are unverified. Set the displayed falling items to 3 × the previous 1.25 scale, increase fall speeds by about 40%, and rebalance cadence/targets. Preserve the aswang hazard, primitive fallback, noindex status, and pending-client-approval language. Record provenance and review status.
**Boundaries:** The six-image review pack confirms Buko Pandan Latte and Borahae Latte names; it does not establish Ube Cold Brew or Turon Latte artwork. Do not mislabel another sprite. No logo, QR distribution, reward, owner portal, guest intake, customer contact, domain, billing, or access change.
**PASS:** All three rounds are playable on mobile; all six product assets and the hazard load in the intended rounds; blocked images fall back to primitives; intro, input, pause, loss/retry, completion, source checks, scoped lint, production build, and browser checks pass.
**STOP:** Do not claim Project Seed approval, publish an official client experience, or send client artwork externally without the appropriate approval.
**Local result:** The six-product, three-round concept was implemented on the existing isolated branch. All falling items use the generated product or aswang art when available and preserve primitive fallbacks. Item display scale is 3.75 versus 1.25 previously, and fall-speed ranges are about 40% higher. Cadence and targets were rebalanced for the larger art. Source checks, scoped lint and Next production build passed. A deterministic 390 px browser run completed all three rounds with all seven assets loaded and zero exceptions. Browser checks covered 320/390/1440 px game layouts, menu layouts, keyboard scoring, pause/resume, loss/retry and blocked-image primitive fallback with zero relevant browser/HTTP errors. Evidence: `C:/dev/amma/evidence/project-seed-redesign-20260930`.
**Release result:** PR #284 passed GitHub web CI, Vercel, and Preview Comments on exact head `7891f976ed12d7e3ee3f9a858ae6ff561a1e0f1a`, then merged as `7fbe24f0c4eea15958adce4e57a5ccb9bfa228b8`. Vercel production deployment `dpl_6r314PU7JjzYcU9HSAYG8nVPBXVb` completed. The live game and all new sprite URLs return 200. Production browser checks passed at 320/390/1440 px with zero relevant browser/HTTP errors; a full 390 px production playthrough completed all three rounds, loaded all seven game assets, and recorded zero exceptions. The menu and game remain noindex and visibly pending Project Seed approval. No official client launch, QR distribution, reward, owner portal, guest intake, customer outreach, domain, billing, or access change occurred.

## [x] 77 - Add aswang hazard to Project Seed noindex concept

**State:** DONE — LIVE NOINDEX CONCEPT VERIFIED; PROJECT SEED SIGN-OFF STILL PENDING
**Authority:** Anthony reviewed the generated folklore concept and directed “execute. and merge” on 2026-09-30. This authorizes the scoped Fina Calle concept update and release; it does not claim Project Seed approval.
**Base:** `origin/main` at `28a7ed990f59b17a438d30681474d140ffd461e3`; branch `codex/project-seed-aswang-20260930`.
**Scope:** Replace the generic spill hazard in Seed Rush with the reviewed, nonhuman aswang concept art; introduce “Tabi-tabi po” once as respectful passage language; retain the existing three-round rules, menu data, stable routes and local-best behavior; verify enhanced art and primitive fallback; release through an exact-head PR and verify production.
**Boundaries:** Keep the experience visibly pending Project Seed approval and noindex. The generated aswang art is concept-only and pending client approval. Do not present “Tabi-tabi po” as a spell or as aswang-specific. No logo, person likeness, customer photo, current-price claim, QR distribution, reward, owner portal, guest intake, domain, outreach, CRM, billing or access change.
**PASS:** Asset provenance/status recorded; aswang loads at game scale; missing-asset fallback remains distinct; phrase appears once and is culturally framed; source checks, scoped lint/build, 320/390/768/1440 browser coverage, PR checks, merge and production verification pass with no relevant errors.
**STOP:** Stop if cultural framing becomes sensational or supernatural instruction, the asset reads as gore/real-person imagery, the fallback is unclear, exact-head checks fail, or release would imply Project Seed sign-off.
**Local verification:** Source/route assertions, scoped ESLint and browser-test syntax pass. A constrained local webpack production bundle compiled all 46 pages. Production-mode browser coverage passed at 320/390/768/1440 px with zero relevant page/HTTP errors, including the aswang asset, keyboard scoring, pause/resume, exit, loss/retry and a same-size missing-asset fallback run. The standard local Next 16.2.11 type gate remains blocked by the pre-existing named `BodegaBillingContent` export in `owner/bodega/billing/page.tsx`; this task does not alter that billing surface, so exact-head hosted checks remain the release authority.
**Release result:** PR #282 passed GitHub web CI, Vercel and Preview Comments on exact head `abca5a2e18f437751bae35c07a4b8b97ad23ff63`, then merged as `56ea72d8a476ec5d475e31fd1967fa8d21f5ca93`. Vercel production deployment `6758944771` completed successfully. Live HTTP checks confirm the game and menu return 200, the stable menu route returns 307 to the demo, the 21,886-byte WebP returns 200, and noindex/pending-approval language remains. A fresh production browser run passed at 320/390/768/1440 px with enhanced aswang art, visually distinct blocked-image fallback, keyboard scoring, pause/resume, exit and loss/retry, with zero relevant browser or HTTP errors.

## [x] 76 - Merge Project Seed noindex concept preview

**State:** DONE — LIVE NOINDEX DEMO VERIFIED; OFFICIAL CLIENT LAUNCH PENDING
**Authority:** Anthony directly requested “merge” on 2026-09-30 after reviewing the local menu/game preview. This authorizes the scoped main-branch release of the visibly pending-approval, noindex prospect demo; it does not claim Project Seed's own approval.
**Scope:** Reverify commit `c7b0d06`, push its isolated branch, obtain exact-head checks on a PR, merge only the Project Seed concept routes/data/game and task records, and verify production URLs.
**Boundaries:** Keep pending-client-approval labeling and noindex. No Project Seed logo/photos, unconfirmed prices/seasonal availability, QR printing/distribution, owner portal, guest intake, reward, domain, customer contact, CRM, billing or access change. Do not call this the restaurant's official menu.
**PASS:** Scoped self-test/lint/build, PR checks and preview, exact-head merge, production deployment and route/browser smoke with zero relevant errors.
**STOP:** Stop if scope expands, exact-head checks fail, production differs from the reviewed concept, or publication would imply client sign-off.
**Local verification:** Project Seed source/route self-test, scoped ESLint and Next production build/TypeScript pass on 2026-09-30. Prior full browser pass on the same application commit covered 320/390/768/1440 px, keyboard scoring, pause/resume, exit and loss/retry. No application code changed in this release pass.
**Release result:** PR #280 merged as `d3413e1e7aefb5e838013fabab1541f0fb4e3fa9` after exact-head GitHub web and Vercel checks passed. Vercel production deployment `dpl_Bmh4RF4X5F7N9cRLyBk2nfjF2jp2` is Ready at that SHA. `https://finacalleos.com/demo/project-seed` and `/play/project-seed` return 200 with noindex and pending-approval language; `/project-seed/menu` redirects to the menu. Production browser checks pass at 320/390/768/1440 px, including keyboard interaction, pause/resume, exit and loss/retry, with zero relevant page/runtime errors. Protected PR preview could not be inspected behind SSO; the same application code was browser-tested locally and on production. Client approval, official menu/prices, art, QR and owner portal remain outside this release.

## [x] 75 - Project Seed menu and Seed Rush review preview

**State:** BUILT LOCALLY AND RELEASED AS LABELED DEMO BY QUEUE 76; OFFICIAL CLIENT SIGN-OFF PENDING
**Authority:** Anthony requested execution of the September 29 Project Seed plan.
**Base:** `origin/main` at `51b0d61`; isolated branch `codex/project-seed-menu-game-20260929`.
**Scope:** Implement a source-backed, responsive provisional menu and a playable three-round Seed Rush using the shared tap-to-catch Café Rush engine. Connect exact drink anchors, official ordering, retry/pause and local best. Keep the menu independent of the game.
**Boundaries:** No Project Seed logo or photos without rights confirmation; no invented prices, seasonal stock, reward, guest intake, owner portal, domain acquisition, customer contact, production deployment or published QR. Brand treatment and assets remain pending written client approval under the game protocol.
**PASS:** Exact official item inventory, unknown-price honesty, noindex review routes, game/menu interaction, phone/desktop, keyboard/reduced motion, targeted lint/build, and local browser checks pass.
**STOP:** Stop before push, PR, merge and publication pending current menu details and client asset/brand approval.
**Result:** Built 25 source-backed drink records, a noindex responsive menu concept, stable local redirect, official pre-order/visit links, and a three-round reward-free Seed Rush on the shared tap engine. No business imagery or logo was copied. Source/route checks, scoped ESLint, TypeScript/production build, and 320/390/768/1440 px browser checks passed. Browser verified menu counts/anchors, no overflow, game boot, keyboard scoring, pause/resume, exit, loss/retry, and zero application errors. Local preview remains unpublished; no live QR exists yet.

## [ ] 75 - Seasonal restaurant skins system

**State:** QUEUED — NOT STARTED
**Authority:** Anthony requested on 2026-09-29: “save this in the file so is not to be lost but put in the que.”
**Priority:** Planned backlog. Preserve the work for later; this entry does not start implementation or displace active work.
**Owner:** System lead role; individual assignment pending.
**Scope:** Reusable seasonal skins for restaurant menus and compatible existing games, with four included catalog themes proposed for Basic, automatic date scheduling, a permanent branded fallback, and a simple owner experience. The full specification contains 13 work orders, FC-SEAS-00 through FC-SEAS-12, the 25-theme catalog, implementation contracts and acceptance criteria.
**Saved specification:** [Engineering work orders](WORK_ORDERS/SEASONAL_SKINS/Fina_Calle_Seasonal_Engineering_Work_Orders.md).
**Importable register:** [All 13 work orders as CSV](WORK_ORDERS/SEASONAL_SKINS/Fina_Calle_Seasonal_Work_Order_Register.csv). Import has not been performed; no tickets or people have been assigned.
**First step when picked up:** FC-SEAS-00, a read-only integration and approved-baseline audit. Reconcile the current status of owner-portal and self-service work (entries 73–74), the central app and the separate Colattao application before choosing an implementation base. Follow the dependency gates in the specification.
**User-friendly release gates:** Choose → preview and dates → confirm; at least 4 of 5 representative owners complete setup within 3 minutes without help; pause within 2 interactions; mobile, keyboard, readable contrast and reduced-motion support.
**Boundaries:** Documentation and queue registration only. No seasonal feature implementation, production change, migration, billing or contract change, access grant, customer communication or release is authorized by this queue entry. Existing commercial terms remain unchanged. Four included themes and allowance rules are proposals requiring product review before release.
**Completion criteria for the future project:** Deliver the work orders in dependency order and pass the integrated release matrix and explicit release approval gate. Do not mark this project complete merely because these files are saved.
**Next action:** Assign FC-SEAS-00 when the team chooses to start this backlog item.

## [x] 74 - Begin Fina Calle self-service foundation

**State:** PHASE 0 COMPLETE LOCALLY — READY FOR REVIEW; PHASE 1 NOT STARTED
**Authority:** Anthony requested execution of the approved self-service roadmap on 2026-09-29.
**Base:** `origin/main` at `b7317440de2edfca85cad12eda80b7b09a766257`; isolated branch `codex/self-service-foundation`.
**Scope:** Execute Phase 0 first: revalidate authoritative Bodega and Colattao guest-menu destinations, make Fina Calle menu and QR links resolve to approved current content, correct misleading sample/price behavior, and add regression coverage. Preserve existing paths so printed QR codes remain useful. Prepare the next access/configuration phase only after this gate passes.
**Boundaries:** No new subscription, charge, repricing, owner access, credential, customer communication, production database write, push, PR, merge or deployment. Preserve Bodega $199/October 26 and Colattao $149/October 20 terms.
**PASS:** All current owner/plan/menu/QR entry points resolve to the approved guest menu; unknown prices render as ask-staff behavior rather than free; focused menu/owner tests, lint, TypeScript/build and local browser verification pass; rollback is the isolated branch.
**STOP:** Stop before push, PR, merge or production deployment unless Anthony gives separate release authorization. Stop menu-data migration if an authoritative source cannot be verified.

**Result:** Centralized stable guest-menu paths and QR destinations for Bodega, Colattao and Las Palmas. Colattao's stable Fina Calle URL now redirects to its verified current café menu; owner and plan links use that stable URL. Removed the production sample label/watermark path, added honest ask-staff rendering for unknown prices, and added keyboard skip/focus treatment to the shared menu. The focused menu suite passes 49/49 checks, owner suites pass, targeted ESLint and the production build pass, exact generated QR payloads match the two approved stable URLs, and local browser verification reaches the live Colattao menu. No production data, billing, access, customer communication or deployment was changed.

## [x] 73 - Simplify Bodega and Colattao owner portals

**State:** DONE LOCALLY, READY FOR REVIEW
**Authority:** Anthony approved the visual plan and requested execution on 2026-09-29.
**Base:** `origin/main` at `8e8576b`; branch `codex/owner-portals-open-20260929` in the existing clean managed worktree.
**Scope:** Implement the selected open Bodega owner-desk concept and the revised warm espresso-brown Colattao owner-portal concept. Put the public live-menu action before sign-in, reduce decorative containers and repeated copy, preserve actual client marks, and keep Colattao menu changes request-based. Create a static, clearly labeled sample-data owner preview only if it can remain isolated from real account data and mutations.
**Boundaries:** Preserve all authentication, authorization, billing, Stripe, Zelle, Square, request, menu-data and audit behavior. No credential, access, database, customer contact, push, PR, merge, deployment or production change.
**PASS:** Bodega and Colattao signed-out entries visibly prioritize their existing public menus; authenticated/sample states use the approved hierarchy and brand palettes; preview actions cannot save or reveal private data; desktop/mobile, keyboard focus, reduced motion, scoped lint, TypeScript, production build and same-viewport visual comparison pass.
**STOP:** Stop at a verified local branch and local preview. Anthony separately approves push, PR, merge and production deployment.
**Result:** Bodega now opens as a minimal ivory, black and pine owner desk with its live menu first and 5 plain owner-tool rows. Colattao now uses the warm espresso-brown menu palette, cream/champagne typography, a public-menu link before sign-in, a simpler split sign-in screen and a request-first authenticated dashboard. Existing request, auth, Stripe, Zelle, Square, menu and audit behavior remains intact. Desktop/mobile browser checks, visible keyboard focus, zero horizontal overflow, clean console, request preview, scoped ESLint, TypeScript, 4 owner/payment self-test suites, `git diff --check`, production build and combined source/implementation design comparison pass. The temporary sample route and comparison assets were removed. No push, PR, merge, deployment, production write or customer contact was performed.

## [ ] 72 - Add Bodega beside Colattao on the Fina Calle homepage

**State:** DONE LOCALLY, READY FOR REVIEW
**Authority:** Anthony requested the homepage update directly on 2026-09-28.
**Base:** `origin/main` at `02af585`; isolated branch `codex/landing-bodega-clients-20260928`.
**Scope:** Public homepage only. Present Bodega Cafe beside Colattao as current client work, revise the section language for multiple clients, and remove visible hyphen and dash punctuation from homepage copy and metadata. Preserve technical hyphens required by URLs, route names, CSS, HTML attributes and code syntax.
**Design:** Keep the current Ink, Graphite, Gold and Paper comic editorial identity, Barlow Condensed display type, Geist body type, original crest motion, and open section hierarchy. The client section becomes a paired proof layout using existing approved repository assets and verified live destinations.
**Boundaries:** No owner portal, menu, game, billing, database, access, secret, customer message, deployment, merge or production change.
**PASS:** Bodega and Colattao appear together at desktop and stack cleanly on mobile; links reach their live menus; no visible homepage wording contains a hyphen or dash; keyboard focus, reduced motion and existing landing motion remain intact; targeted ESLint, production build and browser comparison pass.
**STOP:** Stop before push, PR, merge, deployment or production access without a separate explicit instruction.
**Result:** The Work section now presents Colattao and Bodega Cafe in a balanced two column desktop layout and a clean mobile stack, using existing approved repository artwork and verified live menu destinations. Homepage metadata, hero and footer use punctuation free `Family owned` and `Hands on` language. Browser checks at 1440 and 390 widths confirm both clients, loaded images, visible keyboard focus, zero horizontal overflow, zero visible hyphen or dash matches and zero console errors. Targeted ESLint and the complete Next production build pass. No push, PR, merge or deployment was performed.

## [x] 71 - Square onboarding execution and Bodega connection readiness

Authority: Anthony asked to execute the Square onboarding plan and advance as far as possible on 2026-09-27. Work in isolated branch `codex/square-onboarding-20260927` from production `origin/main` 5a5866e.
Scope: close the cross-domain OAuth callback gap, make Bodega's selected Square location explicit before menu mapping, document account and credential custody without storing secrets, verify the read-only connector and current deployment status, and prepare the exact owner connection steps. Keep the public menu and muffin rewards unchanged.
Acceptance: scoped tests/build, no plaintext credentials in source control, no invented Square account or Bodega owner identity, and a clear record of completed versus human-only steps.
Result: OAuth now starts on its registered callback host, explicitly sends the redirect URI, and checks the callback origin. Bodega must choose an active Square location before the first private import; manual sync also requires a selection. Added owner location controls, reconnect path, company onboarding/custody and Bodega connection records, an unsent invitation draft, and unique temporary-password guidance with a 12-character owner reset minimum. Production read-only check still shows zero Bodega tenant/owner and zero Square connections/catalog. Square signup is open but password, terms and MFA remain Anthony's steps. Square connector, owner manifest and PGlite lifecycle tests, scoped ESLint, TypeScript and final production build pass. No production app credentials, restaurant authorization or public-menu publication was performed.

## [x] 70 - Bodega launch notes, seven-day reward controls and Square-ready owner insights

**State:** IMPLEMENTED AND VERIFIED - REVIEW PR READY
**Authority:** Anthony approved the decision-complete plan and requested implementation on 2026-09-26.
**Base:** origin/main 8518155; branch codex/bodega-launch-guest-notes-square-20260926 in the existing isolated Bodega worktree.
**Scope:** Add a Bodega-branded guest-note footer with Fina Calle-only delivery until a Bodega recipient is configured; prepare an inactive five-per-day, seven-local-day reward window and official rules; create deterministic joint Instagram carousel/Story exports; add a disconnected, read-only Square catalog/owner-insights foundation for later credentials. Preserve current menu/game routes and no-save gameplay.
**Boundaries:** No Bodega email, Square credential, database migration application, reward activation, social publishing, external send, production merge or deployment. Square may not write to Square or auto-publish menu changes. Any later token is server-only and configured outside source control.
**Verify:** Guest-note failure honesty and accessibility, reward concurrency/window regressions, Square webhook signature/idempotency/deletion behavior, protected owner insights, deterministic export dimensions/copy, scoped ESLint, reward self-tests, production build, and responsive browser comparison before a review PR.
**Result:** Added the Bodega guest-note footer with honest delivery fallback, inactive five-per-day seven-day reward window and official terms, ten exact-size Instagram assets plus caption guide, and a protected disconnected Square read model/webhook/owner view. No Bodega email or credential is committed; both migrations remain unapplied and the campaign remains off. Targeted ESLint, launch/reward self-tests, local endpoint checks, production webpack build and browser review pass. Square implementation matches the official 2026-09-16 Catalog and webhook signature contracts.

## [ ] 64 - Release Bodega public owner desk only

Authority: Anthony requested "merge owner portal I want to see it live" on 2026-09-25. Scoped push/PR/merge and normal production deployment authorized.
Scope: public read-only /owner/bodega and menu QR download only, isolated from unreleased game/reward work. Existing brand/layout preserved. No reward API, migration, activation, staff access grants, Square or domain changes. Claims visibly pending; staff workflow labeled future, no broken redemption link.
Verify: scoped lint, production build, owner regression tests, mobile/desktop review and exact-head CI before merge; verify production revision and live route after deployment.

## [ ] 50 - Bodega photo-sourced menu and authorized merge

**State:** VERIFIED - AUTHORIZED MERGE
**Authority:** Anthony: "Execute merge" after reviewing the five-photo menu transcription and implementation plan, 2026-09-25.
**Scope:** Bodega menu content, size prices, modifiers, category navigation and responsive rendering; source reconciliation and verification. Preserve game, original artwork, URLs, noindex and preview status.
**Source:** 37587.jpg classics, 37592.jpg non-coffee, 37595.jpg bites, 37590.jpg fall/partial signatures, 37598.jpg bakery. Missing prices remain null; incomplete recipes and pastry names are not invented. Older unverified candidates are retained only in the internal source record.
**Workspace:** C:/dev/amma/worktrees/bodega-photo-menu-20260925, branch codex/bodega-photo-menu-20260925 from 2b26bab.
**Verify:** Photo reconciliation, missing-size/price regression checks, scoped lint, build, mobile/desktop browser review, game/menu link smoke and exact-head PR checks before scoped merge.
**Result:** Application head 1870a8f passes scoped ESLint, production build/TypeScript, and 56 browser assertions over 320/390/768/1440 viewports. All photo price cells, espresso prices, extras, item counts, missing prices, images, noindex, anchors and overflow checked. Category clicks clear sticky navigation; keyboard skip has visible focus and reaches Classics. Play starts existing game; Back then Menu returns and removes canvas. No page errors observed. Before/after screenshots reviewed. GitHub web and Vercel preview checks green; PR257. Evidence: C:/dev/amma/evidence/bodega-photo-menu-20260925. No game code changed; full gameplay not re-certified. Final documentation head must pass PR checks before merge.

## [ ] 49 - Bodega Fall Rush replacement and scoped live release

**State:** IMPLEMENTATION COMPLETE - VERIFIED FOR AUTHORIZED MERGE
**Authority:** Anthony on 2026-09-24: create a unique fall game for Bodega, replace the current game, use Spanish latte and two selected items, and merge live.
**Scope:** Bodega game route, its menu invitation, isolated game module and task records. Preserve existing /bodega-sessions-review and /demo/bodega URLs, noindex and owner-review status; no other clients, access, billing, database or customer sends.
**Content:** Spanish Latte selected by Anthony. Canela Love and Coffee Cinnamon Muffin from existing menu-draft.ts and current public listings; owner availability remains unverified. No prices, recipes or redemption claims.
**Design:** Fall Rush café order tickets; burgundy #5b202c, ink #201d24, gold #f0c34f, parchment #fff2d8, maple #d37a45, muted sage #a8c8a0. Condensed sans display, Geist body, mono ticket details; café counter with original primitive cups/muffin and bounded falling leaves. 45-second order assembly, streaks/golden-hour bonus, pause and untimed practice. DOM controls remain playable if optional Phaser visuals fail.
**Verification:** Pure scoring/deadline/pause tests, targeted lint, production build, browser gameplay/replay and responsive review, PR checks, SHA-matched production deployment.
**Verified:** Production build/TypeScript, targeted lint and 11 focused rule tests pass (including review regressions). Hosted preview dpl_3TjwPGyyGDydT2pbtTsfD3Sbrio2 is Ready. Browser play confirmed initial sequence, 520 points/four perfect orders, Golden Hour +20 item scoring, pause/resume, keyboard input, replay reset, scenery canvas and logo load, order cooling, 45-second finish and saved device best. No app errors observed; unrelated browser-extension/Vercel-login messages excluded. Desktop viewport verified; narrow CSS breakpoints inspected in source, but the browser cannot emulate phone sizes in this session. GitHub web and Vercel checks pass for application head9695d96. PR243 is cleanly mergeable. Merge/live explicitly authorized; verify production SHA and routes after merge.
**Workspace:** Isolated cloud scratch checkout; Windows workstation paths are not available in this runtime. Existing Windows clone remains untouched.

## [ ] 48 - Simpler consulting homepage with a serious comic-book identity

**State:** IN PROGRESS - IMPLEMENTATION AND SCOPED RELEASE AUTHORIZED
**Authority:** Anthony requested a much simpler, cooler page retaining a comic-book but not silly theme, and said continue after restoring filesystem access on 2026-09-17. This iterates the same redesign under his existing explicit merge/live authorization.
**Scope:** Homepage presentation, concise copy and task documentation in isolated branch codex/consulting-comic-20260917. Preserve original logo/art, LandingMotion and supporting motion styles, visible mobile explanations, verified Live/Demo labels, consultation/support split and secondary restaurant offer starting at $199/month/location; consulting/custom work requires separate written scope.
**Plan:** Barlow Condensed 800 display with Geist body; Ink #07090b, Graphite #0d1115, Gold #c8aa72, Paper #f0ece4, Muted #b9c0c6. One bold cover composition with restrained halftone, real proof, three process steps and compact restaurant strip. Remove duplicate service explanations and decorative microcopy. No new artwork or capability claims.
**PASS:** Inspected 320/390/768/1440 layouts, keyboard/focus, reduced-motion/no-JavaScript, preserved forward/reverse morph, working links, targeted lint/build, independent review, exact-head checks and live deployment verification.
**STOP:** Unexpected base/diff, failed checks or inaccessible verification. No backend, owner/menu/game behavior, access, payment, database, customer send or held-route changes.

## [x] 47 - Consulting-first Fina Calle redesign and approved release

**State:** DONE - MERGED AND VERIFIED LIVE
**Authority:** Anthony requested the consulting-first redesign and on 2026-09-16 instructed: "Do not wait execute the changes and merge I want to see the changes live". Use refreshed origin/main 30fe59e; historical release statuses below are stale, not outstanding implementation orders. GitHub confirms PR235 merged at 30fe59e and PR234 at 306fcf4; no claim is made about their unverified business activation states.
**Scope:** Isolated codex/consulting-first-20260916 worktree. Public homepage, consultation/contact intake and consistent restaurant offer copy; task evidence and handoffs. Preserve original logo, black/gold identity and LandingMotion, separate support, and label verified live work versus demos. Restaurant offer starts at $199/month/location; consulting/custom work requires separate written scope.
**Boundaries:** No owner/auth/menu/game behavior, database, payments, access, secrets, external customer messages or invented claims. Approved push/PR/merge/deployment only for this reviewed redesign.
**PASS:** Responsive 320/390/768/1440 layouts, keyboard/focus, reduced-motion/static paths, preserved crest-to-proof effect, links and intercepted form failures; targeted lint, production build, independent review, exact-head CI and live revision verification.
**STOP:** Stop before merging on failed checks, unrelated diff, changed approval scope, or unresolved release-state divergence.
**Result:** PR236 merged at b82c908 under exact reviewed head02baabb. Final production build/TypeScript, targeted lint, independent review and234 production-browser checks pass. GitHub preview CI35144646923 and production CI35145216750 pass. Vercel production dpl_8TsUrGchLUyiYfumz5o8eEJSaJ7J is Ready, SHA-matched and aliases finacalleos.com. Live homepage/contact/consultation/restaurant routes200; held owner-preview/Las Palmas owner/menu404; Colattao owner200. Seventeen live read-only browser checks pass:390/1440 consulting hero/no overflow, original crest and forward/reverse morph, support route, consultation fields and zero uncaught errors. No backend/access/payment operation or real inquiry sent. Evidence: C:/Dev/amma/evidence/consulting-first-20260916/REVIEW.md.

## [x] 46 - Gran Patron Princess Anne menu and game

**State:** DONE - VERIFIED REVIEW PREVIEW; PRODUCTION MERGE HELD
**Authority:** Anthony selected granpatronvb.com/food-menu, approved the researched Las Palmas-based plan, and said Execute on 2026-09-16. This scoped directive takes priority over historical queue37, whose implementation is already in production base306fcf4.
**Scope:** Verified complete source menu, original brand assets, premium menu and shared five-shot game with two Gran Patron characters; isolated branch codex/gran-patron-menu-game.
**Plan:** GRAN_PATRON_BUILD_SPEC_20260916.md. Implemented; review and screenshots in GRAN_PATRON_REVIEW_20260916.md.
**Result:** PR235 open; application head3799afa.135 self-tests and61 production-browser checks pass, along with scoped lint, final production build/TypeScript, GitHub web CI and Ready Vercel preview dpl_nZjLGhddS7wCmStaNfYP5sTTUT3M. Hosted visual access hits existing Vercel SSO; local production preview at localhost:3159 is verified. No production merge.
**PASS:** Source reconciliation, both characters and input modes, responsive menu/search/game, Las Palmas regression, lint/build and review evidence.
**STOP:** Production merge requires Anthony's separate approval. No database, owner access, held routes, payments, customer sends or unrelated client changes.


## [ ] 37 - Premium owner portal, payment safeguards and standard owner kit

**State:** IN PROGRESS - SCOPED OWNER RELEASE AUTHORIZED
**Authority:** Anthony requests live owner changes for Colattao, Las Palmas and A.J. Gator's plus standard manual and printed owner QR/protocol. This current directive takes priority over inherited completed-release wording below; do not touch Colattao guest experience.
**Scope:** Premium shared owner presentation, honest setup-pending front doors for unprovisioned known clients, existing Stripe payment/enrollment safety, generic guide, manual and Colattao owner-sign-in print. Preserve tenant auth and connected-menu flags; Colattao menu remains request-based.
**PASS:** Reviewed scoped diff; meaningful payment readiness/idempotency/retry tests; owner tests/lint/build; inspected320/390/1440 states; deterministic final PDF QR decode; green exact-head CI and correct production deployment; live public owner/guide and unchanged Las Palmas ordering checks.
**STOP:** No access grants, credentials, database migrations, plan/config mutations, payment-method entry, charges/enrollment, client send, print order, held /m or /owner-preview publication, or Colattao guest changes. Account setup and physical print proof remain separate gates. Do not claim authenticated live payment success from public route checks or synthetic tests.
**Base:** origin/main a08c51a3ad8629a4e900a010dc61a33c7a363ed0; worktree C:/Dev/amma/worktrees/owner-standard-premium-20260914.

## [x] 36 - Las Palmas existing online-ordering link

**State:** VERIFIED LOCAL - SCOPED RELEASE HANDED TO LEAD AGENT
**Authority:** Anthony requested incorporating Las Palmas's existing order-online feature into its live page on 2026-09-14. This lane contains only the ordering invitation and verification; the lead agent owns release.
**Scope:** One brass Western pickup CTA at the permanent /demo/las-palmas QR, linking to the official-site-listed MenuChow storefront. Preserve menu data, game, footer, backend and other clients.
**Evidence:** https://www.laspalmas2mexicanvb.com/ links https://orders.menuchow.com/ordering/laspalmas2. Browser pickup-location screen verifies 1009 Lynnhaven Mall Loop, Virginia Beach, VA 23452. Provider determines opening hours, availability and checkout.
**PASS:** Inspected matching before/after mobile captures, 320/390/1440 overflow/focus/sticky checks, actual external navigation, targeted lint and production build. No order, cart, sign-in or feedback submission.
**Result:** One scoped page/CSS change; production build/TypeScript and targeted ESLint pass. All 39 dishes retained, no horizontal overflow at 320/390/1440, dark keyboard focus visible, Enter opens the verified MenuChow location in a new tab, game remains top 0px through footer. Evidence: C:/Dev/amma/evidence/las-palmas-order-online-20260914. Local server: http://127.0.0.1:3142/demo/las-palmas. No release performed by implementation agent.

## [ ] 32 - Cantina Jumbotron scoreboard and approved release

**State:** IN PROGRESS - IMPLEMENTATION / RELEASE AUTHORIZED
**Authority:** Anthony: change it and make it live (2026-09-13). Deliberate Las Palmas host presentation upgrade supersedes the fixed-scoreboard restriction only for this approved scope; other skins/default shell stay unchanged.
**Scope:** Dimensional cartoon scoreboard, unambiguous goals/shot counters, five outcome markers, non-flashing celebrations, uncluttered controls/instructions. Copied match presentation callback only; scoring/input/physics/assets/39 dishes/QR/account/backend/dependencies frozen.
**PASS:** Targeted state/isolation tests, lint/build, inspected mobile and fallback screenshots, live real shots/replay, unchanged legacy game and protected routes, exact-head green CI + Ready production revision/alias.
**STOP:** Unexpected source/head/deployment, failing safety gate, unrelated brand/data/access change. No bypass, secrets, billing, real feedback, client send or printing. Prior production48f8648 is rollback reference.

## [x] 31 - Release approved Las Palmas game hub at permanent QR

**State:** DONE - MERGED AND VERIFIED LIVE
**Result:** PR231 merged as48f86486474384873f752df69d09f0bf6c725cc9; Vercel dpl_DVvDBboEDhUVMfMeZfESGb4qCUrE READY and owns finacalleos.com. Production CI34778738770 passed. Exact QR200/zero redirects,39 dishes, persistent invitation/footer, dedicated lobby and real shots with both characters verified live; mobile screenshots inspected. Held Las Palmas owner/menu/pilot and owner-preview remain404. No runtime errors returned in the brief post-release query. No data/access/billing/print change. Documentation closeout remains local only.
**Authority:** Anthony replied `yes` on2026-09-13 to the explicit request to run release checks and make queue30 live at the existing QR. This authorizes scoped commit/push/PR/merge and the established Vercel automatic deployment; it supersedes queue30's local-only publication stop for this implementation only.
**Scope/base:** Release reviewed application commit `da74082`, plus prior Western documentation closeout and these release records, from `codex/las-palmas-game-hub-20260913`. Remote main reverified `d381e0912038145cc91aa2ceeb31e305cdaf4ba9`; worktree clean. Shared engine/rules/legacy route, all39 menu items, owner/account/billing/backend/dependencies unchanged.
**PASS:** Scoped diff and local evidence reviewed; targeted tests/lint refreshed; exact-head PR CI/Vercel checks green; expected-head squash merge; production Ready deployment ownsfinacalleos.com at merge SHA; live exact QR/no redirects, persistent invitation/footer, dedicated lobby, both real characters and representative held-route checks verified.
**STOP:** Unexpected diff/base/head, failed required check, unsafe fallback or deployment mismatch. No secrets, access, account/menu activation, database/migration, billing/charges, real feedback, client send or QR/print changes. Never bypass branch protection.
**Rollback:** Preserve last verified production deployment `dpl_BWK7inXv8eCxKYwfgogBaRLQ7eCZ` (d381e09); report a release fault and use only the scoped prior presentation revision if rollback is needed. Never weaken data or access gates.

## [x] 30 - Las Palmas persistent game invitation and dedicated character lobby

**State:** DONE - VERIFIED LOCAL PREVIEW; SUBSEQUENTLY RELEASED UNDER ITEM31
**Authority:** Anthony requested research, strategy, plan, then implementation of a persistent top game invitation, Colattao-style Fina Calle footer, and a clean separate character-selection game landing on 2026-09-13.
**Base:** Existing clean Western worktree, new branch `codex/las-palmas-game-hub-20260913` from `2a3ec8a` (documentation closeout atop production `d381e09`). Preserve prior closeout and unrelated canonical edits.
**Plan:** See `OPERATIONS/LAS_PALMAS_GAME_HUB_20260913.md`. Reuse the two existing playable mascots and frozen Phaser engine; no new dependency, generated branding, or backend.
**PASS:** Same permanent QR and 39 dishes; persistent game/menu navigation without obscured focus; linked original Fina Calle emblem; separate fast lobby with both real character selections; existing levels/input/fallback/replay work; targeted tests/lint, production build, mobile/desktop screenshots and legacy game smoke pass.
**STOP:** Local preview only. No push/PR/merge/production, database, billing, access, menu activation, real form send, asset regeneration or QR reprint. Stop for conflicting source state or failed safety gates.
**Result:** Persistent game ticket, direct original Fina Calle emblem/footer, and /play/las-palmas two-character lobby implemented. Final production build/TypeScript, scoped lint,114 targeted checks and36 dedicated browser assertions pass.320/390/1440 screenshots inspected; all six character/difficulty combinations, real tap/swipe, five-shot result/replay, keyboard selection/return, loading failure/retry and missing-art fallback verified. Legacy compatibility cases verified across runs, with the missing390px Pro case passing isolated real-shot/no-error/no-overflow checks; consolidated harness connection failures remain recorded, not relabeled. No shared engine, menu data, dependencies or private/account routes changed.
**Next:** Released under item31. Live menu https://finacalleos.com/demo/las-palmas and game https://finacalleos.com/play/las-palmas. Local review server retained; no further release approval required for this completed scope.

## [x] 29 - Las Palmas Western landing at permanent QR

**State:** DONE - MERGED AND LIVE; RESTAURANT MENU APPROVAL STILL HELD
**Authority:** Anthony selected first Western design with palms and second accordion, requested preserving menu items and public-source checking, and explicitly requested publishing at the current QR on 2026-09-13.
**Scope:** Only Las Palmas presentation, static preview price qualifiers, tests and release evidence. Preserve all 39 dishes, original logo/food, exact `/demo/las-palmas` route, game, approval notices and connected-menu behavior. On-page menu CTA, separate full PDF, native readable dropdowns, safe general menu (no fixed Table 1 link), clear Fina Calle feedback recipient.
**PASS:** 320/390px and desktop screenshots inspected against selected visual;39 dishes and protected routes verified; menu/category/keyboard interactions and feedback states checked without live submissions; targeted ESLint/tests, production build and diff checks pass; exact PR head green before approved release; live QR response and rendering verified after.
**STOP:** Any failing gate, unexpected diff or source conflict. No access, owner/service activation, billing, migration, printing, send, unsupported restaurant approval or unrelated production work.
**Result:** PR #230 squash-merged under head lock8d133569dc9995ed124886faddbbc887c974344f, yielding application revisiond381e0912038145cc91aa2ceeb31e305cdaf4ba9. Local build/TypeScript, targeted ESLint,149 checks,320/390/1440 visual QA and intercepted feedback states passed. GitHub preview and production CI passed. Production deploymentdpl_BWK7inXv8eCxKYwfgogBaRLQ7eCZ is Ready and ownsfinacalleos.com at that revision. Exact QR returns200 with zero redirects,39 dishes, new visual/font/canonical; live dropdown/photo and keyboard checked, no page overflow or browser errors. Game and Colattao owner200; Las Palmas owner, held/m, owner-preview and local pilot404. No access/billing/database/activation or real customer submission. No QR artwork changed or reprint needed for this URL-preserving release.
**Next:** Anthony/restaurant confirmation of the current menu/location and later separately approved onboarding remain outside this presentation release. Post-release closeout is a local documentation-only commit; separate unmerged print/archive work remains in las-palmas-table-tent-20260912.

## [x] 26 - Add owner account information and automatic-payment presentation, then release

**State:** DONE - CODE MERGED AND PRODUCTION VERIFIED; CLIENT ACTIVATION HELD
**Authority:** Anthony explicitly requested merge after the Las Palmas portal includes account information and the automatic-payment option used for Colattao. This authorizes the scoped item 25 implementation plus this follow-up to be committed, pushed, reviewed and merged with the existing automatic production deployment, after verification. It does not authorize client provisioning or payment enrollment.
**Base:** Continue `codex/las-palmas-pilot-20260911`; fetched `origin/main` remains `2afaf67`. Preserve canonical unrelated edits.
**Plan:** Reuse shared Colattao billing and account schema, expose only tenant-authorized account/contact/address fields, clarify optional automatic-payment enrollment and management, and expand the local sample preview with pending account/billing information. Do not copy Colattao identity, prices or schedules to Las Palmas. Then test, inspect mobile UI, require green exact-head CI/Vercel checks, merge and verify the live revision/routes.
**PASS:** Account fields stay behind existing authorization/reset gates; unknown fields are visibly pending/unavailable; automatic-payment controls reuse existing server-side tenant mapping and stay inert in previews; menu/game regressions, scoped lint, production build, screenshots and release checks pass. KPI: one approved deliverable passes its verification gate; Delivery Owner; initial implementation/review time-box 90 minutes, release checks may extend it.
**STOP:** No secrets, access grants, client database writes, migrations, payment-method entry, Checkout completion, subscription activation, charges, customer contact, printing or unrelated release. Las Palmas location, approved menu, account recipient and commercial terms remain unconfirmed; production menu connection stays off. Stop on unexpected diff/head/base, failed required checks, access/billing leak or deployment mismatch.

**Result:** PR #228 merged under exact-head lock on `c95e46f`; application revision `6a01a4b082fe3ca5b13b542c6f3cea2d23ad6c95` exactly matches the reviewed tree. Tenant-authorized account/contact/address display and optional Stripe automatic-payment presentation are shared; payment actions/webhook/data/config remain unchanged. Colattao keeps Request for its separately hosted menu. All 77 targeted checks, owner suites, lint, local production build, six refreshed mobile game cases and account/payment screenshots pass. GitHub CI, Vercel preview and production CI pass. Hosted preview visual access was SSO-blocked, not certified. Production deployment `dpl_3hhpgXd1a5VNPhY6CcHrTRVyfPbX` is Ready and owns finacalleos.com at the merge revision. Live 320/390 game captures and Colattao sign-in inspected; real shot advances, no browser errors/overflow; private owner account data/actions absent before sign-in. Root/demo/Colattao owner/menu 200; local-only pilot and held owner-preview 404; Las Palmas owner remains 404/unprovisioned. No runtime errors returned in the brief post-merge observation window. No client provisioning, menu activation, billing enrollment or charge occurred. Only documentation closeout follows this verified code release.

## [x] 25 - Prepare Las Palmas pilot, self-service menu and Mexico-themed ball

**State:** DONE - LOCAL IMPLEMENTATION; PILOT/ACCOUNT ACTIVATION HELD
**Authority:** Anthony requested a Las Palmas pilot, owner portal, clearer self-service menu benefits, a better/lower-cost menu-update workflow, and a Mexican soccer ball in the game on 2026-09-11.
**Base:** `codex/las-palmas-pilot-20260911`, clean sibling worktree from `origin/main` `2afaf676b7a3e4ae5e2d5d577127fba8fc745492`. Canonical dirty edits and previous preview are preserved.
**Plan:** (1) Prepare one reversible, measurable pilot and truthful benefit copy; compare existing portal plus stable direct QR with current alternatives. (2) Reuse authorized owner write rails, add clear direct-edit controls, and prepare the correct Las Palmas tenant/menu connection without granting access or activating public-source prices. (3) Add an original Mexico green/white/red ball presentation, preserving gameplay and other skins.
**PASS:** Targeted validation/auth/adapter tests, draft-only onboarding checks, 320px/390px UI and game screenshots, fallback/input regression, scoped lint and final production build. Record what is built versus what is live and client-approved.
**STOP:** Venue, confirmed menu, owner identity/access and pilot commercial terms remain unverified until supplied. No secrets, access grants, database changes/migrations, customer contact, QR printing/publication, purchase, API activation, push, PR, merge or deployment. Prior release authorization covered items 22/23 only. Do not publish held `/m` or `/owner-preview` surfaces.

**Result:** Prepared the 14-day pilot, approval-only intake/checks and truthful self-service benefit copy. Added direct existing-item review/save controls on existing authenticated audited rails, default-off Las Palmas menu connection with unavailable-on-error behavior, and a local-only sample workspace. Original green/white/red ball replaces only the Las Palmas primitive ball; gameplay and other skins are unchanged. All 64 new checks, owner-app/request suites, scoped lint, TypeScript and Webpack production build pass; six keeper/mobile cases, real normal/fallback shots and inspected 320/390 editor proofs pass. No live account or authenticated database write was tested or created. Default Turbopack local build hit the shared dependency junction root restriction; normal release CI remains required. No dependencies/configuration, database, held `/m` route, `/owner-preview`, access or production were changed. Local review: `http://127.0.0.1:3131/pilot/las-palmas`. Implementation is uncommitted on the isolated branch; launch awaits the explicit gates above.

## [x] 24 - Release the approved Las Palmas game and workflow improvements

**State:** DONE - MERGED AND PRODUCTION VERIFIED
**Authority:** Anthony explicitly directed on 2026-09-11: `great merge all of the changes including the game`. This authorizes committing, pushing, opening a PR, merging and the existing automatic Vercel production deployment for completed items 22 and 23; it supersedes their local-only release stops for this exact scope.
**Branch/base:** `codex/las-palmas-goal-keeper-20260910`; fetched `origin/main` still equals `26dd0426c438189efbd8bf8f76629d32031b9d79`.
**Scope:** The reviewed Las Palmas presentation/keeper changes, workflow scripts and shared routing/licensing documentation, plus release records. Preserve unrelated canonical-checkout edits. No API activation, spending, credentials, access, database, billing, route migration or additional feature work.
**PASS:** Full scoped diff reviewed; local targeted checks and mobile smoke pass; exact PR head has passing CI/Vercel checks; merge under an expected-head lock; resulting main revision reaches a Ready production deployment with `finacalleos.com`; live game and representative protected-route checks pass.
**STOP:** Stop on unexpected base/head/diff, check failure, deployment mismatch or protected-surface regression. Do not bypass branch protections or auto-remediate unrelated failures.

**Result:** PR #226 merged with exact-head protection; application release revision `1e4d78d982928d49225b7e27494c25b08f75a990`. Eighteen workflow unit/guard cases, six fresh local mobile checks, scoped ESLint, GitHub CI and Vercel preview passed. Production deployment `dpl_JCDWm54TwcpMfBkgzXukJkNoeqZ7` reached Ready and owns `finacalleos.com`. Live 390px/320px screenshots inspected, actual top-left tap scored a goal, one canvas and no horizontal overflow/page errors. Representative routes returned expected 200/404 statuses; no game-route runtime errors returned in the short post-merge window. Game remains labeled pending client approval/demo only. No unrelated changes, API activation, spending, access or package-manager migration. Subsequent release closeout is documentation only.

## [x] 23 - Implement prudent workflow-efficiency improvements

**State:** DONE - LOCAL TOOLING; ADOPTION GATES RECORDED
**Authority:** Anthony's direct 2026-09-10 request: `do all changes that you would find prudent and benefitial`, following the skills/process cost review. This authorizes the scoped local queue addition and implementation.
**Branch:** Continue `codex/las-palmas-goal-keeper-20260910`; preserve its completed game changes and running preview.
**Scope:** Shared Codex/Claude skill-routing guidance, reusable local-only browser smoke checks, isolated npm/pnpm comparison, corrected media licensing guidance, and an evidence-based optimization record.
**PASS:** Guidance stays consistent without removing approval gates; smoke checks pass and reject remote targets; installation comparison records versions, conditions, timings and compatibility limits; no unmeasured savings claims.
**STOP:** No secrets, access changes, API calls, spending, plugin uninstall, production/CI package-manager switch, push, PR, deploy, merge or customer contact. Batch integration remains held pending credential, data and budget decisions.

**Result:** Codex/Claude share one routing policy; read-only mirror audit found 41 files and 20 identical duplicate-name groups, with no drift; four Node tests and 14 PowerShell guard cases pass. Local browser verifier passes all 3 keeper selections at 320x740 and 390x844, with screenshots inspected and no page errors/overflow. Remotion licensing and historical installation claims corrected. Install pilot recorded npm 160.46s cold / 179.23s warm, then was interrupted before a pnpm install result after responsiveness degraded; reruns now require explicit `-RunPilot`. npm remains unchanged; source package/lock hashes match. Batch integration remains held, not enabled. Commands and evidence limits are in `OPERATIONS/WORKFLOW_EFFICIENCY.md`. No production or external release performed.

## [x] 22 - Ground the Las Palmas goal and add a pink-shirt keeper

**State:** DONE - LOCAL REVIEW
**Authority:** Anthony directly requested this task on 2026-09-10, authorizing the scoped goal-layout and fictional-human-character change beyond older campaign defaults.
**Branch base:** `codex/las-palmas-goal-keeper-20260910` from `origin/main` `26dd042`.
**Scope:** Las Palmas presentation configuration; shared geometry/renderer seams only as needed to align posts, aim targets, keeper, and ball; original fictional dark-skinned keeper with short natural hair and pink shirt. Preserve scoring/AI, other skins, routes, existing brand assets, and protected app surfaces.
**PASS:** Posts and feet sit on grass; visible ball travels to the moved targets; tap/swipe, all levels, resizing and missing-asset fallback work; before/after mobile captures, targeted lint/types and production build pass.
**STOP:** No push, deploy, merge, production publication, paid generation, or external upload.

**Result:** Goal frame/keeper/aim targets share the new ground line; fiesta grass remains anchored on resize; the ball starts clear of both kickers; the original fictional dark-skinned keeper uses a pink shirt on all levels. High dives and saved-ball contact use the new character's placement. Passed all six tap targets across three levels, six swipe targets/live arrow, controlled goal/save/miss outcomes, resize during flight, 320px/390px/landscape visuals, missing-asset fallback, 120 cross-skin geometry checks, targeted ESLint, TypeScript and full production build. Built local preview: `http://127.0.0.1:3127/penalty-shootout?skin=laspalmas` (PID 13528). Final 390x844 screenshot inspected; one canvas, no runtime errors or horizontal overflow; 90 frames in 1490 ms. No production release performed.

_Claude writes; Codex executes. This is the only live queue._

Canonical repo: `C:\Dev\amma\amma-fina-calle`
App: `APP/web`
Production branch: `main` (human approval required)
Live handoff log: `OPERATIONS/HANDOFF_LOG.md`
Superseded Desktop queue: `OPERATIONS/archive/desktop-20260710/CODEX_QUEUE.md`

## Revalidation gate — archived tasks only

The archived Desktop queue contains stale clone paths, a stale migration counter, and production/send steps that require human action. Claude must revalidate each item against the current canonical branch before restoring it as an actionable task.

Required revalidation fields:

- exact canonical paths and branch base;
- proposed migration filename unused, plus applied production state verified or explicitly unknown;
- whether the task crosses a secret, access, send, deploy, or production boundary;
- targeted PASS condition and explicit stop condition.

## Claude handoff template

````markdown
## [ ] N — short imperative title

**State:** READY | IN PROGRESS | DONE | BLOCKED
**Codex effort:** LOW | MEDIUM | HIGH
**Scope:** exact files/surfaces and explicit exclusions.
**Token-saving rule:** targeted reads; changed lines/new files only; final verification only.
**Why:** concise context.
**Exact prompt to paste:**
```text
Anthony, ...
PASS = ...
```
````

No task is live until it appears below this line with a current PASS condition.

## [x] 1 - Add secure owner billing and repair mobile sign-in

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony explicitly directed Codex to own this implementation here on 2026-07-17, overriding the normal Claude-only queue-writing rule for this task.
**Branch base:** `codex/owner-billing`, created from `ops/data-center-docs` at `83a1e27`.
**Scope:** `APP/web/src/app/owner/[id]`, new server-only Stripe/billing modules, one Stripe webhook Route Handler, one unused Supabase migration after `0009`, Stripe dependency metadata, and targeted documentation. Existing menu, game, public `/m`, and production surfaces are excluded.
**Migration state:** `0010_owner_billing_subscriptions.sql` is unused locally. Applied production migration state is unknown; do not apply it.
**Boundaries:** local/test-mode code only. Do not enter secrets, apply migrations, configure bank access, deploy, merge, push, or touch production.
**Token-saving rule:** targeted reads; changed lines/new files only; final verification only.
**Why:** Owners need responsive sign-in, payment status, recurring billing enrollment, invoice recovery, and a safe hosted billing-management path.
**PASS:** Local code builds without Stripe/Supabase server secrets; owner actions re-authorize restaurant access; Checkout uses only a server-configured recurring price; Customer Portal uses only the server-side customer mapping; webhook verifies the raw-body signature and deduplicates events; billing UI exposes no Stripe identifiers; 320/390 px sign-in does not overflow; targeted lint and build pass.
**STOP:** Stop before secrets, live Stripe configuration, migration application, deployment, push, merge, or production access. Stop and report if current repo state conflicts with this scope.

## [x] 2 - Build the client ledger and owner-controlled team access

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony continued the Codex-owned implementation and requested a way to identify every client, see what each pays, and onboard future employees.
**Branch base:** `codex/owner-billing` at `ba866e8`.
**Scope:** Upgrade `/customers` and `/customers/[id]`; add `/customers/team`; extend prepared migration `0010` with recurring price facts; add unused migration `0011_client_ledger_and_team_access.sql`; update existing Supabase magic-link admin auth. Public menu, owner editing, games, bank credentials, and production are excluded.
**Migration state:** `0011_client_ledger_and_team_access.sql` is unused locally and depends on prepared `0010`. Applied production state remains unknown; apply neither migration.
**Access rule:** New team members receive internal operations access only. Only the existing Anthony owner email is prepared to manage the team. No access is granted by Codex.
**Boundaries:** local code only. Do not add a live employee, send an invite, enter secrets, apply migrations, deploy, push, merge, or touch production.
**PASS:** Client ledger identifies each business/contact and displays plan, recurring amount/interval, payment status, invoice state, and renewal date; client detail shows owner-portal access route and allowed owner emails; team roster shows active staff; only a team manager can prepare add/deactivate actions; first-time allowlisted employees can request a magic link without email enumeration; server authorization is rechecked; targeted lint, type/build, and browser checks pass.
**STOP:** Stop before any live access change, invite/send, migration application, deployment, push, merge, credential entry, or production action.

## [x] 3 - Finalize owner billing with Stripe and Zelle reconciliation

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony explicitly directed Codex to finish the owner portal, finalize the Stripe and Zelle integration, install the prescribed browser runner and useful supporting skills, and place the SOPs in Drive Documents.
**Branch base:** `codex/owner-billing` at `5d5bc33`.
**Scope:** Harden the prepared Stripe workflow; add an authenticated owner Zelle payment-reporting surface and an admin verification inbox; add one unused Supabase migration after `0011`; correct billing documentation; verify with the installed agent-browser; create one comprehensive AMMA SOP manual and import it into the Drive `Documents` folder. Public menu, games, bank credentials, automatic Zelle settlement, and production are excluded.
**Migration state:** `0012_zelle_payment_notices.sql` will be prepared locally and depends on unapplied migrations `0010` and `0011`. Applied production state remains unknown; apply none of them.
**Payment rule:** Stripe remains the authoritative recurring rail. Zelle is a manual Bank of America rail: an owner report remains `reported` until an authorized AMMA billing manager marks it `verified` or `rejected`. Mercury is not represented as Zelle-compatible.
**Boundaries:** local/test-mode code and Drive document creation only. Do not enter secrets, access bank accounts, apply migrations, change live Stripe/Zelle settings, deploy, push, merge, or touch production.
**PASS:** The owner portal securely displays server-configured Zelle instructions, records an owner report without marking the account paid, shows recent report status, and exposes billing-manager-only verification; Stripe records the invoice paid timestamp and rejects insecure production callback configuration; the billing runbook covers Stripe, Bank of America Zelle, Mercury, reconciliation, and activation; lint, type/build, security review, and browser fail-closed checks pass; the verified SOP manual is a native Google Doc inside Drive Documents.
**STOP:** Stop before secrets, bank login, live payment configuration, migration application, deployment, push, merge, or production access. Stop and report any repo conflict.

## [x] 4 - Reframe the Fina Calle public landing page

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly directed Codex on 2026-07-19 to proceed with the approved landing-page redesign and make it feel expensive, intricate, innovative, calm, secure, and edgy without becoming scary.
**Branch base:** `codex/landing-premium-20260719`, created from current `origin/main` at `422352b` in `C:\Dev\amma\worktrees\landing-premium-20260719`.
**Scope:** Public root landing page, root metadata, one bespoke social-preview asset, and this task's operations log. Preserve all owner/customer/menu, billing, authentication, database, API, game-engine, `/conquest`, and production behavior.
**Boundaries:** Local branch, verification, push, and review PR only. Do not merge, deploy, publish, enter secrets, alter access, or touch production.
**Token-saving rule:** Read and change only the root landing surface, metadata, directly used public assets, and handoff records; run targeted lint plus one final production build.
**Why:** The current homepage is visually cinematic but communicates the offer weakly. The redesign must make local-business owners understand the offer, trust the proof, and request a build while preserving the Fina Calle identity.
**PASS:** The first viewport explains Fina Calle plainly and routes to a build request and verified work; Colattao proof and live modules are represented without future-feature claims; visual language is open/editorial, premium, calm, secure, and responsive; keyboard focus and reduced motion are respected; protected routes have no diff; targeted lint and the production build pass; a review PR is open.
**STOP:** Stop before merge, Vercel deployment, Sites hosting, production publish, or any change to protected routes, data, access, billing, or secrets.

## [x] 5 - Publish the approved Fina Calle landing redesign

**State:** DONE
**Codex effort:** LOW
**Authority:** Anthony explicitly approved the live production release on 2026-07-19 with: `go for it i want to see it live`.
**Branch base:** Ready PR #163 from `codex/landing-premium-20260719` into `main`; approved head before release logging was `813bb3e` and all GitHub/Vercel checks passed.
**Scope:** Merge PR #163, wait for the corresponding Vercel production deployment, then verify `https://finacalleos.com/`, `/og.png`, canonical metadata, and representative protected routes without changing them.
**Boundaries:** No additional product code, secrets, access, data, billing, migrations, email, purchases, or unrelated deployment work. Stop at the first deployment or live-content divergence.
**PASS:** PR #163 is merged to `main`; the exact merged head reaches a Ready Vercel production deployment; the root and OG image return HTTP 200; live HTML contains the new headline, proof, CTA, canonical URL, and OG image; `/conquest`, `/owner/colattao`, `/customers`, and `/m/colattao` still return their expected reachable/auth-gated responses; production logs show no release-time error.
**STOP:** Stop and report before any remediation if mergeability changes, checks fail, Vercel does not reach Ready, the live alias points elsewhere, new homepage content is absent, or a protected route regresses.

## [x] 6 - Simplify and center the Fina Calle mobile landing page

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly requested on 2026-07-19 that the mobile site use way fewer words, centered composition, and a very simple presentation.
**Branch base:** Continue `codex/landing-release-log-20260719` from production `main` at `44cb3c1`; PR #164 remains the single unmerged review surface.
**Scope:** Mobile-only presentation and copy variants in `APP/web/src/app/page.tsx` and `APP/web/src/app/page.module.css`, plus this task's operations records. Preserve the premium desktop composition.
**Boundaries:** No merge, production publish, protected-route edits, new assets, secrets, access, data, billing, migrations, email, purchases, or unrelated code.
**PASS:** At phone width, every section is centered and reduced to a short headline, primary action, image, or terse list; supporting paragraphs, codes, facts, secondary links, and metadata are removed from the mobile flow; desktop content remains intact; accessibility, targeted lint, production build, and responsive preview checks pass.
**STOP:** Stop before production merge or if the change alters desktop hierarchy, protected routes, link destinations, or verified business claims.

## [x] 7 - Present each mobile section as a premium graphic-novel page

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly requested on 2026-07-19 that each mobile section read like a cool comic-book page while avoiding a lame or novelty-comic result.
**Branch base:** Continue `codex/landing-release-log-20260719` from verified PR #164 head `5b35e1e`; production remains `44cb3c1`.
**Scope:** Mobile-only sequential framing and layout in `APP/web/src/app/page.tsx` and `APP/web/src/app/page.module.css`, plus this task's operations records. Preserve the simplified mobile copy and premium desktop composition.
**Boundaries:** No speech bubbles, novelty comic fonts, sound-effect graphics, new claims, new assets, merge, production publish, protected-route edits, secrets, access, data, billing, migrations, email, purchases, or unrelated code.
**PASS:** The six phone sections read as an intentional 01-06 sequence with distinct splash, proof, module-grid, storyboard, control, and finale compositions; the graphic-novel character comes from gutters, crops, ink texture, and restrained page marks; mobile remains centered and concise; desktop, accessibility, links, routes, lint, build, and preview verification pass.
**STOP:** Stop before production merge or if the treatment becomes harder to scan, clips content at supported phone widths, harms focus/touch behavior, alters desktop composition, or changes protected behavior.

## [x] 8 - Deepen mobile comic texture, contrast, and shadow

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly requested on 2026-07-19: `More texture more comic more words contrast more contrast in general use shadowing please`.
**Branch base:** Continue `codex/landing-release-log-20260719` from verified PR #164 head `45beceb`; production remains `44cb3c1`.
**Scope:** Mobile-only finish work in `APP/web/src/app/page.module.css` plus this task's operations records. Preserve the short mobile copy, sequential 01-06 structure, desktop composition, and existing assets.
**Interpretation:** Increase contrast around the words rather than adding more words: deepen Ink, brighten Paper/Gold/Sapphire, layer halftone and crosshatch texture, and use crisp offset shadows and heavier panel gutters.
**Boundaries:** No new copy, speech bubbles, novelty comic fonts, sound effects, new assets, merge, production publish, protected-route edits, secrets, access, data, billing, migrations, email, purchases, or unrelated code.
**PASS:** At 390 px and 320 px, headings and labels have stronger readable separation; all six sections carry richer ink/paper texture, harder panel depth, and clearer contrast without visual menace or clutter; desktop, focus/touch behavior, routes, lint, build, and preview checks pass.
**STOP:** Stop before production merge or if texture competes with legibility, shadows clip content, small-phone layout overflows, desktop changes, or protected behavior changes.

## [x] 9 - Publish the approved mobile sequential-art refinement

**State:** DONE
**Codex effort:** LOW
**Authority:** Anthony explicitly approved the production merge on 2026-07-19 with: `merge pleae`.
**Branch base:** Ready PR #164 from `codex/landing-release-log-20260719` into `main`; approved head is `07a8d09`, and production `main` is `44cb3c1` before release logging.
**Scope:** Commit this release check-in, squash-merge only PR #164, wait for the exact resulting `main` revision to reach Vercel production, then verify the public root and representative protected routes read-only.
**Boundaries:** No new product code, visual changes, secrets, access, data, billing, migrations, email, purchases, or unrelated deployment work. Stop at the first branch, check, merge, deployment, alias, live-content, route, or runtime-log divergence.
**PASS:** PR #164 is merged to `main`; its exact squash commit reaches a Ready Vercel production deployment; the root returns HTTP 200 and contains the approved 01-06 mobile sequence and short headline; `/conquest`, `/owner/colattao`, `/customers`, and `/m/colattao` remain reachable or auth-gated as expected; production logs show no release-time error.
**STOP:** Stop and report before remediation if the approved head changes, checks fail, mergeability changes, Vercel does not reach Ready, the live alias points elsewhere, approved content is absent, or a protected route regresses.

## [x] 10 - Add fluid editorial motion and publish when verified

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony explicitly requested on 2026-07-19: `great now give me a fluid movement make it really cool an unique and merge and pushe when satisfiy before rechecking our work`.
**Branch base:** `codex/landing-motion-20260719`, created from production `main` at `d13642b`; the prior release closeout is carried forward as ops-only commit `54fc906`.
**Scope:** Add a small landing-page-only motion controller, semantic reveal hooks in `APP/web/src/app/page.tsx`, motion styling in `APP/web/src/app/page.module.css`, and this task's operations records. Preserve all copy, assets, links, routes, metadata, data, and protected behavior.
**Motion direction:** Use a Fina Calle-specific `registration lag`: Gold and Sapphire print plates briefly trail the Ink frame before aligning; pair it with diagonal headline reveals, staggered comic panels, and slow mechanical-crest inertia. Avoid bounce, generic fade-up repetition, scroll hijacking, or constant distracting motion.
**Boundaries:** No `/conquest`, owner/customer/menu, authentication, API, billing, database, game, secret, access, email, purchase, or unrelated code changes. Production merge is authorized only after local and deployed-preview verification are fully satisfactory and every required check is green.
**PASS:** Motion progressively enhances the static page, uses compositor-safe transform/opacity behavior, reveals each section and panel once, keeps focus and touch behavior intact, honors reduced motion with complete static content, causes no overflow or layout shift at 390 px, 320 px, or desktop, passes targeted lint/build and browser checks, reaches a Ready preview, merges under an exact-head lock, and passes exact-production verification.
**STOP:** Stop before merge if motion hides content without JavaScript, becomes visually noisy or disorienting, harms readability/focus/touch behavior, clips supported widths, changes protected behavior, fails a check, or the preview differs from the approved local result.

## [x] 11 - Transform landing images into scroll-linked color dust and publish

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony explicitly requested on 2026-07-19: `Ok however possible I want the pics to dissolve into that color dust and transforma to the next slide as we scroll plan. First and when done merge and push`.
**Branch base:** `codex/landing-dust-20260719`, created from production `main` at `210b83b`; prior motion-release checkout is carried as ops-only commit `45e1d5c`.
**Scope:** Extend the landing-only controller in `APP/web/src/app/LandingMotion.tsx`, add semantic dust source/target hooks in `APP/web/src/app/page.tsx`, add the Canvas surface and progressive image treatment in `APP/web/src/app/page.module.css`, and maintain this task's operations records.
**Transition direction:** Sample the real Fina Calle crest and Colattao proof image, combine their colors with Gold/Sapphire/Paper dust, and map scroll progress so each image reversibly disintegrates toward the incoming page frame before reforming when the user scrolls upward. Keep native scrolling and the existing editorial reveal system.
**Conversion-safe mechanic:** Add a scoreless six-stage progress rail that mirrors pages 01-06 and gives the final build CTA a restrained completion ring. It must remain decorative, reversible, copy-free, pointer-transparent, and removable if mobile QA shows clutter or CTA competition.
**Boundaries:** No Phaser/game runtime, scroll hijacking, new copy/assets/claims, `/conquest`, owner/customer/menu, authentication, API, billing, database, secret, access, email, purchase, or unrelated code changes. Production merge is authorized only after exact local, preview, accessibility, responsive, performance, and protected-route verification.
**PASS:** The real images visibly dissolve into sampled color dust during section transitions; reverse scrolling reconstructs them; all work is requestAnimationFrame-batched and device-capped; mobile and desktop remain legible with zero overflow; reduced-motion and no-JavaScript paths retain complete static images/content; focus/touch behavior, exact links, lint/build, immutable preview, merge lock, production aliases, protected routes, and runtime logs pass.
**STOP:** Stop before merge if the effect reads as a fade/wipe, masks important copy, drops supported mobile responsiveness, causes sustained animation offscreen, exceeds a stable frame budget, taints the Canvas, changes content or protected behavior, fails reverse/reduced/no-JS checks, or diverges at preview.

## [x] 12 - Limit color dust to the opening logo transformation

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly requested on 2026-07-20: `keep the disolving motion to only the logo design and it transforms into the next pic but ommit the desolvin for the next one lets keep the graphics only for that inisial one`.
**Branch base:** `codex/landing-single-dust-20260720`, created from production `main` at `e890a5c`.
**Scope:** Remove the later Colattao proof-image opt-in from `APP/web/src/app/page.tsx`; preserve the opening logo-to-page-02 dust transformation, static proof image, six-stage journey mechanic, all copy, layout, assets, links, and protected routes.
**Boundaries:** No particle-engine rewrite, new effect, new copy, asset change, route change, merge, or production publish. Push a review branch and preview only after local verification.
**PASS:** Exactly one dust source initializes; the logo dissolves into the page-02 transition; the Colattao proof image remains fully visible while entering and leaving its section; reverse scroll restores the logo; responsive, reduced-motion, no-JavaScript, lint, and build checks pass.
**STOP:** Stop before merge or if the proof image opacity changes with scroll, the opening transition regresses, static fallbacks fail, or any protected behavior changes.

## [x] 13 - Form the proof image from the opening logo dust

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony explicitly clarified on 2026-07-20: `the next pic to be form from the dust of the logo. meaning there is no image there and as i scrooll the next image is froming not just appearing`.
**Branch base:** Continue draft PR #167 on `codex/landing-single-dust-20260720` from verified head `52828c1`; production remains `e890a5c`.
**Scope:** Extend `APP/web/src/app/LandingMotion.tsx` to sample the Colattao proof image as the opening crest scene's target grid; add source/target semantics in `APP/web/src/app/page.tsx`; add target-opacity progressive enhancement in `APP/web/src/app/page.module.css`; maintain operations records.
**Morph direction:** Keep the proof image visually absent at the beginning of the transition. Move crest-derived Gold/Sapphire/Paper particles into the proof image's exact grid, interpolate toward sampled photo colors, then crossfade to the real image only during final assembly. Reverse scroll must deconstruct the proof and rebuild the crest.
**Boundaries:** Preserve native scrolling, one dust scene, the six-stage journey, copy, layout, assets, links, hover treatment, static reduced-motion/no-JavaScript photo, and protected routes. No later dissolve, new dependency, merge, or production publish.
**PASS:** The rendered proof image begins at opacity zero during normal motion; an active non-empty particle field travels from crest coordinates into proof-image coordinates; late-stage particles cover the target grid and carry sampled photo color; the DOM photo reaches full opacity only near completion; reverse scroll returns it to zero and restores the crest; lint, build, responsive, reduced-motion, scripts-disabled, idle-frame, and preview checks pass.
**STOP:** Stop before merge if the photo merely fades in, target pixels do not visibly assemble, the image is absent in reduced/no-JavaScript modes, the transition obscures copy or overflows mobile, reverse motion breaks, performance regresses, or the preview diverges.

## [x] 14 - Publish the approved crest-to-proof morph

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly approved on 2026-07-20: `merge and or push`.
**Branch base:** Draft PR #167 from `codex/landing-single-dust-20260720` into production `main`; approved head before release check-in is `148e868`, and production base is `e890a5c`.
**Scope:** Push this release check-in, require all checks on the resulting exact head, mark PR #167 ready, squash-merge under an exact-head lock, wait for the resulting `main` commit to reach Vercel production, and verify the public landing morph plus representative protected routes read-only.
**Boundaries:** No new product, copy, layout, asset, route, data, access, billing, authentication, API, or game changes. Do not merge if the head, base, checks, preview, or mergeability changes unexpectedly.
**PASS:** PR #167 is merged under the exact-head lock; its squash commit reaches a Ready production deployment aliased to `finacalleos.com`; the live root has the crest source/proof target without a later proof source; live browser checks confirm photo formation, completion, reverse reconstruction, zero overflow, and no page error; representative protected routes return expected HTTP responses; production error logs contain no entries.
**STOP:** Stop and report before remediation on any branch divergence, failed check, merge conflict, deployment error, alias mismatch, missing hook, broken live morph, protected-route regression, or runtime error.

**Result:** PR #167 merged on 2026-07-20 as `10be3ef`; GitHub currently reports the PR merged. The stale open queue state was corrected during the 2026-08-02 Las Palmas check-in.

## [x] 15 - Simplify the Las Palmas owner-review landing

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony directly approved the AJ Gator's production merge and requested the same minimal landing treatment for the Las Palmas menu on 2026-08-02, overriding the stale queue order for this scoped task.
**Branch base:** `codex/las-palmas-minimal-landing-20260802`, created from current production `origin/main` at `bb0cb42` in a clean sibling worktree.
**Scope:** Refine only `/demo/las-palmas` into a logo-first, three-action first viewport using the registered exact sign asset and the existing silver-palm-to-`MENU` scroll motion. Preserve the menu single source of truth, enhanced food media, disclosures, Guest Notes, game and table-preview destinations, noindex metadata, and pending-client-approval language.
**Boundaries:** No Supabase, Stripe, POS, Client OS, customer data, secrets, menu/pricing/media edits, game engine/config, table behavior, live QR changes, or production merge. AJ Gator's release logging may be carried as operations-only history.
**PASS:** The phone first viewport contains only minimal status, the registered logo/motion, and Menu, Game, Table actions; all three destinations work; the motion completes and reverses; reduced motion, keyboard focus, responsive layout, menu/photo counts, notices, metadata, targeted lint, types, production build, and browser checks pass; a draft review PR is open.
**STOP:** Stop before the Las Palmas production merge. Stop and report if the registered logo, motion, menu, media, game, table preview, Guest Notes, approval labels, or protected surfaces regress.

**Result:** Feature commit `18ef60b` is pushed to draft PR #200. Local lint, types, production build, responsive/motion/reduced-motion/focus/content/destination checks pass; GitHub `web`, Vercel, and Vercel Preview Comments checks pass. The Ready preview is Vercel-SSO protected. Production is unchanged pending Anthony's explicit approval of PR #200.

## [x] 16 - Publish the approved Las Palmas minimal landing

**State:** DONE
**Codex effort:** LOW
**Authority:** Anthony explicitly approved Las Palmas for production on 2026-08-02 with: `Aprove las palmas`.
**Branch base:** Draft PR #200 from `codex/las-palmas-minimal-landing-20260802` into `main`; approved head before this release check-in is `2c8d947`, and production base is `bb0cb42`.
**Scope:** Add this release authorization record, require all checks on the resulting exact head, mark PR #200 ready, squash-merge under an exact-head lock, wait for the resulting `main` commit to reach Vercel production, and verify the Las Palmas demo plus its Menu, Game, and Table destinations read-only.
**Boundaries:** No new product, visual, copy, asset, menu/data/media, Guest Notes, game, table, Client OS, integration, secret, access, billing, QR, or customer-contact changes. Stop on any unexpected head, base, diff, check, mergeability, deployment, alias, route, motion, content-count, or runtime result.
**PASS:** PR #200 merges under the exact-head lock; its squash commit reaches a Ready production deployment aliased to `finacalleos.com`; the live demo returns HTTP 200 with the registered sign, minimal actions, reversible motion, noindex metadata, 39 disclosures, 37 enhanced photos, and truthful pending/no-send boundaries; representative protected surfaces retain expected responses.
**STOP:** Stop before remediation on any divergence. Do not claim production success until the merged revision and live behavior are directly verified.

**Result:** PR #200 was squash-merged under the approved exact-head lock as production commit `21d032c`. Vercel production deployment `dpl_HpFdBwXbnx7wdYHgVLFB5Gp98Nb3` reached Ready and aliases `finacalleos.com`. Live phone-width verification passed for the logo-first landing, three actions, reversible and reduced-motion states, 39 disclosures, 37 enhanced menu photos with no broken media, noindex metadata, Guest Notes, game and table destinations, and the pending-client-approval/no-send boundaries. Representative protected routes retained HTTP 200 responses; no protected surface was changed.

## [x] 17 - Point Las Palmas Menu to the current original menu

**State:** DONE
**Codex effort:** LOW
**Authority:** Anthony requested that the Las Palmas menu use the current original restaurant menu on 2026-08-02, overriding the stale queue order for this scoped task.
**Branch base:** `codex/las-palmas-original-menu-20260802`, created from current `origin/main` at `15edd95` in a clean sibling worktree.
**Scope:** Change only the `/demo/las-palmas` first-viewport Menu action from the local `#menu` anchor to the exact Lynnhaven menu PDF currently linked by the restaurant's official website. Keep the existing curated owner-review proof below the landing unchanged.
**Boundaries:** No menu transcription, price/media/data change, Guest Notes change, motion redesign, game/table behavior change, Supabase, Stripe, POS, Client OS, customer data, secret, live QR target, customer contact, or production merge.
**PASS:** The Menu action opens the verified official Lynnhaven PDF in a separate tab; Game and Table remain unchanged; the landing, motion, local owner-review proof, notices, noindex metadata, responsive layout, keyboard behavior, lint, types, build, and browser checks pass; a draft PR is ready for Anthony.
**STOP:** Stop before production merge. Stop if the official source no longer exposes the same menu URL or any protected behavior changes.

**Result:** Commit `0f2bfa5` is pushed to draft PR #201. The official PDF returns HTTP 200 as `application/pdf`; the 390 x 844 browser test confirms the Menu action opens it in a separate tab while Game and Table retain their exact routes and 46 px targets. Zero-overflow, keyboard focus, noindex, 39 local proof disclosures, and the reversible 500-particle motion pass. Targeted ESLint, `tsc --noEmit`, the Next.js production build, GitHub `web`, Vercel, and Vercel Preview Comments pass. Production remains unchanged pending Anthony's approval of PR #201.

## [ ] 4 - Make the owner portal installable and organize the optimization backlog

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony explicitly approved publication of the completed sales-system branch and directed Codex to organize and optimize the operation, including finding a way to make the customer portal an app, on 2026-07-18.
**Branch base:** `codex/owner-portal-app-20260718`, created from `origin/main` at `422352b`.
**Scope:** Add tenant-scoped install metadata and generated app icons for `/owner/[id]`; preserve the existing route, authentication, billing, Zelle, menu, and tenant-isolation behavior; add a canonical company optimization register and owner-app runbook. No visual dashboard redesign, service worker, offline cache, native App Store package, database change, secret, access change, or production change.
**Why:** Owners should be able to install the existing portal from their browser and launch directly into their restaurant account without creating a second application or duplicating sensitive business logic.
**PASS:** Every owner route emits a tenant-stable manifest link; the manifest has a unique app id, owner start URL, owner scope, standalone display, and 192/512 icons; icon and manifest routes work without credentials; authenticated pages and billing data are never cached for offline use; targeted lint, type/build, manifest assertions, and mobile browser checks pass; the optimization register has owner, KPI, evidence, priority, and approval gate fields.
**STOP:** Stop before push, PR, merge, deploy, production access, App Store submission, service-worker caching, secret entry, access change, customer communication, or payment action. Report any conflict before editing protected owner or billing behavior.

**Result:** Local commit prepared on `codex/owner-portal-app-20260718`. Manifest self-test, targeted ESLint, `tsc --noEmit`, and two production builds pass. Local production verification confirms tenant manifest linkage, four standard/maskable icon entries, 192/512 PNG output, 320/390 px no-overflow rendering, no browser error overlay, owner `Cache-Control: private, no-cache, no-store`, and public-only caching for manifest/icons. No service worker, database, access, billing, push, PR, merge, deploy, or production change was made.

## [x] 18 - Redesign the shared owner portal as a comic command center

**State:** DONE
**Codex effort:** HIGH
**Authority:** Anthony requested planning and execution of a shared owner-portal visual update on 2026-08-04 using the public landing page principles: minimal words, high contrast, and restrained comic-book styling.
**Branch base:** `codex/owner-portal-comic-20260804`, created from current production `origin/main` at `559f616` in a clean sibling worktree.
**Scope:** Update only the shared `/owner/[id]` presentation and concise interface copy for its signed-out, password-reset, authenticated dashboard, request, billing, and payment states. Use route-scoped styling so every tenant receives the same system while retaining its own restaurant name and logo.
**Design direction:** Ink/Paper contrast with Gold and Sapphire registration accents; Bodoni Moda display type with Geist UI text; angular editorial panels, numbered workflow sections, halftone texture, and direct action-first hierarchy. Keep comic references restrained and operational rather than novelty-driven.
**Boundaries:** No authentication, authorization, server action, database, billing/payment logic, menu data, tenant isolation, API, manifest/icon, customer, public landing, `/m`, `/owner-preview`, secret, access, push, PR, merge, deploy, or production change.
**PASS:** All owner tenants inherit one route-scoped visual system; signed-out, reset, setup, unauthorized, loading/action-result, and authenticated states remain truthful and functional; words are materially reduced without removing security/payment meaning; 320 px, 390 px, and desktop layouts have no overflow; keyboard focus, contrast, reduced motion, targeted lint, TypeScript, production build, and browser checks pass.
**STOP:** Stop before push, PR, merge, deploy, or production publication. Stop and report if implementation requires auth, billing, data, route, or protected-surface behavior changes.

**Result:** Completed locally on `codex/owner-portal-comic-20260804`. The shared owner route now uses one tenant-aware, route-scoped comic command system with the Request Desk first, concise operational copy, logo substitution, responsive angular panels, visible keyboard focus, and reduced-motion support. Signed-out, reset, setup, long-name, authenticated read-only, request-preview, and representative protected-route states were browser-verified at 320, 390, and 1440 px. Targeted ESLint, `tsc --noEmit`, owner-app self-test, final production build, and `git diff --check` pass. The temporary QA route was removed. No auth, authorization, action, database, billing/payment logic, menu, API, manifest/icon, customer, landing, `/m`, `/owner-preview`, push, PR, merge, deploy, or production change was made.

## [x] 19 - Prioritize owner features and add a section index

**State:** DONE
**Codex effort:** MEDIUM
**Authority:** Anthony requested a restaurant-owner-interest feature order and a polished index menu with working section links on 2026-08-04.
**Branch base:** Continue `codex/owner-portal-comic-20260804` after local redesign commit `2f9feb2`; production remains unchanged.
**Scope:** Reorder only the authenticated shared `/owner/[id]` dashboard to Request, Menu, Live, Campaigns, Billing, and History; add a route-scoped semantic section index with native anchor links and matching section IDs.
**Design direction:** A connected restaurant order-ticket rail beneath the owner masthead, using the existing Ink/Paper/Gold/Sapphire comic system. Six compact links remain fully visible, keyboard reachable, and consistent with the numbered content sections.
**Boundaries:** Preserve every form, action binding, auth boundary, payment qualifier, tenant condition, menu URL, and read-only behavior. No shared UI/global CSS, route, API, database, manifest/icon, landing, `/m`, `/owner-preview`, push, PR, merge, deploy, or production change.
**PASS:** DOM, visual order, numbers, labels, index links, and section IDs agree; every link lands on the correct section; 320/390/1440 layouts have no page overflow; anchors, focus, reduced motion, lint, types, owner self-test, production build, and browser checks pass.
**STOP:** Stop before push, PR, merge, deploy, or production publication. Stop if reordering requires any action, auth, payment, menu-data, or route behavior change.

**Result:** Completed and release-authorized on `codex/owner-portal-comic-20260804`. The dashboard now follows Request, Menu, Live, Campaigns, Billing, and History in both DOM and visual order. A connected order-ticket index exposes 6 native links to unique focusable section targets; every link sets the expected hash, focuses its target, and leaves it visible. The index is 2 × 3 at 320/390 px and one row at 1440 px with zero page overflow. Targeted ESLint, `tsc --noEmit`, owner-app self-test, final production build, `git diff --check`, reduced-motion, keyboard, browser-error, and independent implementation review gates pass. Photo-upload naming and async auth-message announcements were corrected without changing behavior. Anthony explicitly approved merge on 2026-08-04; final PR, merge, deployment, and live-route evidence are recorded in the release handoff and delivery response.

## [x] 20 - Make the Request Desk the complete owner intake

**State:** DONE - LOCAL RELEASE GATE
**Codex effort:** HIGH
**Authority:** Anthony directly requested this owner-portal follow-up on 2026-08-05, overriding the normal Claude-only queue-writing rule for this scoped task.
**Branch base:** `codex/owner-request-intake-20260805`, created from current production `origin/main` at `d57ddb6` in a clean sibling worktree.
**Scope:** Make the shared `/owner/[id]` Request Desk the complete owner-request intake with a 4,000-character brief, explicit completeness guidance, and up to five supporting image/PDF files; remove Campaigns from the owner dashboard/index/live metrics/data query and owner auto-triage; preserve the separate Live menu-status section.
**Upload contract:** Maximum five files, 4,000,000 bytes each, JPG/PNG/WebP/PDF. Persist the request first, then upload one file per authenticated request to stay beneath Vercel's 4.5 MB function-body limit. Re-authorize restaurant ownership and verify the reference belongs to that restaurant on every upload; require matching MIME, extension, and file signature; deterministic slots `0..4` enforce the count without a migration.
**Boundaries:** No migration, secret, access, billing/payment, public menu or promo-record change, API unrelated to this intake, `/owner-preview`, customer contact, push, PR, merge, deploy, or production publication.
**PASS:** The Request Desk collects a complete brief and 0-5 validated files, selected attachments always force team review, five unique slots are enforced server-side, partial upload failure is reported truthfully without losing the saved request, Campaigns is absent from every owner surface and auto-triage, Request/Menu/Live/Billing/History numbering and links agree, 320/390/1440 layouts do not overflow, and targeted lint/types/selftests/build/browser/security checks pass.
**STOP:** Stop before push, PR, merge, deploy, migration, secret/access change, or production publication. Stop and report if the authenticated owner/reference boundary cannot be proven.

**Result:** Completed locally in `61e5aa8`. The Request Desk now captures one 4,000-character complete brief and up to five JPG/PNG/WebP/PDF files, persists the request first, uploads each file through an exact-origin authenticated route, verifies tenant/reference ownership, namespaces storage by authoritative request UUID, checks 4,000,000-byte/MIME/extension/signature limits, and preserves failed files for truthful retry. Campaigns is removed from owner navigation, rendering, metrics, data reads, history, and auto-apply; public `/m` promo behavior is untouched. Five linked sections and 320/390/1440 browser layouts pass with no overflow. Request/owner self-tests, targeted ESLint, TypeScript, final Next production build, anonymous/cross-origin denial checks, `git diff --check`, and independent UI/security reviews pass. Evidence: `C:\Dev\amma\evidence\owner-request-intake-20260805\report.md`. No push, PR, merge, deploy, or production change was made.

## [x] 21 - Simplify the owner portal to request, billing, and history

**State:** DONE - PRODUCTION
**Codex effort:** MEDIUM
**Authority:** Anthony directly requested this follow-up on 2026-08-05, overriding the normal Claude-only queue-writing rule for this scoped task, and explicitly authorized its production merge later that day.
**Branch base:** `codex/owner-portal-simplify-20260805`, created from current production `origin/main` at `8fede5a` in a clean sibling worktree.
**Scope:** Remove the owner Quick Edits panel and per-store Live status panel; retain the public Menu header link and complete Request Desk; reduce duplicate interface copy; replace the fashion-serif display face with a bold comic display face; reorganize the index and board as Request, Billing, History.
**Boundaries:** No authentication, request behavior, billing/Zelle behavior, menu data, server action, API, database, public `/m`, campaign record, `/owner-preview`, access, secret, or customer contact change. Production release is limited to the exact verified owner-portal diff authorized by Anthony.
**PASS:** Quick Edits and Live are absent from rendering, index, direct-edit imports, derived status work, and layout; Request/Billing/History numbering and links agree; the public Menu link remains; copy is materially shorter; display type is bold comic while body copy stays readable; 320/390/1440 layouts have no overflow; targeted lint, types, self-tests, build, guideline review, and browser checks pass.
**STOP:** Stop on an unexpected head, base, diff, check, deployment, alias, or live-route result. Stop if release requires changing request, billing, authentication, menu-data, tenant behavior, or any protected surface.

**Result:** Completed locally in `d9d2151`. Quick Edits, the tenant-specific Live box, and per-store request shortcut chips are removed; the shared owner surface now follows Request, Billing, History while retaining the Colattao/public Menu header link and the complete five-file Request Desk. Lilita One supplies the bold comic display hierarchy while Geist remains on operational copy and controls. Native section links focus the correct targets; 320/390/1440 browser checks pass with one-row navigation, 44 px controls, long-history wrapping, no horizontal overflow, and no browser errors. Request/owner self-tests, targeted ESLint, TypeScript, the final Next production build, `git diff --check`, current interface-guideline review, and independent scope review pass. The temporary QA route was removed. No auth, request action, billing/Zelle, menu data, API, database, `/owner-preview`, push, PR, merge, deploy, or production change was made. Evidence: `C:\Dev\amma\evidence\owner-portal-simplify-20260805`.

**Production release:** Ready PR #210 was squash-merged under the exact verified head lock as `f85098e`. GitHub CI and Vercel checks passed; the Vercel production deployment completed successfully at `https://amma-fina-calle-5ozdz6dad.vercel.app` and the `finacalleos.com` alias serves the release. Live verification confirms `/owner/colattao` returns the expected private Colattao sign-in at HTTP 200 with no browser errors or horizontal overflow, `/m/colattao` remains HTTP 200, and held `/owner-preview` remains HTTP 404.

## [ ] 50 - Correct Bodega to falling-item catch game
Authority: Anthony rejected the ticket game and requested falling items like Colattao. Original scoped merge/live authorization persists.
Scope: reuse CafeRushScene and its existing rules, Bodega-only skin and wrapper at the stable review URL; preserve logo/noindex/menu. Add muffin primitive rendering only; no changes to existing skins or rules. Verify build/lint and hosted play before merge.

## [x] 51 - Integrate Bodega art and silent catch feedback
Authority: Anthony requested seamless integration, a more New York bodega cat first, and a light instead of sound on each catch. His explicit Bodega merge/live authorization persists.
Base: origin/main 9425e110; branch codex/bodega-new-york-art. Cloud scratch exception continues from queue49.
Scope: Bodega-only generated reference-informed products, cafe backdrop and cat; optional shared rendering hooks with primitive fallback; silent golden catch feedback. Preserve frozen round/spawn/collision/scoring rules, other skins, stable URLs, real logo and owner-review/noindex status.
PASS: optimized local assets, loading failure fallback, reduced motion, keyboard/pointer controls, pause/replay/end-round, lint/types/build and hosted verification; merge exact checked head and verify live.

Update 2026-09-24: Anthony explicitly stopped the cat work and directed integration of the rest of the art. Exclude the mascot asset/UI and catcher-image support from this release; retain the illustrated products, cafe interior and silent golden tray light.

Result: PR245 application head68530c6, exact tree68ea991. Cat excluded per latest direction. Products/interior art (270 KiB) integrated with optional primitive fallback and silent local tray glow. Scoped lint, TypeScript, production build, GitHub web and Vercel pass. Hosted preview verifies all art, +10 catch scoring, mouse/keyboard steering, pause/resume, replay reset and single-canvas cleanup; default Colattao primitive route still renders. Mobile CSS inspected; viewport emulation and complete timed-round playback were not certified in the constrained cloud browser. Rules unchanged. Exact-head merge/live remains authorized; final deployment evidence in PR245.

## [x] 52 - Replace two Bodega products and improve mobile play
Authority: Anthony supplied two product photos, requested replacement of two items, iOS/mobile optimization and merge, with no testing afterward. Keep Spanish Latte; replace Canela Love and muffin with reference-informed green iced drink and cereal-topped bites, using descriptive labels pending exact menu names. No cat.
Scope: new sprites, Bodega-only responsive/touch/lifecycle refinements; preserve frozen timing/scoring/collision rules, sound-free feedback, real logo and review routes. Explicitly authorized merge; do no post-merge tests or browser play. Pre-merge compilation/required CI only.

Result: replacement transparent sprites total57,486 bytes; Spanish Latte preserved. Added native thumb steering, phone screen layout with safe-area padding/stable viewport height, short-landscape treatment, background pause and scroll/text-selection suppression. No shared engine/rule changes. Pre-merge compilation gates apply; no post-merge testing per Anthony.

## [x] 53 - Make direct tap-to-catch the shared café standard
Authority: Anthony requested Colattao-style tap-to-catch as our standard game, superseding the frozen-engine restriction for this shared input change. Existing merge authorization applies; no post-merge tests.
Scope: shared CafeRushScene direct item taps/clicks, silent local feedback, Bodega copy/control simplification, retained art/mobile safe areas/background pause. Keep scoring and difficulty configuration. Document the standard for future skins.

Result: Shared engine now catches one visible item per direct tap/click with a 56px minimum hit diameter and a settled guard. Removed tray/slider and automatic catches; added keyboard selection/catch, local silent glow and matching copy. Approved art, mobile layout, background pause and configured rules retained. TypeScript, targeted ESLint and whitespace checks pass before merge. Required remote build/CI gates apply; no post-merge testing.

## [x] 54 - Bodega faster rounds, larger items and catch sounds
Authority: Anthony approved the proposed 20-second round, roughly 600ms spawns, faster falling, 35% larger items, distinct catch tones/mute, and immediate capped win at 100; explicitly requested merge. Scoped rule/presentation extension authorized. No post-merge testing.
Scope: Bodega preset plus opt-in shared size/finish behavior and catch event; existing shared levels keep their settings. Gesture-unlocked lightweight audio, mute, background/pause cleanup. Pre-merge compilation/required CI only.

Result: 20s/100-point Bodega preset, fixed600ms spawns, faster falls and 1.35x items implemented. Capped awards immediately end play at100; further taps cannot score. Item-specific synthesized tones include visible mute, gesture unlock and bounded voices; pause/background/unmount silence added. TypeScript, scoped lint and whitespace checks passed pre-merge. Required remote compilation/CI gates remain release conditions; no post-merge tests.

## [x] 55 - Minimal black-and-white Bodega game landing
Authority: Anthony approved the landing-only plan and explicitly requested execution and merge. Remove product/menu cards and repeated copy; retain logo/Menu, one FALL RUSH heading, compact colored product composition, black PLAY CTA, short instructions and Preview/Play for fun note. No post-merge testing.
Scope: landing markup/CSS only; preserve gameplay, audio, approved art and mobile game layout. Required pre-merge compilation/CI gates apply.

Result: landing reduced to logo/Menu, FALL RUSH, unboxed composition of the three approved products, Tap treats/Skip spills, PLAY, 20 seconds/100 points and Preview/Play for fun. White/black landing CSS with compact short-screen treatment; removed retired card/banner/caption styles. Gameplay settings/audio unchanged. TypeScript, scoped ESLint and whitespace checks passed before publication; required CI/build gates apply. No post-merge tests.

## [x] 56 - Bodega Fall Sessions menu and branded unnamed drink
Authority: Anthony approved execution of the photo-sourced seasonal menu/art plan, specifying no name for the green drink. Existing scoped release authorization applies; no post-merge testing.
Scope: five board-named drinks with only visible ingredients, new seasonal hero and separate illustrations, centered original-logo treatment on the unnamed green drink shared with game, preserve animated menu signal logo, correct outdated game teaser. No invented prices or green-drink identity; chai recipe omitted because cropped.

Result: five fall-board drinks added with source-visible descriptions and no prices; cropped chai recipe omitted. Seven generated assets integrated: seasonal music-themed hero, five transparent seasonal cups and centered-logo green cup. Green drink remains unnamed; game/landing reuse its branded art and former provisional name is removed. Menu signal logo unchanged; stale tray/45s teaser corrected to tap/20s. TypeScript, scoped lint and whitespace checks passed; required remote CI/build gates apply. No post-merge testing.

## [x] 57 - Remove Bodega spill, menu numbering and refine signal beat
Authority: Anthony approved all three planned changes and standing scoped merge authorization applies. No post-merge tests.
Scope: remove Bodega spill/negative award and related copy, keep20s/100 target and pace; remove seasonal item numbers and layout column; six-second left/cup/right logo pulse with rest, offscreen/hidden pause and reduced-motion static logo.

Result: removed spill from Bodega skin, set badChance0 and removed spill instructions/legend. Seasonal numbers and their grid column removed. Replaced bounce/expanding glow with a six-second left/cup/right/rest pulse on the original stationary seal, paused offscreen/hidden and disabled for reduced motion. TypeScript, scoped lint and whitespace checks passed; required CI/build gates apply before authorized merge. No post-merge tests.


## [x] 58 - Clean Bodega seal and animate its actual waveform
Authority: Anthony approved the vector-cleanup plan and execution. Standing scoped merge authorization persists; no post-merge tests. Cloud workspace exception continues.
Scope: source-traced black/white SVG lettering, clean ring and cup, actual connected waveform deformation on a six-second cycle, hidden/offscreen pause and reduced-motion static fallback. Preserve logo identity and existing menu/game content. Pre-merge scoped compilation and required CI/build gates.

Result: rebuilt seal in inline SVG with source-traced Bodega lettering, clean outlined locality text, ring and cup. Native six-second polyline interpolation moves the real connected wave; no bitmap or per-frame React updates. Offscreen/document-hidden and reduced-motion handling plus accessible pause control. Static SVG reviewed; TypeScript and scoped ESLint passed. Required remote CI/build gates apply; no post-merge tests.


## [x] 59 - Execute Bodega premium menu plan
Authority: Anthony approved the full menu plan and three generated illustrations, explicitly requesting execution and merge. Cloud workspace exception persists; no post-merge tests.
Scope: Bodega menu copy/layout/category navigation, responsive category art, compact Visit/game/footer. Preserve source menu data, animated seal, unnamed centered-logo green drink, noindex and game behavior. Scoped compilation and required CI/build gates before merge.

Result: compact seal header and sticky category links, consistent white/black menu, three640px category WebPs (264,186 bytes total), simplified item rows, compact Play invitation, Visit links/hours and one Menu details disclosure. Existing items/ingredients/source data and seal/game behavior retained. Scoped TypeScript and ESLint passed; remote CI/build gates required before merge. No post-merge tests.


## [x] 60 - Persistent Bodega Play game action
Authority: Anthony requested keeping the existing menu/categories/game and adding a game button that stays visible while scrolling, with execution and merge.
Scope: fixed black Play game link, safe-area positioning and footer clearance; existing sticky category strip retained. No post-merge tests. Scoped lint and required remote build gates before merge.

Result: added persistent bottom-right Play game link to the existing game route, with48px touch target, iOS safe-area offsets, white/black styling and disabled automatic game prefetch. Existing categories remain sticky and retain their width; extra bottom padding protects footer content. Scoped ESLint passed; required remote CI/build gates apply. No post-merge tests.


## [x] 61 - Larger Bodega rush and Fina Calle signature
Authority: Anthony approved the plan and explicitly requested execute and merge. Cloud workspace exception persists; no post-merge tests.
Scope: about30% larger items and faster falling,450ms spawns, Bodega-only separation opt-in, original monochrome Fina Calle emblem under Powered by. Preserve20s/100 target/audio/menu/categories/persistent Play. Pre-merge scoped lint and required CI/build gates.

Result: itemScale1.75, fallSpeed0.55–0.72,450ms cadence and Bodega-only horizontal separation with scaled tap targets/edge clearance. Centered original144px Fina Calle emblem rendered black on white beneath Powered by, linked to company site. Sticky categories and floating Play preserved. Scoped lint/whitespace passed; required remote compilation gates before merge. Browser/device validation not certified in constrained browser. No post-merge tests.


## [x] 62 - Articulated Fina Calle footer signature
Authority: Anthony approved the3.6s robotic-arm plan and explicitly requested execute/merge. Cloud exception and no-post-merge-tests instruction persist.
Scope: Bodega footer only; layer the original emblem at render time, keep central lettering/QR fixed, stagger articulated arms emerging and gripping, once per mount on visibility, offscreen/background pause and reduced-motion static original. Preserve game/categories/links.

Result: original emblem layered through SVG masks and articulated upper/lower arm, wrist and jaw groups. One3.6s eased stagger on footer visibility; protected stationary center, exact original at rest,184px display. Offscreen/hidden pause, reduced-motion/no-JS/unsupported static fallback and cleanup. TypeScript, scoped ESLint, timeline and whitespace checks pass. No browser/device playback certification in constrained session; required web/Vercel build gates before authorized merge. No post-merge tests.

## [x] 64 - Bodega five-chapter wait-time game and gated muffin reward
Authority: Anthony requested execution of the five-level game, larger Play action, muffin end state and cinematic finale. Anthony then explicitly directed that rewards remain off until he chooses a daily limit.
Base: origin/main acb8c72; branch codex/bodega-five-levels-20260926 in an isolated worktree. Prior unreleased reward foundation was ported into this branch; main owner portal remains intact.
Scope: Five progressive timed chapters totaling ten minutes, saved completed-chapter progress, mobile pause/retry, larger menu/game actions, original illustrated finale and server-validated one-time muffin claim foundation. Preserve Bodega branding and other tenants. Keep promotion inactive with zero daily cap and no production migration or environment activation.
Result: Five chapters, seeded catch validation, persisted checkpoints, mobile QA and finale artwork implemented. Reward tables/RPC/staff redemption prepared but inactive. Targeted ESLint, TypeScript, game/reward PGlite self-tests, owner self-tests, production build and browser interaction checks passed. PR review remains the release gate; no production push, migration or claim activation.

## [x] 65 - Bodega one-minute Rush and menu-matched redesign
Authority: Anthony approved the plan for five 10-second rounds with faster falling, white/black menu-matched game UI, clear Back to menu, and a prize-first landing. Existing instruction keeps muffin rewards off until a daily cap is chosen.
Base: origin/main cab51ef; branch codex/bodega-minute-rush-20260926 in the isolated worktree.
Scope: new 50-second campaign tuning and validation, v3 save/session migration, landing/game/interlude/finale redesign, menu teaser update, browser/mobile verification and a review PR. Keep campaign inactive, zero cap and unapplied database migration. No production merge/deploy without further explicit instruction.
Result: Five exact 10-second rounds with faster spawns/falls, v3 saved-progress and server validation, additive inactive reward migration, menu-matched responsive game, muffin-first coming-soon landing, and clear return links. Deterministic and PGlite reward self-tests, scoped ESLint, TypeScript production build, desktop/mobile browser layout and round-advance checks passed. Rewards remain inactive with zero cap; migration unapplied. Review PR is the release gate; no production merge or deploy.

## [x] 66 - Bodega Bad Vibes instant loss and round one reset

Authority: Anthony approved the plan for an illustrated Bad Vibes hazard, instant loss on touch, full restart after any failed round, and clear rules before Play. Anthony directed that visible rule copy avoid the dash sign. Muffin rewards remain off until a daily cap is chosen.
Base: origin/main d66046b; branch codex/bodega-bad-vibes-reset-20260926 in the isolated worktree.
Scope: Replace the Bodega spill art and identifier with original generated Bad Vibes art and a primitive fallback, add Bodega only instant loss, clear collected rounds on failure, explain catch and avoid rules on the landing, update verifier and v4 save/session migration, verify phone and desktop, and open a review PR. Keep claims inactive and migration unapplied.
Result: Original generated Bad Vibes X sprite optimized to a 75 KB transparent WebP, Bodega only immediate hazard loss with no point deduction, full collection reset after hazard or missed goal, rules before Play, updated menu copy, deterministic verifier rejection of hazard catches and an additive v4 session migration. Deterministic and PGlite reward tests, TypeScript, targeted ESLint, production build and desktop/mobile browser checks passed. Browser play confirmed first-round success, timed-out loss, Bad Vibes touch loss and no saved progress after reload. Primitive fallback retained. Rewards remain inactive with zero cap; migration unapplied. Review PR before production.


## [x] 67 - Bodega muffin percentage meter and New York loss copy

Authority: Anthony approved the five-step muffin-meter and New York loss-screen plan, then explicitly requested implementation and merge. Muffin claims remain off until he chooses a daily limit.
Base: origin/main e3ac98e; branch codex/bodega-muffin-meter-20260926.
Scope: Replace the five-find game tracker with a muffin image filling in 20 percent steps, retain separate per-round points, show meter on desktop and mobile, reset to zero after a loss, update transient and final loss copy, and keep practice results distinct from reward claims. No reward activation, migration or other venue changes.
Result: The muffin meter appears on landing, play, chapter transition, loss and finale. Completed rounds alone advance it; a failed run returns it to zero. Bad Vibes uses “NAH, NOT TODAY.” and a timed or score miss uses “MISSED YOUR STOP.” Both offer “RUN IT BACK.” Timed misses show a faded muffin instead of the Bad Vibes X. Targeted ESLint, production build, desktop/mobile browser layout and round-loss checks passed. Prize claims remain inactive.

## [x] 68 - Bodega restart on exit and faster falls

Authority: Anthony requested that exiting the game discards all won rounds and that items fall faster at every level. Muffin rewards remain off until he chooses a daily cap.
Base: origin/main 1e5b321; branch codex/bodega-no-save-faster-20260926.
Scope: Remove local completed-round persistence and resume, reset browser history restores, accelerate every chapter by 20%, update explanatory copy and deterministic round version. Prepare the additive SQL version migration without applying it. Review PR before production merge.
Result: Exiting and returning starts at round one with 0% muffin progress, including after winning a round and using browser Back. In-page pause remains. Five fall-speed ranges are each 20% faster with existing chapter progression intact. Targeted ESLint, deterministic/PGlite game reward self-tests, production build and browser win/leave/reenter checks passed. Rewards stay inactive, migration unapplied. Production merge and deployment require review.

## [x] 69 - Bodega Vibra and prominent menu return

Authority: Anthony approved the Bodega Vibra plan and explicitly requested implementation and merge after validation. Muffin rewards remain off until he chooses a daily cap.
Base: origin/main b1fd179; branch codex/bodega-vibra-menu-20260926.
Scope: Rename the experience and menu actions to Bodega Vibra, add the line “Es que no entienden la vibra,” redesign both game-entry actions with a rhythm mark, and make every return to the Bodega menu a large high-contrast control. Verify desktop and phone layout, run scoped lint/build, open a PR, and merge after checks pass.
Result: Renamed the menu invitation, game metadata and landing presentation to Bodega Vibra. Added the approved Spanish line and a shared black rectangular game action with waveform mark, directional arrow, offset shadow and tactile press response; the in-game Play control uses the same rhythm language. Every return now reads “Bodega Menu” as a large high-contrast action on landing, gameplay, loss, interlude and victory. Targeted ESLint, production build, 1280px desktop and 390px phone browser checks passed with no overflow or console errors. Muffin claims remain inactive.
## [ ] 72 - Finish Fina Calle Square activation and Bodega consent

Authority: Anthony confirmed the company has a Square account, supplied `bodegacafe757@gmail.com` as Bodega contact, approved the Square Developer Terms/application creation, and approved the production catalog/revocation webhook on 2026-09-27.

Scope: Under Amma Ventures, create the least-privilege connector application and exact production callback/webhook registration; record non-secret IDs and verify Vercel/database readiness. Do not copy secrets into repository records, equate Amma's merchant with Bodega's merchant, grant owner access before the person is verified, or publish menu changes. Keep Bodega's guest-note recipient unconfigured and muffin rewards off.

Progress: `Fina Calle Connector` created (Production app ID `sq0idp-lFTKZfAvjszQvlWyI1nzPg`), production callback saved, and `Fina Calle Catalog Mirror` webhook enabled with only catalog-update/revocation events (subscription ID `wbhk_7a625ade3c0e49a5aa4fffb62932f4ad`). Five non-secret, Production-only Square Config variables were saved in Vercel; a new deployment is needed. Square secret variables and `CRON_SECRET` are absent from project/shared scopes. Production Supabase still has no Bodega restaurant, owner allowlist/Auth user, or Square connection. Bodega owner identity/merchant and signed plan details remain to verify; production keys, sandbox isolation/test, PR merge, and consent remain outstanding.

## [x] 73 - Bodega Square one-link owner onboarding

Authority: Anthony confirmed `bodegacafe757@gmail.com` is controlled by Bodega's Square owner and directed Fina Calle to connect Bodega first with minimal computer work for the client. Branch `codex/bodega-square-one-link-20260927` from `origin/main` in the existing data-center worktree.

Scope: make Bodega's private Square screen a plain-language, passwordless email-link entry point; auto-select a sole active Square location after owner consent; keep multiple-location choice explicit; update company handoff instructions. Do not grant production access, install/read secrets, send an invitation, merge, or publish in this branch. Bodega email remains separate from the guest-note recipient.

Result: Bodega-only allowlist-gated magic link, one clear Square approval action, automatic sole-active-store selection/private sync, named multi-store choices with address, safer disconnect confirmation, and updated owner/company handoff. Scoped ESLint/TypeScript, Square/Bodega self-tests, isolated SQL lifecycle test, production build, and local owner-page browser pass completed. Production link flow cannot be exercised until Bodega allowlist, Square secrets, and seller consent exist; PR review and explicit release approval remain.

## [ ] 74 - Bodega Basic recurring billing and open owner design

Authority: Anthony confirmed Bodega closed at $199/month Basic, its 30-day free trial began 2026-09-26, selected in-portal terms acceptance/autopay authorization, chose cancellation before the next charge, and explicitly requested implementation and merge after verification. No setup fee was specified, so none is included.

Scope: Reuse the existing Stripe owner billing flow for Bodega with a private email-link entry, exact $199/month terms, first proposed charge 2026-10-26, recorded authorization, and a simpler typography-led Fina Calle owner layout. Prepare tenant/billing database migration and company design/billing runbook. Prevent enrollment until the matching Stripe price, owner access, and required provider settings are ready. Preserve Square read-only behavior, guest menu, game, and reward-off state.

PASS: Owner sees clear terms and first-charge date, can accept once and enter Stripe Checkout only when server-approved terms match, can later manage invoices/payment methods, and never sees private billing data anonymously. Targeted billing/auth tests, lint, build, and responsive browser review pass; PR checks pass before the authorized merge.

## [x] 75 - Publish the Scrambled menu preview and verified QR artwork

**State:** DONE — LIVE 2026-09-29
**Codex effort:** HIGH
**Authority:** Anthony supplied Scrambled menu and brand-reference images, approved the plan, and explicitly directed Codex on 2026-09-29 to execute it, create the menu and working QR artwork, and publish the Fina Calle version. Domain acquisition is explicitly excluded.
**Branch base:** `origin/main` at `4556010`; branch `codex/scrambled-menu-preview-20260929` in `C:/dev/amma/worktrees/scrambled-menu-20260929`.
**Scope:** Add a self-contained Scrambled guest-menu preview based on the current Bodega menu's open mobile layout; preserve the supplied photographed menu as the provisional source; add stable Fina Calle routing; create printable branded QR artwork only after the destination exists; verify the encoded URL and responsive result. Exclude a guest intake form. Document the owner portal as the next step without implementing it. Do not alter Bodega or Colattao behavior.
**Boundaries:** No domain search checkout, registration, purchase, transfer, or DNS change. No Scrambled owner account, portal, billing, database row, invitation, message, or CRM mutation. No restaurant contact. Publication is limited to the explicitly requested Scrambled menu route and its working QR destination.
**PASS:** Menu route presents the supplied breakfast, Mediterranean, diner, sides and drink inventory with honest unknown-price handling; no guest intake form exists; desktop/mobile and keyboard checks pass; targeted lint and production build pass; a verified public Fina Calle URL is live; SVG/PNG printable artwork encodes that exact URL and passes independent payload plus scan/navigation verification; owner portal next step is documented and unimplemented.
**Result:** PR #278 merged at production commit `2b55aa6`. `https://finacalleos.com/scrambled/menu` permanently redirects to the live menu and returns HTTP 200 after navigation. The menu renders 107 items with no guest form or owner link. The delivery kit at `C:/Users/bellmark/Documents/Codex/2026-09-29/worked-for-17s-codex-effort-high/Scrambled-QR-Launch-Kit.zip` contains standalone QR, 4 × 5.5 inch card and two-up US Letter assets in SVG, 300 dpi PNG and PDF formats. Independent ZXing checks decoded every raster and rendered PDF proof to the stable URL. No domain was acquired and no owner portal was implemented.

## [x] 85 - Refresh VBFH phone knowledge and prepare voice-only 300 routing

**State:** DONE locally; release held for exact-commit review.
**Authority:** Anthony's delegated October 2 request: refresh the VBFH assistant before the Bryan Schmidt email. Bryan and DASH emails remain held.
**Branch/base:** codex/vbfh-knowledge-20261002 from verified GitHub main 8eb6239758ff3ad0b969b54c149de354048b205e.
**Scope:** services/voice-gateway VBFH tenant knowledge/instructions, source audit, deterministic offline regression checks, read-only routing/deployment investigation. Preserve other active personas, shared/SMS mappings and root Render configuration. Subsequent explicit instructions authorize deleting inactive Larissa and adding a minimal voice-only 300 override while preserving 666 and Fina Calle SMS.
**PASS:** Official source/date/status recorded, conflicting or stale website facts qualified, actual tenant-to-session knowledge and tool restrictions tested, exact proposed production change and remaining verification gaps reported.
**STOP:** No merge, deployment, paid calls/probes, installs, credentials/access changes, DASH integration, live schedule claims, reservations, payments, outreach or unrelated notification/outcome fixes. Parent approval is required before production change.

**Result:** October 2 knowledge/source register complete; inactive Larissa removed with history retained; 300 voice-only override prepared. Typecheck, gateway simulator, SMS 9/9, check-in 17/17, VBFH 18/18 and whitespace checks pass. Exact deployment source/SHA and carrier webhooks remain unverified; see services/voice-gateway/VBFH_KNOWLEDGE_AUDIT_2026-10-02.md. No push, merge, deploy, call or email.

## [x] Maracaibo visual refresh — October 3

**Authority:** Anthony requested a whole-experience look update following Astra's Maracaibo specification. Initially local UI implementation, tests and a local commit; Anthony subsequently authorized scoped push/PR/merge/publication after review and required CI pass.
**Base/worktree:** main 2fb2da8ac947cdca920e275f4a3ac16ccf2fcc8a; codex/maracaibo-visual-refresh-20261003; C:/dev/amma/worktrees/maracaibo-visual-refresh-20261003.
**Scope:** Preserve EAT. PLAY. Stay. and four-action landing. Maracaibo-only menu, service preview, ordering/payment-unavailable handoff, football lobby, match and results presentation. Approved object-only eight-star Venezuelan flag plus wave/lightning role marks; retain text wordmark; no people or portraits.
**Boundaries:** Preserve prospect, menu-approval and no-orders/no-staff-request disclosures. No game engine/realtime repair or activation, POS/payment configuration, pricing changes, permissions, customer writes, new services or paid generation. Publication is authorized only for this reviewed Maracaibo visual change. Other venues retain their current experience.
**PASS:** Scoped lint, TypeScript, production build and applicable deterministic game checks; local UI inspection at available viewports, with any unavailable visual/real-device coverage disclosed. Reviewable local commit.
**State:** Implementation and local review complete; scoped publication authorized, pending clean remote CI. See OPERATIONS/MARACAIBO_VISUAL_REVIEW_20261003.md for validation and local-build limitations.

## [x] Maracaibo brand correction - October 3

**Authority:** Anthony requested revised colors, the actual logo and a less generic identity using three supplied Instagram screenshots. Local code, tests, screenshots and commit only; PR298 publication approval does not extend to this iteration.
**Base/worktree:** main 40132ecf1536b8a4ce4b40301fd989fe5648d267; codex/maracaibo-brand-iteration-20261003; C:/dev/amma/worktrees/maracaibo-brand-iteration-20261003.
**Scope:** Exact supplied black/white circular badge, flat black/charcoal/off-white surfaces, small cork/orange/citrus details. Preserve EAT. PLAY. Stay. and four actions. Flag is a secondary single pride accent. No portraits, app chrome, generated food photos or unverified award claims.
**Boundaries:** No backend, game mechanics, POS/payment/staff workflow, pricing, credentials, push, PR, merge or deploy. Preserve neighboring venues and existing dirty work.
**PASS:** Verified source logo pixels, all relevant responsive views, local game presentation, source/lint/build checks with honest limitations, actual screenshots and reviewable local commit.
**State:** DONE locally. All 30 responsive and 30 functional checks, touch/fallback, scoped lint, TypeScript and production build passed. See OPERATIONS/MARACAIBO_BRAND_REVIEW_20261003.md. Publication remains unapproved.

## [x] Maracaibo premium restraint - October 3

**Authority:** Anthony requested a more premium layout with substantially less copy after reviewing e16d48. Continue in the existing brand worktree; local implementation, verification, screenshots and commit only. No publication approval.
**Scope:** Keep the exact supplied badge, black/white with restrained citrus, recognizable EAT. PLAY. Stay. and the four actions. Remove redundant headers, labels, badge decoration and explanatory copy throughout landing, menu, service, ordering, lobby, active play and results. Essential owner-preview, no-send, payment-unavailable and game-verification limits remain visible.
**Design:** One typographic hero; quiet logo/header; plain table label; four simple numbered action rows. Spacious single-column inner pages with Georgia display headings, Geist controls and thin dividers. Black #101112, off-white #F5F5F1, muted #B6B6B0, citrus #E8D43B; orange/leaf stay within game identifiers. No new assets or mechanics.
**PASS:** Same-state before/after captures, responsive navigation and all affected flows, scoped lint, types, production build and a Library review artifact. No pricing/backend changes; preserve source artwork, existing evidence and canonical dirty work.
**State:** DONE locally. Production build, scoped lint/types, 30 responsive screens, 30 flow checks, 11 targeted checks and touch/fallback passed. Screenshot saved to Library libfile_34d63d4b01548191853e0e166b059b98. See OPERATIONS/MARACAIBO_PREMIUM_REVIEW_20261003.md. Publication remains held.

## [x] Maracaibo decorative objects - October 3

**Authority:** Anthony approved the premium direction and requested matching restaurant-related object illustrations, tastefully placed. Continue locally from 297f91c; no publication approval.
**Scope:** Inspect the supplied generated bell, citrus drink on cork coaster and football after consumer-local Library materialization. Preserve originals/provenance; export optimized alpha-preserving derivatives. Keep the exact logo, quiet flag, typography, action rows, copy and all functionality.
**Placement:** One optional object in the welcome composition (drink), Service heading (bell), and unjoined Table match heading (ball). None on menu, check/payment, active game or results. Decorative empty alt/aria-hidden semantics; no animation, pointer interception or essential labels. Suppress an object at narrow widths when the existing hierarchy would be crowded. The drink is illustrative atmosphere, never a menu-item photo.
**PASS:** Actual-pixel and alpha inspection, minimal derivatives, same-state responsive review, relevant navigation/game/fallback checks, lint/types/build, saved Library screenshot and local commit.
**State:** DONE locally. All supplied sources inspected and preserved; three alpha WebP assets total 112,198 bytes. Responsive/placement/full-flow/touch/fallback checks, lint and production build/types passed. Review saved as libfile_93165964f8888191a45d137a6b60a366. See OPERATIONS/MARACAIBO_OBJECT_ART_REVIEW_20261003.md. Publication remains held.

## [x] Maracaibo editorial refinement - October 3

**Authority:** Anthony requested "Make it look cooler" after cb258b16. Local visual refinement, validation, screenshot and commit only; no publication approval.
**Scope:** Preserve exact logo, Venezuelan pride, EAT. PLAY. Stay., four actions, existing object assets, functions/pricing and truthful limitations. Create a cohesive kitchen-and-cocktails poster composition with dominant heavy type and baseline-staged drink, quieter actions, strong sans inner headings and purposeful service/lobby objects. No new assets, fonts, dependencies or services.
**Design:** Near-black #0B0B0C, off-white #F5F5F1, muted #B6B6B0, rules #303032 and amber #E7A551. Existing Geist display/controls, Georgia only for Stay. Asymmetric headline versus quiet action column; no floating stickers, image boxes, rings, neon or motion ornament. Geometry, touch targets, focus and reduced motion take precedence at narrow widths.
**PASS:** Inspect same-state captures, responsive guest flows, art-failure fallback, scoped lint and production build; save a native Library screenshot and local commit. Preserve source/evidence and canonical dirty work. No push, PR, merge or deploy.
**State:** DONE locally. Final build/types/lint, 30 responsive views, 88 placement checks, 30 flow checks, 11 targeted checks and touch/artwork fallback passed. Review saved as libfile_57b546a51edc8191a6997803438e4b56. See MARACAIBO_EDITORIAL_REVIEW_20261003.md. Publication remains held.


## [x] Maracaibo concurrent football — October 3

Authority: Anthony explicitly requested inspection, comparable-game research, implementation and merge. This supersedes the earlier visual-only scope and publication hold for this task.
Scope: Maracaibo-only four-phone table match with isolated seating codes, reserved roles, bounded peer-to-peer gameplay, recovery, computer seats and touch controls. Preserve the approved branding, table QR routes and independent menu/service/payment flows. No new paid service, credentials, database migration or payment activation.
Execution: The Work Mode Linux workspace is the available isolated checkout; the Windows data-center path does not exist here. Feature branch only; PR merge after final verification is explicitly authorized.
Acceptance: concurrent room/role isolation, malformed/stale input handling, host departure, replay, bounded queues and signaling, mobile/desktop browser play, scoped lint and production build. Record actual-phone/network limitations.
State: implementation complete on the feature branch. Twelve controller checks, 40 rooms / 160 simulated phones, full browser round/replay and failed-network fallback pass; final readiness/preview verification and exact-head CI precede the explicitly authorized merge. See MARACAIBO_MULTIPLAYER_REVIEW_20261003.md. Live device/network capacity remains uncertified.

## [x] Maracaibo geometric header wordmark - October 4

Authority: Anthony requests name lettering to match the supplied logo. Raster attempts failed quality; the delegated follow-up authorizes newly authored code-native geometric SVG typography as an interpretation, not an exact font claim.
Scope: Only the header name and necessary responsive/fallback rules on current main 340c0ff. Preserve existing real badge, approved display brush lettering, body/utility type, all layout intent and functions. No generation, dependencies, reliability work, publication or deployment.
Acceptance: Scoped lint/types, matching desktop/mobile before/after captures, 320px fit, retained name text and image-failure/forced-color fallback. Save final screenshot and vector to Library; local commit only.
State: DONE locally. Scoped lint and TypeScript, stable desktop/mobile comparison, 320px fit, accessible name and image-failure/forced-color fallback pass. Review screenshot libfile_e0986cb21e94819196bca9c321d7e337; SVG libfile_d244b25ac9e081919ba65a74c695e1b7. See MARACAIBO_GEOMETRIC_WORDMARK_REVIEW_20261004.md. No publication.

## [x] Maracaibo subtle flag wave - October 4

Authority: Anthony asks for the existing Venezuela flag to wave. Local implementation/review only.
Scope: Transform-only cloth-like wave on existing flag pixels; reduced-motion static; preserve colors, eight stars, layout and touch targets. No new assets, dependencies, broad tests, traffic/reliability or staff integration.
Acceptance: Scoped lint/types, mobile/desktop render, transform motion with stable layout, reduced-motion static, original flag unchanged. Confirm water preview behavior read-only.
State: DONE locally. Scoped lint/types, mobile/desktop motion and layout, reduced-motion static and read-only Water preview checks pass. Review libfile_81d14fcef2e08191a8b7890d5e3304f7; see MARACAIBO_FLAG_WAVE_REVIEW_20261004.md. No publication.

## [x] Maracaibo actual cloth ripple revision - October 4

Authority: Anthony rejected the published rigid sway and requests actual cloth animation. He permits changing the image provided it remains Venezuelan. Local revision and moving Library preview only; no publication until review.
Scope: Clean code-native yellow/blue/red flag with eight white stars in the blue stripe; joined deforming sections, subtle moving light, static reduced-motion mode. Preserve layout, other artwork, traffic and paused reliability. No services, generation, dependencies, gameplay or staff integration.
Acceptance: Scoped lint/types, mobile/desktop non-rigid deformation and reduced-motion checks; real short moving preview in Library before publication.
State: DONE locally; awaiting this revision's review. Joined SVG sections deform over 4.8 seconds then rest; new code-native Venezuelan artwork has three stripes and eight stars. Scoped ESLint/types, 390/1440 layout/deformation and static reduced-motion checks pass with no runtime errors or application writes. Actual six-second moving GIF: libfile_1e69a19097d48191a4d0d4cc7f917202. See MARACAIBO_FLAG_RIPPLE_REVIEW_20261004.md. No push, merge or deployment.

## [x] Maracaibo smoother fabric realism - October 4

Authority: Anthony asks for a more realistic flag after reviewing the GIF. Local refinement from 5f57b4b only. Scope: existing textured Venezuelan artwork, continuous deformation, soft fold lighting and subtle free-edge flutter. Preserve colors, eight stars, layout and static reduced motion. Acceptance: targeted lint/types and desktop/mobile render/fallback, actual moving Library preview. No publication, new dependencies or unrelated work.

State: DONE locally; awaiting review. Existing textured flag now receives smooth continuous shader deformation, directional fold lighting and small free-edge flutter. Scoped ESLint/types, 390/1440 render/motion/reduced-motion and context-loss fallback pass. Actual six-second moving GIF: libfile_acd4f8bd40f081918c60cb4096c2080f. See MARACAIBO_FLAG_REALISM_REVIEW_20261004.md. No push, merge or deployment.

## [ ] Publish approved realistic Maracaibo flag with header/footer placement - October 4

Authority: Anthony explicitly approved publishing realistic preview and requested top flag plus Fina Calle footer logo. Scope: move flag into header, remove duplicate Play placement, Brought to you by + existing authentic transparent Fina Calle emblem + Website experience copyright. Preserve all operational preview disclosures and unrelated work. Acceptance: targeted lint/types, desktop/mobile/reduced-motion/footer and approved flag check; draft PR, exact-head CI/Vercel, guarded merge, exact-SHA production/live asset verification.

State: implementation verified and publication authorized; draft PR / exact-head CI and Vercel / guarded merge / production receipt remain. Screenshot libfile_f6911bf1007c8191a7ed5725c474da91; scoped lint/types and 320/390/1440 checks pass. Local Webpack build encounters unchanged Bodega route-export issue; standard release checks are mandatory. See MARACAIBO_FLAG_HEADER_FOOTER_RELEASE_20261004.md.

## [ ] Publish approved Maracaibo tequeno and keeper cartoon presentation - October 4

Authority: Anthony requests tequeno vinotinto shooter against satirical Maduro keeper and sad reaction after conceding. Parent supplies approved AI sprites. Scope: genuine assets, smooth existing image movement and goal-only expression; preserve engine, controls, scoring, hits and other venues. Acceptance: scoped lint/types, responsive game/art/goal-save-miss/reset/replay/fallback checks and actual moving Library game preview. Anthony approved placing and merging the reviewed sprites at 22:38 UTC; exact-head CI/Vercel, guarded merge and production verification are required. No multiplayer/reliability work.

State: implementation and scoped lint/types/render/outcome/replay/fallback checks pass. Moving review: libfile_eab3200ea4808191be122e13f1de644a. Release gates and production receipt pending. See MARACAIBO_PENALTY_CHARACTERS_REVIEW_20261004.md.

## [x] Local Maracaibo quieter branding and stronger flag - October 4

Authority: Anthony requests removal of Eat. Play. Stay., slightly smaller prominent wording, larger flag with stronger realistic fabric motion, and Venezuelan Food beside the restaurant branding. Local implementation and review only; prior PR308 publication authority does not apply. Scope: welcome/header/display scale and existing flag shader; preserve authentic badge, characters, controls, operational disclosures and unrelated work. Acceptance: matching desktop/mobile before/after views, reduced-motion/fallback, uncropped fabric/stars, scoped lint/types and local review artifact.

State: DONE locally, ready for review. Three visual files only; scoped lint/types, 320/390/1440 comparison/navigation/reduced-motion and 120-frame unclipped shader/context-loss checks pass. Moving preview libfile_3daec1c4aa58819196d0657763df31f7. Production compilation passed; full build blocked by unchanged BodegaBillingContent route export. No publication. See MARACAIBO_BRAND_REFINEMENT_REVIEW_20261005.md.

## [ ] Fix Bodega route export and publish approved Maracaibo refinement - October 5

Authority: Anthony expressly approves Bodega build fix and Maracaibo merge. Scope: one invalid route export and already reviewed 68d9e28 visuals; retain billing terms/payment behavior and other work. Acceptance: affected billing checks, lint/types/full build, draft PR/exact-head gates, guarded merge and production/live proof. No credentials/configuration/database/reliability changes.

State: both invalid page helper exports corrected by removing only export; full production build, scoped lint and 21 synthetic billing checks pass. Reviewed 68d9e28 visuals remain. Draft PR/exact-head release gates and production proof pending. See MARACAIBO_BRAND_BILLING_RELEASE_20261005.md.

## [x] Command Center campus - 2026-10-05

**State:** LOCAL DONE - full build PASS; scoped release authorized and in progress
**Authority:** Anthony confirmed target; delegated local implementation overrides stale queue gate for this task.
**Branch base:** origin/main 144aa513633227b153432eb2687e21647ba96554; codex/command-center-campus-20261005. Original stale local base: b731744.
**Scope:** /command-center only; retain routes and authorization.
**PASS:** Reference-informed isometric campus, five selectable departments, existing links, honest data labels, search, keyboard/list/mobile/reduced motion, scoped lint/build and before/after browser evidence.
**RELEASE AUTHORITY:** Anthony explicitly said “merge the command center”; publish this scoped PR, require successful exact-head checks, merge without bypass, then verify production.
**STOP:** No secrets, access changes, migrations, new services, unrelated updates or check/protection bypass.

## [x] Local Maracaibo multiplayer sideline redesign - October 5

**State:** LOCAL IMPLEMENTED AND FOCUSED VERIFICATION COMPLETE - final-source build, matching views, forced fallback and resize pass. Integrated table navigation timed out at 15 seconds; physical multiplayer remains unverified. Local review commit only; no release authority.
**Authority:** Anthony requests side-view bigger players and approves the low-angle direction. Delegated scoped implementation overrides stale queue gate.
**Base:** origin/main 6f7c66b (PR312); codex/maracaibo-multiplayer-sideline-20261005.
**Scope:** Multiplayer-only low sideline view, upright larger characters, shared projection and touch mapping; compatible researched presentation/control best practices. Preserve four roles, depth axis, auto shooting, simulation/network contracts, QR routes and solo PR311. Exclude paused reliability abb2667, DB migrations and new services.
**PASS:** Both goals visible; coherent feet/ball/goals/shadows/lanes and inverse pointer geometry; enhanced and primitive paths; same-state mobile before/after captures; focused geometry/control checks, scoped ESLint and production build; native Library preview and honest real-device limitations.
**STOP:** No push, merge, deploy, paid generation, secrets, access or external sends. No material gameplay change without concise plan/approval.

## [x] Local multiplayer viewport and home underline refinement - October 6

**Authority:** Anthony requests fullscreen multiplayer like solo, small Back to menu, and removal of home wording underlines. Extend 278321e locally.
**Scope:** Phone viewport/safe-area multiplayer layout and home-only decorative lines; preserve side-view projection, controls, roles, simulation, session reliability findings and solo. No publication.
**Acceptance:** Readable home glyphs without decorative strokes, viewport fit with controls outside the pitch, Back to actual menu and focused source/lint/build/browser evidence. Record integrated navigation/device limitations.
**State:** LOCAL DONE; original component UI and scoped ESLint pass; final-source production build/types and integrated Next practice/menu gate completed in the subsequent broadcast refinement. No publication. See MARACAIBO_MULTIPLAYER_BROADCAST_REVIEW_20261006.md.

## [x] Local Maracaibo larger pitch and original broadcast finish - October 6

**Authority:** Anthony requests more fullscreen pitch coverage and polished original soccer broadcast presentation. Extend local c32a29e; no release authority.
**Scope:** Multiplayer projection/materials/stadium/shadows/net finish/compact score strip. Preserve existing character identities, four roles, canonical movement and auto shooting. Optional approved existing grass raster; primitive fallback. No solo, reliability, DB or generated art/service change.
**State:** LOCAL DONE, VERIFIED. 1,008 geometry/19 controls, scoped lint/final-source types/build, portrait/landscape/clip/fallback/touch/menu checks and integrated built Next practice/menu pass. Native built-route screenshot libfile_597cb82ea2508191ac823735caf4db06; landscape libfile_e87b482dc4388191b2b4e70136e10667. All owned processes closed. Local review commit only; physical multiplayer/real-device performance remain unverified. Details: MARACAIBO_MULTIPLAYER_BROADCAST_REVIEW_20261006.md.

## [x] 2026-10-07 — Fina Calle Discover local prototype
State: DONE — VERIFIED LOCAL ONLY
Authority: Anthony requested building the local-discovery site after approving categories, map, national travel structure and gamification; parent delegated local-only work.
Base: origin/main 055bce6; codex/fina-calle-discover-prototype-20261007.
Scope: isolated noindex /demo/discover, fictional Virginia Beach merchants/offers, geographic map/list, city and destination saving, offer simulation, passport/trail/badge and browser-only Reset Demo. No real signup, client offers, backend, installations, push, merge or deployment.
PASS: responsive usable demo, conspicuous sample terms and simulated state, no real verification or rewards; targeted state tests/lint/type/build and phone/desktop interactions/screenshots pass after the heavy-process slot is granted.
STOP: do not launch builds, browser, server or tests before parent grants heavy-process slot. Current source preparation is not verification.

## [ ] 2026-10-07 - Publish Fina Calle Discover
State: LOCAL CHECKS PASS; RELEASE PENDING
Authority: Anthony explicitly requested publication under Fina Calle at 16:07 UTC: Set a / under fina calle and publish it please make sure all of the code works and we will give it the image direction latter.
Scope: canonical /discover, /demo/discover permanent redirect, no visual redesign, existing fictional/noindex/browser-only demo boundaries. Test state/navigation/filter/map/city/offer/passport/persistence/reset/mobile behavior, push feature branch, open PR, exact-head CI, merge and verify canonical production route.
Base reconciliation: merged origin/main aee13503 (published Project Seed PR315); preserved both append-only records. Seed runtime matches main. Recheck main before merge.
PASS: local targeted tests/lint/type/build and mobile/desktop flows pass; exact PR head CI passes; merge and production deployment map to verified commit; canonical /discover and old-route redirect work with demo/noindex metadata.
STOP: no builds or browser before parent grants heavy slot. No spending, credentials, new services/accounts or security changes; do not bypass approval rejection.

## [x] Project Seed layout aligned to Bodega - October 7

Anthony requests Project Seed's layout match current Bodega. Local revision only from main 055bce6 in codex/project-seed-bodega-layout-20261007. Inspect real Bodega/Seed screens and shared structure. Match featured product/navigation/menu/spacing/sticky game layout while retaining approved Seed ube/cream/cold-foam typography, supplied logo, authentic product photos/labels/menu/prices and demo/noindex. Do not copy Bodega content or change Bodega/game mechanics. Previous publication approval does not apply to this revision. Relevant lint, Seed checks, production build and desktop/mobile comparison with Library screenshots. One heavy process at a time; no installations/spend/security changes; preserve unrelated work.

**State:** LOCAL DONE. Seed-only Bodega layout structure with approved Seed identity/content preserved. Targeted lint, Seed checks, final-source build/types, diff and desktop/phone production review pass. Screenshots confirmed in Library; IDs/unrun checks in ASSET_REGISTRY/PROJECT_SEED/BODEGA_LAYOUT_REVIEW_20261007.md. Owned processes stopped. No publication.

**Contrast follow-up:** Seed skip-link white/cream finding confirmed and corrected in scoped CSS. Footer finding already fixed by signature backing in 1fa0f046. Source/diff and contrast arithmetic pass; final-source build and focused-link/browser evidence PENDING parent process-slot grant. No owned processes, publication or Bodega changes. See CONTRAST_FOLLOWUP_20261007.md.

**Final contrast verification:** COMPLETE on runtime e27b92c5. Final build/types and desktop/phone keyboard skip-link focus, Enter clearance, footer backing/fallback/rig source checks pass; four verified Library evidence IDs in CONTRAST_VERIFICATION_20261007.md. Slot released, owned processes stopped, tab closed/viewport reset. Local only; no publication.

**Publication authority — 2026-10-07 16:09 UTC:** Anthony explicitly requested “And publish project seed as well please” after reviewing the Bodega-style layout. Publish this scoped branch including 1fa0f046 and e27b92c5 through a PR, successful exact-head CI, merge without bypass, then verify production. Final local source/build/desktop/phone checks complete; all owned processes stopped and heavy slot free for Discovery. Preserve demo/noindex, authentic Seed content, unrelated clients and existing main work. No credentials, spending, new services or protection changes.

## [x] 2026-10-08 - Discover reciprocal messaging
State: VERIFIED LOCAL, READY FOR PUBLICATION REVIEW. Anthony approved making the business/creator exchange explicit while preserving the passport/travel theme. Base origin/main 8027217, codex/discover-reciprocal-messaging-20261008. Scope: concise two-sided paths, all sample offer perks/posts/deadlines/disclosures before claim, honest content and completion stamps; guarded claim/proof prerequisites and repeat clicks. PASS: targeted state/lint/build/types, desktop Chrome and phone-sized Chrome flows, persistence/navigation and same-state before/after captures, Library receipts. STOP: no push/merge/deploy, dependencies, accounts, spending or data collection; preserve other clients.

## [x] 2026-10-08 - Discover visual-first refinement
State: VERIFIED LOCAL, UPDATED PUBLICATION PREVIEW. Anthony requested less wording and stronger visual storytelling, superseding the prior preview. Continue 574eafe on codex/discover-reciprocal-messaging-20261008. PASS: concise accessible visual perk-post-stamp exchange, two working audience paths, material fictional terms still before gated claim, preserved state/map/categories/client pages; final state/lint/build/types and headed Google Chrome desktop/phone/320px/contrast review with updated Library previews. STOP: no push/merge/deploy, spending, installations, accounts or collection.

## [ ] 2026-10-08 - Discover visual publication
Anthony explicitly approved publishing the reviewed visual revision 454629d4dd897d52f4f131fe136ede0f361702e4 ("Yes please"). Publish only codex/discover-reciprocal-messaging-20261008 through normal PR, successful exact-head checks and existing Vercel Git deployment. Current main remains 8027217; no reconciliation conflicts and no pending Project Seed correction included. Final local checks and production browser verification required. No new services, spending, credentials or real offers.

## [x] 2026-10-08 - Discover legacy terms migration
Anthony explicitly approved fixing and publishing the diagnosed PR317 legacy-terms gap ("Yes fix all please"). Base main 03461c9; isolated codex/discover-terms-migration-20261008. Add persisted current terms version under the existing browser key; restart only outdated unfinished claims, preserve saved places/destinations and historical stamps. Cover each legacy stage, current reload, prerequisites and duplicate redemption. Retain visual design/demo boundaries and other clients; no Seed/Colattao changes. Normal exact-head PR CI/merge/existing Git deployment, then isolated synthetic Chrome desktop/mobile verification. No personal browser data, new services, accounts, credentials, installations or spending.

State: LOCAL VERIFIED; PUBLICATION AUTHORIZED. Final state/lint/build/types and isolated Chrome desktop/390/320 legacy/current flows pass. Only Discover state/test and coordination records changed. Exact-head CI/merge/live verification pending. Review: DISCOVER_TERMS_MIGRATION_REVIEW_20261008.md.

## [x] 2026-10-09 - Olympia unpublished local prospect demo
Authority: Anthony delegated local-only prospect implementation; earlier task creation failed. No prior Olympia branch/worktree found in inspected local/remote/task surfaces. Branch codex/olympia-prospect-demo-20261009 from origin/main 4b9aba7; sibling isolated worktree, canonical changes preserved.
State: LOCAL IMPLEMENTED, REVIEWABLE. Additive localhost-only /olympia menu and Juice Rush using existing VenueMenu and CafeRush architecture; supplied logos, explicitly illustrative art, provisional names, no prices/hours/fabricated claims. Scoped lint/types/build/source/HTTP and Chrome desktop/mobile repeated navigation/restart checks pass. Manual uninterrupted game completion and physical touch QA remain open; owner identity/content/rights approval still required. Review and Library evidence: OPERATIONS/OLYMPIA/2026-10-09/OLYMPIA_REVIEW.md and OLYMPIA_VERIFICATION.md.
STOP: no push, PR, merge, deploy, live-data changes, integrations, spending, commercial changes or business contact. Prospect only; publication requires separate approval.

**Olympia game QA follow-up:** Mouse catches now confirmed on exact committed runtime at phone dimensions; three restarts/three round navigation cycles and rerun lint/self-test pass. No runtime change. Normal-clock result remains blocked by measured controlled-Chrome throttling (48s real -> 1s game); touch APIs/physical phone unavailable. OLYMPIA_GAME_QA_FOLLOWUP.md documents exact limits and verified Library pointer screenshot. Local only.

**Olympia timer diagnosis:** Independent native RAF and Phaser trace quantitatively establish ~1Hz browser callbacks plus standard delta smoothing, with scene active/unpaused/timeScale1 and no test-clock override. Runtime unchanged after temporary passive observation. Normal foreground-window 45s result/replay path remains the minimal manual check. See OLYMPIA_TIMER_DIAGNOSIS.md and its raw evidence; preview restart instructions clarified. Local only.

**Olympia photo/campus revision - partial:** Anthony approved real Instagram images, chopped-cheese emphasis and the exact proposed line "Proudly serving the CNU community" for a private presentation. Olympia-only collegiate page/CSS prepared; existing standard game/gates/assets preserved. Current lint/self-test/types/full build/HTTP pass. PHOTO BLOCKED: all three exact supplied Library materializations returned HTTP 403, no bytes inspected or assets selected. VISUAL BLOCKED: browser unavailable and browser inventory empty; no current mobile/desktop captures or browser flows. Previous screenshots are historical. Full requested photo-led revision remains OPEN. See OLYMPIA_CAMPUS_PREPARATION.md for exact identities, checks, blockers and resume steps. No publication authority.

**Olympia remake IN:** Anthony explicitly requests examination and remake of the existing local draft, using Bodega care/polish benchmark without cloning. Olympia-only page/art/styles and justified local presentation changes; preserve shared architecture/standard game and noindex/local gate. Acceptance: subject-specific visuals, minimal words, legible provisional menu, 320/390/desktop/keyboard/reduced-motion/game entry-exit and final lint/types/build. Browser tab creation currently restricted; original photo403 remains real. No public action. Review plan: OLYMPIA_REMAKE_REVIEW.md.

**Olympia remake OUT:** LOCAL SOURCE IMPLEMENTED, BUILD/HTTP VERIFIED; FINAL VISUAL/INTERACTIVE ACCEPTANCE BLOCKED. Subject-specific deli counter presentation, unedited actual logos, labeled original temporary artwork, approved CNU assumption, open menu and compact standard-game chooser. No shared engine/component/data/dependency changes. Final lint/self-test/types/build, production route/content/gate smoke and source-diff checks pass. Browser creation restricted in standalone sidebar; no new page captures/Library IDs. Three photo inputs still403/uninspected. Historical pointer/timer/touch limits unchanged. Owned servers stopped. See OLYMPIA_REMAKE_REVIEW.md and evidence. No publication or external action.

**2026-10-12 Olympia navy IN:** Anthony requests textured nonwhite background and immersive real-store atmosphere; later authorizes publication and Astra visual review. Continue7696498 clean existing branch. Private accessible reviewer photo use allowed with credits; unresolved-rights photos must be replaced for public release. Destination confirmation pending; no QR encoded to guessed/localhost destination. Read actual assets/current source and captured Chrome desktop/390 before views. Astra review initiated with requested model. Preserve other clients/standard game; no outreach/spend/new permissions/live customer systems.

**2026-10-12 Olympia navy OUT/checkpoint:** Textured full navy, cream/orange food-first display, quiet approved CNU copy, bigger controls/notes and adaptive tablet layout implemented; local skip/overlay contrast repaired. Actual gpt-6-astra review agent returned before-pixel recommendations and edited-source review; final rendered approval pending. Lint/types/game-menu contract/final full build/HTTP gates/content cycles and source diff checks PASS. Real-photo immersion incomplete: Google listing verified, reviewer leads recorded but gallery control/downloads blocked; no reviewer bytes integrated or public license inferred. Chrome later disappeared; Edge task-tab timed out. Before1440/390 captures only, current320/390/desktop/game/touch/normal-clock checks UNRUN. Publication is authorized but exact domain/path unanswered; gate intact, QR held, no push/PR/main merge/deploy/live URL. See2026-10-12 OLYMPIA_NAVY_REVIEW.md, ASTRA_VISUAL_REVIEW.md and OLYMPIA_PHOTO_REFERENCES.md. Canonical unrelated work preserved; owned processes stopped.


## [ ] Pocket Cafe isolated Fina Calle demo - 2026-10-10
State: PREVIEW PUBLICATION AUTHORIZED; remote deployment pending.
Authority: Anthony explicitly approved a separate protected Fina Calle branch preview, requested publication without further testing and then requested a retry. Optional gameplay/local build checks waived for publication; Anthony will test.
Base: origin/main 4b9aba7. Branch: codex/fina-calle-pocket-cafe-demo-20261010.
Scope: isolated /demo/pocket-cafe route, static game/assets/notices, provenance/docs, commit/push of this branch and existing Vercel project's protected remote preview build.
Completed checks and limits: APP/web/docs/demos/pocket-cafe/QA.md.
STOP: production merge/promotion, live Colattao or customer/reward changes, new spending/services/access, protection changes or secrets.

## [x] Pocket Cafe actual 3D models - 2026-10-10
State: LOCAL COMPLETE; checks passed; protected branch preview push authorized and next. Remote READY/commit receipt will be recorded in the task handoff.
Scope: DEMOS/pocket-cafe editable game; APP/web/public/demo/pocket-cafe/game runtime/models; isolated wrapper/checks/docs; existing demo branch commit/push and Vercel preview only.
Preserve: rules, points, growth, levels, sinking, reward isolation, original source/model pack. Owner tests gameplay; no exhaustive QA or local full Next build.
STOP: current live Fall Colattao, other client routes, main/production, rivals/difficulty changes, spending, installs or access/protection changes.

## [x] Pocket Cafe source-faithful 3D correction preview - 2026-10-10
State: INTEGRATION VERIFIED; protected branch push authorized, READY receipt follows in task handoff.
Authority: Anthony's authenticated user message at 16:25 UTC, "publish it please", following the Astra-led corrected model review. Existing demo branch only; owner likeness acceptance is not claimed.
Scope: replace the three demo GLBs with corrected source-derived models, update measured visual bounds, remove duplicate single-cup tray, fit sharing trays; rebuild only the small game and publish existing protected Vercel preview. Preserve all core/rules/input/collision/growth source and original/corrected asset packs. No installs, access changes, production or live Fall Colattao changes. Exhaustive gameplay/local full Next build waiver remains; necessary asset/visual checks and remote deployment build only.

## [ ] Pocket Cafe owner-approved public release - 2026-10-10
State: RELEASE AUTHORIZED; exact-head PR CI and public deployment verification pending.
Authority: authenticated owner approval at 18:38 UTC, "Yes merge", explicitly answering permission to merge this demo into Fina Calle main and publish on the live Fina Calle website; public access without Vercel sign-in was disclosed. This supersedes earlier preview-only scope for this demo alone.
Scope: stale demo-footer publication wording, this branch PR, exact-head CI/build, merge to main and verify production READY/public /demo/pocket-cafe. Keep live Fall Colattao, unrelated application files/settings and private original archives untouched. Preserve attribution, genuine license caveats and demo/no-real-reward labels. No new services, spending or access changes. Optional exhaustive gameplay QA waiver retained.

## [ ] Maracaibo Spanish 300 voice demo — 2026-10-10
State: LOCAL READY; PUBLICATION BLOCKED pending Render workspace confirmation. Anthony authorized voice-only Maracaibo demo on +17573001118 and publication. Branch codex/maracaibo-voice-demo-20261010 from 55e3fc7. All local suites pass. SMS 300 remains Fina Calle; 666 voice/SMS remains VBFH. Next: confirmed workspace inspection, PR/CI and bounded merge, exact deployed revision/routing/Spanish verification. No new spend, credentials, carrier edits or unrelated deployments; actual phone audio requires human acceptance.

## [x] Maracaibo Street Football - 2026-10-11 owner-authorized release
Scope: isolated /play/maracaibo-street-football and generated runtime using current Maracaibo assets. Keep originals private; preserve live menu and games. PASS: focused simulation/control tests, remote lint/build, verified merge and production. Current state: DONE. PR322 merged as 7d363f6; final-head and post-merge CI passed; production READY; public runtime hashes and current assets verified. Browser transport blocker and pending collector/puzzle hosts documented in private RELEASE_EVIDENCE.json.

## [x] Maracaibo Street Football penalty-style revision — 2026-10-11
State: PUBLICATION AUTHORIZED; final verification pending. Anthony explicitly said "Publish it" after the prepared visual review. Scope includes this revision, branch push, PR, checked merge and existing live route. Existing Maracaibo penalty art and palette integrated into the five-a-side renderer; engine/controls unchanged. Types, small build, lint, simulation/control regressions and actual browser viewport captures pass with honest physical-touch/FPS limits. Evidence: APP/web/docs/demos/maracaibo-street-football/VISUAL_REVISION_20261011.md and private source VISUAL_REVISION_EVIDENCE.json. Push/merge of this scoped revision authorized; preserve all other games and original private archives. No spending, credentials, services, access expansion or check bypass.

## [ ] Street Football background compression - 2026-10-11
Anthony approved compressing the same artwork, visual parity checks and publication. Isolated from main3fa4ce8. Scope superseded by Anthony's 16:59 UTC direction: three TOTAL per team (keeper plus two outfield), much larger branded characters, coherent spacing/passing/shooting, and lighter same-art backgrounds. Preserve original penalty PNGs and every other game; no broad rendering rewrite. Draft PR first, focused visual/cold-load/regression checks, clean-install CI full build, then authorized merge and exact production verification. No spending/new access/unrelated changes; physical phone FPS not established by viewport checks.

## 2026-10-12 Olympia authorized public prospect release IN
Anthony authorizes publication through the existing company destination once mapping is verified. Authenticated Vercel project prj_Y9350Up2cl8sLjYBCZ05lM2lZ0E4 / team_MwMFazBLYzRGQnqRAJOPDPH3 owns verified finacalleos.com; its READY production deployment dpl_8k7YU2EtYV7KuHuxb6zmhzMCPWBz maps to exact repository main15ec17b. Publish only /olympia and /olympia/play as noindex prospect concepts with provisional content and original labeled illustrations. Remove obsolete local-only gate/copy; preserve all other clients, game rules, commercial terms, live data, services and access. Reconciliation retains both complete append-only histories. In-app browser recovered after Chrome focus-emulation timeout; rendered Astra review has no blocking composition finding, footer finish and responsive/game checks in progress. Require final local checks, exact-head CI, guarded PR merge and public deployment proof. No reviewer photos integrated, no photo permission inferred.

### 2026-10-12 Olympia actual DoorDash menu — BLOCKED extraction checkpoint
- Scope: Anthony supplied https://www.doordash.com/store/34805753 and requested actual menu incorporation plus existing authorized publication. Preserve other clients and accurate delivery-price labeling; no orders/accounts/spend/Google-gate bypass.
- Branch: codex/olympia-doordash-menu-20261012 in existing isolated worktree.
- Evidence: verified exact address/phone; 21 category names and 39 unique directly rendered menu entries in DOORDASH_MENU_PARTIAL.json. 31 canonical category entries plus 8 featured/most-ordered items; not full coverage, variants unknown. Source date 2026-10-12.
- Blocker: browser reconnect and fresh-tab timeouts after partial extraction; web reader inaccessible. No application files changed or menu revision published.
- Next: finish ordinary public menu capture, compare complete data, implement with DoorDash source/date pricing notice, required lint/build/browser review/exact-head CI/public proof. Existing production remains b852d109.
### 2026-10-12 Olympia selected DoorDash menu — implementation IN
Anthony explicitly authorizes shipping the 39 verified items as a clearly labeled selected menu with full-menu DoorDash link, source/date and delivery prices. Full menu capture remains incomplete. Genuine observed category memberships retained; no inferred variants or empty headings. Browser status check times out; stop repeated recovery, proceed with local/static/CI/public HTTP checks and disclose rendered-review blocker. Existing publication authorization applies. Preserve game/shared components/other clients/assets/dependencies.

### 2026-10-12 Olympia selected menu — READY LOCAL / REMOTE APPROVAL BLOCKED
39-item selected menu implemented, source and local HTTP checks PASS, Astra source review no blocker. Browser and completed lint/type/build results unavailable. Automatic approval review rejected push citing original local-only/no-PR scope; no remote action or workaround. Explicit approval required for pushing codex/olympia-doordash-menu-20261012, opening PR, merging after CI and deploying existing /olympia route. Coverage/remaining categories: OPERATIONS/OLYMPIA/2026-10-12/DOORDASH_SELECTED_MENU.md.

- Olympia 2026-10-12 follow-up complete locally: balanced Drinks layout, Astra rendered review, lint/types/source/HTTP/game checks passed. Full production build incomplete. Push retry denied; DoorDash photo approval states unconfirmed. See OPERATIONS/OLYMPIA/2026-10-12/DOORDASH_SELECTED_MENU.md.

## 2026-10-12 Olympia item details and photoreal references IN
Anthony at16:25UTC requested fresh photo approval, expandable item characteristics and a hyper-realistic depiction beside each dish. Continue existing authorized publication workflow after checks. Scope isolated Olympia UI/images/tests; preserve source menu data, shared game, other clients and navy identity. Native accessible disclosure controls, actual DoorDash reference likeness, clear generated-art labeling, no invented toppings/variants. Fresh original downloadMedia flow returned a new AVIF reference; no approval state or ID was returned. No Google gate access or alternate download route. Inspect actual bytes before any image use; report image coverage honestly. Earlier selected-menu release receipt preserved on local commit6609da9; new branch starts current origin/main820bcd6.

## 2026-10-12 Olympia dropdown-only RESUME
Anthony explicitly resumed only dropdown descriptions after the 16:40UTC STOP: "sorry keep going on the drop down and ill try to provide the images". Prior STOP terminated task-owned local build/type/server processes, preserved files and left published820bcd6 unchanged. Resume codex/olympia-item-details-20261012; publish dropdown revision through established approved PR/CI/merge workflow. Images remain out of scope pending user-supplied files: no searches/downloads/generation or permission requests. Existing source data, pricing, navy identity, shared game and other clients remain unchanged. Native disclosures for39items, visible names/prices, large targets, keyboard/focus and honest missing-description fallback. Use existing CI for full types/build instead of repeating slow local builds. Final focus-spacing and browser/public verification required.

## 2026-10-12 Olympia supplied photos and phone-first layout IN
Anthony supplied six Library photos and requested phone-first layout and publication after review/checks. New isolated branch codex/olympia-mobile-photos-20261012 from production69b1359; previous receipt remains onaae3567. Preserve39source-backed items/native dropdowns/navy identity/sharedgame/otherclients. Use actual supplied files only, no external downloads/generation; do not infer exact dishes/flavors. Materialization first failed download; one supported fresh retry with explicit consumer-local destination reached metadata application and failed AttributeError: module os has no attribute setxattr on Windows. The destination file is absent. No unsupported workaround or local file without required identity. Library read returned image pointers/captions rather than actual pixels. Photo integration/crop/compression cannot be verified yet; no photo assets copied into the app. Continue independently useful phone layout changes, honest partial status. Phone-first checks are the standing design default for this prospect.

## 2026-10-12 Olympia phone-first partial OUT - UNPUBLISHED
Independent phone layout prepared: early unique View menu/Play hero controls, >=52px targets, phone descriptions16px/1.6, source13px and narrow-screen Details text preserved for assistive technology. Astra caught duplicate hero CTA block; original post-figure block removed and uniqueness verified before final focused checks. Source menu39items/native disclosures, original assets, shared game and other clients unchanged. No photo bytes installed: supported Library retry fails AttributeError: module os has no attribute setxattr; final destination absent. Six exact Library identities retained in MOBILE_PHOTO_CHECKPOINT.md. No external photo search/download/generation or unsupported transfer workaround. New browser HTTP preview and one read-only recovery time out/reset; final rendered/mobile/keyboard/game-return checks remain unverified. Preserve local-only changes; no push, PR, merge or deployment. Published dropdown release remains69b1359. Separate collector-game work is outside this branch/scope.

## 2026-10-12 Olympia supplied-photo revision RESUME
Anthony explicitly authorized PUBLIC repository publication of six originals. Import only photo-01.png through photo-06.png from pinned c63151eb5d9ebc8961f9ffef05b16bbdbc2eb6cf; all six SHA256 hashes match. Pixels inspected. Preserve originals and prior mobile edits; use compressed responsive derivatives and general feature placement, no invented exact dish/flavor mapping. Existing authorized PR/CI/merge workflow applies after checks and Astra review. Separate sandwich draft is paused and its server stopped; no shared game, other clients or shared dependencies changed. Retain mobile-first as standing design preference.


## 2026-10-12 Olympia supplied-photo local verification
Six pinned originals and twelve optimized WebPs integrated; original hashes and actual pixels verified. Largest display copies total217670bytes versus2361519bytes originals. Focused ESLint, source contract and expanded local HTTP checks pass. Astra source/asset review finds no concrete blocker; rendered review remains pending. Browser documentation recovery, inventory and fresh local tab timed out/reset. No screenshots or repeated keyboard/game/navigation pass claimed. Keep production unchanged pending release gates. Details: OPERATIONS/OLYMPIA/2026-10-12/PHOTO_MOBILE_REVIEW.md.

## 2026-10-12 Olympia photo/mobile checkpoint OUT - REMOTE BLOCKED
Implementation809cdefb83b3efaf81d057128b4b2a104a633eff saved; hashes/pixels/crops, lint, source, local HTTP and diff checks pass. Astra source/asset review passes with rendered approval pending. Automatic approval review rejected feature push, citing original no-push/no-PR scope and insufficient later authorization; command did not run, no alternate write attempted. Parent read returned no turns. No PR/CI/merge/deployment. Browser transport blocks screenshots and interaction review. Task-owned3119server stopped. Need explicit feature push/PR/checked merge/deploy confirmation, CI build/types and restored rendered QA. Six originals now integrated from authorized pinned public Git source; previous Library blocker is resolved for this revision. See PHOTO_MOBILE_REVIEW.md.

## [x] Olympia sandwich collector draft — 2026-10-12
Authority: delegated user implementation request with full isolation. Scope: new DEMOS/olympia-sandwich, APP/web/public/demo/olympia-sandwich and this worktree's own operations records. PASS: frozen gameplay checks and bounded standalone build, provisional UI review; art pending accessible references. STOP: isolation lost, unsupported transfer workaround, active release conflict, external write or spend.

2026-10-12 continuation scope: integrate seven inspected generated assets and matching filling revision into the isolated game only. Preserve the six frozen files and original simulation callback. Local artwork/renderer draft only; publication excluded. Parent resumed website release: browser/build validation yielded until the next capacity grant.

2026-10-12 19:23 UTC Olympia game release authorization: Anthony explicitly requested "Now work on the game and merge it". Scope now includes isolated collector integration, reconciliation of main cf88cd5 / PR328, PR/CI/merge and exact public-deployment verification. Preserve Olympia menu/dropdowns/photos, existing Juice Rush and other client games. Seven generated assets integrated; source/core checks, TypeScript, scoped lint and standalone build pass. Rendered phone/landscape/fallback, pause, keyboard movement and replay reviewed; touch-tool interruption and physical-phone/max-tier limitations remain documented. No new services, spending or access changes.

2026-10-12 Olympia Sandwich Counter release preparation OUT: reconciled completed main cf88cd5 into isolated branch b6e46e8, retaining both append-only histories. Final standalone native-loader build and core/art checks pass; only obsolete bundles inside the new game were removed. One Olympia hero link selects the collector; existing Juice Rush section/route, 39 menu items, disclosures, photos and other clients remain unchanged. Ready for explicitly authorized feature push, exact-head PR CI, guarded merge and exact public deployment verification. Physical-touch/max-tier limitations remain in QA.md; recipe still provisional.

2026-10-12 Olympia Sandwich Counter release COMPLETE: PR329 merged after exact-head web CI and Vercel checks passed; merge4c50c5d048b51fea59eeff2d20e009be85dc1aa1. Post-merge CI also passed. Production dpl_BZzNuGpsAL4NJEsAr4xkKYqsU2pv READY with finacalleos.com alias. Public /demo/olympia-sandwich/index.html, JS, CSS and all seven WebPs return200 and exactly match committed bytes; HTML differs from Windows build only by Git's verified line-ending normalization. /olympia and /olympia/play return200 with new collector and preserved Juice Rush links. Public390px welcome/game inspected: seven images loaded, failed0, no horizontal overflow, pause works, menu return confirmed; owned review tab closed and viewport reset. Six frozen source files/original simulation preserved; 39-item menu/photos/other clients unchanged apart from one Olympia hero link. Recipe remains a generic bread/cooked-filling/cheese study; interrupted sustained touch, maximum-tier alignment and physical-device checks remain unverified. No active release blocker. Receipts: SANDWICH_RELEASE.json and SANDWICH_PUBLIC_VERIFICATION.json in OPERATIONS/OLYMPIA/2026-10-12.

## [ ] Olympia collector closer view and rival — 2026-10-12
Anthony explicitly authorized execution/publication at 21:13 UTC: closer phone perspective, sandwich contained by exact visible collection rim, harder round and AI rival, reusable opt-in standard. Inspect prior implementation; three inspected collector copies remain 60s / 1800,3800,6800 with no rival code. New isolated branch codex/olympia-collector-rival-20261012 from production main; preserve seven assets, website/menu revision, Juice Rush and other clients. Rules changes are now explicitly authorized for Olympia; original primitives/level catalog remain references, not a false claim of an unchanged simulation. Coordinate exclusive local build/browser capacity with parallel website task; reconcile latest main before merge.


## 2026-10-12 Olympia visual menu redesign IN
Anthony resumed the redesign and confirmed Command Center's visual-navigation principle, not its layout. At21:15UTC he authorized publication: "Excellent, thank you, and just let me know, publish everything, publish that, publish the game, and let me know when it's ready". This isolated branch starts main4c50c5d/PR329; preserve the separate game task, all39 menu records, prices/descriptions, six original photos and other clients. Scope: Olympia photo navigation, compact phone layout, native disclosures, local browser/Astra review, normal exact-head CI/PR/merge/deployment verification. No spending, services, access, commercial changes or business contact.

2026-10-12 22:22 UTC Olympia capture/layout follow-up IN: Anthony resumed execute/publish after a brief plan-only hold, then added1/2/3 independent rivals and waived waiting for live play results. Isolated codex/olympia-collector-capture-20261012 from main3af13e6. Scope:30% size advantage plus full-rim containment, earned score/growth transfer, immediate death/food-clear results;48/60/72 counters with more spaced food, open/tray/loop layouts and gather/contest/hunt-retreat AI. Preserve existing art, near-camera scale, menu and other clients. One focused local check pass and necessary artifact build; required remote CI; minimal READY deployment proof, owner playtest, no browser/preview loop.

2026-10-12 Olympia endings/camera IN: Anthony requested clear win/loss and steadier camera. Isolated codex/olympia-camera-results-20261012 from main ef198b2. Explicit outcomes/score/target/replay/menu, stopped simulation, fixed-angle constant-scale direct-follow camera with growth easing and world-edge limits. Preserve all rules/layouts/art/site paths. Source checks and one artifact build, mandatory remote CI, minimal deployment status; owner playtest. Separate PR332 tray-push review recorded for future triage, no collision rewrite. See SANDWICH_CAMERA_RESULTS_REVIEW.md.

2026-10-12 Olympia endings/camera OUT: source review and focused tests pass; TypeScript zero diagnostics; one native-loader Vite build50 modules in5.48s. New camera scale/direction/edge/pause/growth checks and135 alpha/rim cases, five result summaries, existing capture/layout suite and unchanged seven-art hashes pass. No browser/preview/install/full local web build. Required remote CI remains the publication gate; owner live playtest. Recipe provisional and separate unconfirmed tray-push review remain documented.

## 2026-10-13 Olympia textured category accordions IN
Anthony requested subtle background texture and expandable categories in the body, with existing visual navigation opening its target. Continue the explicitly authorized Olympia PR/CI/merge/deployment workflow. Branch codex/olympia-category-accordions-20261013 starts main379d315, preserving game PR333. Scope only Olympia menu UI and targeted contract checks; preserve39data records/prices/item disclosures, six photos and other clients. Design: retained navy10283f/creamf4f1e8/orangef36c21/yellowffd171, existing display/body/mono type; fine CSS grain; full-width category headings with native chevrons and independent item details. Signature sandwiches starts open so food/prices are immediately visible; other sections start collapsed and may stay independently open. Photo/category links open before native anchor scrolling, including hash navigation. No new asset, dependency, integration, service, spend, access or contact. Minimize local load: one focused check pass and bounded responsive review; full build/types in required CI; stop owned preview afterward.

## 2026-10-13 Olympia menu cleanup RESUME
Desktop recovered; existing local accordion/texture edits reconciled on codex/olympia-category-accordions-20261013, main still379d315/PR333. Anthony explicitly requested removing the entire Full menu on DoorDash / delivery date / in-store disclaimer block, every other visible DoorDash mention, and all arrows/chevrons, then merge and publish. Preserve actual39names/prices/descriptions/photos and latestgame; provenance stays internal, never relabel prices as verified in-store. Native category/item summaries use Show menu / Hide menu and Details / Hide details text. No3121listener remained on resume. Browser control/agent-browser unavailable in this session; use minimal focused checks and required CI, with rendered limitations recorded. This scope supersedes earlier visible source/arrow design requirements.

## 2026-10-13 Olympia menu cleanup OUT - READY FOR CI
Texture/category accordions and explicit source-wording/all-arrow cleanup complete. Focused lint/source checks and final local HTTP contract pass:39exactitems/prices, five categories, native item details, sixphotos/twelvevariants, no visible source wording/arrows or nested summary controls. GamePR333/data/assets/shared components/dependencies unchanged. Browser unavailable after reconnect; earlier390px/category-link pass predates final text/icon cleanup, keyboard sequence interrupted. Owned3121preview stopped (session13732); local resource window released to game task. Required remote CI and guarded PR merge/deployment next under Anthony's explicit authorization. Evidence: OPERATIONS/OLYMPIA/2026-10-13/CATEGORY_MENU_REVIEW.md.

2026-10-13 Olympia calm navy backdrop IN: Anthony requested the main-menu background because the fixed restaurant above the moving playfield felt uncomfortable, and explicitly authorized merge/publication. Work only in codex/olympia-calm-backdrop-20261013 from PR333. Replace restaurant/counter/horizon with the exact menu navy/static texture; preserve food, camera framing, results, capture, three levels/rivals and45s rules. Menu task retains first build/browser window; game source edits only until parent grants capacity. No menu-worktree writes or optional playtesting.

2026-10-13 Olympia calm backdrop OUT: parent granted the build window after menu PR334 production READY. Reconciled main c8b90f4 and retained both operation histories. Existing capture/level/source/art/camera/result checks pass, TypeScript zero diagnostics, one native-loader Vite build50 modules in3.14s. All seven art hashes unchanged; camera/rules/results/menu source match current main. Only game artifact rebuilt; no browser/preview/install/full local web build. Required remote CI followed by guarded merge and minimal production READY check; owner live playtest.

## 2026-10-13 Olympia open layout and original lettering IN - LOCAL ONLY
Anthony requested removing decorative lines/boxes, especially the CNU container, and original Olympia title lettering distinct from Maracaibo. New codex/olympia-original-lettering-20261013 starts currentmaina32c672, preservingPR334/335; existing checkout reused. No push/PR/merge/deploy authorized. Retain navy10283f/creamf4f1e8/orangef36c21/yellowffd171 and texture. Draw upright chunky vector capitals with rounded counters, irregular widths and offset crossbars from original coordinates; distinct from inspected Maracaibo slanted raster brush lettering. No renamed/copied font or worldwide uniqueness claim. Geist body/utility text and semantic headings remain. Use whitespace instead of section/item/nav rules, accent bars, dark header panel and green CNU badge; retain functional focus outlines. Small local lettering specimen, targeted checks, one preview, no game loops. Browser control/agent-browser unavailable; live mobile review may remain blocked.

## 2026-10-13 Olympia open layout and original lettering OUT - DONE, LOCAL REVIEW ONLY
Local revision complete on codex/olympia-original-lettering-20261013 from main a32c672/PR335. Removed decorative menu rules/boxes/panels and the green CNU container; wording remains. Added original Olympia Counter vector display lettering; retained accessible text, Geist body, navy texture, six photos, 39 items/prices/descriptions, disclosures and both games. No Maracaibo glyphs/assets copied. Focused lint, TypeScript, source contracts, HTTP menu/game/assets, preservation diff and one sequential production build PASS (51 static pages, both Olympia routes). One preview used port3121 and stopped; zero listeners. 320/390px lettering specimens inspected; these are not browser screenshots. Browser control/agent-browser unavailable despite desktop connection, so fresh layout/focus/disclosure/navigation checks remain blocked. Library helper failed before upload with prepared uploads unavailable; no attachment IDs. Review record and four local proof files: OPERATIONS/OLYMPIA/2026-10-13/ORIGINAL_LETTERING_REVIEW.md. No push, PR, merge, deployment, paid integration, business contact or live data change. Await Anthony's design review and later explicit publication authorization.
## 2026-10-13 Olympia reusable menu draft and floating Play IN - LOCAL ONLY
Anthony approved PR336 design as the menu draft and requested a scrolling Play box like Bodega/Colattao. New branch codex/olympia-floating-play-20261013 starts approved main eeafc98bba32040490166994def4dd265245e386. Document reusable structure/principles with Olympia assets kept local. Inspected Bodega's VenueMenuNav floatingAction/BodegaVibraLink and fixed safe-area styles; inspected Colattao local menu source22f403d and the checked-in menu reference (inline/footer Play entries). Use Bodega's existing slot with an Olympia-specific fixed anchor to current Sandwich Counter; keep Juice Rush and current inline entry. Design: approved navy10283f, orangef36c21, creamf4f1e8, yellowffd171; Olympia Counter Play lettering plus readable destination. The Play box is Anthony's explicit exception to the borderless layout. Reserve footer/focus clearance, mobile side/bottom safe areas and a72px minimum tap target. No new client effect, animation, integration or game change. Local edit/check/commit only; prior publication authorization is complete. Browser tool/agent-browser still unavailable; do not claim fresh visual proof.
## 2026-10-13 Olympia reusable menu draft and floating Play OUT - LOCAL DRAFT COMPLETE
Saved OPERATIONS/MENU_DRAFT_BASELINE.md, pinned to approved PR336/eeafc98, and linked it from the shared venue-menu README. Reusable structure/principles are documented; customer photos/logos/data/lettering remain separate. Added OlympiaFloatingPlay through the existing Bodega-style floatingAction slot: original Play vectors plus readable Sandwich Counter, orange/navy/cream,72px minimum target, phone safe-area insets and compact desktop placement. Normal anchor targets current Sandwich Counter; inline Sandwich Counter and Juice Rush retained. Bottom page/scroll space and visible focus safeguard footer/keyboard access. No animation, new effects, dependencies or game changes. Focused lint,39-item source contracts, protected-file comparison, one production build/TypeScript (51pages), and local HTTP/link/assets checks PASS. Browser visual scrolling/zoom/footer/focus checks remain blocked because controls/agent-browser are unavailable; no screenshot claimed. One3121production preview stopped, zero listeners. Evidence: OPERATIONS/OLYMPIA/2026-10-13/FLOATING_PLAY_REVIEW.md. Local commit only; no push/PR/merge/deploy. Prior publication permission was not reused.

## 2026-10-13 Royal Chocolate local demo IN
Delegated authority: isolated codex/royal-chocolate-demo-20261013 from main443de7d. New venue-only menu/game routes, original illustrations, no prices, no customer approval claim. Preserve current client menus/games and shared collector engine. Local checks, one build and commit only; no push/PR/merge/deploy/outreach/spend/services/credentials. See OPERATIONS/ROYAL_CHOCOLATE/2026-10-13/BRIEF.md.


## 2026-10-13 Royal Chocolate local demo OUT — COMPLETE, UNSENT
New /royal-chocolate menu and /royal-chocolate/play complete on isolated codex/royal-chocolate-demo-20261013 from main443de7d.10source-backed menu entries, no prices, native disclosures/floating Play, original piped display lettering and9illustrative SVGs5,094bytes. Three layouts116/170/232pickups,1/2/3rivals and increasing difficulty through unchanged owned collector standard; reciprocal size capture, clear win/loss, food-clear stop, drag/buttons/keyboard, pause/replay/fallback. Focused checks/lint/TypeScript and final53-page webpack build pass; initial malformed stylesheet build failure repaired (two attempts total). Existing client/core/shared/source/dependencies untouched. Bounded headless Chromium menu320/390/1440, game390inputs/pause/natural loss/replay/blocked-art and320/landscape ready captures pass,0page errors. Physical-device/Safari/sustained-touch/full human wins/max-growth/FPS/balance unverified; business content/identity/photo rights pending owner validation. Existing local Playwright used after CUA failure. No external photos incorporated.3137preview stopped. Source/provenance/hash/QA/screenshots: OPERATIONS/ROYAL_CHOCOLATE/2026-10-13. Automatic review rejected cross-thread checkpoint messaging; no send occurred. Final platform handoff reports status. Local commit only; no push/PR/merge/deploy/outreach/spend/services/credentials.

## 2026-10-13 Royal Chocolate publication IN — AUTHORIZED
Anthony explicitly answered Yes please to publishing the labeled Fina Calle prospect demo. Authorized feature push/PR338/required CI/merge/exact production verification. Initial5b40085 head pushed; currentmain443de7d has no newer changes. Initial CI38439982286 external-import Turbopack failure requires isolated path-only repair: unchanged owned engine/rules snapshots inside new Royal namespace, both checked against pinned source. No prior client/core/config/dependency/art/visual changes. Private Library save failed because prepare_uploads unavailable; no files/IDs/alternate URLs. No customer outreach, third-party photo reuse, spending, credentials or service changes.

## [x] Project Seed red signwork and dropdown revision — October 13

Authority: Anthony explicitly requested regenerated clean logo, red-led Philippine palette, Olympia-style category/item disclosures, smaller game icons, original Latin signwork titles, then merge/publish. Isolated codex/project-seed-red-signwork-20261013 from current main abe55dd. Preserve Royal/Olympia/other clients and concept/noindex/menu/prices/seasonal/game behavior. No fabricated menu labels, rewards, spending, services or access. Final focused lint/types/build/mobile evidence, exact-head CI, guarded merge and production READY verification required. One local heavy process, stop owned processes. Brief: OPERATIONS/PROJECT_SEED/2026-10-13/BRIEF.md.

State: IMPLEMENTED, LOCAL CHECKS COMPLETE; approved release next. Actual regenerated logo integrated in both headers, red/blue/ivory/gold, original Seed Sign Latin titles, native6/33 disclosures, unverified menu-feature labels removed,20% pickup scale. Final53-page build/types, scoped lint/Seed checks/contrast/protected source and bounded headless320/390/1440menu +390game/fallback pass. All owned processes stopped. Evidence: OPERATIONS/PROJECT_SEED/2026-10-13/REVIEW.md. No other client/shared engine/dependency changes.


## [x] Vital Vibes standalone menu concept - 2026-10-15
Anthony explicitly authorizes moving the reviewed Vital Vibes concept to /vital-vibes, feature PR, merge after checks and publication through the existing Fina Calle project. Branch codex/vital-vibes-live-20261015 starts current main7caa2db. Scope: a standalone GET document, original ready-to-serve art/styles/scripts, scoped contract test and brief documentation. Preserve every existing customer route, shared configuration, dependencies, auth and live data. Keep noindex and concise menu-confirmation notice; no invented prices/recipes/contact/hours, raw screenshots, ordering or payments. PASS: scoped lint, production build, responsive/keyboard checks, exact-head required CI, guarded merge, READY production and public route/assets proof. STOP: unrelated changes, spend/services/access changes or failing release checks.

## [x] Vital Vibes photoreal artwork and supplied logo - 2026-10-15
Anthony requests AI product imagery for all51 reference-menu names and faithful use of the newly supplied cup logo. Initial local-only scope is superseded by explicit approval to PR/merge/publish this artwork revision once ready. Isolated codex/vital-vibes-ai-art-20261015 from main67cedae. Preserve counter/layout/data/noindex, other clients/config/dependencies. Built-in image generation only, no paid API fallback/spend/services. Distinct item mappings and optimized mobile derivatives; AI-illustrative notice, no inferred recipes/allergens/prices. Use supplied visible logo faithfully and omit unreadable tagline, hand and story UI. PASS:51mapped assets, source/asset checks, targeted lint, responsive proof, required PR CI, guarded merge and READY/public proof. STOP on unrepairable generation, authorization rejection or unrelated changes.


## [x] Vital Vibes wording, company footer, counter artwork and disclosure reset - 2026-10-15
Anthony requests removal of visible AI-generation labels, authentic Fina Calle footer branding/copyright and this footer standard for future builds. Scoped local revision from main77815b0; preserve all 51 product images/menu data and substantive unconfirmed-menu/ingredient information. Later scoped request replaces only the decorative counter with one realistic material bitmap, replaces abstract loops with original decorative ingredient line art and removes the tan circle/cream arch. Include verified one-line ingredient reset. No other customer rollout or shared runtime/footer mutation; future standard documented in existing baseline. Complete local source/lint/build/browser verification and a reviewable commit. A new public push/PR/merge/deploy decision remains separate from the completed PR341 release. No spending.

Local completion: scoped selftest/lint, production build (54 static pages), six-viewport browser verification, actual footer/logo loading, ingredient reset, no overflow/cup clipping/JS errors and protected product/data/shared-source byte identity pass. Future-only footer standard documented; no retroactive customer rollout. Local review commit ready; remote CI/public push/PR/merge/deploy remain pending specific release authorization. Owned processes stopped. Review: `OPERATIONS/VITAL_VIBES/2026-10-15/FOOTER_COUNTER_REVIEW.md`.

## [x] Project Seed illustrated menu/game artwork — 2026-10-17 LOCAL REVISION
Anthony requested more animated, less realistic artwork. Isolated codex/project-seed-illustrated-art-20261017 from ea2f57e. Seven original transparent256px illustrations replace six photographic product cutouts and rendered Aswang via versioned filenames, including menu hero/Play icons and game. Logo/menu33items/prices/disclosures/rules/backdrops/otherclients preserved. Focused lint/Seed contracts/13-source-and-logo preservation/build54pages/types/8-case bounded production mobile+fallback review PASS. All task-owned servers stopped. No publication authorization. QR Library source download unavailable; QR unchanged/undecoded. Required screenshot Library upload unavailable before preparation; local screenshots retained. Evidence: OPERATIONS/PROJECT_SEED/2026-10-17/REVIEW.md.

## [ ] Jacksonville two prospect demos —2026-10-17
Authority: Anthony delegated local menu/game/QR artwork builds for verified Aji Ichiban and Elsa’s Place. Isolated codex/jacksonville-prospect-demos-20261017 from origin/main ea2f57e. Scope only new venue namespaces, new jacksonville-demos module, original assets and operations records. PASS: content/art/frozen-core tests, lint/build, mobile/browser evidence. STOP: push/PR/merge/deploy, services/spend/access/credentials/outreach. Final QR awaits stable reachable demo URLs and publication authorization.

Jacksonville checkpoint: LOCAL READY. Both menus/games, exact24names, original14SVGart, stationary3-level collector, footer/disclosures/Play complete. Contracts/scoped lint/final58-page production build/TypeScript and28screenshots with real emulated touch, keyboard, pause/results/replay/fallback PASS. Final contrast correction5.14:1/menu recapture PASS. Print300dpi/mobile surrounds are DRAFT with no QR. Public-source push/PR/CI/merge/deploy and finalQR remain pending explicit release authorization. Review: OPERATIONS/JACKSONVILLE/2026-10-17/REVIEW.md.

2026-10-17 PUBLICATION AUTHORIZED: Anthony explicitly answered the pending public repository push/PR/checked merge/deploy request: Publish and do the cuban coffe shop too please. Aji/Elsa may now be pushed on this feature branch, opened as a draft PR, checked at the exact head, made ready and merged after required CI passes, then publicly verified and QR finalized. Third Havana58 concept is separately authorized and must not delay these two. No spending/new credentials/access/customer-system edits/outreach.


##2026-10-17 Havana58 IN —BUILD/PUBLICATION AUTHORIZED
Separate codex/havana58-prospect-demo-20261017 fromd6922e8.18parent-verifiedToastmenu names, source-backedcharcoal/gold/coffee identity, no photos/logo reuse/prices/hours/ZIP/recipes. Newmenu/game/QRonly, preserveexternalToastflow with no integrationclaim; requiredtests/CI/checkedmerge/publicproof. No spending/access/credentials/customer-systemedits/outreach. Aji/Elsa release is independent.

Havana58 LOCAL PASS:18source-backeditems/6categories/originalgold-charcoalcoffeeart/frozen3levelcollector complete. Contracts/scopedlint/build60pages/types/browser320/390/1440/touch/keyboard/pause/results/replay/fallback14screenshots PASS. FeaturePR/CI/checkedmerge/productionproof/finalQR next under explicit approval. No other client/sharedengine/config/dependency change. Review: OPERATIONS/HAVANA58/2026-10-17/REVIEW.md.


## [x] Project Seed cream print concept and integrated footer -2026-10-17 LOCAL REVIEW
Anthony requested menu site match approved print and fix out-of-place footer. Existing isolated illustration branch retained; currentmain d4225ab already reconciled. Warm cream/burgundy, preserved prominent circular logo and lettering, two native bean accents, smaller burgundy Play, compact authentic Fina Calle credit/scoped current-year rights on page surface.33items/prices/disclosures/gamerules/assets/sharedcode/otherclients protected. Focused lint/Seed/15file+logo/contrast/final60pagewebpackbuild+types/3203901440productionbrowser review PASS. Six Library previews confirmed; owned3146server stopped. Supplied screenshot/print resolve but Windows materialization cannot install pixels (os.setxattr unavailable); trusted parent brief and identical existing before-footer capture used. No publication; prior push denial remains pending explicit clarification. Evidence: OPERATIONS/PROJECT_SEED/2026-10-17/cream-menu/REVIEW.md.

## [x] Project Seed product-category navigation and reserved Play dock -2026-10-17 LOCAL COMPLETE
Anthony requested categories by items like Vital Vibes. Inspected actual Vital Vibes product category selectors/dialogs; adapted into six Seed-only image links with visible verified category names/counts. Pointer/Enter opens native category and focuses it; Back returns focus;33items/prices/itemdetails preserved. Existing Seed artwork only; logo/cream/burgundy/integratedfooter retained. Cloud review's first-item Play overlap fixed with separate automatic-height menu viewport/dock layout rows. Focusedlint/contracts/12source+logo/unchangedfooter+art/final60pagewebpackbuild+types/3203901440all6pointer+keyboardtargets/firstitem+footer/enlarged159.78pxdock/hash/skip/game-return pass; no page errors/overflow. Five Library previews confirmed. Owned3146server stopped. No push/PR/merge/deploy; prior denial remains. See OPERATIONS/PROJECT_SEED/2026-10-17/visual-categories/REVIEW.md.

## [x] Traffic reporting pipeline - 2026-10-17
State: DONE (local preparation only; production activation blocked). User-authorized local implementation. PASS: per-site mapping, fail-open guest collector, read-only reports, calendar ranges, health diagnostics, inactive delivery, offline tests/build. STOP: no secrets, live mutations, deployment, email, paid features or deletion.

## [x] Mail-only report delivery and disabled scheduler - 2026-10-17
Scoped continuation on existing reporting branch/PR348. Separate token from shared cron, fixed verified owner recipient, one provider attempt/idempotency, yesterday and previous completed Monday-Sunday independently. Daily8amEastern Oct18-31; Mondays combine yesterday and independently queried previous completed week into one email. AfterOct31 Monday8am weekly only. Prepare scheduler disabled until approved test is read through cloud Gmail. Existing eight-column events must remain readable without health migration; missing health is unverified. No secrets, migration, deployment or send.

## [x] Preserve established drain during report/mail deployment - 2026-10-17
Parent requires unchanged existing Neon feed with optional new collector/monitor gates off. Verified production576c1ce/deployment7142021412. Freeze exact original parser/auth/sanitizer/registry/store/date/types privately; isolate reporting SELECT-only store. Only receiver import isolation, preview block and exception redaction may differ. Offline golden hashes/real in-memory SQL continuity pass; local build passed; exact-head remote CI/preview remain release prerequisites. No existing credentials/settings/drain config, live telemetry/SQL, merge or production action.

## [x] Sanitized traffic-mail failure diagnostics - 2026-10-17
Parent authorizes noncredential fixes supported by failed single-test evidence. Distinguish local configuration, HTTP rejection, provider response and uncertain transport using bounded allowlisted metadata; never emit raw errors/response bodies/headers/credentials. One attempt, no retries; existing ingestion and all delivery gates remain untouched/off. Offline tests and scoped lint; no new live send or enablement.

## [x] Preserve safe provider validation details - 2026-10-17
Parent's Vercel UI proves original request reached Resend and returned400; app trigger authentication succeeded. Authorizes offline minimal code/tests only. Check payload against official Resend contract, retain only bounded allowlisted provider category through authenticated route/client; no raw provider text or secrets, send, settings, push/deploy or ingestion changes.

## 2026-10-17 Owner account onboarding - local only
Authorized continuation from 388fa45: private account staging, verified owner association, safe menu adapter preview, owner request status and synthetic tests. No pilot chosen; no live onboarding, grant, migration, credentials, sends, automatic activation, push or deploy. Worktree codex/owner-request-audit-20261017 only.

### Owner account onboarding OUT — local preparation complete
Implementation, 231 focused/regression checks, build and mobile preview evidence complete; all activation remains off. See OWNER_ACCOUNT_ONBOARDING_20261017.md and OWNER_ACCOUNT_VERIFICATION_20261017.md. No chosen pilot or live owner enrollment. Public promotion/certified publishing adapter/readback, policy approval, hosted Auth/concurrency/advisors and routine rollout UX/diagnostics remain release requirements.

## Bodega selected pilot - local adapter IN
Anthony approved Bodega pilot selection with availability/display-order scope only. Implement and certify locally with fixtures; production permissions/enrollment/activation remain separately gated. Existing owner worktree only. Preserve menu visual/content source and other clients.

### Bodega selected pilot OUT - local implementation complete, 2026-10-18
Prepared default-off source/ID/deployment-bound controls for all 50 published entries; availability/order only, unchanged content/prices. Authenticated queue integration, explicit tenant scopes, worker preflight/CAS/fresh readback/owner acknowledgement, durable conflicts and inverse rollback. 69 core +117 Bodega SQL; 97 queue compatibility; existing account/actions/menu regressions PASS. Focused lint/full types/production webpack build/actual HTTP/mobile320/390 PASS. Release scope and owner identity prerequisite: BODEGA_OWNER_PILOT_20261018.md; evidence: BODEGA_PILOT_VERIFICATION_20261018.md. No production action, real-owner enrollment, migration/grants, sends, credentials, spend, push/deploy or automatic caller. All release gates default off. Integrate current main/mail changes and separately approve release/enrollment/activation.

## Bodega approved review-phase release IN - 2026-10-18
Integrate current main into owner branch, preserve traffic mail/collection, validate exact revision and release through CI/PR with all gates off. Approved protected queue/Bodega schema/grants only after target/schema/nonproduction prerequisites. Existing available Supabase inventory has no separate nonproduction environment; no schema mutation until prerequisite is verified. No owner email/authority/consent yet, no enrollment/publication/intake/execution/notifications/credentials/spend. Account-staging SQL excluded.

## [x] Spacious traffic email presentation - 2026-10-17
Anthony received the report and requests gaps, improved appearance and mobile readability. Parent authorizes template-only HTML/text implementation, preview, PR/checks/merge/deploy. Preserve counts, periods, subject, recipient, auth/privacy/cadence/ingestion and idempotency. Waiting/uncollected entries must prominently say Data not yet available; preserve recorded-zero detail and caveats. No extra test email or recurring activation. All delivery gates remain off. No external tracked assets, services, spending or migration.

Late scoped authorization21:58:43UTC: Anthony explicitly requests exactly one styled test after template checks/deployment. Add stable test-only preview revision identity to avoid colliding with the successfully delivered same-period plain report; recurring keys unchanged. Verify HTML/text Gmail readback, then close test gates and fresh deploy. No blind retry or recurring activation.

## [x] Local traffic-email identifier-state correction - 2026-10-17
Parent requests verification of PR350 review5560291731. Confirmed missing identifier diagnostics on unconfigured/query-failure reports become Not collected in HTML. Correct locally to distinguish unavailable/unknown from explicit successful zero-ID evidence; mixed failure/known-uncollected fixtures and HTML/text parity. Preserve counts/cadence. Local commit only: no push, PR, deployment, extra email or settings changes; avoid owner portal worktree.

## Owner open-layout release IN - 2026-10-18
Anthony explicitly requests deployment of completed work after stopping further design. Isolate six reusable visual files onto current main; exclude local owner sample routes/data, screenshots, SQL proposals and native tooling. Validate unchanged auth/actions, focused tests/build and exact-head CI, PR then authorized merge/deploy. All owner/Bodega/staging/notification gates remain off; no migration, enrollment, credential/configuration changes, sends or new features.

## [x] El Mariachi prospect menu/game - 2026-10-23
State: SITE PUBLISHED; PHONE SWITCH AUTHORIZED. Original scope: Anthony explicitly authorizes a premium /el-mariachi concept on Fina Calle, feature PR and merge to main through existing checked workflow. Isolated codex/el-mariachi-prospect-20261023 from origin/main d3743c2. Scope: new El Mariachi route/menu/game/assets and source/operations records only. Jacksonville ordering-source menu and six verified NC locations; official public logo/food imagery attributed as prospect assets, no commissioned-site/owner-approval claim. Keep checkout external. No customer contact, payment/POS changes, paid services, new credentials/access, traffic branch edits or unrelated sites. User requests Astra Ultra and no post-build tests/browser QA/smoke checks. Preserve mandatory lint/build and existing CI safeguards; disclose the verification conflict and unverified runtime/visual behavior. After site is ready, inspect existing demo phone and prepare bilingual AI persona; activate only if exact target is unambiguous and no other persona is displaced. No new number/spending/restaurant line or persistent credentials.

## Preparation-only hold - resumed 2026-10-23
The coordinating thread has paused publication, production-triggering merge and phone activation pending explicit user publishing approval. Reconcile existing source, local commit and PR preparation only. Earlier scoped release-intent notes do not override this latest hold. No post-build tests, browser QA or smoke checks; mandatory repository checks remain intact.
### El Mariachi local preparation OUT - 2026-10-23
Source implemented and preserved. Resumed dependency installation succeeded (415 packages). Mandatory scoped ESLint passed without warnings/errors; full production Webpack build passed compilation, TypeScript, 60 static pages and traces. Both feature routes appear in the build route table. Local commit and local PR description only. No post-build tests, browser QA, manual smoke checks or phone calls. Publication and phone actions remain pending explicit approval; no push, remote PR, preview, merge or deployment. Remote CI remains an unchanged future release prerequisite.
## Explicit publication authorization - 2026-10-23
Anthony answered Publish to the request to publish the El Mariachi demo at finacalleos.com/el-mariachi. This supersedes the preparation-only hold above. Proceed with the scoped branch push, PR, all existing required checks, merge and Vercel publication. Verify release through source-control and deployment metadata; no post-build browser/gameplay/smoke checks. After confirmed site deployment, inspect the existing demo phone and prepare the bilingual persona; activate only if its target and routing are unambiguous and no unrelated persona is displaced. No new number, spending, persistent access or restaurant-line change.
### [x] El Mariachi initial routing decision - resolved by explicit switch approval
Site PR354 merged to c5d45c0; Vercel production READY with finacalleos.com alias, PR/main CI successful. Live gateway registry maps 300-1118 voice to maracaibo-demo and 666-0078 to vbfh-info; shared 300 SMS remains fina-calle. No caller-selectable menu exists. Current no-displacement constraint prevents activation. Bilingual personality and unassigned standalone tenant draft prepared locally; no runtime file, number assignment, deployment, call or carrier change. Need explicit named-persona replacement authorization or approval for a selection flow preserving existing personas. See OPERATIONS/EL_MARIACHI/2026-10-23/RELEASE_STATUS.md.

### El Mariachi voice switch explicitly authorized - 2026-10-23
Anthony answered Switch please after being offered replacement of Maracaibo on +1 757 300 1118 versus a selector. Activate prepared El Mariachi on that exact voice-only override. Preserve the saved Maracaibo definition, all 666/VBFH configuration and shared/SMS 300/Fina Calle routing. No carrier, number, plan, credential or other-channel change. Reconciled current live registry with source before editing. Existing mandatory voice CI/typecheck remain intact; no post-deployment test calls or functional probes. Confirm Render commit/deploy and read-only runtime/registry configuration.

## [x] El Mariachi courtyard and hole game - 2026-10-23 LOCAL REVIEW READY
User requests regenerated faithful grilled dish, realistic Mexican architectural background and original hole-style swallow-and-grow game. Scope only El Mariachi route/assets plus required records; menu/location data, phone, other clients preserved. Parent supplies new images and shows dish first. Local branch codex/el-mariachi-courtyard-hole-20261023 from e670247; static/build checks allowed, no post-build browser/gameplay/smoke/calls. No push/remote preview/PR/merge/deploy this turn. Brief: EL_MARIACHI/2026-10-23/VISUAL_GAME_REVISION.md.

### El Mariachi visual/menu/game local preparation OUT - 2026-10-23
Exact approved Library dish and architectural images downloaded with metadata readback, alpha inspected and optimized; integrated with explicit imagined-setting/generated-food attribution. Jacksonville-only visible menu/game destinations, horizontal categories and one-open accessible menu accordions preserve all 260 items/prices, search and six source location records. Original Courtyard Sweep replaces rhythm modules, using owned primitive patterns and original procedural art. Scoped ESLint and full production Webpack/TypeScript/60-page/traces build PASS. Source hashes confirm menu/location/data/phone registry unchanged. Local commit/review only; no push, remote PR/preview, merge/deploy or phone change. User-requested browser/gameplay/post-build visual/smoke/call testing skipped; runtime/layout/difficulty remain unverified. Existing CI unchanged for any future authorized release.

## [x] El Mariachi category colors and top placement - 2026-10-23 LOCAL REVIEW READY
Screenshot-grounded narrow menu refinement: remove decorative green food-name band, put the category bar at the top of the menu, remove visible category/total item counts and apply stable green/white/red button tones with readable contrast. Preserve accordions/search, Jacksonville-only content, all 260 records/prices, approved images, game and phone. Local branch codex/el-mariachi-category-colors-20261023 from cfb7ffa. Required scoped lint/build only; no browser/gameplay/smoke/calls and no remote publication this turn.

Local preparation complete: two screenshots viewed; exact green decorative strip removed; tricolor categories first in the menu; visible counts removed; accessible search/accordion behavior preserved. Source review, contrast calculations, scoped lint and production build/TypeScript/60 pages/traces PASS. Data, images, game and phone byte-identical. No browser/gameplay/smoke/calls, push, PR, preview or publication. See EL_MARIACHI/2026-10-23/CATEGORY_NAV_REFINEMENT.md.


## [ ] El Mariachi complete voice menu - 2026-10-23
Authorized live content/capability update on existing El Mariachi voice300 only: all260 current Jacksonville menu entries and short warm greeting. Scoped paginated read-only menu lookup; preserve other personas/routing/SMS/privacy/no-order boundaries. Branch codex/el-mariachi-full-voice-menu-20261023 from7933169. Required static/typecheck and existing remote CI; protected PR/merge then Render live/config readback. No calls, browser/gameplay/smoke or model probes, spending/services/access. Follow-on website imagery/texture is separate, not approved for publication.


## [ ] El Mariachi food photography and texture - 2026-10-23 LOCAL PREPARATION
After completed phone release PR358, integrate the exact approved Fajitas fundida/Pizza Birria Library cutouts and add subtle whole-page plaster/terracotta texture. Keep menu, existing courtyard/hero, category layout/colors, game and phone unchanged. Static/build checks allowed; no browser/gameplay/smoke/calls. No remote publication approved for this separate visual revision.

Publication approval: Anthony's Merge them all supersedes the visual revision hold. Phone release358already complete; release only this scoped imagery/texture branch through required CI and Vercel metadata verification.

## [x] El Mariachi exact menu-item photographs - 2026-10-24 DRAFT READY
Scope: official Jacksonville ordering/brand sources only; exact item IDs and explicit photo associations, no visual guesses, stock or generated new dishes. Preserve all 260 records/prices and prior hero/cutouts/game/phone. Branch codex/el-mariachi-item-photos-20261024 from 56f8a57. Prepare draft PR only; no merge/deploy pending Anthony approval. Required static/build/CI, no post-change browser/gameplay/smoke/calls.

Follow-on scope: user requested the same enhanced transparent treatment; reuse approved Fajitas Fundida/Pizza Birria assets and add parent-verified DoorDash source cutouts for Arroz Con Pollo1207, Arroz Texano2915 and Quesabirria2912. Five item associations, three new source dishes, no menu text/price changes. Same draft/no-deploy hold and waived runtime QA.

Publication approval — 2026-10-24: Anthony explicitly approved merging and publishing the completed five-item photo update at finacalleos.com/el-mariachi. Remove only its draft-specific deployment hold; final-head CI and Vercel checks remain required. Merge only PR360 and confirm exact production commit READY/domain assignment. Menu/prices, game, phone and unrelated work remain protected; no runtime QA/calls.

## [x] El Mariachi angled courtyard and welcome - 2026-10-24 DRAFT ONLY
User requests elevated oblique perspective, removal of bottom direction controls and brief restaurant-inspired instructions before Play. Isolated codex/el-mariachi-oblique-game-20261024 from production f3c8f638. Scope: route-local presentation/input projection and welcome flow only; preserve the 55-second round, 54 objects, growth/scoring, menu/photos/phone and other clients. Draft PR authorized, no merge or deployment until new publication approval. Required lint/build and unchanged CI retained; browser/gameplay/smoke/calls explicitly skipped. Branch-specific deployment hold protects the draft.

Publication approved - 2026-10-24: Anthony explicitly approved merging and publishing the prepared game revision PR361. Remove only its exact-branch deployment hold, preserve application source bcf0420, run final-head required CI and Vercel checks, then checked merge and exact production READY/domain verification. Traffic repair is a separate task/worktree; no changes to traffic, menu/photos, phone or other clients. Browser/gameplay/smoke/calls remain skipped.

## [ ] Project Seed browser repair publication preparation - 2026-10-25
Anthony requested deployment of ready updates. Parent explicitly holds push/merge/deployment until traffic PR362 finishes and parent releases this hold. Isolated codex/project-seed-browser-tests-release-20261025 from main7a9d87f. Verify old16790a4 absent and narrow repair still needed; refresh only two browser suites plus scoped operational evidence. No application, art, menu, gameplay, dependencies, CI or traffic changes. PASS = syntax/scoped lint, enhanced/fallback with actual active-asset blocks, all three rounds, source-preservation proof and clean local commit. STOP = all remote writes/publication until explicit release instruction. No spend/access/credentials.
Publication hold released by parent after traffic task stopped without production changes. Release only this two-script patch through draft PR/exact-head CI/checked merge/Vercel verification. Exclude PR362 and all other work.

## [x] 2026-10-25 - Maracaibo split-bill DEMO release preparation
State: VERIFIED LOCAL; NARROW PUBLICATION AUTHORIZED AFTER SEED PR363. Owner requested deploying ready Fina Calle updates; parent delegated reconciliation of bbd9a815/cf5ec74 while traffic PR362 releases. Fresh codex/maracaibo-split-bill-release-20261025 from main 7a9d87f57f6099afc294f97aa45f1786ffb3a48e. Scope: carry forward the existing labeled fictional split-bill demo and disabled owner-verified Toast seam only; preserve published menu, games, CI and all unrelated work. PASS: exact-source reconciliation, relevant tests/lint/types/build and local phone/desktop smoke. STOP: no push, PR, merge or deployment until parent releases hold; no real payment/order/Toast activation, stopped owner work, credentials, services or spend.

Maracaibo preparation complete: source/tests byte-identical to bbd9a815; refreshed onto main76a0547 after Project Seed PR363. Focused/full lint (111 inherited warnings, no errors), TypeScript/60-page production build, allocation/URL/Maracaibo regressions and isolated Chrome155 desktop/390/320 smoke pass. Local-only Vercel Analytics404/MIME messages recorded separately. No demo page errors, external requests or mutating requests. Parent's Maracaibo release hold remains explicit despite Seed-specific release approval in preceding records. Review: MARACAIBO_SPLIT_BILL_RELEASE_PREPARATION_20261025.md.

Maracaibo publication clearance - October25: parent explicitly lifted this release hold after main76a0547/PR363 production READY and required CI. Release only labeled DEMO split-bill branch through draft PR, exact-head CI, checked merge and exact-commit production/live-demo verification. Traffic PR362 is unmerged/access-blocked and excluded. No real payment/order/Toast activation, stopped owner features, services/spend or credential/access changes.

## [x] 2026-10-28 Royal Chocolate larger world and capture verification
State: IN PROGRESS. Anthony requests Royal game reciprocal consumption, remove bottom controls/map and enlarge playable world while preserving look. Isolated codex/royal-world-consumption-20261028 from deployed d494832. Scope Royal config/client/renderer/CSS and scoped tests/evidence; frozen shared core, Seed, menus/dependencies/CI untouched. PASS: fair two-way capture/hold/no double accounting, larger reachable populated world with unchanged object scale, touch/keyboard/pause/restart/three counters, lint/build and mobile/fallback browser checks. STOP before push/merge/deploy/spend/access/send.

Royal local implementation VERIFIED: focusedlint/build/types60pages/gameplay/camera/three-counter wins/mobile+landscape/pointer+keyboard/restart/pause/art-failure checks PASS. No shared core, Seed, menu, art, config/dependency or unrelated source changes. Review OPERATIONS/ROYAL_CHOCOLATE/2026-10-28/REVIEW.md. Local preview3171 retained, publication held.

## 2026-10-28 Royal Chocolate release authorization
Anthony approved merging when ready after requesting a clean logo with the background details removed. Parent authorizes combining verified game commit992d129 with the confirmed final clean-logo revision, then final checks, feature push, PR, exact-head CI, normal checked merge and resulting Git/Vercel production verification. Wait for parent's confirmed final logo asset; do not consume the older ornate version. Preserve the game look and overall menu layout. No GitHub approval review, protection bypass, new services, spending, access, migrations or unrelated changes. Seed and other clients remain excluded.

## [ ] 2026-10-28 Traffic PR362 release reconciliation
Parent resumes the approved delivery-ledger migration002 and checked release after Royal PR369/main8abc28bd. No migration001, credential/grant/security changes, raw visitor reads, new spending, manual recovery email or production send endpoint during QA. Preserve all Royal/Halloween and other published work. Neon SQL access now works for fina-calle-traffic/lucky-sunset-17826860, primary main/br-billowing-fire-b7z4nda1, neondb. Read-only catalogs show ledger/function absent; inspection role neondb_owner. Existing Vercel production variables share the dedicated traffic integration binding, but sensitive PGUSER/NEON_PROJECT_ID values are omitted by both list and single-variable APIs; integration-resource lookup returns404. Runtime role binding is still UNVERIFIED, so no production DDL, gates, merge/deploy or email executed. Refresh branch and checks independently; release remains blocked at binding confirmation, not a Neon login or denied SQL operation.
## [ ] 2026-10-30 Project Seed / El Mariachi trial tracking preparation
Anthony approved targeted tracking preparation. Separate codex/trial-tracking-20261030 from production8abc28bd; PR362 remains open at434264b and untouched. Scope exact brand routes, anonymous pageviews and bounded game lifecycle events, migration-free aggregates/report compatibility and offline tests. No persistent visitor identity, raw visitor reads, services/spending, credentials, settings, migrations, live events, deployment, recovery email or client send. Existing drain/Bodega/Colattao behavior retained. One optional first-party path with trial flag default off; current production binding remains an independent blocker. Trial acceptance and dates remain unestablished.

## OUT 2026-10-30 Project Seed / El Mariachi trial tracking LOCAL DRAFT READY
Isolated codex/trial-tracking-20261030 from8abc28bd. Exact brand mapping; one default-off first-party path, strict trial gate even under broader collection; memory-only Start/completion guards; existing-schema replay dedupe; separate whole-period menu/game-page/start/completion metrics in JSON/HTML/text with definitions and unverified coverage. Seed Start means new-run action (not successful-load guarantee), completion all3rounds; Mariachi completion round result, not necessarily win. Existing drain/Bodega/Colattao/core/assets/credentials/delivery code unchanged. Counter/19pipeline/11trialgroups, mail/privacy/SQL-continuity/19sitepresentation, Bodega, scopedlint/full lint0errors111inheritedwarnings and final Webpack/types/60pages/traces PASS. Synthetic local handler/PGlite/client tests only; no live-phone/event test, setting/migration/deployment/send. Runbook/draft review: APP/web/traffic/TRIALS_20261030.md. PR362 remains separate and its runtime binding unresolved. No push because it could trigger unapproved preview deployment; local commit/review artifact only.

## IN 2026-11-07 authorized traffic repair release
Anthony explicitly approved implementing/testing/releasing El Mariachi tracking and traffic emails, with at most one clearly labeled owner-only verification if needed. Reuse PR362 and existing tracking branch; preserve all products, weekly Monday cadence and existing recipient. Shared flag remains off; El Mariachi gets a separate activation flag, Seed remains separate. Runtime database identity must be positively matched before exact migration002; no001, credentials/grants/security changes, paid service, bulk backfill or client sends. Fixed identity SELECT exposed only by existing ops-admin GET; mail check emits sanitized private diagnostic logs, never identity in its response. Excluded qa_ event types and native Analytics QA suppression support clean mobile tests. Existing integration-list403 not retried. Generic marker cleanup and broad-context diagnostic patch were rejected by automatic review and did not execute; explicit marker-only history retention and GET-authorized diagnostic boundaries were then verified and applied safely. Release plan APP/web/traffic/RELEASE_20261107.md.

## [ ] Bodega Café second location | 2026-11-25
Direct request: second location has its own menu; only existing Signature Cafecito drinks for this review.
Scope: isolated local preview with no production link or changes to Holland Road, Square, billing, QR, or analytics. Address, hours, pricing and ordering remain unset.

## Bodega Café Location 02 public menu | 2026-11-25
Anthony directly requested publication of the separate signatures-only page. Prepare PR from current deployed main; existing Holland Road, ordering, address/hours/prices, Square, QR, analytics, billing, access and settings stay untouched. Follow the checked PR workflow, no direct main push.

## [ ] 2026-11-29 Bodega Dash menu links for both locations
Update PR #372 only. Add the Holland Dash link beside the existing Vibra section without replacing Vibra, and point Boulevard to its branded location link. Keep 5650 as owner-supplied context; do not publish an unverified tenant address, opening date, or suite. No change to printed QR destinations, game assets, production settings, or main. Wait for branded game routes and green checks before owner merge.

## [ ] Bodega menu visual alignment and Bodega Dash launch controls
Prepare one branch from current main. Remove Vibra controls from the Holland menu only, not the game route. Use the branded menu shell, real existing Bodega graphics, and one location-specific Dash CTA per page while retaining five Boulevard signatures, URLs, and printed QR destinations. Keep address, hours, ordering, and operational changes outside scope.

## [ ] Float Play Bodega Dash at both cafés
Anthony requests the previous floating placement and approved checked release. Keep one existing pier poster link per menu, reserve safe-area space and retain keyboard focus visibility. No route, menu, QR, art, game or tenant changes.

## [x] Mobile engineering showcase — 2026-12-22
Anthony approved the mobile mockups for finacalleos.com. Preserve the mechanical logo dissolve, feature Ironvale, Colattao Dash and Bodega Dash, and add a local sample menu with accessible touch controls. Retire older game links from marketing pages. Preserve QR destinations, existing games on direct routes, customer tools and intake. Check phone and desktop layouts, lint and build on a review branch.
