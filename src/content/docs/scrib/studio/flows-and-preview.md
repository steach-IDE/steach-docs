---
title: "Flows & Interactive Preview"
description: "Connect screens visually with navigation wires and walk through clickable device prototypes using Play mode."
sidebar:
  order: 3
last_verified: 2026-11-26
---

**In one sentence:** Link any button, list item, or tab to another screen in the Inspector, visualize the whole user journey with Flow wires, and click **Play** to test it like a real app.

## Connecting Screens Visually

1. Click any interactive element on a screen—such as a **Button**, **List item**, or **BottomNav tab**.
2. In the right-hand **Component Inspector**, find the **Navigation** dropdown.
3. Pick the destination screen from the list.
4. Click **Flow** in the center toolbar (or press `F`) to toggle directional arrows showing how every screen connects across your canvas.

> [!TIP]
> Click the small arrow button next to the **Navigation** dropdown in the Inspector to jump directly to the destination screen on the canvas.

---

## Testing Prototypes in Play Mode

<div class="studio-shot">
  <img src="/images/studio-play.png" alt="Scrib Studio interactive Play mode showing a mobile device bezel with screen switcher and hotspot hints" />
  <span class="screenshot-caption">Play mode runs your multi-screen prototype inside a scaled device bezel with Back history, screen switcher, and hotspot hints.</span>
</div>

Click **Play** in the top-right dock to launch the **Interactive Preview** modal:

- **Realistic Device Frame:** Screens render inside a scaled Mobile, Tablet, or Desktop bezel matching each screen's viewport and Light/Dark appearance.
- **In-Place Tab Switching vs. Drill-Down Transitions:** Tapping a bottom navigation tab switches screens immediately in place (no awkward back-stack pileup), while tapping buttons or list rows plays a forward slide transition and records **Back** history.
- **Interactive Form Controls:** Type into inputs, toggle checkboxes and switches, and drag sliders—your live form state persists as you test the flow.
- **Overlays & Toasts:** Dialogs, slide-up bottom sheets, and toast notifications open and dismiss interactively (`Esc` closes the active overlay first, then exits Play mode).
- **Hotspot Hints:** Not sure what is clickable on a screen? Click any non-interactive area inside the preview and Scrib briefly flashes every clickable hotspot.
- **Screen Switcher & Reset:** Use the top bar inside Play mode to jump directly to any screen, step Back through history, or reset the prototype.

---

## Sharing Your Flow

Need to share the flow map with stakeholders or attach it to a spec?
- Open **Export → Storyboard Flow SVG** to download a single vector diagram showing every screen and every navigation arrow.
- Open **Export → High-Res PNG** for a crisp presentation image.

---

## What could go wrong?

| What you see | Why | What to do |
|---|---|---|
| Clicking a button in Play mode flashes hotspots but doesn't navigate | That button has no **Navigation** target assigned yet. | Exit Play (`Esc`), click the button, and choose a destination screen under **Navigation** in the Inspector. |
| Flow arrows clutter a large canvas | Flow overlay is toggled on while editing layout details. | Press `F` (or click **Flow** in the center dock) to hide the wires until you need them. |
| A bottom tab pushes onto the Back stack instead of switching tabs | The element was placed as a regular button rather than inside a **BottomNav**. | Use the **BottomNav** component for persistent bottom tabs so tab switches stay in place. |
