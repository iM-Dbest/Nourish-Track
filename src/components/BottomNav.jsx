export default function BottomNav({ active, onNavigate }) {
  const items = [
    { id: 'home',     icon: 'ti-home',            label: 'Home' },
    { id: 'fasting',  icon: 'ti-clock',            label: 'Fasting' },
    { id: 'food',     icon: 'ti-leaf',             label: 'Food & Vitamins' },
    { id: 'calendar', icon: 'ti-calendar-heart',   label: 'My Calendar' },
    { id: 'me',       icon: 'ti-user',             label: 'Me' },
  ]

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430,
      background: '#fff',
      borderTop: '0.5px solid #E8E6F4',
      display: 'flex',
      padding: '6px 0 20px',
      zIndex: 200,
    }}>
      {items.map(item => {
        const on = active === item.id
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={on ? 'page' : undefined}
            style={{
              flex: 1, border: 'none', background: 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              color: on ? '#534AB7' : '#9896B8',
              cursor: 'pointer',
            }}
          >
            <i className={`ti ${item.icon}`} style={{ fontSize: 22 }} aria-hidden="true" />
            <span style={{ fontSize: 8, fontWeight: on ? 600 : 400, lineHeight: 1.2, textAlign: 'center' }}>
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
