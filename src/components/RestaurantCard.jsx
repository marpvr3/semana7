function RestaurantCard({
  nombre,
  tipo,
  precio,
  imagen,
  etiqueta,
  icono,
  rating,
  favorito,
  variante,
  children
}) {
  return (
    <article className={`card ${variante === 'recomendados' ? 'card-wide' : ''}`}>
      {favorito && <button className="favorite" aria-label="Agregar a favoritos">♡</button>}

      <img src={imagen} alt={`Imagen de ${nombre}`} />

      <div className="card-info">
        <div>
          <h3>{nombre}</h3>
          <p>{tipo} · {precio}</p>
        </div>

        {etiqueta && (
          <span className={`tag ${etiqueta === 'Sin lactosa' ? 'tag-orange' : ''}`} aria-label={etiqueta}>
            {icono}
          </span>
        )}

        {rating && <strong className="rating">★ {rating}</strong>}
      </div>

      {children}
    </article>
  )
}

export default RestaurantCard
