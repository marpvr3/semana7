function SearchBar() {
  return (
    <div className="top-actions">
      <label className="search" aria-label="Buscar restaurantes">
        <span>⌕</span>
        <input type="text" placeholder="Buscar" />
      </label>

      <button aria-label="Notificaciones">♟</button>
      <button aria-label="Favoritos">♡</button>
      <button aria-label="Perfil">♙</button>
    </div>
  )
}

export default SearchBar
