# Chrome Web Store Listing — Fastfingaz

> Last Updated: 2026-12-26

## Store Listing

**Extension Name** [REQUIRED]

Fastfingaz — real typing speed

**Short Description** [REQUIRED]

Measure how fast you turn a thought into text in ChatGPT. Think WPM, flow WPM, printed receipts. Local-only.

**Detailed Description** [REQUIRED]

Fastfingaz measures how fast you compose your own words in ChatGPT — not how fast you can copy a sentence from a typing test.

Every prompt gives you two readings. Think WPM is the whole message, thinking pauses included. Flow WPM is your hands-only cadence: the speed you type when the words are already there. The gap between them is the interesting part.

A pause is not a failed run. The live reading is the last eight seconds of actual typing, so it holds while you think instead of bleeding down. The idle big number is labelled LAST THINK, because it is the finished-thought score, not your typing speed. A slower run never overwrites a personal best.

Key features:
• A tall, bottom-anchored instrument that lives in the empty gutter beside the ChatGPT conversation, with a 38-bar cadence meter and a 72–120 px live WPM reading
• A draggable WPM orb for the collapsed state: click to expand, drag to move, drag the corner grip horizontally or vertically to resize from 44–104 px. Position and size persist
• HUD sizes — Mini (WPM orb), Small, Medium and Large, plus Auto — selected and remembered from the popup
• A black instrument popup and settings page, with a HUD toggle and an OFF badge so the HUD can always be brought back
• A LIVE RUN panel in the popup with WPM, time, words, flow, peak and status for the active ChatGPT tab
• Live WPM measured over the last eight seconds of actual typing: short prompts are not diluted, think gaps hold the number, and manual pauses are excluded
• A manual pause button and Alt+Shift+P shortcut: the clocks freeze, the number holds, and the break is excluded from the final reading
• Think WPM, flow WPM, peak, best, weighted 20-session average, words, time, signal and consistency
• A printed receipt after each qualifying prompt, with a serial, barcode and a small NEW BEST stamp
• Share cards in three designed formats — 1200×630, 1080×1080 and 1080×1920 — with a share sheet, live preview, copy and PNG download
• Durable local history: best think/flow/peak, last eligible run, rolling average and retained-history average
• The baseline rail is optional and off by default, so the HUD is a single display; enable it in settings for the 14-day chart and recent-session panel
• Controls for your thinking threshold, minimum message length, HUD position and privacy

How to use it:
1. Install Fastfingaz and open chatgpt.com.
2. Start a new chat and type a real prompt. The HUD sits in the bottom gutter and measures from the first keystroke.
3. Send the message. Fastfingaz prints a receipt.
4. Open SHARE CARD to choose a format, or open the popup for your history.

Privacy:
Fastfingaz has no server, no account and no analytics. Your prompt text is not stored by default. The optional Store text setting keeps it on this machine when Chrome has room. The receipt tells you if the extension could save only the metrics or if the reading could not be saved. Your typing metrics live in Chrome's local extension storage and never leave the browser unless you export them yourself.

If you find a bug or have an idea, open an issue at https://github.com/loftwah/fastfingaz/issues.

**Category** [REQUIRED]

Productivity → Workflow & Planning

**Single Purpose** [REQUIRED]

Measures typing speed and composition statistics while the user writes prompts in ChatGPT and stores the results locally.

**Primary Language** [REQUIRED]

