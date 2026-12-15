# Portfolio de Elizbeth Alfonzo — Guía rápida

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Estructura de la página. No hace falta tocarlo. |
| `content/content.json` | **Todo el contenido**: textos ES/EN, casos, experiencia, certificaciones. |
| `assets/css/styles.css` | Diseño (colores, tipografías, espaciados). |
| `assets/js/app.js` | Arma la página a partir de `content.json` (carrusel, idioma, luz, fichas). |
| `assets/img/` | Foto de perfil e imágenes. Las que subas desde el panel van a `assets/img/uploads/`. |
| `admin/` | Panel de edición (Decap CMS): `tusitio.com/admin`. |

## 1. Publicar en Netlify (una sola vez)

1. Crea una cuenta en **github.com** y un repositorio nuevo (por ejemplo `portfolio`). Usa *Add file → Upload files* y arrastra **el contenido** de esta carpeta. La rama debe llamarse `main`.
2. Entra a **netlify.com** con tu cuenta de GitHub → *Add new project → Import an existing project* → elige el repositorio.
   - Build command: **vacío**
   - Publish directory: **`.`** (la raíz)
3. Deploy. Vas a tener una dirección tipo `elizbeth.netlify.app`. Puedes cambiar el nombre en *Project configuration*.

## 2. Activar el panel de edición

1. En Netlify, dentro del proyecto: **Identity → Enable Identity**.
2. En la configuración de Identity:
   - *Registration*: **Invite only**, para que nadie más pueda registrarse.
   - *Services → Git Gateway*: **Enable**.
3. *Identity → Invite users*: invita a tu propio correo.
4. Abre el email de invitación, crea tu contraseña y te va a llevar a `/admin`.

## 3. Editar contenido

1. Entra a `tusitio/admin` → **Contenido del sitio → Página principal**.
2. Cada sección tiene campos en **Español** y **English**.
3. **Casos de éxito**: puedes agregar, borrar o reordenar casos arrastrándolos. Para la portada, sube una imagen (ideal 1200×1500 px, en `.webp` o `.jpg`). Si no hay imagen, se usa el color elegido.
4. **¿Proyecto destacado?**: el primer caso marcado aparece en el bloque grande debajo del carrusel.
5. Pulsa **Publish**. Netlify actualiza el sitio en 1–2 minutos.

> En el plan gratuito de Netlify, cada publicación consume créditos (unas 20 por mes alcanzan). Conviene juntar varios cambios y publicar una sola vez.

## 4. Dominio propio (cuando quieras)

- **.com.ar**: se registra en **nic.ar**, con CUIT/CUIL y Clave Fiscal. Luego, en Netlify: *Domain management → Add a domain* y sigue los pasos de DNS que te indique.
- **.com**: se puede comprar dentro de Netlify mismo o en cualquier registrador.
- Netlify activa el **HTTPS** automáticamente.

## 5. Mejoras opcionales a futuro

- Métricas de resultados en Clafil y Cirugía JF (tráfico, ventas, consultas).
- GSK: modelo de visor y motor usado (Unity/Unreal).
- Testimonios reales de clientes o líderes, con nombre y cargo.
