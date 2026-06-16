import { useState } from 'react'

const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback }
  catch { return fallback }
}

const DEFAULT_REMINDERS = {
  fastStart: true, eatWindow: true, morningVits: true,
  eveningVits: true, symptomLog: false, weightLog: false,
}

function Toggle({ on, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      style={{
        width: 40, height: 24, borderRadius: 12, border: 'none', padding: 0,
        background: on ? '#7F77DD' : '#E8E6F4', cursor: 'pointer',
        position: 'relative', transition: 'background .2s', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%',
        background: '#fff', transition: 'left .2s',
        left: on ? 19 : 3,
        boxShadow: '0 1px 3px rgba(0,0,0,.2)',
      }} />
    </button>
  )
}

function Row({ emoji, bg, title, sub, right, onClick }) {
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', borderBottom: '0.5px solid #E8E6F4',
      cursor: onClick ? 'pointer' : 'default',
    }}>
      <div style={{ width: 32, height: 32, borderRadius: 9, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
        {emoji}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: '#1A1730' }}>{title}</div>
        {sub && <div style={{ fontSize: 11, color: '#9896B8', marginTop: 1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  )
}

export default function Me({ name, email, updEmail, cycleDay, updCycleDay, cycleLength, weight, updWeight, lastPeriodStart, updLastPeriodStart }) {
  const displayName = name || 'there'
  const periodLabel = lastPeriodStart
    ? new Date(lastPeriodStart).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Not set'

  const [reminders, setReminders] = useState(() => load('nt_reminders', DEFAULT_REMINDERS))
  const [editing,   setEditing]   = useState(null)
  const [editVal,   setEditVal]   = useState('')

  function toggleReminder(key) {
    setReminders(r => {
      const next = { ...r, [key]: !r[key] }
      try { localStorage.setItem('nt_reminders', JSON.stringify(next)) } catch {}
      return next
    })
  }

  function startEdit(field, current) {
    setEditing(field)
    setEditVal(String(current))
  }

  function saveEdit() {
    if (editing === 'cycleDay') {
      const v = parseInt(editVal, 10)
      if (!isNaN(v) && v >= 1 && v <= 35) updCycleDay(v)
    }
    if (editing === 'weight') {
      const v = parseFloat(editVal)
      if (!isNaN(v) && v > 0) updWeight(v)
    }
    if (editing === 'email') {
      updEmail(editVal.trim())
    }
    if (editing === 'lastPeriodStart' && editVal) {
      updLastPeriodStart(editVal)
      const start = new Date(editVal)
      start.setHours(0, 0, 0, 0)
      const now = new Date()
      now.setHours(0, 0, 0, 0)
      const diffDays = Math.floor((now - start) / 86400000)
      if (diffDays >= 0) updCycleDay((diffDays % (cycleLength || 28)) + 1)
    }
    setEditing(null)
    setEditVal('')
  }

  return (
    <div>
      {/* Profile header */}
      <div style={{ background: '#fff', padding: '16px 16px 14px', borderBottom: '0.5px solid #E8E6F4', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 48, height: 48, borderRadius: '50%',
          background: 'linear-gradient(135deg,#7F77DD,#534AB7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 18, fontWeight: 700,
        }}>{displayName.charAt(0).toUpperCase()}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1A1730' }}>{displayName}</div>
          {editing === 'email' ? (
            <div style={{ display: 'flex', gap: 6, marginTop: 2 }}>
              <input
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                autoFocus
                style={{ flex: 1, padding: '3px 8px', borderRadius: 6, border: '1px solid #7F77DD', fontSize: 12 }}
              />
              <button onClick={saveEdit} style={{ border: 'none', background: '#534AB7', color: '#fff', borderRadius: 6, padding: '3px 10px', cursor: 'pointer', fontSize: 12 }}>Save</button>
            </div>
          ) : (
            <div style={{ fontSize: 12, color: '#9896B8' }}>{email || 'Tap Edit to add email'}</div>
          )}
        </div>
        <button
          onClick={() => startEdit('email', email)}
          style={{ border: 'none', background: '#EEEDFE', color: '#534AB7', borderRadius: 8, padding: '6px 12px', fontSize: 12, cursor: 'pointer' }}
        >
          Edit
        </button>
      </div>

      <div style={{ padding: '10px 0' }}>

        {/* My Calendar */}
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .6, color: '#9896B8', padding: '8px 14px 4px' }}>My Calendar</div>
        <div style={{ background: '#fff', borderRadius: 0 }}>
          <Row emoji="📅" bg="#FBEAF0" title="Last period start" sub={periodLabel}
            right={
              editing === 'lastPeriodStart'
                ? <div style={{ display: 'flex', gap: 6 }}>
                    <input type="date" value={editVal} onChange={e => setEditVal(e.target.value)}
                      max={new Date().toISOString().slice(0, 10)}
                      style={{ width: 126, padding: '4px 8px', borderRadius: 6, border: '1px solid #7F77DD', fontSize: 12 }} />
                    <button onClick={saveEdit} style={{ border: 'none', background: '#534AB7', color: '#fff', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 12 }}>Save</button>
                  </div>
                : <i className="ti ti-pencil" onClick={() => startEdit('lastPeriodStart', lastPeriodStart ?? '')} style={{ color: '#9896B8', fontSize: 16, cursor: 'pointer' }} />
            }
          />
          <Row emoji="🔄" bg="#EEEDFE" title="Cycle day"
            sub={`Currently day ${cycleDay}`}
            right={
              editing === 'cycleDay'
                ? <div style={{ display: 'flex', gap: 6 }}>
                    <input value={editVal} onChange={e => setEditVal(e.target.value)}
                      style={{ width: 56, padding: '4px 8px', borderRadius: 6, border: '1px solid #7F77DD', fontSize: 13 }} />
                    <button onClick={saveEdit} style={{ border: 'none', background: '#534AB7', color: '#fff', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 12 }}>Save</button>
                  </div>
                : <i className="ti ti-pencil" onClick={() => startEdit('cycleDay', cycleDay)} style={{ color: '#9896B8', fontSize: 16, cursor: 'pointer' }} />
            }
          />
          <Row emoji="🩸" bg="#FBEAF0" title="Period length" sub="5 days"
            right={<i className="ti ti-chevron-right" style={{ color: '#9896B8', fontSize: 16 }} />}
          />
        </div>

        {/* Weight */}
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .6, color: '#9896B8', padding: '12px 14px 4px' }}>Weight</div>
        <div style={{ background: '#fff' }}>
          <Row emoji="⚖️" bg="#E1F5EE" title="Current weight" sub={`${weight} kg`}
            right={
              editing === 'weight'
                ? <div style={{ display: 'flex', gap: 6 }}>
                    <input value={editVal} onChange={e => setEditVal(e.target.value)}
                      style={{ width: 64, padding: '4px 8px', borderRadius: 6, border: '1px solid #7F77DD', fontSize: 13 }} />
                    <button onClick={saveEdit} style={{ border: 'none', background: '#534AB7', color: '#fff', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 12 }}>Save</button>
                  </div>
                : <i className="ti ti-pencil" onClick={() => startEdit('weight', weight)} style={{ color: '#9896B8', fontSize: 16, cursor: 'pointer' }} />
            }
          />
        </div>

        {/* Reminders */}
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .6, color: '#9896B8', padding: '12px 14px 4px' }}>Reminders</div>
        <div style={{ background: '#fff' }}>
          {[
            { key: 'fastStart',   emoji: '🌙', bg: '#EEEDFE', title: 'Fasting start',        sub: '9:00 PM daily' },
            { key: 'eatWindow',   emoji: '🍽', bg: '#E1F5EE', title: 'Eating window opens',  sub: '30 min before' },
            { key: 'morningVits', emoji: '☀️', bg: '#FAEEDA', title: 'Morning vitamins',      sub: '8:00 AM' },
            { key: 'eveningVits', emoji: '🌙', bg: '#EEEDFE', title: 'Evening vitamins',      sub: '9:00 PM' },
            { key: 'symptomLog',  emoji: '📅', bg: '#FBEAF0', title: 'Daily symptom log',     sub: '8:00 PM' },
            { key: 'weightLog',   emoji: '⚖️', bg: '#E1F5EE', title: 'Weight log prompt',     sub: 'Every 3 days' },
          ].map(({ key, emoji, bg, title, sub }) => (
            <Row key={key} emoji={emoji} bg={bg} title={title} sub={sub}
              right={<Toggle on={reminders[key]} onChange={() => toggleReminder(key)} label={title} />}
            />
          ))}
        </div>

        {/* Preferences */}
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .6, color: '#9896B8', padding: '12px 14px 4px' }}>Preferences</div>
        <div style={{ background: '#fff' }}>
          <Row emoji="📏" bg="#E1F5EE" title="Units" sub="Metric · kg, cm, °C"
            right={<span style={{ fontSize: 10, background: '#F4F3FC', color: '#9896B8', padding: '2px 8px', borderRadius: 8, border: '0.5px solid #E8E6F4' }}>Locked</span>} />
          <Row emoji="⚡" bg="#EEEDFE" title="Fasting protocol" sub="Dr. Mindy Pelz · Fast Like a Girl"
            right={<i className="ti ti-info-circle" style={{ color: '#9896B8', fontSize: 16 }} />} />
        </div>

        {/* Account */}
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .6, color: '#9896B8', padding: '12px 14px 4px' }}>Account</div>
        <div style={{ background: '#fff', marginBottom: 14 }}>
          <Row emoji="🚪" bg="#FCEBEB" title="Sign out"
            right={<i className="ti ti-chevron-right" style={{ color: '#E24B4A', fontSize: 16 }} />}
          />
        </div>

      </div>
    </div>
  )
}
