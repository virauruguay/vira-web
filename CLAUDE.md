# VIRA — contexto del proyecto

Este archivo explica qué es VIRA, cómo es la marca y cómo está armada esta web, para que cualquier persona o asistente (por ejemplo, Claude Code) pueda trabajar en el repositorio sin preguntar lo básico.

> **Este repositorio es público.** Cualquiera puede leer este archivo en GitHub, aunque la web no lo publica (ver `_config.yml`). No agregar acá teléfonos, direcciones, datos de clientes, precios internos, contraseñas ni nada privado.

---

## 1. La empresa

**VIRA** es una agencia de Uruguay que hace **marca, diseño para redes, cartelería y sitios web**, en un mismo equipo. **No ofrece anuncios pagos** (desde diciembre de 2026).

- **Equipo:** dos socios. El cliente habla siempre directo con ellos. Sus nombres no se publican en ningún archivo de este repositorio ni en la web.
- **Propósito:** ayudar a negocios chicos (de preferencia con productos propios) a lograr mejores resultados, progresar y verse más profesionales y creativos.
- **Promesa:** crecer más rápido y verse como los grandes, a la escala de cada negocio.
- **Lema:** *Publicidad con otra vuelta.*
- **Etapa:** recién empezando. Todavía no hay casos publicados.

### Posicionamiento
VIRA se ubica entre dos opciones que el cliente siente como malas:
- **El freelancer:** es barato, pero no tiene proceso ni continuidad.
- **La agencia grande:** tiene proceso, pero no te atiende ni te cobra a tu escala.
- **VIRA:** calidad de agencia, con velocidad y trato de socio.

### Servicios
1. **Marca:** logo, colores y tipografía, piezas para redes, cartelería.
2. **Redes, carteles y folletos:** plan de contenido y diseño. Publicar, imprimir y pautar queda por cuenta del cliente.
3. **Sitios web:** diseño a medida, pensados para el celular, con contacto directo y la misma marca que las redes.

### Para quién
**Cualquier tipo de negocio. Todo negocio sirve.** Ejemplos: comercios, tiendas online, cafés y restaurantes, profesionales, salud y bienestar, oficios y talleres, emprendimientos, locales por abrir.

VIRA no se limita a gastronomía.

### Cómo trabajamos (3 pasos)
1. **Charlamos:** cuestionario corto sobre el negocio, su gente y adónde quiere llegar.
2. **Armamos tu marca y tu sitio:** partimos de referencias reales, mostramos opciones con opinión honesta y decide el cliente.
3. **Diseñamos tus redes y tu cartelería:** piezas que se ven como la marca, listas para publicar o imprimir.

### Regla de oro
**No se inventan casos, clientes, testimonios, números ni resultados.** Si no hay dato real, no hay número. Esto vale para la web, las redes y cualquier pieza.

---

## 2. La marca

### Personalidad
Directa, carismática, sincera, real, creativa y original. Un "socio joven": moderna, bold, con actitud.

### Voz
- Español rioplatense, con voseo ("contanos", "elegís", "querés").
- Frases cortas, de frente, sin humo.
- En redes: cercana y profesional.
- **Evitar:** jerga de agencia ("soluciones integrales", "llevamos tu marca al siguiente nivel"), promesas que no se pueden cumplir ("resultados garantizados"), lo infantil, el folklore local y los clichés.

### Logo
- Símbolo: una **V fluida que se enrosca**, más la palabra **"vira"** en minúsculas redondeadas.
- **El logo no se modifica**: no se redibuja, no se estira, no se le agregan efectos. Se usa en una sola tinta de la paleta.
- El sistema visual se construye alrededor del logo, sin tocarlo.
- Los estilos (halftone, wireframe, etc.) se aplican al **símbolo** como recurso gráfico, nunca reemplazan al logo.

