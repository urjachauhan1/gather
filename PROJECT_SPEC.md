# Gather — Project Specification

> **Less planning. More living.**

| | |
|---|---|
| **Status** | In development: Milestone 2 (authentication) |
| **Spec version** | 1.2 — 2026-10-28 (auth uses `getClaims()` + HttpOnly cookies; public `/demo` route added) |
| **Owner** | Urja |
| **Stack** | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Supabase · Vercel |

This document is the single source of truth for what Gather is, what version 1 includes, and how it will be built. When a decision changes, update this file in the same commit as the code that changes it.

**How to read this document**

- **MVP (v1.0)** — committed. The project is not "done" until every MVP acceptance criterion passes.
- **v1.1** — planned next. Designed for now (the schema leaves room), built after MVP ships.
- **Stretch** — ideas only. Not committed, not designed in detail.

**Naming convention:** In the UI, an event is called **a Gather** ("Create a Gather", "Your Gathers"). In code and the database it is a **gathering** (`gatherings` table, `Gathering` type) because "gather" is a verb and reads awkwardly as a noun in code.

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [User Experience](#2-user-experience)
3. [Core Features](#3-core-features)
4. [MVP Scope](#4-mvp-scope)
5. [Visual Identity and Design System](#5-visual-identity-and-design-system)
6. [Pages and Routes](#6-pages-and-routes)
7. [Technical Architecture](#7-technical-architecture)
8. [Development Roadmap](#8-development-roadmap)
9. [Engineering Quality](#9-engineering-quality)
10. [Portfolio and Resume Value](#10-portfolio-and-resume-value)

---

## 1. Product Overview

### 1.1 Name and tagline

- **Name:** Gather
- **Tagline:** *Less planning. More living.*
- **One-liner:** Gather turns "we should hang out sometime" into a plan everyone actually shows up to.

### 1.2 Mission and vision

- **Mission:** Remove the friction between wanting to see people and actually seeing them.
- **Vision:** Gather becomes the place a friend group's shared life lives — from the first "what if we…" to the photos afterward — so that planning feels like part of the fun instead of a chore one person gets stuck with.

### 1.3 The problem

Most group plans die in the group chat. The pattern is familiar:

1. Someone says "we should do something!" Everyone agrees.
2. Nobody proposes a concrete date, or five people propose five dates.
3. Suggestions get buried under memes and side conversations.
4. One person (the "default planner") ends up chasing everyone individually.
5. The plan either quietly fades away or happens with half the group.

Existing tools each solve **one slice** of this:

| Tool type | What it does well | What it misses |
|---|---|---|
| Group chats | Fast, everyone is already there | No structure; decisions get lost |
| Calendar apps | Great once a time is known | Assume the plan already exists |
| Scheduling polls (Doodle, When2meet) | Find a time | Ugly, single-purpose, no "what" or "where" |
| Event platforms (Partiful, Eventbrite) | Invitations and RSVPs | Assume the host already decided everything |

### 1.4 Target users and primary use cases

**Primary user:** Friends in their 20s–30s — students, recent grads, young professionals — who coordinate small social plans (3–12 people) mostly from their phones.

**Personas**

- **The Default Planner (Maya, 26).** Always the one who organizes. Wants to share the load and stop chasing people for answers.
- **The Willing Guest (Jordan, 24).** Happy to come, terrible at replying. Wants to answer in under a minute from a link without downloading anything.

**Primary use cases**

1. Picking a weekend date for a birthday dinner among 8 friends.
2. Deciding *what* to do (hike vs. brunch vs. museum) for a reunion.
3. Organizing a recurring-ish hangout ("monthly game night") one instance at a time.
4. Looking back at what the group did together this year.

### 1.5 What makes Gather different

1. **It covers the whole lifecycle** — idea → availability → decision → plan → memory — in one place, instead of just one step.
2. **Decisions are collaborative but someone can still close them.** Everyone votes; the host confirms. This avoids both "the host decides alone" and "nobody can decide."
3. **Guests have near-zero friction.** One link, one quick sign-up, and they're answering.
4. **It feels like a lifestyle product, not productivity software.** Editorial typography, warm color, and playful details make planning feel social rather than administrative.

### 1.6 Product principles

1. **Momentum over completeness.** Every screen should move a plan one step closer to happening. If a field or setting doesn't help a plan happen, it doesn't belong in v1.
2. **Respect people's time.** A guest should be able to respond to a Gather in under 60 seconds. Defaults are sensible; nothing is required that can be inferred.
3. **Warmth is a feature.** Copy is friendly and human, empty states are inviting, and celebration moments (a plan getting confirmed) feel good. Delight is never at the expense of clarity or accessibility.

---

## 2. User Experience

### 2.1 The ideal user journey

**Host (Maya)**

1. **Lands** on the landing page from a friend's link or GitHub. Understands the product in one scroll. Clicks **"Start a Gather."**
2. **Signs up** with email + password. Confirms her email. Lands on an empty but welcoming **Dashboard** ("Nothing planned yet — that's about to change.").
3. **Creates a Gather** in a short form: title ("Sam's 27th 🎂"), optional description, location, and 2–5 proposed date/time options. She can optionally add a few activity ideas.
4. **Gets a share link** on the confirmation screen with a big "Copy link" button. She pastes it into the group chat.
5. **Watches responses arrive** on the Gather details page: who's in, which dates work, which activities are winning.
6. **Confirms the plan** by choosing the winning date (and activity, if any). The Gather moves to "Confirmed," and everyone sees the final details.
7. **After the date passes,** the Gather moves to her **Past** archive.

**Guest (Jordan)**

1. Taps the invite link in the group chat. Sees an invitation preview: title, host name, location, and how many people have joined. *(Preview shows no private member data.)*
2. Taps **"Join this Gather."** Signs up (or logs in) and is returned straight to the Gather.
3. Marks each date as **Yes / Maybe / No**, upvotes an activity or two, and is done — under a minute.
4. Sees the Gather on his Dashboard and, once confirmed, sees the final date, time, and place.

### 2.2 Information architecture

```
Gather
├── Landing (public)
├── Auth (public): Log in · Sign up · Auth callback
├── Invite preview (public): /invite/[token]
└── App (signed in)
    ├── Dashboard (Home)
    │   ├── Needs your response   (invited / joined, not yet responded)
    │   ├── Upcoming              (confirmed, date in future)
    │   ├── In planning           (status = planning)
    │   └── Link to Past archive
    ├── Create a Gather
    ├── Gather details
    │   ├── Overview (details, members, share link)
    │   ├── Plan (dates + activities: respond & vote)
    │   └── Edit / Confirm (host only)
    ├── Past (archive)
    ├── Calendar            (v1.1)
    └── Profile & settings
```

### 2.3 Main navigation

- **Mobile (default, < 768px):** Fixed bottom tab bar with 3 items in MVP — **Home**, **New** (prominent coral center button), **Profile**. **Calendar** is added as a fourth tab in v1.1. Past is reached from the Dashboard and Profile.
- **Desktop (≥ 768px):** Slim top navigation bar — logo left; Home, Past, (Calendar in v1.1) center; "New Gather" button and avatar menu right.
- Content is constrained to a max width (`max-w-3xl` for forms/details, `max-w-5xl` for the dashboard) so the app never feels like a sprawling dashboard.

### 2.4 How Gather should feel

- **Simple:** One primary action per screen, always obvious and always coral. Secondary actions are quieter.
- **Delightful:** Small rewards — a gentle confetti burst of shapes when a plan is confirmed, a satisfying spring when you vote, friendly copy throughout.
- **Low friction:**
  - Forms ask only for what's needed; location and description are optional.
  - The share link is presented immediately after creation, not hidden in a menu.
  - After sign-up from an invite, users return exactly where they were going.
  - Optimistic UI for votes and availability responses so taps feel instant.
- **Trustworthy:** Clear states everywhere — loading skeletons, helpful errors, and explicit "who can see this" cues on share links.

---

## 3. Core Features

Priority key: **P0** = MVP, **P1** = v1.1, **P2** = stretch.

### 3.1 Personal dashboard — **P0**

- **Purpose:** Answer "what do I need to do, and what's coming up?" at a glance.
- **User interactions:**
  - See sections: *Needs your response*, *Upcoming*, *In planning*.
  - Tap a card to open the Gather.
  - Tap "New Gather" to create one.
  - Follow a link to the Past archive.
- **Required data:** Gatherings where the user is a member (via `gathering_members`), each with status, confirmed date (if any), member count, and whether the current user has responded to all date options.
- **Notes:** "Needs your response" = the user is a member of a `planning` Gather and has not responded to at least one date option. Empty states are designed per section (see §5.8).

### 3.2 Create a Gather — **P0**

- **Purpose:** Turn an idea into a concrete, shareable proposal in under two minutes.
- **User interactions:**
  - Fill out **title** (required, 1–80 chars), **description** (optional, ≤ 500 chars), **location** (optional free text, ≤ 120 chars).
  - Add **2–5 proposed date options**, each with a date, start time, and optional end time.
  - Optionally add up to 5 starter **activity ideas**.
  - Submit → redirected to the Gather details page with a share-link card shown prominently.
- **Required data:** `gatherings` row; `gathering_members` row for the host (role `host`); `date_options` rows; optional `activity_options` rows; one `invitations` row (the default share link).
- **Notes:** Created in a single Server Action. Because Supabase JS doesn't provide multi-statement transactions from the client, creation is implemented as a single Postgres function (`create_gathering`) called via RPC so all rows are inserted atomically. Location is free text in MVP; map/place search is stretch.

### 3.3 Invite friends via shareable link — **P0**

- **Purpose:** Let a host bring people in with one link pasted into an existing group chat.
- **User interactions:**
  - Host copies the link (`/invite/<token>`) from the Gather page.
  - Host can **regenerate** the link, which revokes the old one.
  - Guest opens the link → sees a public preview (title, host display name, location, date options count, member count) → taps "Join" → signs up / logs in if needed → becomes a member → lands on the Gather.
  - Already-a-member visitors are sent straight to the Gather.
- **Required data:** `invitations` (`token`, `gathering_id`, `created_by`, `revoked_at`, `expires_at`), `gathering_members`.
- **Notes:**
  - Tokens are long random strings (≥ 128 bits of entropy, generated in Postgres with `gen_random_bytes`), not sequential IDs.
  - Non-members cannot read `gatherings` under Row Level Security, so the preview and join use two `security definer` Postgres functions — `get_invitation_preview(token)` (returns only safe, public fields) and `accept_invitation(token)` (validates and inserts membership).
  - Links expire after 30 days by default.
  - Hosts can remove a member (P0); members can leave a Gather (P0).

### 3.4 Group availability collection — **P0**

- **Purpose:** Find a date that works for the most people without a 40-message thread.
- **User interactions:**
  - Each member marks each proposed date option **Yes / Maybe / No**. Responses can be changed until the Gather is confirmed.
  - Everyone sees a summary per option: counts of Yes/Maybe/No and avatars of who responded what.
  - The option with the most "Yes" (ties broken by most "Maybe", then earliest date) is labeled **"Best fit."**
  - Host can add or remove date options while the Gather is in `planning`.
- **Required data:** `date_options` (`starts_at`, `ends_at`), `availability_responses` (`date_option_id`, `user_id`, `response`).
- **Notes:** Proposed-options polling is the MVP model because it's simple to build and simple to answer. A free-form When2meet-style time grid is stretch (P2). All times are stored as UTC `timestamptz` and displayed in the viewer's local time zone.

### 3.5 Activity suggestions and idea boards

**3.5a Activity suggestions on a Gather — P0**

- **Purpose:** Decide *what* to do, not just *when*.
- **User interactions:** Any member can add an activity option (title required ≤ 80 chars, optional note ≤ 280 chars, optional link URL). The author or host can delete it while the Gather is in `planning`.
- **Required data:** `activity_options` (`gathering_id`, `title`, `note`, `url`, `created_by`).
- **Notes:** Activities are optional — a Gather with a fixed activity ("Sam's birthday dinner") can have zero.

**3.5b Personal idea board — P1**

- **Purpose:** A "someday" list of things a user wants to do ("try that new ramen place", "go bouldering") that can be turned into a Gather with one tap.
- **User interactions:** Add/edit/delete ideas on a board; "Start a Gather from this" pre-fills the create form.
- **Required data:** `ideas` (`owner_id`, `title`, `note`, `url`, `created_at`).
- **Notes:** Shared group idea boards and curated suggestions are stretch (P2).

### 3.6 Group voting on proposed activities — **P0**

- **Purpose:** Make group preferences visible so the host can decide confidently.
- **User interactions:**
  - **Approval voting:** each member can upvote any number of activity options (one vote per option per member) and remove their vote.
  - Options are sorted by vote count; the leader is labeled "Group favorite."
  - Votes update optimistically.
- **Required data:** `activity_votes` (`activity_option_id`, `user_id`) with a composite primary key, which guarantees one vote per option per user at the database level.
- **Notes:** Approval voting was chosen over ranked choice because it's easy to explain, easy to build, and works well for small groups.

### 3.7 Plan confirmation and event details — **P0**

- **Purpose:** Close the decision and give everyone one clear source of truth.
- **User interactions:**
  - Host taps **"Confirm plan"** → chooses a date option (pre-selected to "Best fit") and optionally an activity (pre-selected to "Group favorite") → confirms.
  - Gather status becomes `confirmed`; the page switches to an **event details** layout: big date, time, location, activity, and who's going.
  - Members set an RSVP for the confirmed plan: **Going / Maybe / Can't go**.
  - Host can **reopen** planning (returns to `planning`, clears confirmation) or **cancel** the Gather.
- **Required data:** `gatherings.status`, `gatherings.confirmed_date_option_id`, `gatherings.confirmed_activity_option_id`, `gathering_members.rsvp`.
- **Notes:** Status values stored: `planning`, `confirmed`, `cancelled`. "Past" is **derived** (confirmed and the confirmed date's end/start time is before now) rather than stored, so no background job is needed to flip statuses.

### 3.8 Personal calendar view — **P1**

- **Purpose:** See all confirmed Gathers in time, alongside each other.
- **User interactions:** Month grid (desktop) / agenda list (mobile) of confirmed Gathers; tap a day to see its Gathers; "Add to calendar" downloads an `.ics` file for a single Gather.
- **Required data:** Same as dashboard (confirmed gatherings + date options). No new tables.
- **Notes:** Deferred to v1.1 because the Dashboard's *Upcoming* section covers the core need in MVP. Two-way Google Calendar sync is stretch (P2).

### 3.9 Past Gather archive and shared memories

**3.9a Past archive — P0**

- **Purpose:** A record of what you've done together.
- **User interactions:** `/past` lists the user's past Gathers in reverse chronological order as editorial cards (title, date, location, member avatars). Tapping opens the (read-only) Gather.
- **Required data:** Derived from existing tables — no new tables.

**3.9b Shared memories — P1**

- **Purpose:** Preserve the experience: photos and short notes from the people who were there.
- **User interactions:** On a past Gather, members can post a short note (≤ 500 chars) and optionally one photo per post; members see a memory wall. Authors can delete their own posts.
- **Required data:** `memories` (`gathering_id`, `author_id`, `body`, `photo_path`, `created_at`) and a private Supabase Storage bucket `memories` with access policies mirroring gathering membership.

---

## 4. MVP Scope

### 4.1 Version 1.0 — Must-have (committed)

| # | Feature | Section |
|---|---|---|
| M1 | Landing page | §6 |
| M2 | Authentication (email + password, sign out, protected routes) | §7.5 |
| M3 | Profile (display name, avatar color/initials) | §6 |
| M4 | Create a Gather | §3.2 |
| M5 | Gather details page | §3.7 |
| M6 | Shareable invitation links + join flow + member management | §3.3 |
| M7 | Availability collection on proposed dates | §3.4 |
| M8 | Activity suggestions + approval voting | §3.5a, §3.6 |
| M9 | Plan confirmation, event details, RSVP, reopen/cancel | §3.7 |
| M10 | Dashboard | §3.1 |
| M11 | Past archive (list only) | §3.9a |
| M12 | Design system, responsive layouts, loading/error/empty states | §5, §9 |
| M13 | Deployed to Vercel with a production Supabase project | §8 |

### 4.2 Version 1.1 — Planned next

- Personal calendar view + `.ics` export (§3.8)
- Shared memories with photo uploads (§3.9b)
- Personal idea board (§3.5b)
- Google OAuth sign-in
- Password reset ("Forgot password?")
- Email notifications (invitation joined, plan confirmed) via a transactional email provider
- Avatar photo uploads
- Light "edit history" for date/activity changes shown in the Gather activity feed

### 4.3 Stretch — Ideas, not commitments

- When2meet-style free-form availability grid
- Realtime updates (Supabase Realtime) so votes appear live without refresh
- Group idea boards and curated activity suggestions
- Location search / maps
- Two-way Google Calendar sync
- Recurring Gathers ("monthly game night")
- Cost splitting for confirmed plans
- Dark mode
- PWA install + push notifications

### 4.4 Explicitly out of scope for v1

Public events, discovery of strangers, direct messaging/chat, payments, native mobile apps, friend lists/social graph (people connect only via shared Gathers in v1).

### 4.5 MVP acceptance criteria

Each criterion must be verifiable by hand on the deployed site, and the ones marked **(E2E)** are covered by an automated Playwright test.

**M1 — Landing page**
- [ ] Loads at `/` without being signed in; Lighthouse Performance ≥ 90 and Accessibility ≥ 95 on mobile.
- [ ] Explains the product (hero, 3-step "how it works", CTA) and the primary CTA links to `/signup`; a secondary CTA opens the public demo at `/demo`.
- [ ] Signed-in users who visit `/` see a "Go to dashboard" CTA instead of "Sign up".

**M2 — Authentication**
- [ ] A new user can sign up with email + password, confirm their email, and land on `/dashboard`. **(E2E, using a pre-confirmed test user)**
- [ ] A user can log in and log out; after logout, visiting `/dashboard` redirects to `/login`.
- [ ] Invalid credentials show an inline, human-readable error; no stack traces or raw Supabase errors are shown.
- [ ] Visiting a protected page while signed out redirects to `/login?next=<original path>`, and after login the user is returned to that path.

**M3 — Profile**
- [ ] A profile row is created automatically on sign-up (via database trigger).
- [ ] A user can set a display name (1–40 chars); it appears on member lists and invite previews.

**M4 — Create a Gather**
- [ ] Submitting with a valid title and 2–5 date options creates the Gather, host membership, date options, and an invitation link atomically. **(E2E)**
- [ ] Submitting with an empty title, fewer than 2 date options, more than 5, a date in the past, or an end time before the start time shows field-level errors and creates nothing.
- [ ] Validation runs on both client (instant feedback) and server (authoritative) using the same Zod schema.
- [ ] After creation the user lands on the Gather page with the share link visible and a working "Copy link" button.

**M5 — Gather details**
- [ ] Only members can view `/gatherings/[id]`; non-members get a 404 (not a 403, to avoid confirming existence).
- [ ] Page shows title, description, location, status, member list with host label, and (for the host) the share link.

**M6 — Invitations & members**
- [ ] A signed-out visitor to a valid `/invite/[token]` sees the preview, can sign up, and ends up as a member on the Gather page. **(E2E)**
- [ ] Revoked, expired, or nonexistent tokens show a friendly "This invite isn't active" page.
- [ ] Opening the link as an existing member goes straight to the Gather without creating a duplicate membership.
- [ ] Host can regenerate the link; the old token stops working immediately.
- [ ] Host can remove a member; a non-host member can leave. A removed member can no longer read the Gather.

**M7 — Availability**
- [ ] A member can set Yes/Maybe/No for each date option and change it while status is `planning`. **(E2E)**
- [ ] Counts and "Best fit" update correctly according to the tie-break rule in §3.4 (unit-tested).
- [ ] Times display in the viewer's local time zone with the zone abbreviation shown.
- [ ] Responses cannot be changed after confirmation (enforced in the database, not just hidden in the UI).

**M8 — Activities & voting**
- [ ] Any member can add an activity; the author or host can delete it while `planning`.
- [ ] A member can upvote and un-upvote; the database rejects a second vote for the same option by the same user.
- [ ] Options are sorted by votes, and the leader shows a "Group favorite" label.

**M9 — Confirmation**
- [ ] Only the host sees and can perform "Confirm plan", "Reopen", and "Cancel" (enforced by RLS/database function, verified by attempting the action as a non-host).
- [ ] After confirming, all members see the event details layout with the chosen date and activity. **(E2E)**
- [ ] Members can set Going/Maybe/Can't go on a confirmed Gather.

**M10 — Dashboard**
- [ ] Shows *Needs your response*, *Upcoming*, and *In planning* sections with correct membership-scoped data.
- [ ] Each section has a designed empty state; the first-time dashboard has a CTA to create a Gather.

**M11 — Past archive**
- [ ] Confirmed Gathers whose date has passed appear on `/past` (newest first) and no longer appear in *Upcoming*.

**M12 — Quality**
- [ ] Every data-loading route has a `loading.tsx` skeleton and an `error.tsx` boundary.
- [ ] Every page works at 360px wide with no horizontal scroll, and at 1440px.
- [ ] All interactive elements are keyboard-reachable with a visible focus ring; axe DevTools reports zero critical/serious issues on every MVP page.
- [ ] `npm run lint`, `npm run typecheck`, and `npm test` pass in CI on every push.

**M13 — Deployment**
- [ ] Production URL on Vercel works end-to-end with a separate production Supabase project.
- [ ] No secrets are committed; `.env.example` documents every required variable.

---

## 5. Visual Identity and Design System

### 5.1 Direction: "Editorial Chic × Playful Scrapbook"

Gather should feel like a **beautifully designed lifestyle magazine that you can plan with** — think the warmth of a printed zine, the confidence of large serif headlines, and the tactility of paper — mixed with the playfulness of a scrapbook: layered paper cards, washi tape, tilted stickers, and hand-drawn accents. It is *not* a SaaS dashboard: no dense tables, no sidebars full of icons, no blue-gray chrome.

The approved reference implementation is the dev-only `/styleguide` route (Milestone 0); inspiration images and notes live in `design-inspiration/`.

**Signature elements**

1. **Big serif headlines** set tight, sometimes with one italic word for personality ("Let's *actually* do this.").
2. **Paper-like cream canvas** with a very subtle grain texture.
3. **Color-blocked cards** — each Gather gets a pastel "cover color" (lavender, sage, butter, or blush) used as its card background and page header.
4. **Playful geometric shapes** — circles, half-moons, squiggles, and sparkle stars drawn as simple inline SVGs — used sparingly as accents on hero sections, empty states, and celebration moments.
5. **Sticker-style badges** for status ("Best fit", "Group favorite", "Confirmed") — pill-shaped, solid colored fill, a soft paper shadow, tilted −6° to +6°, and a little wiggle on hover. No black outlines.
6. **Layered paper** — cards can show a second cream sheet peeking out from behind (`shadow-stack`), and are "taped" to the page with washi-tape strips.

**Avoid:** multi-stop gradients, glassmorphism/blur panels, neon colors, drop shadows heavier than "soft", dense data tables, stock photography.

### 5.2 Color palette

**Core**

| Token | HEX | Use |
|---|---|---|
| `cream-50` | `#FFFDF8` | Raised surfaces (cards, inputs, modals) |
| `cream-100` | `#FAF6EF` | Page background (the "paper") |
| `cream-200` | `#F2EBDF` | Subtle fills, hover backgrounds, skeletons |
| `line` | `#E4DACB` | Borders, dividers |
| `ink-900` | `#1F1B18` | Primary text, headlines, outlines |
| `ink-600` | `#5E5750` | Secondary text, labels, placeholders |
| `ink-400` | `#968D83` | Disabled text, decorative only (not for essential text) |

**Accent — Terracotta / Coral**

| Token | HEX | Use |
|---|---|---|
| `coral-100` | `#FBE3DA` | Soft highlight fills, selected-state backgrounds |
| `coral-400` | `#E8775C` | Decorative shapes, illustrations, large display accents |
| `coral-600` | `#B8432B` | Primary buttons (with white text), links, focus rings |
| `coral-700` | `#963420` | Primary button hover/pressed |

**Secondary — "Cover colors"** (backgrounds only; always paired with `ink-900` text)

| Token | HEX | Use |
|---|---|---|
| `lavender-200` | `#DDD5F0` | Cover color, "Maybe" state |
| `sage-200` | `#CFDDC6` | Cover color, "Yes"/success state |
| `butter-200` | `#F7E3A1` | Cover color, highlights, "Best fit" sticker |
| `blush-200` | `#F6D3CB` | Cover color |

**Feedback**

| Token | HEX | Use |
|---|---|---|
| `success-700` | `#3D6B47` | Success text/icons (on cream) |
| `warning-700` | `#8A5A00` | Warning text/icons |
| `danger-700` | `#A8261B` | Errors, destructive actions |

**Contrast checks (WCAG 2.2)** — approximate ratios, to be verified with a contrast checker when tokens are implemented:

- `ink-900` on `cream-100` ≈ 16:1 ✅ AAA
- `ink-600` on `cream-100` ≈ 6.3:1 ✅ AA (body text)
- White on `coral-600` ≈ 5.4:1 ✅ AA (button text)
- `coral-600` on `cream-100` ≈ 5:1 ✅ AA (links)
- `ink-900` on any `*-200` cover color ≈ 12:1+ ✅ AAA
- `coral-400` and `ink-400` fail AA for body text → **decorative / large display only**

Tokens are defined once in `app/globals.css` using Tailwind v4's `@theme` block (no `tailwind.config.js`), so they're available as utilities like `bg-cream-100`, `text-ink-900`, `bg-coral-600`.

### 5.3 Typography

Loaded with `next/font/google` (self-hosted at build time, no layout shift), replacing the default Geist fonts.

| Role | Font | Why |
|---|---|---|
| Display / headings | **Fraunces** (variable, with optical size, "soft", and "wonky" axes; set to `"SOFT" 50, "WONK" 1`) | Warm, editorial serif with personality; italics are expressive |
| UI / body | **DM Sans** (variable) | Friendly geometric sans, highly legible at small sizes |

**Type scale** (mobile → desktop, using `clamp()` for display sizes)

| Token | Size | Line height | Font | Use |
|---|---|---|---|---|
| `mega` | 56px → 144px | 0.92 | Fraunces 700, tracking –0.035em | Landing hero headline only |
| `display` | 44px → 80px | 1.0 | Fraunces 600, tight tracking (–0.02em) | Page and section headlines |
| `h1` | 34px → 52px | 1.05 | Fraunces 600 | Page titles, Gather titles |
| `h2` | 26px → 34px | 1.15 | Fraunces 500 | Section headings |
| `h3` | 20px → 22px | 1.3 | DM Sans 600 | Card titles |
| `body` | 16px | 1.6 | DM Sans 400 | Paragraphs |
| `small` | 14px | 1.5 | DM Sans 400/500 | Labels, meta |
| `eyebrow` | 12px | 1.4 | DM Sans 600, uppercase, +0.08em | Section kickers ("IN PLANNING") |

Rules: body text never below 16px on mobile (also prevents iOS zoom on inputs); max line length ~65ch; headings use `text-balance`.

### 5.4 Spacing and layout

- **Base unit: 4px**, using Tailwind's default spacing scale. Preferred steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Page gutters:** 20px mobile, 32px tablet, 48px desktop.
- **Section spacing:** 48px mobile, 96px desktop on marketing pages; 32px / 48px inside the app.
- **Card padding:** 20px mobile, 24px desktop.
- **Content widths:** forms and Gather details `max-w-3xl` (768px); dashboard `max-w-5xl`; landing `max-w-6xl`.
- **Grid:** single column on mobile; dashboard cards in a 2-column grid from 768px. No more than 2 columns inside the app.

### 5.5 Shape, elevation, texture

- **Radii:** `rounded-full` (pills) for buttons, chips, avatars, and stickers; `rounded-control` (16px) inputs; `rounded-card` (28px) cards; `rounded-sheet` (40px) large panels.
- **Borders:** cards rely on shadow, not outlines. 1px `line` for dividers and decorative borders. Inputs use a 1.5px `ink-400` border (3.2:1 against cream — `line` is too faint to outline a form control under WCAG 1.4.11).
- **Shadows** (warm ink-tinted, never more than one per element): `shadow-paper` (resting cards, buttons, stickers), `shadow-lift` (hover), `shadow-stack` (layered second sheet), `shadow-soft`, and `shadow-hard` (`4px 4px 0` ink; reserved).
- **Texture:** a subtle noise/grain overlay (a tiny tiled SVG or PNG at ~4% opacity) on the page background. Decorative, `aria-hidden`, and disabled in `prefers-contrast: more`.

### 5.6 Component styling rules

| Component | Rules |
|---|---|
| **Buttons (all)** | Pills (`rounded-full`), DM Sans 600, sizes 44/48/56px. Lift 2px with `shadow-lift` on hover, compress to 0.97 on press. `loading` shows a spinner and sets `aria-busy`. Links that navigate use `ButtonLink` (same styles, real `<a>`). |
| **Button — primary** | `bg-coral-600 text-white`, hover `coral-700`. One per screen. |
| **Button — secondary** | `bg-ink-900 text-cream-50` ("Vote now"). |
| **Button — soft** | `bg-cream-50 text-ink-900`, for quiet actions on colored cards. |
| **Button — ghost** | Text only; an underline draws in on hover. |
| **Button — destructive** | `text-danger-700` with a 1.5px danger border; fills on hover; always behind a confirm dialog. |
| **Input / Textarea** | `bg-cream-50`, 1.5px `ink-400` border, `rounded-control`, 48px min height, 16px text, label always visible above. One message line (error › success › hint) linked via `aria-describedby`, with an icon + text. |
| **Card (Gather card)** | `components/gather/gather-card.tsx`. `rounded-card`, cover-color background, stage eyebrow + sticker, date stamp (or "TBD"), Fraunces title, detail line, avatar stack, CTA pill. Whole card is one link (stretched-link pattern); focus ring wraps the card. Hover lifts and tilts slightly. |
| **Sticker / Badge** | Pill, solid fill (butter, sage, lavender, blush, coral, ink, cream), `shadow-paper`, tilted −6° to +6°, wiggles on hover. |
| **Empty state** | `components/ui/empty-state.tsx`: dashed `line` border, shape illustration, Fraunces headline, one sentence, one action. |
| **Availability toggle** | Segmented control of 3 buttons (Yes / Maybe / No) with `aria-pressed`; colors `sage-200` / `lavender-200` / `cream-200` plus icon **and** text (never color alone). |
| **Vote button** | Pill with heart/up icon and count; selected state = `coral-100` fill + `coral-600` outline. |
| **Avatar** | Initials on a cover color circle in MVP; overlapping stack shows max 5 + "+N". |
| **Dialog / Sheet** | Bottom sheet on mobile, centered modal on desktop; focus-trapped; closes on Esc. |
| **Toast** | Bottom-center, `ink-900` background with cream text, auto-dismiss 4s, `role="status"`. |

### 5.7 Motion and microinteractions

- **Durations:** 150ms (hover/press), 200–300ms (state changes), 450ms (panel/page enter). Easing: `ease-gentle` `cubic-bezier(0.2, 0.8, 0.2, 1)` for UI; `ease-spring` `cubic-bezier(0.34, 1.56, 0.64, 1)` for playful pops.
- **Animation tokens:** `animate-rise` (content entering), `animate-pop` (votes, "Best fit"), `animate-wiggle` (stickers), `animate-float` (decorative shapes), `animate-marquee` (landing ribbon — always paired with a pause control, WCAG 2.2.2).
- **Implementation:** CSS transitions and Tailwind utilities first. No animation library in MVP. (The React `<ViewTransition>` API can be evaluated for page transitions in v1.1.)
- **Signature moments:**
  - Voting: the vote pill pops (scale 1 → 1.1 → 1) and the count ticks up.
  - Copy link: button text swaps to "Copied ✓" for 2s.
  - Plan confirmed: a one-time burst of 12–16 small SVG shapes (circles, stars) from the confirm button.
  - Cards: lift 2px on hover.
- **`prefers-reduced-motion: reduce`:** all movement is replaced by simple opacity changes; the confetti burst is skipped.

### 5.8 Empty states

Every empty state has: a small illustration made from the shape library, a Fraunces headline, one supportive sentence, and one action.

| Where | Headline | Action |
|---|---|---|
| Dashboard (first time) | "Nothing planned yet." | "Start your first Gather" |
| Needs your response | "You're all caught up." | — |
| Activities list | "No ideas yet. Toss one in." | "Suggest an activity" |
| Past archive | "Your story starts with the first Gather." | "Plan something" |
| Invalid invite | "This invite isn't active anymore." | "Ask your host for a new link" + "Go home" |

### 5.9 Accessibility commitments

- WCAG 2.2 **AA** target for all MVP pages.
- Color is never the only signal (availability uses icon + text; errors use icon + text).
- Visible focus ring on all interactive elements: 2px `coral-600` outline with 2px offset.
- Minimum touch target 44×44px.
- Semantic HTML first (`<button>`, `<a>`, `<nav>`, `<main>`, `<fieldset>`/`<legend>` for option groups); ARIA only where HTML falls short.
- All forms have visible labels; errors are announced (`aria-live="polite"`) and focus moves to the first invalid field on submit.
- Decorative shapes and textures are `aria-hidden="true"`.
- Respects `prefers-reduced-motion`; text resizes to 200% without loss of content.
- Dates are rendered with `<time dateTime="...">`.

### 5.10 Mobile-first

Styles are written for 360px first, then enhanced with `md:` (768px) and `lg:` (1024px) breakpoints. Primary actions sit within thumb reach (bottom tab bar, sticky bottom action bar on Gather pages for "Respond" / "Confirm plan").

---

## 6. Pages and Routes

Route groups (folders in parentheses) organize files and share layouts **without** affecting the URL. In Next.js 16, dynamic `params` and `searchParams` are **Promises** and must be awaited in pages and layouts.

```
app/
├── layout.tsx                         # Root: fonts, global styles, <html>/<body>
├── globals.css                        # Tailwind import + @theme design tokens
├── not-found.tsx                      # Branded 404
│
├── (marketing)/
│   ├── layout.tsx                     # Marketing header/footer
│   └── page.tsx                       # /            Landing (auth-aware CTAs stream in)
│
├── (demo)/
│   ├── layout.tsx                     # Demo banner + demo header; never reads the session
│   └── demo/
│       ├── page.tsx                   # /demo        Public sample dashboard (mock data only)
│       └── [id]/page.tsx              # /demo/:id    Sample Gather placeholder
│
├── (auth)/
│   ├── layout.tsx                     # Slim header; pages use AuthShell (form + scrapbook panel)
│   ├── login/page.tsx                 # /login
│   └── signup/page.tsx                # /signup
├── auth/
│   └── confirm/route.ts               # /auth/confirm  Email confirmation handler (Route Handler)
│
├── invite/
│   └── [token]/page.tsx               # /invite/:token  Public invite preview + join
│
└── (app)/
    ├── layout.tsx                     # Auth-required shell: top nav (desktop) / tab bar (mobile)
    ├── dashboard/
    │   ├── page.tsx                   # /dashboard
    │   ├── loading.tsx
    │   └── error.tsx
    ├── gatherings/
    │   ├── new/page.tsx               # /gatherings/new       Create a Gather
    │   └── [id]/
    │       ├── layout.tsx             # Cover header + Overview/Plan tabs; membership check
    │       ├── page.tsx               # /gatherings/:id       Overview / event details
    │       ├── plan/page.tsx          # /gatherings/:id/plan  Availability + activity voting
    │       ├── edit/page.tsx          # /gatherings/:id/edit  Host: edit details, dates, confirm
    │       ├── loading.tsx
    │       └── error.tsx
    ├── past/page.tsx                  # /past       Archive
    ├── calendar/page.tsx              # /calendar   (v1.1)
    ├── ideas/page.tsx                 # /ideas      (v1.1)
    └── profile/page.tsx               # /profile    Profile & settings

proxy.ts                               # Next.js 16 "Proxy" (formerly Middleware): refreshes Supabase session cookies; optimistic redirect for signed-out users
```

| Route | Page | Access | Release |
|---|---|---|---|
| `/` | Landing | Public | **MVP** |
| `/demo`, `/demo/[id]` | Sample dashboard and Gathers (mock data only) | Public | **MVP** (added M2) |
| `/login`, `/signup` | Authentication | Public (redirect to dashboard if signed in) | **MVP** |
| `/auth/confirm` | Email confirmation handler | Public | **MVP** |
| `/invite/[token]` | Invite preview + join | Public preview; join requires auth | **MVP** |
| `/dashboard` | Dashboard | Signed in | **MVP** |
| `/gatherings/new` | Create a Gather | Signed in | **MVP** |
| `/gatherings/[id]` | Gather details / event details | Members only | **MVP** |
| `/gatherings/[id]/plan` | Availability and voting | Members only | **MVP** |
| `/gatherings/[id]/edit` | Edit + confirm plan | Host only | **MVP** |
| `/past` | Past archive | Signed in | **MVP** |
| `/profile` | Profile | Signed in | **MVP** |
| `/calendar` | Calendar | Signed in | v1.1 |
| `/ideas` | Idea board | Signed in | v1.1 |
| `/gatherings/[id]/memories` | Shared memories | Members only | v1.1 |

**Placeholder routes:** routes the navigation links to before they're built (`/gatherings/new`, `/gatherings/[id]`, `/past`) render an honest "Coming in Milestone N" page (`components/layout/coming-soon.tsx`). Since M2 they require sign-in like the rest of `(app)`.

**Demo vs. account (M2):** sample data (`lib/mock`) appears only on public pages — `/demo`, the landing page, and `/styleguide`. The signed-in `/dashboard` reads from `lib/dal` and is honestly empty until Gathers can be created (M4).

**Why `proxy.ts` is not the security boundary:** The Next.js docs state Proxy is for optimistic checks only. Real authorization happens (1) in a server-side data access layer that verifies the user on every request and (2) in Postgres Row Level Security. See §7.5.

---

## 7. Technical Architecture

### 7.1 Technology choices

| Technology | Why it fits Gather |
|---|---|
| **Next.js 16 (App Router)** | Already set up. File-based routing with nested layouts suits the Gather → Overview/Plan structure. Server Components fetch data close to the database with no client-side waterfalls. |
| **React 19** | Server Components, `useActionState` for form state/errors, `useOptimistic` for instant-feeling votes, and `useFormStatus` for pending buttons. |
| **TypeScript** | Catches mistakes early; generated Supabase types make database queries type-safe end to end. |
| **Tailwind CSS v4** | Already set up. Design tokens live in CSS via `@theme`; utility classes keep styling co-located with components and consistent. |
| **Supabase PostgreSQL** | A real relational database — Gather's data (members, options, votes) is naturally relational. Constraints and foreign keys enforce integrity. Generous free tier. |
| **Supabase Auth** | Production-grade auth without building password hashing or sessions yourself. Integrates with Postgres RLS via `auth.uid()`. Uses the `@supabase/ssr` package for cookie-based sessions in Next.js. |
| **Row Level Security (RLS)** | Authorization enforced *inside the database*, so even a bug in app code can't leak another group's Gather. Strong interview talking point. |
| **Server Components** | Default for all pages: read data on the server, send minimal JS to the browser. |
| **Server Actions** | All mutations (create, vote, respond, confirm) — no hand-written API routes needed, progressive enhancement for forms. Treated as public endpoints: every action re-validates input and re-checks the user. |
| **Zod** | One schema validates on client and server and produces TypeScript types. |
| **Vercel** | Zero-config Next.js deploys, preview deployments per pull request, environment variable management. |
| **Git + GitHub** | Version history, feature branches, pull requests (even solo) as a record of decisions, GitHub Actions for CI. |
| **Vitest + Testing Library + Playwright** | Fast unit tests for logic/validation, component tests for key UI, and a few end-to-end tests for critical flows. |

**Client Components are used only where interactivity requires it:** the copy-link button, availability toggles, vote buttons (optimistic), date option repeater in the create form, dialogs, and the mobile tab bar's active state.

### 7.2 Project structure (beyond `app/`)

```
components/
  ui/            # Design-system primitives: Button, ButtonLink, Input, Card, Sticker, Avatar, Tabs, SegmentedControl, Switch, EmptyState, Toast, Dialog (M5)
  gather/        # Feature components: GatherCard, AvailabilityPoll (demo), InvitationTicket, DateOptionList, VoteButton, ShareLinkCard
  layout/        # Site header/footer, app nav (top bar + mobile tab bar), demo banner, coming-soon page
  shapes/        # Decorative SVG shapes (aria-hidden)
lib/
  mock/          # Sample data for public pages only (/demo, landing, styleguide)
  supabase/
    config.ts    # Env vars + auth cookie options (HttpOnly)
    server.ts    # createServerClient (cookies) for Server Components, Actions, Route Handlers
    proxy.ts     # Session refresh used by the root proxy.ts
    # client.ts  # Browser client — not created; nothing needs Supabase in the browser yet
  dal/           # Data access layer: getCurrentUser(), getGathering(id), listDashboard()… (server-only)
  actions/       # Server Actions grouped by feature: gatherings.ts, invitations.ts, availability.ts, votes.ts
  validation/    # Zod schemas shared by forms and actions
  utils/         # Pure helpers: bestFitDate(), sortActivities(), formatDateRange()
types/
  gathering.ts   # Front-end view types (Person, GatheringStage) shared by components
  database.ts    # Generated by `supabase gen types typescript`
supabase/
  migrations/    # Versioned SQL: tables, constraints, RLS policies, functions
  seed.sql       # Local demo data
tests/
  unit/  e2e/
```

### 7.3 Database schema (preliminary)

All tables live in the `public` schema with RLS **enabled**. Primary keys are `uuid` (`gen_random_uuid()`) unless composite. Timestamps are `timestamptz` (UTC).

```sql
-- Enums
create type gathering_status    as enum ('planning', 'confirmed', 'cancelled');
create type member_role         as enum ('host', 'guest');
create type rsvp_status         as enum ('pending', 'going', 'maybe', 'declined');
create type availability_answer as enum ('yes', 'maybe', 'no');
create type cover_color         as enum ('lavender', 'sage', 'butter', 'blush');
```

**`profiles`** — public profile for each auth user (created by trigger on `auth.users` insert)

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | FK → `auth.users.id`, on delete cascade |
| `display_name` | text not null | 1–40 chars (check constraint) |
| `avatar_color` | cover_color not null | default `'lavender'` |
| `created_at` | timestamptz | default `now()` |

**`gatherings`**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `host_id` | uuid not null | FK → `profiles.id` |
| `title` | text not null | 1–80 chars |
| `description` | text | ≤ 500 chars |
| `location` | text | ≤ 120 chars |
| `cover_color` | cover_color not null | random on create |
| `status` | gathering_status not null | default `'planning'` |
| `confirmed_date_option_id` | uuid null | FK → `date_options.id`, on delete set null |
| `confirmed_activity_option_id` | uuid null | FK → `activity_options.id`, on delete set null |
| `created_at`, `updated_at` | timestamptz | `updated_at` maintained by trigger |

Check: `status = 'confirmed'` ⇒ `confirmed_date_option_id is not null`.

**`gathering_members`**

| Column | Type | Notes |
|---|---|---|
| `gathering_id` | uuid | FK → `gatherings.id`, cascade |
| `user_id` | uuid | FK → `profiles.id`, cascade |
| `role` | member_role not null | default `'guest'` |
| `rsvp` | rsvp_status not null | default `'pending'` |
| `joined_at` | timestamptz | default `now()` |
| | | **PK (`gathering_id`, `user_id`)** |

**`invitations`**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `gathering_id` | uuid not null | FK → `gatherings.id`, cascade |
| `token` | text unique not null | default `encode(extensions.gen_random_bytes(24), 'hex')` (192 bits; `pgcrypto`) |
| `created_by` | uuid not null | FK → `profiles.id` |
| `expires_at` | timestamptz not null | default `now() + interval '30 days'` |
| `revoked_at` | timestamptz null | set when regenerated |
| `created_at` | timestamptz | |

**`date_options`**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `gathering_id` | uuid not null | FK → `gatherings.id`, cascade |
| `starts_at` | timestamptz not null | |
| `ends_at` | timestamptz null | check `ends_at > starts_at` |
| `created_by` | uuid not null | FK → `profiles.id` |
| `created_at` | timestamptz | |

**`availability_responses`**

| Column | Type | Notes |
|---|---|---|
| `date_option_id` | uuid | FK → `date_options.id`, cascade |
| `user_id` | uuid | FK → `profiles.id`, cascade |
| `answer` | availability_answer not null | |
| `updated_at` | timestamptz | |
| | | **PK (`date_option_id`, `user_id`)** — one answer per person per option; upserted |

**`activity_options`**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `gathering_id` | uuid not null | FK → `gatherings.id`, cascade |
| `title` | text not null | 1–80 chars |
| `note` | text | ≤ 280 chars |
| `url` | text | must start with `https://` (check) |
| `created_by` | uuid not null | FK → `profiles.id` |
| `created_at` | timestamptz | |

**`activity_votes`**

| Column | Type | Notes |
|---|---|---|
| `activity_option_id` | uuid | FK → `activity_options.id`, cascade |
| `user_id` | uuid | FK → `profiles.id`, cascade |
| `created_at` | timestamptz | |
| | | **PK (`activity_option_id`, `user_id`)** — one vote per person per option |

**v1.1 tables (designed, not built in MVP):** `memories` (`id`, `gathering_id`, `author_id`, `body`, `photo_path`, `created_at`) and `ideas` (`id`, `owner_id`, `title`, `note`, `url`, `created_at`).

**Indexes:** `gathering_members(user_id)` (dashboard lookups), `date_options(gathering_id)`, `activity_options(gathering_id)`, `invitations(token)` (unique already indexes it).

### 7.4 Relationships

```
auth.users 1──1 profiles
profiles   1──* gatherings              (host_id)
profiles   *──* gatherings              through gathering_members (role, rsvp)
gatherings 1──* invitations
gatherings 1──* date_options     1──* availability_responses *──1 profiles
gatherings 1──* activity_options 1──* activity_votes         *──1 profiles
gatherings *──1 date_options            (confirmed_date_option_id)
gatherings *──1 activity_options        (confirmed_activity_option_id)
```

### 7.5 Authentication, authorization, validation, privacy

**Authentication**
- Supabase Auth, **email + password** with email confirmation in MVP (Google OAuth in v1.1). Email + password is chosen over magic links for MVP because it's easier to test locally and avoids the low email rate limits of Supabase's default email sender.
- Sessions are stored in cookies via `@supabase/ssr`. **These are not HttpOnly by default** (the library's default is `httpOnly: false` so a browser client can read them). Gather creates no browser Supabase client, so `lib/supabase/config.ts` sets `httpOnly: true`, `sameSite: "lax"`, and `secure` in production. If a browser client is ever added (e.g. realtime), revisit this.
- `proxy.ts` refreshes the session on each request (writing refreshed cookies plus Supabase's no-cache headers) and optimistically redirects signed-out users away from `(app)` routes and signed-in users away from `/login` and `/signup`.
- On the server, identity is checked with `supabase.auth.getClaims()` in `lib/dal/auth.ts`, never `getSession()` (which only reads the cookie). `getClaims()` verifies the access token's signature locally against the project's published keys when the project uses asymmetric JWT signing keys (the default for new projects), and falls back to asking the Auth server (`getUser()`) for legacy symmetric keys — correct either way. Trade-off: with local verification, a session revoked elsewhere stays valid until its access token expires (1 hour by default); use `getUser()` for especially sensitive actions.
- The `?next=` parameter is passed through `safeNextPath()` (unit-tested) so login can't be turned into an open redirect.
- Sign-up responses never reveal whether an email already has an account.
- Environment: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Supabase's newer name for the public "anon" key), documented in `.env.example`. No secret or service-role key is used.

**Authorization (defense in depth)**
1. **Data access layer** (`lib/dal`, marked `import 'server-only'`): every function verifies the current user before querying.
2. **Server Actions** re-check the user and validate input on every call, since actions are reachable as public POST endpoints.
3. **Row Level Security** is the final authority:
   - A `security definer` helper `is_member(gathering_id)` / `is_host(gathering_id)` avoids recursive policy checks on `gathering_members`.
   - `gatherings`, `date_options`, `activity_options`, `availability_responses`, `activity_votes`, `gathering_members`: **select** only if `is_member(gathering_id)`.
   - `availability_responses`, `activity_votes`: insert/update/delete only your own rows (`user_id = auth.uid()`), only while the Gather is `planning`.
   - `gatherings` update, `date_options` insert/delete, `invitations` all operations: host only.
   - `activity_options` insert: any member; delete: author or host.
   - `gathering_members` delete: the user themselves (leave) or the host (remove); the host cannot remove themselves.
   - Membership **insert** happens only through `accept_invitation(token)` and `create_gathering(...)` — there is no direct insert policy.
4. **Database constraints** (checks, composite keys, foreign keys) guarantee data integrity regardless of app code.

**Validation**
- Zod schemas in `lib/validation` are shared by client forms (instant feedback) and Server Actions (authoritative).
- Server Actions return a typed `{ ok: true, data } | { ok: false, fieldErrors, message }` result that forms display via `useActionState`.
- Database check constraints mirror the most important rules (lengths, `ends_at > starts_at`).

**Data privacy**
- Gathers are private by default: only members can see details, other members, responses, and votes.
- The invite preview exposes only: title, host display name, location, number of date options, and member count.
- Emails are never shown to other users; only display names.
- Non-members requesting a Gather get 404, not 403.
- Secrets: only `NEXT_PUBLIC_SUPABASE_URL` and the publishable (anon) key reach the browser. The service-role key is **not used** in MVP; if ever needed it stays server-only and is never prefixed `NEXT_PUBLIC_`.
- Deleting an account cascades to the user's profile, memberships, responses, and votes (Gathers they host are deleted too — the UI warns about this). Account deletion UI is v1.1; cascade rules are in place from MVP.

### 7.6 Data flow example: voting on an activity

1. `plan/page.tsx` (Server Component) calls `getGatheringPlan(id)` from the DAL → renders the activity list with vote counts.
2. `VoteButton` (Client Component) calls the `toggleVote` Server Action inside a transition, using `useOptimistic` to update the count immediately.
3. `toggleVote` validates input with Zod, gets the user, and inserts or deletes the `activity_votes` row. RLS ensures the user is a member and the Gather is still `planning`.
4. The action calls `revalidatePath('/gatherings/[id]/plan')` (or a cache tag) so the next render reflects the true count; on error, the optimistic state rolls back and a toast explains what happened.

### 7.7 Environments

| Environment | App | Database |
|---|---|---|
| Local | `npm run dev` | Supabase local (via Supabase CLI + Docker) **or** a free "dev" Supabase project if Docker is unavailable |
| Preview | Vercel preview deploy per PR | Dev Supabase project |
| Production | Vercel production | Separate production Supabase project |

Schema changes are made **only** through SQL migration files in `supabase/migrations/`, committed to Git — never by clicking in the dashboard for production.

---

## 8. Development Roadmap

Each milestone is small enough to finish in roughly a few focused sessions, ends with a working app, and ends with a commit/PR. Do them in order.

### Milestone 0 — Project foundation and design system
- **Prerequisites:** Existing Next.js app runs with `npm run dev`.
- **Deliverables:**
  - Replace Geist with Fraunces + DM Sans via `next/font/google`.
  - Define all color, radius, shadow, and font tokens in `globals.css` `@theme`.
  - Add `typecheck` script (`tsc --noEmit`), Prettier, and a GitHub Actions workflow running lint + typecheck.
  - Create the folder structure from §7.2 and a `/styleguide` dev-only page showing tokens and type scale.
  - Update `metadata` title/description in `app/layout.tsx`.
- **Verify:** `/styleguide` renders all colors and type sizes correctly on mobile and desktop; `npm run lint` and `npm run typecheck` pass locally and in CI.

### Milestone 1 — Landing page and application shell (demo data)
- **Prerequisites:** M0.
- **Scope change (approved 2026-10-27):** the app shell and a mock-data dashboard were pulled forward from M2/M4 so the product can be explored end to end before the backend exists. The Dialog primitive moves to M5, where confirm dialogs are first needed.
- **Deliverables:**
  - `(marketing)` route group: site header (with accessible mobile menu), landing page — hero with scrapbook collage, activity ribbon, "the problem", How it works (Propose → Decide → Go), interactive product previews, closing CTA — and footer. The primary CTA opens the demo dashboard until M2, then switches to `/signup`.
  - `(app)` route group: demo banner, top nav (desktop) + bottom tab bar (mobile) with current-page highlighting, `/dashboard` with Invitations / Upcoming / Plans in progress / Past sections, filters, empty-state preview, `loading.tsx`, and `error.tsx`.
  - Shared `GatherCard`, `EmptyState`, `Toast`, `ButtonLink`, and `lib/mock` sample data shaped for an easy swap to the real data layer in M4.
  - "Coming in Milestone N" placeholders for routes the navigation links to, and a branded `not-found.tsx`.
- **Verify:** Every nav link resolves; filters and the mobile menu work by mouse and keyboard; no horizontal scroll at 360px; desktop layout checked at 1440px; `/styleguide` still renders every primitive; lint, typecheck, and build pass.

### Milestone 2 — Authentication
- **Prerequisites:** M1; a Supabase account and dev project.
- **Changes from the original plan (approved 2026-10-28):** the M1 demo moved to a public `/demo` route group (mock data only) so visitors can explore without an account; sign-up also asks for a display name (stored in user metadata until M3's `profiles` table); `getClaims()` replaces `getUser()`; `lib/supabase/client.ts` is deferred; Vitest unit tests were added early (M8 adds component and E2E tests). Password reset is out of scope (v1.1).
- **Deliverables:**
  - Install `@supabase/supabase-js` and `@supabase/ssr`; `.env.local` + `.env.example`.
  - `lib/supabase/server.ts`, `proxy.ts` for session refresh (`lib/supabase/client.ts` deferred — no browser client is needed yet).
  - `/signup`, `/login` (replacing the M1 placeholders), `/auth/confirm`, sign-out action; turn the existing `(app)/layout.tsx` shell into the auth boundary and remove the demo banner for signed-in users.
  - Point the landing page's primary CTA to `/signup`.
  - `?next=` redirect support.
- **Verify:** Acceptance criteria M2 pass manually; signed-out access to `/dashboard` redirects; signing out clears the session.
- **Email confirmation:** works with Supabase's **default** "Confirm signup" template and built-in email service (no custom SMTP or domain). The link goes to Supabase, which confirms the address and redirects to `/auth/confirm?code=…`; the server exchanges the code using the PKCE verifier stored (HttpOnly) at sign-up. A `token_hash` link is also accepted, for a custom template later.
- **Verification record (2026-10-29):**
  - Automated: lint, `typegen` + `tsc`, 29 Vitest unit tests, Prettier, and the production build pass.
  - Observed by Claude in Chrome/curl: sign-up validation and errors; account creation in Supabase; wrong-credentials message; every protected route redirecting signed-out visitors to `/login?next=…`; open-redirect attempts rejected; `/auth/confirm` failure paths; public `/demo`; an accessibility/console/overflow sweep of public pages at 360px and 1440px with no issues; no credentials in any committable file; `.env.local` git-ignored.
  - Verified manually by the project owner: login, logout, and the authenticated dashboard. Server logs from those sessions show successful login/sign-out cycles and signed-in page loads with no errors.
- **Known limitations:**
  - *Not independently observed* (owner-verified only): signed-in dashboard/profile rendering and nav highlighting at 360px and 1440px; HttpOnly flags on a live session cookie (configured in `lib/supabase/config.ts`, not inspected live); `/login` and `/signup` redirecting signed-in users; the landing page's "Go to your dashboard" CTA; session persistence across reloads and tabs; automatic sign-in from a working (unconsumed) confirmation link.
  - Email security scanners can consume one-time confirmation links before the user clicks; the user sees "expired or already used" and can log in (the email is already confirmed). A sturdier flow (code entry or an interstitial confirm page) needs custom SMTP — revisit in M8.
  - Confirming in a different browser than the one used to sign up confirms the email but can't sign that browser in (PKCE verifier is per browser); the login page explains this.
  - Supabase's built-in email service delivers only to project team members and is rate-limited; real users need custom SMTP (M8, requires a domain).
  - With asymmetric JWT keys, `getClaims()` verifies locally, so a session revoked elsewhere stays valid until its access token expires (~1 hour).
  - No password reset (v1.1). Automated E2E auth tests arrive in M8.

### Milestone 3 — Database setup and schema
- **Prerequisites:** M2; Supabase CLI installed.
- **Deliverables:**
  - Migrations for all MVP tables, enums, constraints, indexes, the `profiles` trigger, `updated_at` trigger, RLS policies, and functions (`is_member`, `is_host`, `create_gathering`, `get_invitation_preview`, `accept_invitation`).
  - `seed.sql` with 3 demo users and 2 demo Gathers.
  - Generated `types/database.ts`.
  - `/profile` page to edit display name (first real read/write).
- **Verify:** Migrations apply cleanly from scratch (`supabase db reset`); a SQL script or test logged in as user B cannot select user A's private Gather; editing your display name persists after refresh.

### Milestone 4 — Dashboard and Gather creation
- **Prerequisites:** M3.
- **Deliverables:**
  - Zod schema + `createGathering` Server Action calling `create_gathering` RPC.
  - `/gatherings/new` form with date-option repeater and field-level errors.
  - `/gatherings/[id]` overview page (membership-checked, 404 for non-members) with `loading.tsx` / `error.tsx`.
  - Replace `getDashboardDemo()` (from `lib/mock`) with a real data-access function returning the same shape; the dashboard UI built in M1 stays.
- **Verify:** Acceptance criteria M4, M5, M10 pass; unit tests for the create schema cover valid input plus each invalid case.

### Milestone 5 — Invitations and participant management
- **Prerequisites:** M4.
- **Deliverables:**
  - ShareLinkCard with copy button; regenerate link action.
  - `/invite/[token]` preview, join flow (including sign-up redirect back to the invite), invalid-invite page.
  - Dialog primitive (bottom sheet on mobile, modal on desktop; deferred from M1).
  - Member list with remove (host) and leave (member) actions behind confirm dialogs.
- **Verify:** Acceptance criteria M6 pass using two different browsers/profiles as two users.

### Milestone 6 — Availability collection and voting
- **Prerequisites:** M5.
- **Deliverables:**
  - `/gatherings/[id]/plan` with date options + AvailabilityToggle and activity list + VoteButton (optimistic).
  - Add/delete activity; host add/remove date options.
  - Pure `bestFitDate()` and `sortActivities()` helpers with unit tests.
- **Verify:** Acceptance criteria M7 and M8 pass; unit tests cover tie-break rules; trying to vote twice via a duplicated request is rejected by the database.

### Milestone 7 — Plan confirmation and polish
- **Prerequisites:** M6.
- **Deliverables:**
  - Host confirm/reopen/cancel flow on `/gatherings/[id]/edit`; event details layout; RSVP control.
  - `/past` archive.
  - Confetti moment, reduced-motion handling, microinteractions, final empty states and copy pass.
- **Verify:** Acceptance criteria M9 and M11 pass; non-host attempts to confirm are rejected at the database; animations disabled under reduced motion.

### Milestone 8 — Testing and deployment
- **Prerequisites:** M7.
- **Deliverables:**
  - Vitest + Testing Library set up; unit tests for all validation schemas and utils; component tests for AvailabilityToggle and VoteButton.
  - Playwright E2E for the five **(E2E)** flows in §4.5.
  - Production Supabase project (migrations applied via CLI), Vercel project with env vars, CI running `lint`, `typecheck`, `test`.
  - Accessibility audit with axe DevTools on every MVP page; fix findings.
- **Verify:** All §4.5 acceptance criteria pass on the production URL; CI is green; axe shows zero critical/serious issues.

### Milestone 9 — GitHub README and portfolio presentation
- **Prerequisites:** M8.
- **Deliverables:**
  - README: hero screenshot/GIF, live demo link, features, tech stack, architecture diagram, schema diagram, "Key engineering decisions" section, local setup steps, testing instructions.
  - `docs/decisions/` with short Architecture Decision Records (see §10.2).
  - A demo account or seed data so reviewers can explore without inviting friends.
- **Verify:** A friend can clone the repo and run it locally using only the README; the live demo works on a phone.

---

## 9. Engineering Quality

### 9.1 Clean, maintainable code
- Small, single-purpose components and functions; files over ~200 lines are a signal to split.
- Descriptive names (`acceptInvitation`, not `handle2`). UI text says "Gather"; code says `gathering`.
- Business logic (best-fit, sorting, date formatting) lives in pure functions in `lib/utils`, not inside components.
- Database access only through `lib/dal` and `lib/actions` — components never build queries directly.
- Prettier formatting and ESLint (`eslint-config-next`) enforced in CI.
- Small, focused commits with clear messages (e.g., `feat(invite): add accept_invitation RPC`), one branch + PR per milestone.

### 9.2 Reusable components
- Design-system primitives in `components/ui` know nothing about Gathers; feature components in `components/gather` compose them.
- Variants via props (`<Button variant="secondary" size="lg">`), not duplicated components.
- Every primitive appears on `/styleguide` with all states.

### 9.3 Type safety
- TypeScript `strict` mode (already on); no `any` without a comment explaining why.
- Database types generated from the schema (`supabase gen types`) and regenerated after every migration.
- Form input types inferred from Zod (`z.infer<typeof createGatheringSchema>`).
- Server Action results use a discriminated union (`ok: true | false`).

### 9.4 Form validation
- One Zod schema per form, shared by client and server.
- Server-side validation is mandatory; client-side is for UX only.
- Field-level errors displayed next to the field, plus a summary message for non-field errors.
- Submit buttons show a pending state (`useFormStatus`) and are disabled while submitting to avoid duplicates.

### 9.5 Loading, error, and empty states
- **Loading:** `loading.tsx` skeletons that match the final layout's shape (no layout jump); pending states on buttons.
- **Error:** `error.tsx` boundaries per route segment with a friendly message and "Try again"; Server Action errors shown inline or as a toast; unexpected errors logged server-side, never shown raw.
- **Empty:** Designed for every list (see §5.8).
- **Not found:** Unknown or inaccessible Gathers call `notFound()`.

### 9.6 Accessibility
See §5.9. Additionally: test each milestone with keyboard only and with a screen reader (VoiceOver or NVDA) on the main flow; run axe DevTools before merging UI work.

### 9.7 Responsive layouts
- Mobile-first; test at 360px, 768px, and 1440px before merging.
- No fixed heights on text containers; long titles and names wrap or truncate gracefully.

### 9.8 Database security
- RLS enabled on **every** table, with policies written and reviewed in migrations.
- No service-role key in the app in MVP.
- `security definer` functions set `search_path = ''` and fully qualify table names, validate all inputs, and return only the fields needed.
- A short RLS test script (SQL run as different users, or Vitest tests against the local database) proves cross-group access is denied.
- Supabase's built-in Security Advisor shows no warnings before launch.

### 9.9 Testing
| Layer | Tool | What | Target |
|---|---|---|---|
| Unit | Vitest | Zod schemas, `bestFitDate`, `sortActivities`, date formatting | Every branch of these functions |
| Component | Vitest + Testing Library | AvailabilityToggle, VoteButton, create form errors | Key interactive components |
| Database | SQL / Vitest against local Supabase | RLS: non-member denied, non-host can't confirm, duplicate vote rejected | Each RLS rule in §7.5 |
| End-to-end | Playwright | The five **(E2E)** flows in §4.5 | Run in CI |

Coverage percentage is not a goal; testing the logic and permissions that would hurt users if broken is.

### 9.10 Documentation
- `README.md` (setup, scripts, architecture overview) kept current.
- This `PROJECT_SPEC.md` updated when scope or design decisions change.
- `docs/decisions/NNN-title.md` ADRs for significant choices.
- Short comments explaining *why* (not *what*) for non-obvious code, especially SQL policies.

---

## 10. Portfolio and Resume Value

### 10.1 Skills Gather demonstrates
- **Full-stack web development:** Next.js App Router with Server Components, Server Actions, nested layouts, and route-level loading/error handling.
- **Relational data modeling:** Many-to-many relationships, composite keys, enums, check constraints, cascading deletes.
- **Security:** Authentication, Row Level Security, defense-in-depth authorization, secure invite tokens, privacy-conscious API surface.
- **Frontend engineering:** A custom design system with tokens, accessible components, optimistic UI, responsive mobile-first layouts, motion with reduced-motion support.
- **Type safety end to end:** Generated DB types, shared Zod schemas, typed action results.
- **Testing and delivery:** Unit, component, database, and E2E tests; CI; preview and production deployments.
- **Product thinking:** Scoping an MVP, writing acceptance criteria, making and documenting trade-offs.

### 10.2 Engineering decisions worth documenting (as ADRs)
1. **Proposed-date polling vs. free-form availability grid** — why the simpler model was right for v1.
2. **Approval voting vs. ranked choice** for activities.
3. **RLS as the authorization source of truth** plus a server-side data access layer, and why Proxy is not used for authorization.
4. **`security definer` functions for invite preview/accept** — how non-members can join without exposing private data.
5. **Atomic Gather creation via a Postgres function** instead of multiple client calls.
6. **Derived "past" status** instead of a scheduled job.
7. **Server Actions over REST route handlers** for mutations.
8. **Email + password before OAuth/magic links** in MVP.
9. **Design tokens in Tailwind v4 `@theme`** and the "Warm Editorial" visual direction.

### 10.3 Outcomes you can measure and (truthfully) highlight later

Do not claim any of these until you have actually measured them. Record the measurement method alongside the number.

- **Shipped scope:** "Built and deployed X features end-to-end" — countable from this spec.
- **Performance:** Lighthouse scores for key pages on mobile (measured on the production URL).
- **Accessibility:** Number of axe critical/serious issues (target: zero) across N pages.
- **Testing:** Number of automated tests and which critical flows have E2E coverage; CI pass rate.
- **Security:** Number of RLS policies with automated tests proving cross-group access is denied.
- **Real usage (only if it happens):** Number of real Gathers created by friends, invitations accepted, or time from creation to confirmation — only with real data you collected (e.g., a simple count query).
- **Speed of responding:** Median time for a guest to respond, measured in a small usability test with real people — only if you run one.

**Example resume bullet structure (fill in only real numbers):**
> Built Gather, a full-stack social planning app (Next.js, TypeScript, Supabase, PostgreSQL), with invite links, group availability polling, and voting; enforced authorization with Postgres Row Level Security across [N] tables and covered critical flows with [N] Playwright end-to-end tests.

---

*End of specification. Current step: Milestone 2 — Authentication.*
