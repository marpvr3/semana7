function Header({ titulo, saludo, descripcion, children }) {
  return (
    <header className="header">
      <h1 className="logo">{titulo}</h1>
      {children}
      <div className="hero-copy">
        <h2>{saludo}</h2>
        <p>{descripcion}</p>
      </div>
    </header>
  )
}

export default Header
