---
title: "Scrib Studio (Web)"
description: "Design multi-screen mobile, tablet, and desktop apps visually in the browser—no code or .tsp required—then preview prototypes and export Flutter, SVG, or PNG."
sidebar:
  label: "Studio Overview"
  order: 1
last_verified: 2026-11-26
---

**In one sentence:** Scrib Studio is a visual, browser-based workspace where you design multi-screen app flows on an infinite canvas, test clickable prototypes, and export production-ready Flutter projects or images—without writing a single line of code.

## Who Scrib Studio Is For

You do **not** need to know `.tsp`, Dart, or Flutter to use Scrib Studio. Everything you build on the canvas—screens, components, styles, and navigation links—is managed visually through the toolbar, Component Catalog, and right-hand Inspector.

```mermaid
flowchart LR
  Canvas["1. Sketch on Canvas\n(Add screens & drop components)"] --> Wire["2. Connect Flows\n(Link buttons & tabs visually)"]
  Wire --> Play["3. Play Prototype\n(Test taps, forms & overlays)"]
  Play --> Export["4. Export\n(Flutter .zip, SVG, Storyboard, PNG)"]
```

---

## Workspace Tour

<div class="studio-shot">
  <img src="/images/studio-canvas.png" alt="Scrib Studio infinite canvas with top toolbar, feature lanes, flow wires, and live sync badge" />
  <span class="screenshot-caption">Scrib Studio infinite canvas with top toolbar, feature lanes, navigation flow wires, and live sync status.</span>
</div>

When you open Scrib Studio, the interface is organized into four clean areas:

1. **Top-Left Bar:** Main menu (Marketplace, Blank Canvas, Import, Exports, Organize by Feature Lanes, Theme, Shortcuts), the **Scrib** brand mark, and your active **Project Selector** with live save status (`Saving…`, green synced dot, version number, or `Offline`).
2. **Center Tools Dock:** Switch between **Select (`V`)** and **Pan (`H`)**, add a new **Screen** (Mobile, Tablet, Desktop), insert widgets from **Components**, toggle **Flow (`F`)** navigation wires, and control zoom or **Fit All Screens to View**.
3. **Top-Right Dock:** Launch the clickable **Play** simulator, open the **Agent** assistant (`Cmd/Ctrl + K`), optionally peek at the read-only **Code** view (`Cmd/Ctrl + E`), click **Export**, or **Sign in** to sync projects.
4. **Right Inspector Panel:** Appears automatically whenever you click a screen or component on the canvas—letting you rename items, toggle visual styles, switch viewports, and wire navigation links without touching code.

---

## Five-Minute First Project

1. Click **+ Screen** in the center toolbar and pick **Mobile (`375×812`)**.
2. Click **+ Components**, search for **Header**, **Input**, and **Button**, and click each to insert them onto the screen.
3. Double-click any text on the canvas to edit its label directly (for example, change the button to `"Continue"`).
4. Add a second **Mobile** screen, select your `"Continue"` button, and pick the second screen under **Navigation** in the right Inspector.
5. Press **Play** in the top-right bar to test your clickable prototype inside a mobile device frame.
6. Click **Export → Export Flutter Project** to download a ready-to-run Flutter `.zip`, or choose **High-Res PNG** / **Storyboard Flow SVG** to share with your team.

---

## Where to go next

- **[Canvas, Screens & Components](/scrib/studio/canvas-and-components/):** Master panning, zooming, adding screens, inserting components, and styling in the Inspector.
- **[Flows & Interactive Preview](/scrib/studio/flows-and-preview/):** Connect screens and walk through interactive device prototypes.
- **[Using the AI Assistant](/scrib/studio/assistant/):** Generate complete flows or edit individual screens with plain-English prompts.
- **[Projects, Sync & Exporting](/scrib/studio/projects-and-export/):** Save projects to the cloud, browse templates, and export Flutter `.zip`, SVG, or PNG.
- **[Keyboard Shortcuts](/scrib/studio/shortcuts/):** Quick reference for every Studio shortcut.
