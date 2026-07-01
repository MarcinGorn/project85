# Project 85 Architecture Document

## 1. Product Vision

Project 85 is a private, offline-first fitness PWA for one person: a 48-year-old office worker, beginner runner, weekly Judo practitioner, cyclist, Apple Watch user, and iPhone daily driver who wants to become healthier, stronger, leaner, and more athletic over the next 12 months.

The product is not a social fitness network, coaching marketplace, content platform, or generic workout tracker. It is a calm daily operating system for long-term physical change.

The core promise:

> Open the app, know what to do today, do the work, record the minimum useful data, and see that the year is moving in the right direction.

The app should feel like a premium Apple application:

- Minimal, dark, quiet, and precise.
- Large typography with clear hierarchy.
- Fast enough to feel native on iPhone.
- Designed around daily use, not feature exploration.
- Offline by default, with all data stored locally.
- No accounts, backend, ads, subscriptions, social feed, or unnecessary configuration.

The product should support seven outcomes:

- Reduce weight from 95 kg toward roughly 85 kg.
- Improve cardio capacity.
- Build stronger legs.
- Improve mobility.
- Improve core strength.
- Improve conditioning for Judo.
- Run 10 km comfortably.
- Build habits that still make sense after the first 12 months.

## 2. Feature List

### MVP

- Today view
  - Shows the single recommended training action for today.
  - Supports planned training, recovery, mobility, Judo, running, cycling, or rest.
  - Allows one-tap completion.

- Weekly plan
  - Displays the current training phase and each day of the week.
  - Tracks completion per day.
  - Keeps training prescriptions simple and readable.

- Progress logging
  - Weekly body metrics: weight, waist, resting heart rate, plank time.
  - Optional subjective fields: energy, sleep quality, soreness, mood.
  - History view with recent entries.

- Notes
  - Free-form training and recovery notes.
  - Useful for Judo observations, pain signals, motivation, and travel weeks.

- Exercise library
  - Resistance band movements.
  - Core movements.
  - Mobility drills.
  - Running session explanations.
  - Judo conditioning references.

- Offline PWA behavior
  - Installable on iPhone home screen.
  - Works without internet after first load.
  - Local-only persistence.

### v2

- Dashboard
  - Weekly consistency.
  - Current weight trend.
  - Current 10 km readiness signal.
  - Recovery warning if fatigue or soreness accumulates.

- Charts
  - Weight trend.
  - Waist trend.
  - Resting heart rate trend.
  - Plank time trend.
  - Running volume trend.

- Training blocks
  - 12-month progression split into phases.
  - Base building, weight loss, 10 km build, Judo conditioning, maintenance.
  - Deload weeks.

- Session timer
  - Interval timer.
  - Mobility timer.
  - Rest timer for resistance-band sessions.

- Data management
  - Export local data as JSON.
  - Import JSON backup.
  - Reset with confirmation.

### v3

- Apple Watch friendly workflows
  - Manual import fields for Apple Watch workout summaries.
  - Running distance, duration, average heart rate, and perceived effort.
  - Resting heart rate trend from manual entry.

- Adaptive recommendations
  - Adjusts today guidance based on missed sessions, soreness, Judo fatigue, and sleep.
  - Suggests easier alternatives without guilt.
  - Keeps the weekly goal intact while respecting recovery.

- 10 km progression
  - Dedicated run plan.
  - Long run progression.
  - Easy run, interval, tempo, and recovery run definitions.
  - Readiness milestones.

- Mobility and pain-aware training
  - Hip, ankle, thoracic, hamstring, and shoulder mobility routines.
  - Simple pain flags.
  - Movement substitutions.

## 3. User Flow

### Daily Flow

1. User opens Project 85 from the iPhone home screen.
2. App lands on Today.
3. User sees:
   - Today name.
   - Training type.
   - Duration.
   - Main instructions.
   - Intensity cue.
   - Optional substitutions.
