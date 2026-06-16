import { useState } from 'react'
import { VITAMINS } from '../data/vitamins.js'

const CHECKLIST = [
  { id: 'protein',  label: 'Protein with every meal', emoji: '🥚' },
  { id: 'veggies',  label: 'Leafy greens or vegetables', emoji: '🥦' },
  { id: 'ferment',  label: 'Fermented food (yogurt, kefir)', emoji: '🫙' },
  { id: 'no-sugar', label: 'Avoided processed sugar', emoji: '🚫' },
  { id: 'omega',    label: 'Omega-3 food source', emoji: '🐟' },
]

function VitaminDetailModal({ vitamin, onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)',
      display: 'flex', alignItems: 'flex-end', zIndex: 999,
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 430, margin: '0 auto', background: '#fff', borderRadius: '20px 20px 0 0', padding: '16px 18px 36px' }}
      >
        <div style={{ width: 36, height: 4, borderRadius: 2, background: '#E8E6F4', margin: '0 auto 16px' }} />
        <div style={{ fontSize: 32, marginBottom: 8 }}>{vitamin.emoji}</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1730', marginBottom: 12 }}>{vitamin.name}</div>
        {[
          { label: 'Why it matters for women', text: vitamin.why },
          { label: 'Signs of deficiency', text: vitamin.deficiency },
          { label: 'Food sources', text: vitamin.sources },
        ].map(({ label, text }) => (
          <div key={label} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .5, color: '#9896B8', marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 13, color: '#1A1730', lineHeight: 1.55 }}>{text}</div>
          </div>
        ))}
        <div style={{ fontSize: 10, color: '#9896B8', marginTop: 4 }}>Source: {vitamin.citation}</div>
      </div>
    </div>
  )
}

const CHECKLIST_KEY = `nt_foodChecked_${new Date().toISOString().slice(0, 10)}`