### Paleta
| Nombre | Hex | Uso |
|---|---|---|
| Azul | `#2E43E0` | Color principal de la marca |
| Mandarina | `#FF7A3D` | Acento: botones, detalles, un golpe de color |
| Negro | `#0B0B0F` | Fondos oscuros y texto |
| Niebla | `#EEF0FA` | Fondos claros |
| Blanco | `#FFFFFF` | Texto sobre azul y negro |
| Azul oscuro | `#2536C2` | Apoyo (sombras, manchas) |
| Azul claro | `#6F82FF` | Apoyo (manchas líquidas de fondo) |

**Contraste (verificado):**
- Blanco sobre azul: 7,0:1. Sirve para texto.
- Negro sobre mandarina: 7,6:1. Sirve para texto.
- Negro sobre niebla: 17,3:1. Sirve para texto.
- **Mandarina sobre azul: 2,7:1. No usar para texto**, solo formas.
- **Blanco sobre mandarina: 2,6:1. No usar.**

### Tipografía
- **Figtree** (Google Fonts) para todo: titulares en 800, cuerpo en 400/500.
- **JetBrains Mono** solo para etiquetas chicas y datos.

### Referencias visuales
Supreme, Corteiz, Stüssy, Instagram, Alpinestars, Fox Racing, McLaren (2000), FedEx, Apple.

### Banco de estilos explorados
Se exploraron 11 estilos alrededor del logo. Rol de cada uno en el sistema:
- **Drop** (colores planos, titulares itálicos pesados, sombras duras, stickers y cinta): base para piezas de redes.
- **Glass / liquid morph** (vidrio esmerilado y manchas de color que se funden): estilo de la web actual.
- **Halftone** (puntos en dos tintas): fondos, fotos de clientes, stickers.
- **Kinetic** (texto en movimiento): historias y reels.
- **Wireframe 3D** (el símbolo en capas): web y video.
- **Partículas / ASCII:** texturas para web.
- **Holográfico:** edición especial (stickers, tarjetas). Una sola pieza por diseño.
- **Relieve** (emboss, foil, barniz): piezas físicas.
- **Pixel art:** la "moneda" de VIRA como mascota (stickers, avatares).
- **Tribu y Livery:** detalles puntuales.

---

## 3. La web

### Datos
- **URL:** https://vira.com.uy
- **Hosting:** GitHub Pages, desde este repositorio (`virauruguay/vira-web`), rama `main`, carpeta raíz.
- **Dominio:** `vira.com.uy`, registrado en nic.com.uy. DNS con registros A (`@` y `www`) hacia las IPs de GitHub Pages: 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153.
- **Publicar un cambio:** se trabaja en una rama aparte y se abre un pedido de cambios (*pull request*). Se publica cuando el pedido se junta en `main`: en 1 o 2 minutos se actualiza (ver la pestaña Actions: "pages build and deployment"). GitHub no deja subir directo a `main`.

