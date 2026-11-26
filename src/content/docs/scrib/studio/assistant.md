---
title: "Using the AI Assistant"
description: "Generate new screens, add complete user flows, and modify individual components using plain-English prompts in Scrib Studio."
sidebar:
  order: 4
last_verified: 2026-11-26
---

**In one sentence:** Use the built-in Assistant (`Cmd/Ctrl + K`) or inline canvas prompts to add screens, scaffold complete flows, and adjust themes in plain English—with one-click undo.

## Opening the Assistant Drawer

<div class="studio-shot">
  <img src="/images/studio-assistant.png" alt="Scrib Studio AI Assistant drawer showing quick suggestion chips, activity log, and prompt input" />
  <span class="screenshot-caption">The Assistant drawer (<code>Cmd/Ctrl + K</code>) offers one-click flow suggestions, a live Activity log, and plain-English prompting.</span>
</div>

Click **Agent** in the top-right dock (or press `Cmd/Ctrl + K`) to open the **Assistant** drawer on the right side of the canvas.

### One-Click Suggestions
At the top of the drawer, you can click ready-made suggestion chips to immediately add common flows or change appearance:
- **Sign in flow:** Adds Login and Register screens with email, password, and social sign-in actions.
- **Checkout flow:** Adds a Checkout screen with delivery address fields, payment options, and order total.
- **Conversation:** Adds a messaging/assistant conversation screen with message cards and a composer.
- **Tablet dashboard:** Adds a responsive tablet layout with metric cards and recent activity lists.
- **Dark theme / Light theme:** Switches all screens on your canvas between dark and light appearance.

### Custom Plain-English Prompts
Type any request into the prompt box at the bottom of the drawer and press `Enter` (use `Shift + Enter` for a new line):
- *"Add a checkout modal with Apple Pay and delivery address"*
- *"Create an onboarding welcome screen with a primary get started button"*
- *"Convert all screens to dark mode"*

Every change is validated automatically before updating the canvas, and recorded in the **Activity** log.

---

## Scoped Inline Prompts

When you want to edit a **single screen** or **specific component** instead of the whole project:
1. Select the screen or component on the canvas.
2. Trigger the **Inline Prompt** popover anchored directly to that element.
3. Describe the change (e.g. *"Make this a destructive outline button"* or *"Add a search bar at the top"*) and submit.

The scope badge in the prompt bar confirms exactly which screen or component is targeted.

---

## Undoing Assistant Changes

Made an edit you don't like? Click the **Undo** button in the top-right header of the Assistant drawer (or press `Cmd/Ctrl + Z` on the canvas) to revert immediately to the previous revision.

---

## What could go wrong?

| What you see | Why | What to do |
|---|---|---|
| Prompt doesn't submit when pressing `Enter` | The prompt box is empty or a previous task is still running. | Wait a moment for the spinner to finish, or type a non-empty instruction. |
| Assistant added a screen you didn't want | The instruction was broad and created a new screen instead of editing an existing one. | Click **Undo** in the Assistant header (or `Cmd/Ctrl + Z`), select the specific screen, and try again with a more specific prompt. |