4. User completes the session outside the app.
5. User taps complete.
6. User optionally records:
   - Effort.
   - Notes.
   - Pain or soreness.
7. App updates weekly completion and dashboard state.

### Weekly Check-In Flow

1. User opens Progress.
2. User enters weight, waist, resting heart rate, and plank time.
3. User optionally adds a short weekly note.
4. App saves the entry locally.
5. App updates trend views.
6. App shows a calm summary: improving, stable, or needs attention.

### Training Review Flow

1. User opens Plan.
2. User reviews the week.
3. User sees completed and missed sessions.
4. User can open any day for details.
5. User can switch phase if needed.

### Exercise Lookup Flow

1. User opens Library.
2. User filters by category: bands, legs, core, mobility, running, Judo.
3. User opens an exercise.
4. User sees concise technique cues and common mistakes.

### Backup Flow

1. User opens Settings.
2. User taps Export.
3. App downloads a JSON backup.
4. User can later import that file on the same or another device.

## 4. Information Architecture

Primary navigation should stay small. The app should feel like a focused tool, not a portal.

### Primary Sections

- Today
  - Current training.
  - Completion.
  - Quick note.
  - Substitution if tired, sore, or short on time.

- Plan
  - Current week.
  - Training phase.
  - Day details.
  - Completion status.

- Progress
  - Weekly check-in.
  - Trends.
  - Recent measurements.
  - Milestones.

- Library
  - Exercises.
  - Mobility.
  - Running session types.
  - Judo conditioning.

- Settings
  - Data export.
  - Data import.
  - Reset.
  - App version.

### Secondary Concepts

- Training phase.
- Training session.
- Completion record.
- Measurement.
- Note.
- Exercise.
- Milestone.
- Recovery signal.

## 5. Screen List

### Today

Purpose: answer "What should I do today?"

Content:

- Large date/day.
- Primary session card.
- Duration and intensity.
- Key cues.
- Complete button.
- Alternative option.
- Optional note field after completion.

Design:

- First screen should be usable immediately.
- No decorative hero.
- Large text and spacious touch targets.
- One dominant action.

### Plan

Purpose: show the structure of the current week.

Content:

- Phase selector.
- Seven-day weekly list.
- Completion state.
- Session type labels.
- Day detail expansion.

Design:

- Dense enough to scan.
- Completed days should feel satisfying but understated.
- Missed days should not feel punitive.

### Progress

Purpose: track whether the body is adapting.

Content:

- Weekly entry form.
- Current weight versus 85 kg goal.
- Recent trend summaries.
- Measurement history.
- Charts in later versions.

Design:

- Metrics should be readable at a glance.
- Trends matter more than individual daily fluctuations.

### Library

Purpose: provide technique confidence without becoming a content app.

Content:

- Exercise categories.
- Exercise detail.
- Technique cues.
- Sets/reps guidance.
- Substitutions.

Design:

- Compact reference style.
- No long articles.

### Notes

Purpose: capture context that numbers miss.

Content:

- Daily or weekly notes.
- Tags or simple categories in later versions.
- Judo notes.
- Pain/soreness notes.

Design:

- Feels like Apple Notes inside the training app.
- Lightweight and frictionless.

### Settings

Purpose: manage local data and app behavior.

Content:

- Export JSON.
- Import JSON.
- Reset app data.
- Offline status.
- Version.

Design:

- Quiet and plain.
- Destructive actions separated and confirmed.

## 6. Data Model

All data is local. IndexedDB is the primary persistence layer, accessed through Dexie. Browser storage should be wrapped by infrastructure adapters so domain and application code stay independent from persistence details.

### User Profile

Represents the fixed personal context.

Fields:

- `id`
- `birthYear`
- `heightCm`
- `startWeightKg`
- `targetWeightKg`
- `trainingBackground`
- `equipment`
- `preferences`

Notes:

- Since this is a single-user app, this can be static configuration rather than editable account data.

### Training Phase

Represents a period of training with a specific emphasis.

Fields:

- `id`
- `name`
- `startDate`
- `endDate`
- `goal`
- `weeklyStructure`
- `deloadRules`

Examples:

- Foundation.
- Weight loss base.
- 10 km build.
- Judo conditioning.
- Maintenance.

### Workout Session Template

Represents planned training before it happens.

Fields:

- `id`
- `phaseId`
- `weekday`
- `type`
- `title`
- `durationMinutes`
- `intensity`
- `instructions`
- `exercises`
- `substitutions`
- `recoveryNotes`

Types:

- Run.
- Judo.
- Strength.
- Mobility.
- Bike.
- Walk.
- Recovery.
- Rest.

### Workout Completion

Represents what the user actually did.

Fields:

- `id`
- `date`
- `templateId`
- `completed`
- `completedAt`
- `actualDurationMinutes`
- `effortRpe`
- `notes`
- `painFlag`
- `soreness`

### Measurement

Represents weekly body and fitness metrics.

Fields:

- `id`
- `date`
- `weightKg`
- `waistCm`
- `restingHeartRate`
- `plankSeconds`
- `sleepQuality`
- `energy`
- `notes`

### Exercise

Represents an item in the movement library.

Fields:

- `id`
- `name`
- `category`
- `equipment`
- `primaryMuscles`
- `description`
- `cues`
- `commonMistakes`
- `regressions`
- `progressions`

### Note

Represents free-form context.

Fields:

- `id`
- `date`
- `body`
- `tags`
- `relatedWorkoutId`

### App Settings

Represents local app state.

Fields:

- `schemaVersion`
- `activePhaseId`
- `preferredUnits`
- `lastBackupAt`
- `hasCompletedOnboarding`

## 7. Technical Architecture

### Current Baseline

The current project is a React, TypeScript, Vite, TailwindCSS PWA skeleton:

- React for the user interface.
- TypeScript for static typing.
- Vite for development and builds.
- TailwindCSS for styling.
- React Router for navigation.
- Dexie for IndexedDB persistence.
- Recharts for future progress visualizations.
- Vite PWA plugin for manifest and service worker generation.

The skeleton follows a Clean Architecture-inspired folder structure and contains placeholder screens only.

### Recommended MVP Architecture

- Static frontend only.
- No backend.
- No authentication.
- No remote analytics.
- No external runtime dependencies unless there is a clear product benefit.
- Service worker caches the application shell.
- Local data persists in browser storage.
- Export/import protects against device loss.

### Storage Strategy

MVP:

- Use Dexie over IndexedDB for structured records:
  - Training sessions.
  - Measurements.
  - Notes.
  - App settings.

v2:

- Introduce a storage adapter.
- Support schema versioning.
- Keep export/import format independent of storage implementation.

### Offline Strategy

- Cache the application shell:
  - HTML.
  - CSS.
  - JavaScript.
  - Manifest.
  - Icons.
  - Local image assets if added.
- Use cache-first behavior for static assets.
- Avoid external fonts, CDNs, analytics, map APIs, or hosted media.
- Show an offline-ready experience by default.

### PWA Strategy

- Maintain installable manifest.
- Use Apple-friendly metadata.
- Use safe-area viewport handling.
- Use large touch targets.
- Optimize for Safari on iPhone first.
- Keep app usable as a normal browser page.

### UI Architecture

The app should be designed around a small set of reusable patterns:

- App shell.
- Tab navigation.
- Today panel.
- Metric tile.
- Weekly day row.
- Session detail.
- Form row.
- Empty state.
- Confirmation sheet.

Design principles:

- Dark mode only.
- Native system font.
- Large type.
- Minimal borders.
- Clear spacing.
- Subtle color accents.
- No marketing-style sections.
- No decorative clutter.

### State Architecture