### Archivos
| Archivo | Qué es |
|---|---|
| `index.html` | La portada. Desde el 16/12/2026 es la "web remix": ciudad 3D de noche (three.js guardado en `lib/`, sin depender de otro servidor), el ticket del juego «Dale una vuelta», «Qué hacemos» (la panadería que se despierta al deslizar, en 4 pasos), la entrada al portfolio, el formulario guiado «Hablemos» y el pie con las hojas legales (Términos, Privacidad, Bases y Créditos). |
| `portfolio.html` | La ciudad VIRA en 3D: cada edificio es un proyecto. Si el 3D falla, muestra una versión quieta (`.quieta`): al sumar un proyecto a `CLIENTES`, sumarlo también ahí. |
| `vuelta.html` | El juego «Dale una vuelta» en página propia. |
| `hablemos.js` | El formulario guiado que arma el mensaje de WhatsApp. El paso de presupuesto está apagado (`PRESUPUESTO = false`) hasta definir los rangos. |
| `contacto.js` | El número de WhatsApp (`window.VIRA.numero`), confirmado por los dos socios. |
| `intro.mp4` | La pantalla de carga: el logo de vidrio, una vez por visita. |
| `modelos/` | Autos, camión, taxi y personas en 3D. Licencias y autores en la hoja de Créditos. |
| `og.png` | Imagen de 1200×630 que aparece al compartir el link. |
| `404.html` | Página para direcciones que no existen. |
| `robots.txt` y `sitemap.xml` | Indicaciones para buscadores. |
| `lib/three-0.165.0/` | La biblioteca 3D (three.js, licencia MIT) que usan `index.html`, `portfolio.html` y `vuelta.html`. |
| `logo-blanco.svg` | El logo de la barra de arriba: es una imagen común y no depende del 3D. |
| `anuncios/` | Solo lleva a la portada: VIRA ya no ofrece anuncios pagos. |
| `marca/`, `paginas-web/` | Una página por servicio, para aparecer en Google buscando cada servicio. Usan `servicio.css`. Si se agrega otra, sumarla a `sitemap.xml`. |
| `_config.yml` | Le dice a GitHub Pages qué archivos **no** publicar (este `CLAUDE.md`, `LEEME.txt`). Las carpetas que empiezan con punto, como `.claude/`, tampoco se publican. Si se agrega un archivo interno, sumarlo a `exclude`. |
| `CNAME` | Lo crea GitHub con el dominio. No borrarlo. |
| `CLAUDE.md` | Este archivo. |

### Cómo está armada la web remix
- Los archivos que se suben no llevan comentarios internos: la versión de trabajo, comentada, vive en el artefacto «VIRA remix, web» de Claude. Cambiar ahí y volver a generar los archivos limpios.
- La ciudad se pausa cuando no se ve y en el celular baja la calidad (30 cuadros por segundo, menos lluvia y reflejos).
- Si el navegador no tiene WebGL, la portada muestra una versión quieta en vez de trabarse.
- Respeta `prefers-reduced-motion`: sin animaciones de botones, apariciones ni pantalla de carga.

### Propuestas de portada (elegida la A, sin publicar)
El 25/12/2026 se eligió la A; falta la autorización para publicarla. No se publican: están en `exclude` de `_config.yml` y la portada actual no cambió.
- `propuesta-a/`: la web de siempre, con el cartel azul de entrada y la panadería rediseñada. **La portada ya no arma la ciudad en 3D en el celular del visitante:** muestra un video de 12 s en bucle de esa misma ciudad (`video/`), con la lluvia dibujada en vivo encima (`lluvia.js`). El juego y three.js se bajan recién cuando alguien se acerca al ticket.
  - `propuesta-a/filmar/`: la ciudad 3D original y el programa que la filma. La web no usa esta carpeta. Para cambiar algo de la ciudad: editar `filmar/ciudad.js` y correr `bash filmar.sh`, que rehace los videos y las fotos. Al publicar la propuesta, sumarla al `exclude` de `_config.yml`.
- `propuesta-b/`: portada nueva sin 3D. El símbolo de puntos se hace girar y el visitante escribe el nombre de su negocio para verlo en carteles, afiches y una web.
- Para publicar una, pasarla a la raíz, cambiar las rutas `../`, sacar las dos del `exclude` y borrar la que no se use.

### Contacto en la web
Se configura en la constante `CONTACTO`, al principio del `<script>` principal de `index.html`:

```js
const CONTACTO = { whatsapp: '598XXXXXXXX', email: 'vira.uruguay@gmail.com', instagram: 'vira.uruguay' };
```

- `whatsapp`: solo números, con código de país y sin el 0 inicial del celular, por ejemplo `598XXXXXXXX`. **Cargado: es el contacto principal.** En la lista de contacto se muestra solo como "WhatsApp", sin el número escrito; el número está en los datos para buscadores (`telephone`).
- El formulario usa WhatsApp si existe; si no, el mail; si no, Instagram.
- Los íconos de contacto (mail, Instagram, WhatsApp) aparecen solos según lo que esté cargado.