export default function FoodVitamins({ vitaminsTaken, updVitaminsTaken, customVits, updCustomVits, activeVits, updActiveVits }) {
  const [tab,         setTab]      = useState('vitamins')
  const [checked,     setChecked]  = useState(() => {
    try { return JSON.parse(localStorage.getItem(CHECKLIST_KEY)) ?? [] }
    catch { return [] }
  })
  const [detail,      setDetail]   = useState(null)
  const [showAddVit,  setShowAddVit] = useState(false)
  const [newVitName,  setNewVitName] = useState('')

  const allVitamins      = [...VITAMINS, ...customVits]
  const myVitamins       = allVitamins.filter(v => activeVits.includes(v.id))
  const availableBuiltIns = VITAMINS.filter(v => !activeVits.includes(v.id))

  function toggleChecklist(id) {
    setChecked(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      try { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }

  function toggleVitamin(id) {
    updVitaminsTaken(
      vitaminsTaken.includes(id)
        ? vitaminsTaken.filter(x => x !== id)
        : [...vitaminsTaken, id]
    )
  }

  function addCustomVitamin() {
    if (!newVitName.trim()) return
    const id = 'custom-' + Date.now()
    const v = { id, name: newVitName.trim(), emoji: '💊', timing: 'morning', why: '', deficiency: '', sources: '', custom: true }
    updCustomVits([...customVits, v])
    updActiveVits([...activeVits, id])
    setNewVitName('')
    setShowAddVit(false)
  }

  function addBuiltIn(id) {
    updActiveVits([...activeVits, id])
  }

  function removeVitamin(v) {
    updActiveVits(activeVits.filter(id => id !== v.id))
    if (v.custom) {
      updCustomVits(customVits.filter(c => c.id !== v.id))
    }
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: '#fff', padding: '16px 16px 0', borderBottom: '0.5px solid #E8E6F4' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1A1730', marginBottom: 12 }}>Food + Vitamins</h1>
        <div style={{ display: 'flex' }}>
          {[['food','🥗 Food'],['vitamins','💊 Vitamins']].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, border: 'none', background: 'none', padding: '10px 0',
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
              color: tab === id ? '#534AB7' : '#9896B8',
              borderBottom: `2px solid ${tab === id ? '#534AB7' : 'transparent'}`,
            }}>{label}</button>
          ))}
        </div>
      </div>

      {tab === 'food' ? (
        <div style={{ padding: 14 }}>
          <p style={{ fontSize: 12, color: '#9896B8', marginBottom: 14, lineHeight: 1.5 }}>
            Tick off your healthy eating goals for today.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CHECKLIST.map(item => {
              const done = checked.includes(item.id)
              return (
                <div
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    background: done ? '#E1F5EE' : '#fff',
                    border: `0.5px solid ${done ? '#A8E6CF' : '#E8E6F4'}`,
                    borderRadius: 12, padding: '12px 14px', cursor: 'pointer',
                  }}
                >
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%',
                    background: done ? '#1D9E75' : 'transparent',
                    border: `2px solid ${done ? '#1D9E75' : '#D0CEEA'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {done && <span style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{ fontSize: 14 }}>{item.emoji}</span>
                  <span style={{ fontSize: 13, color: done ? '#085041' : '#1A1730', fontWeight: done ? 500 : 400 }}>
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>
          <div style={{ marginTop: 14, background: '#EEEDFE', borderRadius: 10, padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#534AB7' }}>{checked.length}/{CHECKLIST.length}</div>
            <div style={{ fontSize: 11, color: '#7F77DD', marginTop: 2 }}>goals today</div>
          </div>
        </div>
      ) : (
        <div style={{ padding: 14 }}>
          {myVitamins.map(v => {
            const taken = vitaminsTaken.includes(v.id)
            return (
              <div key={v.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                background: '#fff', borderRadius: 12, padding: '12px 14px',
                border: '0.5px solid #E8E6F4', marginBottom: 8,
              }}>
                <div style={{ fontSize: 24, flexShrink: 0 }}>{v.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1A1730' }}>{v.name}</div>
                  <div style={{ fontSize: 11, color: '#9896B8' }}>{v.timing === 'morning' ? '☀️ Morning' : '🌙 Evening'}</div>
                </div>
                {!v.custom && (
                  <button onClick={() => setDetail(v)} style={{
                    border: 'none', background: '#EEEDFE', color: '#534AB7',
                    borderRadius: 8, padding: '4px 10px', fontSize: 11, cursor: 'pointer', marginRight: 6,
                  }}>Info</button>
                )}
                <button onClick={() => toggleVitamin(v.id)} style={{
                  border: 'none',
                  background: taken ? '#1D9E75' : '#E8E6F4',
                  color: taken ? '#fff' : '#9896B8',
                  borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>
                  {taken ? '✓ Done' : 'Log'}
                </button>
                <button onClick={() => removeVitamin(v)} aria-label={`Remove ${v.name}`} style={{
                  border: 'none', background: 'transparent', color: '#C7C5DE',
                  fontSize: 15, cursor: 'pointer', padding: '4px 0 4px 8px', lineHeight: 1,
                }}>✕</button>
              </div>
            )
          })}

          {/* Built-ins the user has removed — quick re-add */}
          {availableBuiltIns.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: '#9896B8', marginBottom: 6 }}>Not tracking:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {availableBuiltIns.map(v => (
                  <button key={v.id} onClick={() => addBuiltIn(v.id)} style={{
                    border: '1px solid #E8E6F4', background: '#fff', color: '#534AB7',
                    borderRadius: 20, padding: '6px 12px', fontSize: 12, cursor: 'pointer',
                  }}>+ {v.emoji} {v.name}</button>
                ))}
              </div>
            </div>
          )}

          {/* Add custom vitamin */}
          {showAddVit ? (
            <div style={{ background: '#fff', borderRadius: 12, padding: 14, border: '0.5px solid #E8E6F4', marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1730', marginBottom: 10 }}>Add vitamin or supplement</div>
              <input
                value={newVitName}
                onChange={e => setNewVitName(e.target.value)}
                placeholder="e.g. Zinc, Probiotics, Collagen…"
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: 8,
                  border: '1px solid #E8E6F4', fontSize: 13, color: '#1A1730',
                  outline: 'none', marginBottom: 10,
                }}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setShowAddVit(false)} style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #E8E6F4', background: '#fff', color: '#9896B8', fontSize: 13, cursor: 'pointer' }}>Cancel</button>
                <button onClick={addCustomVitamin} style={{ flex: 1, padding: 10, borderRadius: 8, border: 'none', background: '#534AB7', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Add</button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddVit(true)}
              style={{
                width: '100%', padding: 13, borderRadius: 12,
                border: '1.5px dashed #D0CEEA', background: 'transparent',
                color: '#7F77DD', fontSize: 13, fontWeight: 500, cursor: 'pointer',
              }}
            >+ Add vitamin or supplement</button>
          )}
        </div>
      )}

      {detail && <VitaminDetailModal vitamin={detail} onClose={() => setDetail(null)} />}
    </div>
  )
}
