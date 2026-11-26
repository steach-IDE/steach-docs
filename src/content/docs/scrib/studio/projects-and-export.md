---
title: "Projects, Sync & Exporting"
description: "Manage cloud-synced projects, browse templates, and export runnable Flutter projects, SVGs, storyboards, and high-res PNGs from Scrib Studio."
sidebar:
  order: 5
last_verified: 2026-11-26
---

**In one sentence:** Sign in to auto-save and version your projects in the cloud, start fast from templates, and export Flutter `.zip` packages, SVGs, or PNGs in one click.

## Working Offline vs. Cloud Sync

You can start sketching immediately on a **Blank Canvas** without signing in. When you want to save projects across sessions:

1. Click **Sign in** in the top-right corner of the toolbar.
2. Open the **Project Workspace** by clicking the project name in the top-left bar (or pressing `P`).
3. Create a new project or open an existing one.

### Live Sync Indicators
The project pill in the top-left bar always shows your save state:
- **`Saving…` (amber):** Your latest canvas edits are being saved.
- **Green dot + `vN`:** Saved and synced at version `N`.
- **`Offline`:** You are working locally without a live server connection.

### Renaming, Deleting & 30-Day Restore
Inside the **Project Workspace** modal (`P`), you can:
- Create a new project or switch between saved projects.
- Rename any project (the toolbar updates immediately).
- Delete a project with a **10-second Undo** toast—and even after that, deleted projects are kept recoverable on the server for **30 days**.
- Switch to the **Import** tab (or use `☰ → Import Project (.tsp)...`) to bring an existing `.tsp` file into your workspace.

---

## Template Marketplace

Press `Cmd/Ctrl + M` (or open `☰ → Explore Marketplace`) to open the **Product & Template Catalog**. Filter by category or search by keyword to load a starter project onto your canvas.

---

## Exporting Your Work

Click the **Export** button in the top-right dock to choose an output format:

### 1. Export Flutter Project (`.zip`)

<div class="studio-shot">
  <img src="/images/studio-export.png" alt="Export Flutter Project modal showing target selector, GoRouter toggle, file tree, and generated Dart code" />
  <span class="screenshot-caption">Configure your Flutter target, routing strategy, feature folders, and package name—then preview every file or click Download .zip.</span>
</div>

Opens the **Export Flutter Project** dialog where you can configure and inspect the entire generated app before downloading:
- **Target:** Choose **Flutter Shadcn** or **Flutter Material**.
- **Routing:** Choose **GoRouter** (recommended) or **Navigator**.
- **Feature folders:** Toggle grouping generated screens by feature folder (`lib/features/<feature>/screens/`).
- **Package:** Enter a valid Dart package name (lowercase letters, numbers, and underscores, e.g. `my_app`).
- **Live File Tree & Preview:** Browse every generated `.dart` and `pubspec.yaml` file, copy any individual file to your clipboard, or click **Download .zip** to get the complete runnable Flutter project.

### 2. Design & Presentation Exports
- **Screen SVG:** Downloads a crisp vector SVG of the currently selected screen.
- **Storyboard Flow SVG:** Downloads a single vector map containing all screens and their navigation arrows.
- **High-Res PNG:** Downloads a presentation-ready raster image for slides, docs, or design reviews.

---

## Optional: Peeking at Code (`Cmd/Ctrl + E`)

You never need to edit code in Scrib Studio, but if you want to inspect the generated Flutter code (or underlying specification) alongside your canvas, click the **`</>`** icon in the top-right dock or press `Cmd/Ctrl + E` to toggle the side drawer.

---

## What could go wrong?

| What you see | Why | What to do |
|---|---|---|
| `Sign in to see your projects.` | You opened the Project Workspace while signed out. | Click **Sign in** in the top-right toolbar to connect your account. |
| `You already have a project with this name.` | Another project in your workspace uses that exact name. | Use the suggested alternate name shown in the dialog or pick a unique name. |
| Amber outline on the **Package** field in Flutter Export | Dart package names must be lowercase letters, numbers, and underscores (`a-z`, `0-9`, `_`) and cannot start with a number. | Rename the package (for example `pulse_app`); Scrib also auto-sanitizes invalid characters on download. |
| `Cannot reach the Scrib server.` | Your network is offline or the sync backend is unavailable. | Continue sketching offline and export your SVG, PNG, or Flutter `.zip` locally. |
