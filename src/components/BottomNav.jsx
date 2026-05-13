function BottomNav() {
  const items = [
    { icono: '⌂', label: 'Inicio', active: true },
    { icono: '⌖', label: 'Explorar' },
    { icono: '♡', label: 'Favoritos' },
    { icono: '▣', label: 'Reservas' },
    { icono: '♙', label: 'Perfil' }
  ]

  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {items.map((item) => (
        <button key={item.label} className={item.active ? 'active' : ''} type="button">
          <span>{item.icono}</span>
          {item.label}
        </button>
      ))}
    </nav>
  )
}

export default BottomNav
