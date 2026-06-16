import { useState } from 'react'
import { VITAMINS } from '../data/vitamins.js'

const GOALS = [
  { id: 'weight',   emoji: '⚖️', label: 'Lose weight',              sub: 'Track progress alongside fasting & nutrition' },
  { id: 'fasting',  emoji: '⏱',  label: 'Practice intermittent fasting', sub: 'Cycle-synced fasting windows' },
  { id: 'wellness', emoji: '🌿', label: 'General wellness',          sub: 'Vitamins, hydration, healthy habits' },
  { id: 'cycle',    emoji: '📅', label: 'Track my cycle',            sub: 'My Calendar & phase-based insights' },
]

const FASTING_LEVELS = [
  { id: 'new',          label: 'New to fasting',     sub: 'Start gentle — shorter windows' },
  { id: 'some',         label: 'Some experience',     sub: 'Comfortable with 12–14h fasts' },
  { id: 'experienced',  label: 'Experienced',         sub: 'Ready for phase-synced 13–17h windows' },
]

const TOTAL_STEPS = 6 // welcome, profile, cycle, fasting, vitamins, done

function ProgressDots({ step }) {
  // steps 1–4 are the "real" steps shown as dots (welcome + done excluded)
  if (step === 0 || step === 5) return null
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 18 }}>
      {[1, 2, 3, 4].map(n => (
        <div key={n} style={{
          width: n === step ? 20 : 6, height: 6, borderRadius: 3,
          background: n === step ? '#534AB7' : '#E8E6F4',
          transition: 'all .2s',
        }} />
      ))}
    </div>
  )
}

function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%', padding: 15, borderRadius: 14, border: 'none',
        background: disabled ? '#D0CEEA' : 'linear-gradient(135deg,#7F77DD,#534AB7)',
        color: '#fff', fontSize: 15, fontWeight: 600,
        cursor: disabled ? 'default' : 'pointer',
      }}
    >
      {children}
    </button>
  )
}

function SkipLink({ onClick }) {
  return (
    <button onClick={onClick} style={{
      border: 'none', background: 'none', color: '#9896B8',
      fontSize: 13, cursor: 'pointer', padding: 8,
    }}>
      Skip for now
    </button>
  )
}

