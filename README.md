# Mi primera página web · 5.º año

Galería de proyectos personales de los alumnos. Es una página estática: no necesita servidor ni base de datos.

## Archivos

- `index.html`: estructura de la página.
- `css/styles.css`: estilos (adaptable a celular y computadora).
- `js/proyectos.js`: **la lista de proyectos. Es el único archivo que hay que editar.**
- `js/app.js`: arma las tarjetas a partir de la lista. No hace falta tocarlo.
- `favicon.svg` y `.nojekyll`: ícono de la pestaña y ajuste para GitHub Pages.

## Agregar un proyecto

1. Abrí `js/proyectos.js`.
2. Copiá un bloque `{ ... }` completo y pegalo a continuación, separado por coma.
3. Completá `nombre`, `titulo`, `descripcion`, `categoria`, `url` (con `https://`), `cover` y `simbolo`.
4. Guardá y subí el cambio a GitHub.

Si `url` queda vacío (`""`), la tarjeta muestra "Próximamente". Con `OCULTAR_PENDIENTES = true` esas tarjetas no se muestran hasta tener enlace. Desde 8 proyectos aparece solo un filtro por categoría.

## Publicar en GitHub Pages

1. Subí **el contenido** de esta carpeta a la raíz del repositorio (que `index.html` quede en la raíz, no dentro de otra carpeta).
2. En *Settings → Pages* elegí *Deploy from a branch*, rama `main` y carpeta `/ (root)`.
3. Esperá a que termine el despliegue; el enlace aparece en esa misma pantalla.

Recomendación: crear una Organización de GitHub para el curso y que cada alumno tenga su repositorio ahí. Los sitios quedan en `tu-org.github.io/repo-del-alumno/` y vos conservás el control si alguien cambia o borra su cuenta.