Keep state explicit and boring:

- Static plan data.
- Local persisted user records.
- Derived UI summaries.

Recommended state layers:

- `config`: fixed profile, phases, exercises.
- `store`: local persistence read/write.
- `domain`: progress calculations and plan resolution.
- `ui`: render screens and handle interaction.

### Data Migration Strategy

Every exported backup should include:

- `appName`
- `schemaVersion`
- `exportedAt`
- `profile`
- `settings`
- `workoutCompletions`
- `measurements`
- `notes`

When schema changes:

- Read old version.
- Transform to current version.
- Save current version.
- Preserve unknown fields when possible.

### Privacy and Security

- No network calls for personal data.
- No third-party scripts.
- No tracking.
- No account.
- No server logs.
- Export files are user-controlled and should be treated as private health-adjacent data.

### Accessibility

- High contrast dark mode.
- Minimum 44 px touch targets.
- Semantic headings.
- Form labels for all inputs.
- Visible focus states.
- No color-only status indicators.
- Reduced motion support if animations are added.

## 8. Folder Structure

Current structure:

```text
project85/
  index.html
  package.json
  vite.config.ts
  tailwind.config.ts
  tsconfig.json
  postcss.config.js
  eslint.config.js
  public/
    icon.svg
  docs/
    architecture.md
  README.md
  src/
    main.tsx
    vite-env.d.ts
    application/
      use-cases/
    domain/
      entities/
      repositories/
    infrastructure/
      db/
      pwa/
    presentation/
      components/
      pages/
      router/
      styles/
    shared/
```

Future feature-oriented expansion can introduce:

```text
src/
  domain/
    services/
      plan.ts
      progress.ts
      recovery.ts
  application/
    use-cases/
  infrastructure/
    repositories/
    storage/
  presentation/
    features/
```

Keep the existing layer boundaries: domain stays framework-free, application coordinates use cases, infrastructure handles browser and persistence details, and presentation owns React.

## 9. Development Roadmap

### MVP: Personal Daily Training PWA

Goal: make the app useful every day.

Scope:

- Polish Today view.
- Improve weekly plan readability.
- Add completion records by actual date.
- Improve progress logging.
- Add weekly check-in.
- Keep notes.
- Keep exercise library.
- Ensure offline install works on iPhone.
- Add export/import JSON.
- Improve visual design toward premium Apple-like dark mode.

Success criteria:

- User can open the app daily and know exactly what to do.
- User can log weekly metrics in under one minute.
- User can recover data through JSON export.
- App works offline.

### v2: Trends, Structure, and Consistency

Goal: make progress visible and training more coherent over months.

Scope:

- Add dashboard.
- Add charts.
- Add 12-month phase structure.
- Add run progression toward comfortable 10 km.
- Add deload weeks.
- Add session detail pages.
- Add subjective recovery tracking.
- Add data migrations.

Success criteria:

- User can see whether weight, waist, cardio, and strength are improving.
- User understands the current training block.
- Missed sessions can be handled without derailing the week.

### v3: Adaptive Personal Coach

Goal: make the app respond intelligently to real life.

Scope:

- Adaptive daily alternatives.
- Apple Watch workout summary entry.
- Running readiness.
- Judo conditioning progression.
- Mobility prescriptions based on soreness and pain flags.
- Milestones and 12-month review.

Success criteria:

- App recommends the right training intensity for the day.
- User can build toward 10 km without overreaching.
- Judo, running, strength, mobility, and recovery feel integrated.
- Healthy habits continue beyond the initial weight target.

## Product Guardrails

Project 85 should avoid:

- Social features.
- Public profiles.
- Ads.
- Backend accounts.
- Subscription mechanics.
- Generic workout marketplace behavior.
- Complicated nutrition tracking.
- Shame-based streaks.
- Too many metrics.
- Features that require internet to be useful.

The app wins by being small, personal, calm, and used consistently.