function BackButton({ onClick }) {
  return (
    <button onClick={onClick} style={{
      border: 'none', background: 'none', color: '#7F77DD',
      fontSize: 13, fontWeight: 600, cursor: 'pointer', padding: 8,
    }}>
      ← Back
    </button>
  )
}

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)

  const [name,             setName]            = useState('')
  const [goal,             setGoal]            = useState([])
  const [lastPeriodStart,  setLastPeriodStart]  = useState('')
  const [cycleLength,      setCycleLength]      = useState(28)
  const [fastingLevel,     setFastingLevel]     = useState(null)
  const [startWeight,      setStartWeight]      = useState('')
  const [selectedVits,     setSelectedVits]     = useState(VITAMINS.map(v => v.id))

  function next() { setStep(s => Math.min(TOTAL_STEPS - 1, s + 1)) }
  function back() { setStep(s => Math.max(0, s - 1)) }

  function toggleVit(id) {
    setSelectedVits(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  function finish() {
    onComplete({
      name: name.trim() || 'there',
      goal,
      lastPeriodStart: lastPeriodStart || null,
      cycleLength: Number(cycleLength) || 28,
      fastingLevel,
      startWeight: startWeight ? parseFloat(startWeight) : null,
      activeVits: selectedVits,
    })
  }

  const card = { background: '#fff', borderRadius: 14, border: '0.5px solid #E8E6F4' }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      background: '#FAF9FF', padding: '32px 18px 24px', boxSizing: 'border-box',
    }}>
      <ProgressDots step={step} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Step 0 — Welcome */}
        {step === 0 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 14 }}>
            <div style={{
              width: 84, height: 84, borderRadius: 24,
              background: 'linear-gradient(135deg,#7F77DD,#534AB7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 38, marginBottom: 8,
            }}>🌿</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1A1730' }}>Welcome to NourishTrack</div>
            <div style={{ fontSize: 14, color: '#9896B8', lineHeight: 1.6, maxWidth: 280 }}>
              Your all-in-one companion for intermittent fasting, weight loss, and wellness — synced to your cycle.
            </div>
          </div>
        )}

        {/* Step 1 — Name + goal */}
        {step === 1 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1730', marginBottom: 4 }}>What should we call you?</div>
            <div style={{ fontSize: 13, color: '#9896B8', marginBottom: 16 }}>And what brings you to NourishTrack?</div>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your name"
              style={{
                width: '100%', padding: '13px 14px', borderRadius: 12,
                border: '1px solid #E8E6F4', fontSize: 14, color: '#1A1730',
                outline: 'none', marginBottom: 18, boxSizing: 'border-box',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {GOALS.map(g => (
                <div
                  key={g.id}
                  onClick={() => setGoal(prev => prev.includes(g.id) ? prev.filter(x => x !== g.id) : [...prev, g.id])}
                  style={{
                    ...card, padding: '13px 14px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 12,
                    border: `1.5px solid ${goal.includes(g.id) ? '#7F77DD' : '#E8E6F4'}`,
                    background: goal.includes(g.id) ? '#EEEDFE' : '#fff',
                  }}
                >
                  <div style={{ fontSize: 22 }}>{g.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1730' }}>{g.label}</div>
                    <div style={{ fontSize: 11, color: '#9896B8', marginTop: 1 }}>{g.sub}</div>
                  </div>
                  {goal.includes(g.id) && <span style={{ color: '#534AB7', fontSize: 16 }}>✓</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Cycle info */}
        {step === 2 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1730', marginBottom: 4 }}>Tell us about your cycle</div>
            <div style={{ fontSize: 13, color: '#9896B8', marginBottom: 18, lineHeight: 1.5 }}>
              This powers My Calendar and your phase-synced fasting windows. You can change it anytime.
            </div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#1A1730', marginBottom: 6 }}>
              First day of your last period
            </label>
            <input
              type="date"
              value={lastPeriodStart}
              onChange={e => setLastPeriodStart(e.target.value)}
              max={new Date().toISOString().slice(0, 10)}
              style={{
                width: '100%', padding: '13px 14px', borderRadius: 12,
                border: '1px solid #E8E6F4', fontSize: 14, color: '#1A1730',
                outline: 'none', marginBottom: 18, boxSizing: 'border-box',
              }}
            />
            <label style={{ fontSize: 12, fontWeight: 600, color: '#1A1730', marginBottom: 6 }}>
              Average cycle length
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                onClick={() => setCycleLength(c => Math.max(21, c - 1))}
                style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid #E8E6F4', background: '#fff', color: '#534AB7', fontSize: 18, cursor: 'pointer' }}
              >−</button>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#1A1730', minWidth: 70, textAlign: 'center' }}>
                {cycleLength} days
              </div>
              <button
                onClick={() => setCycleLength(c => Math.min(40, c + 1))}
                style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid #E8E6F4', background: '#fff', color: '#534AB7', fontSize: 18, cursor: 'pointer' }}
              >+</button>
            </div>
          </div>
        )}

        {/* Step 3 — Fasting experience + weight */}
        {step === 3 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1730', marginBottom: 4 }}>Your fasting experience</div>
            <div style={{ fontSize: 13, color: '#9896B8', marginBottom: 16 }}>
              We'll suggest a starting point — your goal adjusts automatically by cycle phase.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
              {FASTING_LEVELS.map(f => (
                <div
                  key={f.id}
                  onClick={() => setFastingLevel(f.id)}
                  style={{
                    ...card, padding: '13px 14px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'space-between',
                    border: `1.5px solid ${fastingLevel === f.id ? '#7F77DD' : '#E8E6F4'}`,
                    background: fastingLevel === f.id ? '#EEEDFE' : '#fff',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1730' }}>{f.label}</div>
                    <div style={{ fontSize: 11, color: '#9896B8', marginTop: 1 }}>{f.sub}</div>
                  </div>
                  {fastingLevel === f.id && <span style={{ color: '#534AB7', fontSize: 16 }}>✓</span>}
                </div>
              ))}
            </div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#1A1730', marginBottom: 6 }}>
              Starting weight (kg)
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={startWeight}
              onChange={e => setStartWeight(e.target.value)}
              placeholder="e.g. 65.8"
              style={{
                width: '100%', padding: '13px 14px', borderRadius: 12,
                border: '1px solid #E8E6F4', fontSize: 14, color: '#1A1730',
                outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>
        )}

        {/* Step 4 — Vitamins */}
        {step === 4 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1730', marginBottom: 4 }}>What do you already take?</div>
            <div style={{ fontSize: 13, color: '#9896B8', marginBottom: 16, lineHeight: 1.5 }}>
              Select any vitamins or supplements you currently take. You can add custom ones and change this anytime.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {VITAMINS.map(v => {
                const on = selectedVits.includes(v.id)
                return (
                  <div
                    key={v.id}
                    onClick={() => toggleVit(v.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '9px 13px', borderRadius: 20, cursor: 'pointer',
                      border: `1.5px solid ${on ? '#7F77DD' : '#E8E6F4'}`,
                      background: on ? '#EEEDFE' : '#fff',
                    }}
                  >
                    <span style={{ fontSize: 14 }}>{v.emoji}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: on ? '#534AB7' : '#9896B8' }}>{v.name}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Step 5 — Done */}
        {step === 5 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 14 }}>
            <div style={{ fontSize: 48 }}>🎉</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1A1730' }}>
              You're all set, {name.trim() || 'there'}!
            </div>
            <div style={{ fontSize: 13, color: '#9896B8', lineHeight: 1.6, maxWidth: 280 }}>
              We've set up your fasting goals, cycle calendar, and vitamin tracker. You can adjust anything later from the Me tab.
            </div>
          </div>
        )}
      </div>

      {/* Footer controls */}
      <div style={{ marginTop: 20 }}>
        {step === 0 && <PrimaryButton onClick={next}>Get started</PrimaryButton>}

        {step >= 1 && step <= 4 && (
          <>
            <PrimaryButton
              onClick={next}
              disabled={step === 1 && goal.length === 0}
            >
              Continue
            </PrimaryButton>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <BackButton onClick={back} />
              <SkipLink onClick={() => setStep(5)} />
            </div>
          </>
        )}

        {step === 5 && <PrimaryButton onClick={finish}>Start using NourishTrack</PrimaryButton>}
      </div>
    </div>
  )
}
