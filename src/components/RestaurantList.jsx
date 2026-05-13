import RestaurantCard from './RestaurantCard'

function RestaurantList({ restaurantes, variante }) {
  return (
    <section className={`restaurant-grid ${variante}`}>
      {restaurantes.map((restaurante) => (
        <RestaurantCard
          key={restaurante.id}
          nombre={restaurante.nombre}
          tipo={restaurante.tipo}
          precio={restaurante.precio}
          imagen={restaurante.imagen}
          etiqueta={restaurante.etiqueta}
          icono={restaurante.icono}
          rating={restaurante.rating}
          favorito={restaurante.favorito}
          variante={variante}
        >
          {variante === 'destacados' && <button className="mini-action">Ver más</button>}
        </RestaurantCard>
      ))}
    </section>
  )
}

export default RestaurantList
