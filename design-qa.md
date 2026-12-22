# Fina Calle mobile engineering showcase

final result: passed

## Comparison

Reviewed the approved mobile homepage, Ironvale and QR menu concepts against the Chromium render of the production Next.js build at 390 × 844 CSS pixels, touch emulation, device scale 1. Each 2:1 portrait concept was fitted to the viewport without stretching and aligned to the top. The comparisons in the review workspace have the reference on the left and the rendered page on the right.

- `/workspace/output/checks/review-home.png` — the same mechanical crest and original QR pixels, gold and blue fragments, two headline lines, one primary action above the artwork. The rendered button ends at y=395. The secondary project link remains visible.
- `/workspace/output/checks/review-ironvale.png` — landscape art fills the mobile crop. The play link and engineering disclosure are both visible. Opening the disclosure shows the actual Ironvale map. The landscape is an illustration, separate from the game capture.
- `/workspace/output/checks/review-menu.png` — thumb controls and guest preview follow the concept. The cafe image is illustrative. Its table sign is not a working QR destination. The implementation adds local feedback, bounds and reset.
- `/workspace/output/checks/before-after-phone.png` and `before-after-desktop.png` compare the original and revised page tops at 390 × 844 and 1440 × 960. The original local development capture includes the Next.js development badge.

## Corrections and verification

Rechecked the desktop two-column client section, short-window art bounds, mobile text contrast over the café photograph, sticky masthead clearance and keyboard focus on every linked section. The logo starts intact on tall phones. Scrolling forward converts the crest to particles and reveals the game art. Reversing restores the mark. Reduced motion shows static imagery, including when the setting changes after load.

Tested 320 × 640, 360 × 780, 375 × 667, 390 × 844 and 980, 430 × 932, 768 × 1024, 844 × 390, 900 × 660, 1024 × 768, 1366 × 768 and 1440 × 960 in Chromium. No horizontal overflow. Primary and sample actions have at least 48 CSS pixels of height. Verified keyboard skip, menu dismissal, section focus, disclosure, draft separation, 25-cent changes, update, reset, limits and reload. No game fetch or form submission on page load. The support, intake, restaurant, case study and existing direct game routes returned 200 locally. All three linked games returned their public title pages without authentication.

The production build and targeted ESLint passed. Repository lint reported six existing warnings in the lead arcade. Axe reported no automated WCAG A/AA findings on the expanded page at 390 and 1440. The local Next server lacks Vercel's platform-only analytics endpoint. It was the sole 404 and excluded from local asset checks. Hosted telemetry, physical-device Safari and game mechanics are outside these checks.

No blocking visual findings remain. Minor type and illustration differences from the concepts reflect the live fonts, original crest and responsive artwork. The review is scoped to the marketing site. Existing menus, QR routes, owner accounts and game implementations remain unchanged.

---

# Maracaibo signwriter design QA

final result: passed

## Visual truth and comparison setup

Source: `/workspace/generated_images/exec-0ec9e711-23b6-457a-bdd5-d2ad7574b177.png` (1536 × 1024). Anthony's final amendments: fainter stars and reuse the generated fabric Venezuelan flag for Play.

Rendered implementation: production Next server at `http://127.0.0.1:3032/table/maracaibo/1`, Chromium via the installed Playwright runtime. The agent-browser CLI is absent in this executor; the existing repository browser harness supplies equivalent actual Chromium captures and interactions. No screenshot mock is substituted for browser output.

CSS viewport: 390 × 844, deviceScaleFactor 1, touch/mobile. Source board columns cropped below their board captions (home x64/w435, menu x547/w442, play x1038/w436; y86/h938), aspect-preserved and contained within 390 × 844 for comparison. Each artifact puts normalized source LEFT and actual render RIGHT:

- `/workspace/shared/maracaibo-signwriter-review/compare-home-final.png`
- `/workspace/shared/maracaibo-signwriter-review/compare-menu-final.png`
- `/workspace/shared/maracaibo-signwriter-review/compare-games-final.png`

States: home actions, menu top, game chooser. Original same-state application before captures: `home-before.png`, `menu-before.png`, `games-before.png`. Current individual browser captures: `home-390.png`, `menu-390.png`, `games-390.png`. Additional actual captures at 320/768/1440 and the Drinks anchor are in the same directory. The full paired captures keep lettering, labels and foreground details legible; individual source/export image inspection provides the focused asset check.

## Comparison history

Initial comparison found a P2: home action lettering was smaller than the approved sample, and the preview/header/navigation spacing pushed the game choices down. Increased mobile lettering from 62 to 76px nominal height, tightened row padding and the header, and compacted preview wording while retaining all inactive-menu/order/service/payment facts. Preloaded the category masks' visual layer before reveal. Fresh production build and final screenshots above confirm the fix. The preliminary menu capture preceded image paint; final captures explicitly wait for the heading asset to load.

No actionable P0/P1/P2 findings remain.

## Required fidelity surfaces

- Typography: custom ImageGen brush lettering supplies hero, four actions and all twelve category headings; exact spelling checked. Existing Geist supplies dish names, body, controls and game labels. Image-sized containers reserve space; real text remains available to assistive technology, blocked-image fallback and forced-colors mode.
- Layout rhythm: open black surface, generous rows, fine dividers, no numbered rows/arrows or nested cards. Both game choices and their distinct actions fit the 390px reference viewport; 320px uses normal vertical scrolling without horizontal overflow. Desktop retains an intentional hero/action split.
- Colors: home yellow → blue → red; categories repeat the same sequence in actual menu order. Blue/red action buttons are deepened for white-text contrast. Eight background stars at 0.025 opacity are deliberately fainter than the mock. Warm white remains readable.
- Images: transparent generated lettering has no clipped strokes or visible matte; 17 optimized WebPs total 475,776 bytes. The actual logo and fabric flag are unchanged. The user-requested flag replaces the mock's brush stripes. Standard Lucide stars supply the requested subtle background motif; no generated logo.
- Copy/content: the real menu retains all dishes/prices and category navigation, unlike the mock's illustrative three-category excerpt. Consequently the top menu capture shows the Appetizers group rather than three abbreviated groups. Inactive-service/payment notice stays truthful. Play has exactly Multiplayer / Table Football and Solo / Penalty Rush, with clear separate buttons and no invented QR gate for solo.

## Interaction and accessibility verification

Browser-tested home/menu/service preview/order handoff navigation, semantic button/heading names, blocked lettering fallback, no horizontal overflow at 320/390/768/1440, eight decorative stars, zero visit requests before multiplayer. Production browser fixtures exercise both games, solo without visit cookie/API, football visit acquisition/rejoin/expiry/reset, game cleanup, desktop phone guidance, outage and replay. The four-player browser suite verifies touch input and natural match finish/replay. No JavaScript runtime errors in final visual captures or football suite.

## Follow-up polish / limits

Physical-phone WebRTC across real networks remains unverified from the prior release. This change does not alter the transport or certify it. No further design changes are required for this approved scope.
