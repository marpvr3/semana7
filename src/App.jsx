import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CategoryList from './components/CategoryList'
import FeaturedCard from './components/FeaturedCard'
import RestaurantList from './components/RestaurantList'
import BottomNav from './components/BottomNav'

function App() {
  const destacados = [
    {
      id: 1,
      nombre: 'Green Bowl',
      tipo: 'Saludable',
      precio: '$$',
      imagen: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
      etiqueta: 'Vegano',
      icono: '🌱'
    },
    {
      id: 2,
      nombre: 'Nüa Café',
      tipo: 'Vegano',
      precio: '$$',
      imagen: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=400&q=80',
      etiqueta: 'Vegano',
      icono: '🌿'
    },
    {
      id: 3,
      nombre: 'Lactó Free',
      tipo: 'Sin lactosa',
      precio: '$$',
      imagen: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
      etiqueta: 'Sin lactosa',
      icono: '🥛'
    },
    {
      id: 4,
      nombre: 'Keto Point',
      tipo: 'Keto',
      precio: '$$$',
      imagen: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80',
      etiqueta: 'Keto',
      icono: '🥑'
    }
  ]

  const recomendados = [
    {
      id: 5,
      nombre: 'Sano & Salvo',
      tipo: 'Saludable',
      precio: '$$',
      imagen: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80',
      rating: '4.8',
      favorito: true
    },
    {
      id: 6,
      nombre: 'La Macadamia',
      tipo: 'Vegano',
      precio: '$$',
      imagen: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80',
      rating: '4.7',
      favorito: true
    }
  ]

  return (
    <div className="page-shell">
      <span className="screen-label">HOME</span>

      <div className="app">
        <Header
          titulo="Lyria"
          saludo="Hola, Valentina"
          descripcion="Descubre lugares que se adaptan a ti."
        >
          <SearchBar />
        </Header>

        <main className="content-panel">
          <CategoryList />

          <section className="section-title">
            <h2>Destacados</h2>
            <button>Ver <span>›</span></button>
          </section>

          <RestaurantList restaurantes={destacados} variante="destacados" />

          <FeaturedCard />

          <div className="slider-dots" aria-label="Indicador de carrusel">
            <span className="active"></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <section className="section-title recommended-title">
            <h2>Recomendados</h2>
          </section>

          <RestaurantList restaurantes={recomendados} variante="recomendados" />
        </main>

        <BottomNav />
      </div>
    </div>
  )
}

export default App
