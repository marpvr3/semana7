function CategoryList() {
  const categorias = [
    { id: 1, nombre: 'Sin gluten', icono: '♧' },
    { id: 2, nombre: 'Vegano', icono: '♢' },
    { id: 3, nombre: 'Sin lactosa', icono: '♤', active: true },
    { id: 4, nombre: 'Keto', icono: '♧' }
  ]

  return (
    <section className="categories" aria-label="Filtros rápidos">
      {categorias.map((categoria) => (
        <button
          key={categoria.id}
          className={categoria.active ? 'active' : ''}
          type="button"
        >
          <span>{categoria.icono}</span>
          {categoria.nombre}
        </button>
      ))}
    </section>
  )
}

export default CategoryList
