---
title: "Canvas, Screens & Components"
description: "How to navigate the infinite canvas, add mobile/tablet/desktop screens, insert components from the catalog, and edit styles in the Inspector."
sidebar:
  order: 2
last_verified: 2026-11-26
---

**In one sentence:** Build complete app screens visually by adding device frames, inserting widgets from the searchable Component Catalog, and customizing them in the right-hand Inspector.

## Navigating the Canvas

- **Select (`V`):** Click any screen or component to select it and open the Inspector.
- **Pan (`H` or hold `Space + Drag`):** Move freely across the infinite canvas.
- **Zoom:** Press `+` / `-` to zoom in or out, click the zoom percentage (or press `0`) to reset to `100%`, or click the **Fit All Screens** button in the center dock.
- **Organize by Feature Lanes:** Open the top-left menu (`☰`) and click **Organize by Feature Lanes** to automatically arrange a crowded multi-screen canvas into tidy horizontal rows.

---

## Adding and Editing Screens

Click **+ Screen** in the center toolbar to add a new device frame:

| Device Preset | Default Size | Best For |
|---|---|---|
| **Mobile** | `375×812` | iOS and Android phone flows |
| **Tablet** | `768×1024` | Split views, iPad dashboards, POS screens |
| **Desktop** | `1200×800` | Web apps, admin panels, multi-column layouts |

### Screen Inspector Controls
Click a screen's header or background to open the **Screen Inspector** on the right:
- **Screen ID & Title:** Rename the screen or its display title (you can also double-click the screen title directly on the canvas).
- **Viewport:** Switch an existing screen between `Mobile`, `Tablet`, and `Desktop` at any time.
- **Appearance:** Toggle the screen between **Light** and **Dark** mode.
- **Duplicate / Delete:** Clone a screen (`Cmd/Ctrl + D`) or remove it (`Backspace` / `Del`).

---

## Inserting Components

Click **+ Components** in the center toolbar to open the searchable **Component Catalog**, organized into five categories:

- **Layout & Structure:** Column, Row, ListView, Grid, Card, Resizable, Section, Header, Divider.
- **Inputs & Forms:** Form, Button, Input, Textarea, OTP Input, Checkbox, Switch, Radio Group, Select, Slider, Date Picker, Time Picker, Toggle, Toggle Group, Search.
- **Navigation & Overlays:** Breadcrumb, Tabs, BottomNav, Dialog, Sheet, Popover, Tooltip, Menubar, Context Menu, Toast.
- **Display & Content:** Heading, Text, Alert, Accordion, Calendar, Image, Avatar, Badge.
- **Data & Analytics:** Table, Chart, Progress, Rating, Map.

Type in the search box (for example `button`, `list`, or `otp`) or filter by category pill, then click any item to insert it into the selected screen.

---

## Customizing Components in the Inspector

<div class="studio-shot">
  <img src="/images/studio-inspector.png" alt="Scrib Studio Component Inspector panel showing label, modifier chips, and navigation dropdown" />
  <span class="screenshot-caption">Selecting any component opens the right-hand Inspector with Label, context-aware Modifiers, and Navigation wiring.</span>
</div>

Click any component inside a screen to open the **Component Inspector**:
- **Label:** Edit the component's text directly (or double-click the component on the canvas for quick inline editing).
- **Modifiers:** Click visual style chips tailored to that component—for example:
  - Buttons: `primary`, `secondary`, `outlined`, `ghost`, `link`, `destructive`, `rounded`, `disabled`, `center`, `right`.
  - Inputs & Search: `rounded`, `required`.
  - Checkboxes, Switches & Radios: `checked`.
  - Tabs: `active`.
  - Badges & Alerts: `primary`, `destructive`, `outlined`.
- **Navigation:** Choose a destination screen from the dropdown to make the component clickable in Play mode (and click the arrow icon to jump straight to that screen on the canvas).
- **Duplicate / Delete:** Clone (`Cmd/Ctrl + D`) or delete (`Backspace` / `Del`) the component. Use `Cmd/Ctrl + Z` and `Cmd/Ctrl + Shift + Z` to undo or redo any change.

---

## What could go wrong?

| What you see | Why | What to do |
|---|---|---|
| Clicking a component pans the canvas instead of selecting it | The **Hand Pan (`H`)** tool is active. | Press `V` (or click **Select** in the center toolbar) to switch back to selection mode. |
| Screens are scattered off-screen | You added many screens or zoomed far out. | Click **Fit All Screens** in the center dock, or open `☰ → Organize by Feature Lanes`. |
| Inspector doesn't show style chips for a container | Only components with supported visual toggles show modifier chips in the Inspector. | Select an individual child widget (like a Button, Badge, Input, or Checkbox) to toggle its styles. |
