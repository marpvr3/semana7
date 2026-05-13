function FeaturedCard() {
  return (
    <section className="featured">
      <div className="featured-copy">
        <span>♧</span>
        <p>Especial estudiantes</p>
        <h2>30% OFF</h2>
        <small>En tu primera reserva</small>
      </div>

      <div className="featured-image" aria-label="Promoción de Lyria">
        <img src="https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=700&q=80" alt="Bowl saludable en promoción" />
      </div>
    </section>
  )
}

export default FeaturedCard
