# NourishTrack

A mobile-first wellness app for women that syncs intermittent fasting, vitamin tracking, hydration, and cycle awareness — all in one place.

Built with **React + Vite**. No backend, no accounts required — all data lives in your browser's localStorage.

---

## Features

### Cycle-Synced Fasting
Fasting goals automatically adjust to your menstrual cycle phase, based on Dr. Mindy Pelz's *Fast Like a Girl* protocol:

| Phase | Days | Fasting Window |
|---|---|---|
| 🩸 Menstruation | 1–5 | Up to 13h |
| 🌱 Follicular | 6–13 | 13–15h |
| 🌸 Ovulation | 14–15 | 17h+ |
| 🍂 Luteal | 16–27 | 12–14h |

A live ring timer tracks your current fast with a start-time editor and goal countdown.

### My Calendar
Log your last period date and cycle length. The app automatically calculates your current cycle day and phase, and shows how many days until your next period.

### Vitamin & Supplement Tracker
Track your daily vitamins with built-in guidance tailored for women's health — including why each matters, deficiency signs, and food sources. Built-in vitamins include:

- Vitamin D, B12, Iron, Folate, Calcium, Magnesium, Omega-3

Add any custom supplement beyond the built-in list. Each vitamin includes a research-backed detail sheet (sources: Greiner 2011, Smith-Ryan et al. 2022, Office on Women's Health).

### Daily Food Checklist
Quick daily log for key nutrition habits — protein with every meal, leafy greens, fermented foods, Omega-3 sources, and avoiding processed sugar.

### Water Tracker
Log glasses of water throughout the day. Resets automatically at midnight.

### Weight & Profile
Track your weight (kg), edit your profile, and configure reminder preferences for fasting, vitamins, and symptom logging.

---

## Tech Stack

- **React 18** — UI
- **Vite** — build tooling
- **localStorage** — all persistence, no backend needed

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── App.jsx              # Root component, shared state, localStorage persistence
├── components/
│   ├── BottomNav.jsx    # Tab navigation
│   └── WaterTracker.jsx # Daily water intake widget
├── data/
│   ├── phases.js        # Cycle phase definitions and fasting goals
│   └── vitamins.js      # Built-in vitamin library with research citations
└── screens/
    ├── Home.jsx         # Dashboard — fasting summary, vitamins, water, phase tip
    ├── Fasting.jsx      # Live fasting timer + phase guide
    ├── FoodVitamins.jsx # Vitamin check-off + daily food checklist
    ├── MyCalendar.jsx   # Cycle calendar view
    ├── Me.jsx           # Profile, weight, reminders, preferences
    └── Onboarding.jsx   # First-run setup
```

---

## Data & Privacy

All data is stored locally in your browser via `localStorage`. Nothing is sent to any server. Clearing your browser data will reset the app.

---

## Inspiration

Fasting protocols and phase-specific nutrition guidance are based on **Dr. Mindy Pelz's** *Fast Like a Girl*, with vitamin recommendations grounded in peer-reviewed research on women's nutritional needs.
