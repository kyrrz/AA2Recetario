# 🍳 RecipeBox

Aplicación web de recetas de cocina desarrollada como SPA (Single Page Application) con React 19 y TypeScript. Permite explorar, buscar y guardar recetas, con autenticación JWT, gestión de roles y panel de administración.

---

## Propósito

RecipeBox actúa como cliente frontend que consume una API REST externa (`http://github.com/kyrrz/AA2RecetarioAPI`) (`http://localhost:3001`), gestionando el estado de sesión, favoritos y contenido de recetas de forma desacoplada del backend.

---

## Funcionalidades

### Navegación pública
- Página principal con listado de recetas en tarjetas visuales
- Búsqueda en tiempo real y filtrado por dificultad/categoría (Easy, Medium, Hard, Vegetarian, Vegan, Gluten-Free)
- Ordenación ascendente/descendente de resultados
- Vista de detalle de receta con ingredientes, pasos, tiempo, raciones y valoración
- Página 404 para rutas inexistentes

### Autenticación y sesión
- Registro e inicio de sesión con JWT persistido en `localStorage`
- Recuperación automática de sesión al recargar la página
- Detección de token caducado (HTTP 401) con aviso y logout automático
- Guardas de ruta: `RequireAuth` (requiere token) y `RequireRole` (requiere rol específico)

### Perfil de usuario
- Página `/me` con datos del usuario autenticado
- Auto-promoción a rol `admin` mediante código secreto

### Favoritos
- Marcado/desmarcado de recetas desde la home y el detalle
- Página `/favorites` exclusiva para usuarios autenticados
- Estado global sincronizado con la API, limpiado al cerrar sesión

### Panel de administración
- **Recetas** (`/admin/recipes`): listado con búsqueda, ordenación, creación, edición y eliminación
- **Usuarios** (`/admin/users`): listado, búsqueda, cambio de rol y edición de datos

### Tema claro / oscuro
- Alternancia desde el header, persistida en `localStorage`

---

## Estructura de rutas

| Ruta | Componente | Acceso |
|------|-----------|--------|
| `/` | HomePage | Pública |
| `/recipe/:id` | RecipeDetail | Pública |
| `/login` | Login | Pública |
| `/register` | Register | Pública |
| `/subscribe` | Subscribe | Pública |
| `/favorites` | Favorites | Autenticado |
| `/me` | Profile | Autenticado |
| `/admin` | AdminDashboard | Rol admin |
| `/admin/users` | AdminUsers | Rol admin |
| `/admin/users/edit/:id` | AdminUserEdit | Rol admin |
| `/admin/recipes` | AdminRecipes | Rol admin |
| `/admin/recipes/new` | AdminRecipeForm | Rol admin |
| `/admin/recipes/edit/:id` | AdminRecipeForm | Rol admin |
| `*` | NotFound | Pública |

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| React | 19.2 | Librería UI |
| TypeScript | 5.9 | Tipado estático |
| Vite | 7.x | Bundler y dev server |
| React Router DOM | v7 | Enrutado SPA |
| react-hook-form | 7.71 | Formularios y validación |
| Lucide React | 0.539 | Iconografía SVG |
| Vitest + Testing Library | 4.x | Tests unitarios |
| Cucumber + Playwright | 12.x / 1.59 | Tests BDD e2e |

---

## Decisiones técnicas

### Gestión de estado
Se usa **React Context API + `useReducer`** sin librerías externas. `AuthContext` centraliza el token y el usuario; `FavoritesContext` gestiona el conjunto de favoritos con acciones explícitas (`LOAD_FAVORITES`, `TOGGLE_FAVORITE`, `CLEAR_FAVORITES`). Los filtros de la home también usan `useReducer` local para separar lógica de presentación.

### Autenticación JWT
`fetchWithAuth` (en `authService.ts`) inyecta automáticamente `Authorization: Bearer <token>` en todas las peticiones autenticadas. Un evento global `session-expired` desacopla el manejo de tokens caducados de cada llamada individual.

### Testing
- **Unitario**: Vitest + Testing Library cubre componentes, servicios, contextos y páginas. Se usa un `test-utils.tsx` con wrapper de providers reutilizable.
- **BDD**: Ficheros `.feature` en Gherkin describen el comportamiento desde la perspectiva del usuario; los steps los automatizan con Playwright. Escenarios: favoritos, autenticación/perfil, navegación y gestión admin de recetas y usuarios.

---

## Scripts disponibles

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build de producción
npm run test       # Tests unitarios (Vitest)
npm run bdd        # Tests BDD (Cucumber + Playwright)
npm run testing    # Todos los tests
npm run lint       # ESLint
```
