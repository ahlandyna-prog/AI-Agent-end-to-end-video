# Viewer design — SOGTM Motion Studio

This covers `src/editor.html`, customized for **SOGTM Motion Studio** (Telkom CorpU / SOGTM Programmatic Learning Video Studio). The viewer stays calm and unobtrusive around the video canvas while reflecting SOGTM's official Navy (`#15254E`), Signature Teal (`#057A7C`), Electric Cyan (`#5CE1E6`), and `Poppins` visual identity. The UI text is in Indonesian and English, from one table (`TEXT` at the top of the script).

## Direction

- Dials: ENERGY 1, RHYTHM 1, MOTION 2.
- The style follows the Claude desktop app: its artboard for the grey canvas and floating pills, its header, and the plain lists of the Claude and ChatGPT sidebars. Parts of those apps that the viewer has no use for are not built. The reference screenshots are kept outside the repository.
- Short, direct text with no middle dots. For example, the selection box reads "Scene 2: 02-grafik", then "Detik 1.09, video 00:04.09".
- As few lines as possible. The header has one bottom line, half a pixel in `#ececeb`. The selection box at the bottom of the sidebar has none.

## Layout

- One header across both panes, after the Claude app header: the panel toggle on the left, `project / scene` in the middle (project name grey, current scene black), Export on the right. The project name and the version after it are buttons with a small chevron. Each opens a menu centred under it: projects with the folder name and its path in muted text, versions with the name and file name. The project menu ends with the other language, named in that language ("English" or "Bahasa Indonesia", with EN or ID in muted text), so someone who cannot read the current one still finds it. The open one has the selected-row grey. The version menu ends with "Versi baru dari ini", which turns into a name field and a small dark "Buat" button like Export.
- Two panes under the header, because the scene list and the preview need to be visible together. The grey canvas `#ececec` holds the preview, the play toolbar, the full-screen pill in the top right and the timeline card at the bottom.
- The play toolbar ends with two magnifier buttons that zoom the timeline, and a button that hides or shows the timeline (a frame with a bottom bar, like the panel icon with a side bar). Hidden, the preview fills the canvas up to the sidebar, and the zoom buttons are hidden too. It shows and hides at once, without a slide, and the browser remembers it. Zoomed in, the timeline scrolls sideways with a native scrollbar, and its canvas stays put (sticky) and draws only what is in view.
- The timeline is at most 35% of the window height and scrolls, so a project with many audio files does not push the preview out. The preview area is at least 150 px including padding.
- The timeline's final height is set as soon as `project.json` is read, so it does not jump when the scenes finish loading.
- Below 720 px the sidebar floats over the canvas instead of squeezing it, and it closes when the window becomes that narrow. On touch screens buttons grow to 44 px.
- Spacing is in steps of roughly 2 px (6, 8, 10, 12). Radius follows element size, from 3 px on the preview to 12 px on the timeline card.

## Colour & Safe-Margin Overlay

- Cool studio artboard (`#eff3f8`) and crisp white panels (`#ffffff`), with SOGTM Deep Navy (`#15254e`) for primary text and Export CTA, and Slate (`#525b70`) for muted text (> 5.2:1 contrast across all surfaces).
- **SOGTM Signature Teal (`#057a7c`, tinted `#dff3f3`)** appears on the timeline (selected clip ring, selection line, range band, selected waveform), on the play button while playing, on the `Safe 10% [G]` toggle when active, and on preview note boxes and numbered tags.
- **SOGTM Safe 10% & CapCut Subtitle Guide (`#safeGuide`, shortcut `G`)**: Toggles a non-destructive 10% title-safe boundary (`inset: 10%` in `#5ce1e6`) and the CapCut/LMS subtitle zone (`top: 78.7%` in `#057a7c`) directly over `#view` without affecting rendered exports.
- **Mission Control Bridge**: Header button links directly to `SOGTM Studio Mission Control` (`http://127.0.0.1:4877`).

## Type

- **Poppins (`400`, `500`, `600`, `700`)** with `Plus Jakarta Sans` fallback from Google Fonts. The timeline canvas uses the same font and waits for it to load before drawing.
- Times use `tabular-nums` so they do not jitter during playback.

## Icons

- 1.5 px rounded strokes in a 16 px box, matching the references. Each icon shows its function directly: panel, export, full screen, play and pause, previous and next scene, waveform, zoom out and in, timeline, range, note, close, the arrow between a range's start and end, and a check and a rotate arrow for marking a note done and opening it again (Lucide's arrow-right, check and rotate-ccw, ISC, redrawn in the same box).

## Motion

- Motion only answers an interaction. The sidebar slides in 0.26 s when it opens or closes. The grid column is animated, so the list keeps its width and does not reflow; on narrow screens the floating sidebar slides with `transform`.
- The Export menu and the full-screen message fade in with a 4 px move over 0.14 s, using `@starting-style`. Hover and press colours change smoothly, and icon buttons shrink slightly when pressed.
- The cursor on the preview is a + (a drag there draws a box). It is dark `#1f1f1e` over light parts of the frame and white over dark parts, picked by the relative luminance of the frame under the pointer (below 0.179 white has the higher contrast). Each has a faint halo in the other colour for edges between light and dark. The brightness comes from a 64-cell-wide copy of the frame, read on the first pointer move after the frame changes, so playback costs nothing extra.
- The playhead is never animated, because it has to sit exactly on a frame. Nothing animates when the page first opens.
- All motion turns off under `prefers-reduced-motion`, including the export spinner.

## Accessibility

- Every scene and audio row is a button, so Tab, Enter and Space reach it. The timeline is a focusable slider.
- Icon buttons have `aria-label`, SVGs are `aria-hidden`, the play button's label switches to "Jeda" while playing, and the Export button has `aria-expanded`. The export status and the selection box are live regions.
- One `h1` (the project name in the header), plus `header` and `nav`.
- Empty and broken projects show a message that says what to do next.
