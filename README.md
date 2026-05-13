# Lyria - Actividad 07

## Idea del proyecto
Lyria es una aplicación mobile pensada para ayudar a personas con restricciones alimenticias a encontrar restaurantes compatibles con sus necesidades. La pantalla principal muestra filtros rápidos, restaurantes destacados, una promoción y recomendaciones.

El enfoque del proyecto es representar la estructura inicial del frontend en React, simulando datos que más adelante podrían venir desde una API del backend.

---

## Decisiones del wireframe
El diseño se basó en el wireframe ubicado en:

`/public/wireframe/wireframe.png`

A partir de ese boceto se respetó la estructura principal:

- Header superior con nombre de la app.
- Barra de búsqueda y accesos rápidos.
- Sección principal con filtros por condición alimenticia.
- Cards de restaurantes destacados.
- Banner promocional.
- Sección de recomendados.
- Navegación inferior estilo app mobile.

Se mejoró la estética visual usando una paleta más sobria y relacionada con alimentación saludable: verde, crema, terracota y negro suave. También se reemplazaron imágenes realistas por ilustraciones simples en SVG para que el diseño no se vea artificial ni demasiado generado por IA.

---

## Organización de componentes
El proyecto está dividido en componentes para evitar que toda la aplicación esté escrita dentro de `App.jsx`.

Componentes utilizados:

- `Header`: muestra el nombre de la app, saludo y descripción.
- `SearchBar`: contiene la barra de búsqueda y los botones superiores.
- `CategoryList`: renderiza los filtros rápidos.
- `RestaurantList`: recibe una lista de restaurantes y los muestra con `map()`.
- `RestaurantCard`: card reutilizable para restaurantes destacados y recomendados.
- `FeaturedCard`: banner promocional.
- `BottomNav`: navegación inferior.

---

## Uso de JSX y renderizado dinámico
La interfaz está construida con JSX. Los restaurantes y categorías se simulan mediante arrays de objetos y se renderizan dinámicamente usando `map()`.

Esto permite que la estructura sea más fácil de mantener y que en el futuro se puedan reemplazar los datos simulados por información real del backend.

---

## Uso de props
Se utilizaron props para pasar datos desde los componentes principales hacia los componentes reutilizables.

Por ejemplo, `RestaurantCard` recibe varias props:

- `nombre`
- `tipo`
- `precio`
- `imagen`
- `etiqueta`
- `icono`
- `rating`
- `favorito`
- `variante`

El uso de props mejora la reutilización porque permite usar el mismo componente para distintos restaurantes sin repetir estructura HTML.

---

## Uso de children
El componente `RestaurantCard` utiliza `children` para permitir contenido interno dinámico.

En este proyecto se usa para agregar una acción extra en las cards destacadas, como el botón “Ver más”. La ventaja de este enfoque es que el componente puede seguir siendo general y flexible, sin tener que modificar su estructura cada vez que se necesite agregar contenido adicional.

---

## Integración futura con backend
Actualmente los datos están simulados en el frontend, pero en una futura integración con backend podrían obtenerse desde una API.

La API podría permitir:

- Obtener restaurantes desde una base de datos.
- Filtrar por condición alimenticia.
- Buscar restaurantes por nombre o ubicación.
- Mostrar reseñas reales de usuarios.
- Guardar favoritos.
- Gestionar reservas.

---

Presentado por: Maria Paula Valbuena
Tami Schnaiderman
Lucia Testa
