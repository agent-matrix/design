# Ask Matrix · terminal chat review

Review only the existing chat on [MatrixHub Docs](https://www.matrixhub.io/docs). Leave the Builder prototype, navigation, docs content, page animations and live console alone. Do not mount a second launcher. The companion [contract](chat-contract.mjs) describes expected behavior. It has no production imports or network effects.

## Baseline and changes

Start from the current chat consumer. It already has one lazy launcher, a dark terminal, the `matrix>` prompt, an animated cursor, a responsive viewport, a sources disclosure and a launcher focus return. Preserve those elements and the existing motion reference. Check for an explicit Stop action, late replies after close, a retry that resubmits without review, and unqualified proof labels. Compare the same synthetic answer, viewport, motion preference and keyboard sequence before and after the change. Record the two consumer revisions with the results. No live request or screenshot of the unrelated design bundle is needed.

Keep one short answer visible first. Put source details, version and check time behind one disclosure. Do not add a persistent status strip. Keep the existing monospace text and mint focus treatment. Use a word as well as color for every state.

| State | Visible interaction | Focus and polite announcement |
| --- | --- | --- |
| Collapsed | Single Ask Matrix button, panel hidden | Restore focus to the button without scrolling. No replay. |
| Composing | Editable prompt, Send and existing examples | Focus the prompt on desktop or Close on mobile. Enter sends, Shift+Enter adds a line. Ignore Enter and Escape during IME composition. |
| Pending | Disable duplicate submits and show Stop immediately | Keep focus stable. Announce “Waiting for Matrix” once. |
| Receiving | Keep Stop available while content appears | Keep partial text out of live regions. Follow only near the bottom. Never announce every character. |
| Stopped | Keep any partial text marked incomplete and discard later events | Abort the current read or reveal. Return to the prompt if Stop disappears. Announce “Stopped”. |
| Answer | Complete text without a source | Announce the completed answer once. No fabricated link or rating. |
| Cited result | One collapsed Sources disclosure with an exact count | Announce completion and count once. Enter or Space expands. Only activating a validated details link navigates. |
| Unavailable | A short cause and Review & retry | Announce “Matrix is unavailable”. A valid empty catalog read is a separate no-match answer. |
| Retry | Restore only the failed question for editing | Focus the prompt. No request until a fresh submit. Preserve any newer unsent draft. |

Desktop is a nonmodal region. The page remains readable, scrollable and keyboard reachable. A phone sheet or expanded panel is a labeled modal with contained Tab and Shift+Tab. Escape first closes the topmost disclosure, console or expanded view, then the panel. Closing stops active work and preserves the local thread. A stopped turn cannot reappear as a completed one. Ignore late events by request identity.

## Motion to retain

Open from the existing launcher bounds in 320 ms using cubic-bezier(0.16, 1, 0.3, 1). Keep the 6 px line rise over 280 ms, character reveal every 22 ms, the 900 ms block cursor and the decorative rain at 65 ms per frame inside the panel. Pause rain when hidden. Preserve the 260 ms disclosure with 200 ms opacity. With reduced motion, show the final panel and answer immediately, keep a static prompt, remove rain and transitions, and retain every keyboard action. Animation never represents a measured server response time.

## Proof next to a cited release

Use only a fresh [catalog read](https://github.com/agent-matrix/matrix-hub/pull/41). Bind publisher, product ID, exact version, transport and artifact digest. An unexpired verified record with runtime and proof reference displays “Verified on {runtime}”. At expiry replace it with “Check expired”. A missing or mismatched record gives “No current proof”. Show “Not tested”, “Check failed”, “Inconclusive” and “Check unavailable” separately. Refresh on a new read and invalidate stale content on failure. Treat the proof reference as opaque. Neither a badge nor a citation authorizes installation, redirects, ratings or a shell invocation.

## Geometry and manual acceptance

Run `node docs/living-matrix/chat-contract.test.mjs` for state, geometry and proof examples. For the consumer, check all rows with keyboard navigation and a 256-character identifier. Wrap tokens within the transcript. No page-level horizontal scroll, cropped input, obscured Send or lost focus on close.

| Visible viewport | Acceptance |
| --- | --- |
| 320 × 568 and 390 × 844 | Bottom sheet uses 88% of visible height. Inputs use at least 16 px and touch buttons at least 44 px. Respect side and bottom safe areas. |
| 720 × 340 landscape | Use the full visible height and hide secondary chips and footer. Only the transcript grows and scrolls. |
| 390 × 344 with keyboard and 76 px viewport offset | Track visual viewport resize and scroll. Composer and last line remain above the keyboard. Rotate and dismiss the keyboard to verify recovery. |
| 1440 × 900 desktop | Floating panel up to 460 × 760 with 24 px insets. Expanded view uses up to 980 px or 94% width and 92% height. No page reflow. |
| 200% zoom, effective 640 × 400 | Reflow to the compact sheet. Keep zoom available, long tokens readable and Close reachable. |
| Reduced motion, keyboard and screen reader | Confirm one polite status per transition, no duplicate reading, visible focus, clean Tab order and stable return on close. |

For a negative control deliver a stale proof, an unknown record and a response after Stop. Count requests and navigations separately. Revert only the chat handoff files to withdraw this proposal.