### Reglas para editar la web
1. Antes de cambiar algo, **buscar la parte puntual** en `index.html` en vez de leer el archivo entero: pesa unos 670 KB por los logos embebidos.
2. Mantener todo en español rioplatense y en la voz de la marca.
3. No inventar datos (ver la regla de oro).
4. Respetar la paleta, los contrastes y las zonas de toque de 44 px.
5. Probar en celular (unos 390 px de ancho) y en escritorio.
6. No borrar las etiquetas `meta` de compartir, el enlace canónico, ni `CNAME`.
7. Mensajes de commit claros, en español.

---

## Cómo trabajamos de a dos

Los dos socios trabajan cada uno con su propio Claude sobre `vira-web` (este repositorio) y `vira` (el proyecto de marca, privado). Estas reglas valen en los dos repositorios.

- **Antes de empezar cualquier tarea:** `git pull` en `vira` y en `vira-web`. Puede que el otro socio haya subido algo.
- **Al terminar:** commit y push con un mensaje claro en español. Nunca dejar trabajo sin subir.
- **Conflictos de Git:** Claude no elige. Muestra las dos versiones y decide la persona.
- **vira-web:** los cambios van siempre en una rama aparte, con un pedido de cambios (*pull request*) para que el otro socio lo vea. Se publica cuando el pedido se junta en `main`. GitHub no deja subir directo a `main`, pero no exige aprobación (decisión del 16/11/2026). Nunca borrar `CNAME`. Nunca subir teléfonos, direcciones, datos de clientes, precios internos ni contraseñas: el repositorio es público.
- **Metricool e Instagram:** no programar ni publicar nada sin mostrar antes qué sale, cuándo y con qué texto. Antes de programar, revisar lo que ya está programado para no duplicar ni pisar lo del otro.
- **Todo se publica por Metricool**, no directo en Instagram.
- **Nada de datos, resultados ni testimonios inventados.** Si falta un dato, va un marcador como `[RESULTADO REAL DEL CLIENTE]`.
- **Las decisiones importantes se escriben en el repositorio** (`CLAUDE.md`, `BRAND.md` o `DESIGN.md` de `vira`), no solo en el chat: cada socio no ve las conversaciones del otro.

---

## 4. Canales

- **Web:** https://vira.com.uy
- **Instagram:** [@vira.uruguay](https://instagram.com/vira.uruguay)
- **Mail:** vira.uruguay@gmail.com
- **WhatsApp Business:** número propio de VIRA, cargado en la web como contacto principal.

---

## 5. Pendientes

- [x] Cargar el número de WhatsApp en `CONTACTO`.
- [ ] Fotos reales de los socios para la sección Nosotros (hoy muestra iniciales).
- [ ] Decidir si se mantiene la frase "No es para…" en la sección Para quién.
- [ ] Sección de preguntas frecuentes (precios, tiempos, qué incluye cada servicio), cuando estén definidos.
- [ ] Archivo oficial del logo en vector.
- [ ] Configurar Meta Business Suite para el WhatsApp de VIRA.
- [ ] Opcional: dividir `index.html` en archivos más chicos (estilos, scripts, logos) para que mantenerlo sea más liviano.
- [ ] Sumar el primer caso real cuando exista, con fotos y números reales.

---

## 6. Cómo trabajar en diseño y marca para VIRA

- Antes de diseñar: hacer un cuestionario o brief.
- Partir de las referencias reales de la marca.
- Generar con herramientas reales; no conformarse con formas simples dibujadas.
- Mostrar varias opciones, con una opinión honesta de cada una, y dejar que decidan los socios.
- Después de elegir: desarrollar el sistema completo y el manual.
- Nada de estética genérica ni plantillas: criterio y resultado de diseñador real.
