import { useState } from 'react'
import BottomNav   from './components/BottomNav.jsx'
import Onboarding  from './screens/Onboarding.jsx'
import Home        from './screens/Home.jsx'
import Fasting     from './screens/Fasting.jsx'
import FoodVitamins from './screens/FoodVitamins.jsx'
import MyCalendar  from './screens/MyCalendar.jsx'
import Me          from './screens/Me.jsx'
import { VITAMINS } from './data/vitamins.js'

// ── Shared app state ─────────────────────────────────────────────────────────
const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback }
  catch { return fallback }
}
const save = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
}

// Default fast start: yesterday at 9 PM
const defaultFastStart = () => {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  d.setHours(21, 0, 0, 0)
  return d.toISOString()
}

// Cycle day (1-based) from a last-period-start date + average cycle length
function computeCycleDay(lastPeriodStartISO, cycleLength) {
  const start = new Date(lastPeriodStartISO)
  start.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((today - start) / 86400000)
  if (isNaN(diffDays) || diffDays < 0) return null
  const len = cycleLength || 28
  return (diffDays % len) + 1
}

// ── Root component ────────────────────────────────────────────────────────────
const TODAY = new Date().toISOString().slice(0, 10)

export default function App() {
  const [screen, setScreen] = useState('home')

  // Onboarding
  const [onboarded, setOnboarded] = useState(() => load('nt_onboarded', false))
  const [name,      setName]      = useState(() => load('nt_name',      ''))
  const [email,     setEmail]     = useState(() => load('nt_email',     ''))
  const [goal,      setGoal]      = useState(() => load('nt_goal',      null))

  // Persisted state
  const [cycleDay,      setCycleDay]      = useState(() => {
    // Auto-recompute from lastPeriodStart each time the app loads
    const lastPeriod = load('nt_lastPeriodStart', null)
    const cycleLen   = load('nt_cycleLength', 28)
    if (lastPeriod) {
      const computed = computeCycleDay(lastPeriod, cycleLen)
      if (computed) {
        try { localStorage.setItem('nt_cycleDay', JSON.stringify(computed)) } catch {}
        return computed
      }
    }
    return load('nt_cycleDay', 1)
  })
  const [fastStart,     setFastStart]     = useState(() => load('nt_fastStart',     defaultFastStart()))
  const [isFasting,     setIsFasting]     = useState(() => load('nt_isFasting',     true))
  const [vitaminsTaken, setVitaminsTaken] = useState(() => {
    if (load('nt_vitaminsTakenDate', null) !== TODAY) return []
    return load('nt_vitaminsTaken', [])
  })

  // Drop any custom vitamin that's now covered by a built-in one (e.g. an
  // earlier "Vitamin C" added before it became a built-in vitamin). Strip a
  // trailing "s" so singular/plural variants like "Probiotic" vs "Probiotics"
  // still match.
  const [customVits,    setCustomVits]    = useState(() => {
    const normalize = name => name.trim().toLowerCase().replace(/s$/, '')
    const builtInNames = new Set(VITAMINS.map(v => normalize(v.name)))
    return load('nt_customVits', []).filter(v => !builtInNames.has(normalize(v.name)))
  })

  // All built-in vitamins are active by default. Existing sessions get any
  // newly-added built-ins (e.g. Creatine, Probiotics, Zinc) merged in too.
  const [activeVits,    setActiveVits]    = useState(() => {
    const allBuiltIn = VITAMINS.map(v => v.id)
    const saved = load('nt_activeVits', allBuiltIn)
    const missing = allBuiltIn.filter(id => !saved.includes(id))
    return missing.length ? [...saved, ...missing] : saved
  })
  const [weight,        setWeight]        = useState(() => load('nt_weight',        65.8))
  const [waterCount,    setWaterCount]    = useState(() => {
    if (load('nt_waterDate', null) !== TODAY) return 0
    return load('nt_waterCount', 0)
  })
  const [lastPeriodStart, setLastPeriodStart] = useState(() => load('nt_lastPeriodStart', null))
  const [cycleLength,     setCycleLength]     = useState(() => load('nt_cycleLength',     28))

  // Setters that also persist
  const updCycleDay      = v => { setCycleDay(v);      save('nt_cycleDay', v) }
  const updFastStart     = v => { setFastStart(v);     save('nt_fastStart', v) }
  const updIsFasting     = v => { setIsFasting(v);     save('nt_isFasting', v) }
  const updVitaminsTaken = v => { setVitaminsTaken(v); save('nt_vitaminsTaken', v); save('nt_vitaminsTakenDate', TODAY) }
  const updCustomVits    = v => { setCustomVits(v);    save('nt_customVits', v) }
  const updActiveVits    = v => { setActiveVits(v);    save('nt_activeVits', v) }
  const updWeight        = v => { setWeight(v);        save('nt_weight', v) }
  const updWaterCount    = v => { setWaterCount(v);    save('nt_waterCount', v); save('nt_waterDate', TODAY) }
  const updName          = v => { setName(v);          save('nt_name', v) }
  const updEmail         = v => { setEmail(v);         save('nt_email', v) }
  const updGoal          = v => { setGoal(v);           save('nt_goal', v) }
  const updLastPeriodStart = v => { setLastPeriodStart(v); save('nt_lastPeriodStart', v) }
  const updCycleLength     = v => { setCycleLength(v);     save('nt_cycleLength', v) }

  function completeOnboarding(data) {
    updName(data.name)
    updGoal(data.goal)
    if (data.lastPeriodStart) {
      updLastPeriodStart(data.lastPeriodStart)
      updCycleLength(data.cycleLength)
      const computed = computeCycleDay(data.lastPeriodStart, data.cycleLength)
      if (computed) updCycleDay(computed)
    }
    if (data.startWeight) updWeight(data.startWeight)
    if (data.activeVits?.length) updActiveVits(data.activeVits)
    setOnboarded(true)
    save('nt_onboarded', true)
  }

  const sharedProps = {
    navigate: setScreen,
    name, updName,
    email, updEmail,
    goal, updGoal,
    cycleDay, updCycleDay,
    fastStart, updFastStart,
    isFasting, updIsFasting,
    vitaminsTaken, updVitaminsTaken,
    customVits, updCustomVits,
    activeVits, updActiveVits,
    weight, updWeight,
    waterCount, updWaterCount,
    lastPeriodStart, updLastPeriodStart,
    cycleLength, updCycleLength,
  }

  if (!onboarded) {
    return <Onboarding onComplete={completeOnboarding} />
  }

  const SCREENS = { home: Home, fasting: Fasting, food: FoodVitamins, calendar: MyCalendar, me: Me }
  const Screen = SCREENS[screen] ?? Home

  return (
    <>
      <div className="screen-body">
        <Screen {...sharedProps} />
      </div>
      <BottomNav active={screen} onNavigate={setScreen} />
    </>
  )
}