English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
| --- | --- | --- | --- |
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready (Pixel F) | `public/icon/128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 | ✅ Ready (sample composition) | `docs/art/store-1280x800.png` |
| Screenshot 2 [RECOMMENDED] | 1280×800 | ✅ Ready (sample composition) | `docs/art/store-popup-1280x800.png` |
| Screenshot 3 [RECOMMENDED] | 1280×800 | ✅ Ready (sample composition) | `docs/art/store-receipt-1280x800.png` |
| Screenshot 4 | 1280×800 | ⬜ Not created | |
| Screenshot 5 | 1280×800 | ⬜ Not created | |
| Small Promo Tile [RECOMMENDED] | 440×280 | ✅ Ready | `docs/art/promo-440x280.png` |
| Marquee Promo Tile | 1400×560 | ⬜ Not created | |

### Screenshot Notes

- **Screenshot 1:** the vertical HUD beside a sample ChatGPT conversation, with the live reading, cadence meter and baseline. This is a designed sample composition, not a capture of a real user session.
- **Screenshot 2:** the popup showing the HUD size selector, today's numbers, the baseline, the 14-day chart and recent sessions. A designed sample composition, not a real account.
- **Screenshot 3:** the printed receipt close-up with think/flow/peak, words/time/signal, serial and barcode. A designed sample composition; ready.
- **Screenshot 4:** the three share formats side by side (1200×630, 1080×1080, 1080×1920) with the file-size row. Optional; not required for submission.
- **Screenshot 5:** the draft state (`DRAFT / TYPE TO MEASURE`) and the settings threshold. Optional.

The social and OG art lives in `docs/art/social/`; the three card formats live in
`docs/art/share/`. All share cards are rendered locally on canvas and are not generated by an
image model.

## Permissions Justification

| Permission | Type | Justification |
| --- | --- | --- |
| `storage` | permissions | Saves your settings and local session history (WPM, word counts, timings, the durable best/average summary) in Chrome's extension storage. A text-free snapshot for each active ChatGPT tab uses `chrome.storage.session` to recover the last reading after a reload. Nothing is sent off-device. |
| `clipboardWrite` | permissions | Copies the locally rendered share card (landscape, square or story) to your clipboard when you click Copy image. It also copies a plain-text summary when you click Copy summary. |
| `https://chatgpt.com/*` | host_permissions | Injects the floating HUD and reads the ChatGPT composer to measure the prompt you are writing. It does not read other tabs or other sites. |
| `https://chat.openai.com/*` | host_permissions | Legacy ChatGPT domain. The site redirects to chatgpt.com, but the HUD must still attach for users on the old domain. |

The manifest has requested only these four entries since v0.2.0. The 0.4.0 rename added no permissions, no hosts and no network code.

## Privacy & Data Use

### Data Collection

The store disclosure lists personal communications (ChatGPT prompts), user activity and website content. The extension processes this data on-device and does not transmit it. Prompt text is saved only when the user enables **Store the text of sent prompts**.

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
| --- | --- | --- | --- | --- |
| Personally identifiable info | No | No | — | No |
| Health info | No | No | — | No |
| Financial info | No | No | — | No |
| Authentication info | No | No | — | No |
| Personal communications | Local only | No | Reads the ChatGPT prompt being composed to calculate the reading. | No |
| Location | No | No | — | No |
| Web history | No | No | — | No |
| User activity | Local only | No | Typing timings and WPM are stored in `chrome.storage.local` for your history. In-progress snapshots use `chrome.storage.session` and contain no text. | No |
| Website content | Local only | No | The ChatGPT composer text is read locally to calculate the readings. It is not stored unless the optional text setting is on. | No |

### Data Use Certification

- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]

https://fastfingaz.loftwah.com/privacy

**Source policy:** `docs/PRIVACY.md`

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]

Dean Lofts

**Contact Email** [REQUIRED]

dean@deanlofts.xyz

**Support URL / Email** [RECOMMENDED]

https://github.com/loftwah/fastfingaz/issues

**Homepage URL** [RECOMMENDED]

https://fastfingaz.loftwah.com/

**Source repository**

https://github.com/loftwah/fastfingaz

## Version History

| Version | Date | Changes | Status |
| --- | --- | --- | --- |
| 0.4.7 | 2026-12-07 | Uses neutral white in the popup and Options. The printed receipt keeps its paper tone. | GitHub ZIP |
| 0.4.6 | 2026-12-06 | Resizes the orb with straight horizontal and vertical drags and preserves keyboard resizing. | GitHub ZIP |
| 0.4.5 | 2026-12-06 | Groups measurement, dock, collapse and hide in one keyboard-accessible strip. Each action has a 24 px target, including in the narrow HUD. | Built from source before store submission |
| 0.4.4 | 2026-12-01 | Restores the held WPM after a reload, even when ChatGPT brings back the draft. Clearing sessions dismisses restored readings and open receipts. | [Published](https://chromewebstore.google.com/detail/gajfdknfhdopbfnmcakkopeghfechkgb) |
| 0.4.3 | 2026-11-12 | Storage quota fallback, accurate long-session cadence charts, tighter composer detection and keyboard-friendly share controls | [Published](https://chromewebstore.google.com/detail/gajfdknfhdopbfnmcakkopeghfechkgb) |
| 0.4.2 | 2026-11-12 | Live popup scoped to the active tab, serialized local writes, corrected manual pause accounting and send-intent handling, no new permissions | Draft — not submitted |
| 0.4.1 | 2026-11-12 | Baseline rail is opt-in and off by default, so the HUD is a single display; settings toggle restores it; no new permissions, 47 tests | Draft — not submitted |
| 0.4.0 | 2026-11-11 | Renamed to Fastfingaz; Pixel F icon set at 16/32/48/128/180/192/512 plus maskable and favicon; new site host, OG/store art and 301 from the old domain; no new permissions, 47 tests | Draft — superseded by 0.4.1 |
| 0.3.4 | 2026-11-11 | Four HUD sizes (Auto/Mini/Small/Medium/Large), popup size selector, live-run popup panel, 47 tests | Draft — superseded by 0.4.0 |
| 0.3.3 | 2026-11-11 | Dark popup and settings, HUD show/hide toggle, OFF badge when hidden, dark scrollbars and chart contrast, 47 tests | Draft — superseded by 0.3.4 |
| 0.3.2 | 2026-11-11 | Draggable collapsed orb, 44–104 px resize grip + keyboard resizing, persisted position/size, reset control, 47 tests | Draft — superseded by 0.3.3 |
| 0.3.1 | 2026-11-11 | Live counter fixed: last 8s of actual typing, no short-run dilution, no clock bleed, think gaps hold the reading, idle label LAST THINK, 47 tests | Draft — superseded by 0.3.2 |
| 0.3.0 | 2026-11-11 | Manual pause button and Alt+Shift+P, frozen clocks and held number, pause time excluded from the session, slower live-number decay, 42 tests | Draft — superseded by 0.3.1 |
| 0.2.2 | 2026-11-11 | Stable dock: the HUD and rail no longer re-dock as the ChatGPT composer grows, wider gutter buffers, fixed 680px frame across all states, 38 tests | Draft — superseded by 0.3.0 |
| 0.2.1 | 2026-11-11 | Anodised black fixed-frame HUD, 360/286/142 side-gutter layouts, left baseline rail at wide widths, 120px primary, receipt cadence chart, share sheet inside the fixed frame, no size change between states, 38 tests | Draft — superseded by 0.2.2 |
| 0.2.0 | 2026-11-11 | Vertical bottom-anchored HUD, THINKING hold, LAST/BEST/AVG idle, durable best/flow/peak history, weighted 20-session average, eligibility gates, draft and IME buckets, three share formats, share sheet, static site, 38 tests | Draft — superseded by 0.2.1 |
| 0.1.1 | 2026-11-11 | Draft-aware sessions, larger paper HUD with black LCD, smart docking beside the composer, removed the theme setting, 27 tests | Draft |
| 0.1.0 | 2026-11-10 | Initial local-first typing measurement extension, HUD, receipts, history, settings | Draft |

## Review Notes

Run `npm test` with Node.js 22.6 or later to check timing, prompt privacy and saved history.
The tests use synthetic prompts and run without Chrome or an extension build.

For a new submission, `npm run zip` builds and packages the extension in one step. See the
[testing and release budget](AGENTS.md#testing-and-release).

### Known Issues / Limitations

- IME readings (such as Chinese or Japanese composition) can count toward averages at 50% signal or higher. New IME readings do not currently qualify for personal bests.
- Editing an existing draft is measured from the next keystroke; the earlier text is not counted in the WPM. Resumed drafts are kept in a draft bucket and excluded from best and averages.
- Composer detection uses ChatGPT editor identifiers or a matching send control in the same form. A new ChatGPT layout may need a selector update before Fastfingaz measures there.
- Share cards are generated locally at 1200×630, 1080×1080 and 1080×1920; no image service is used.
- The HUD docks in the empty gutter beside the conversation. In Auto, it uses the Mini orb when no side gutter fits. It can be dragged, and Reset HUD position restores the dock.
- The 1280×800 store screenshots are designed sample compositions using the real HUD and mock conversation; replace them with real captures after the first install if preferred.
- Google confirmed the first submission on 12 November 2026. The extension ID is `gajfdknfhdopbfnmcakkopeghfechkgb`.

### Rejection History

None yet.
