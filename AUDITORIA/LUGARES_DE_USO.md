# Lugares de uso de las piezas principales

> **Para qué sirve (DECISIÓN del PO, 2026-10-24).** Una mejora pedida pensando en un lugar debe llegar a **todos** los
> lugares donde se usa esa pieza. Antes de cerrar un desarrollo, la ficha (`DESARROLLO_PARALELO.md`) anota los lugares de
> uso afectados y se revisa cada uno; si un lugar debe quedar distinto, se dice por qué. Ver regla 11 de `CLAUDE.md` §4.
>
> **Mantenimiento:** cuando una pieza gana o pierde un lugar de uso, se actualiza esta tabla en el mismo commit.
> Las piezas `comun/*.js` se pueden volver a listar con: `grep -rl "comun/<pieza>.js" --include=*.html .`

## Entrenador (`REPERTORIO/index.html`, un solo archivo para todos sus usos)

| Lugar | Cómo se abre | Particularidad |
|---|---|---|
| Biblioteca, canción suelta | ficha de la canción (`?cancion=`) | lo pintado/escondido se guarda solo en ese equipo |
| Escribir la letra (único editor, OG) | Biblioteca: "+ Agregar recurso → Letra", ✏️ de la letra y ＋ Agregar letra (`editarLetra`, `abrirEntrenador(id, true)`) | con letra, abre lista para escribir; sin letra, el buscador o pegarla |
| Entrenador (pestaña) | Workspace 🎵 (`?vista=sesiones`) → repertorio del curso (`?practicar=`) | lo pintado/escondido se guarda en la sesión (deuda CS) |
| Canción de una actividad del Plan | pestaña del Workspace (`?practicar=&cancion=` o `?cancion=`) | igual que arriba según tenga sesión |
| Entrenador mínimo del Plan | `?mini=1` sobre Presentación + Vista previa | sin cancionero; en clase abre la Pizarra (`&pizarra=1`) |
| Clase de reemplazo (colega) | `REEMPLAZO/` → `?mini=1&reemplazo=1&cancion=` a pantalla completa | solo escuchar y mirar: sin Ficha, loops, karaoke, Sync, Editar ni editar versos (KF) |
| Copia en la Pizarra | `?espejo=1`, capa encima de la Pizarra | solo obedece al profe, en silencio, sin barra |
| Pizarra, tecla T | `?practicar=|cancion=…&proyeccion=1` | barra oculta al abrir; **por eliminar** (Notion, PO 2026-10-24) |
| 🎶 Armonía dentro del Entrenador | `ARMONIA/?ver=1` en un iframe sin mouse (deuda NW) | vista Partitura, solo mirar; en la copia de la Pizarra, cifrado latino. Un cambio en `pintar()` de la hoja se revisa también en `pintarVer()` |
| 🎵 Rítmica de una melodía dentro del Canto con palmas (OQ) | `golpesMelodia()` en `CANTO/canto.js` | lee `notas`, `inicio` y `cifra` de la melodía del Editor y calcula sus segundos igual que `segDeTick` de `MELODIA/`: si cambia uno, cambiar el otro |
| 👏 Canto con palmas dentro del Entrenador | `CANTO/?ver=1` en un iframe (deuda OM) | su propio reproductor (el del Entrenador se esconde y sus teclas pasan al suyo); en la copia de la Pizarra, `&seguir=1` sin sonido; en el celular aún no se ve. Se edita en su pestaña: `CANTO/?asset=` |
| Metalófono dentro del Entrenador | `#metal-overlay` (iframe del Metalófono) | ver Metalófono |
| Estudiantes: canción compartida | `CANTAR/index.html` (enlace corto `l/?a=&n=`, deuda EQ) | **otro archivo, copia del estilo** del Entrenador del celular (clases `ent-*`): un cambio de estilo de la letra o del reproductor se repite allá |

## 🙋 Pedir canción (`comun/pedidos-cancion.js`)

| Lugar | Cómo se abre | Particularidad |
|---|---|---|
| Plan, barra de arriba | 🙋 (`PedidosCancion.abrir`, deuda NY) | el curso de la clase, fijo |
| Biblioteca, junto a ＋ Canción | 🙋 Pedir (`PedidosCancion.abrir`) | se elige el curso; parte en el filtrado o sin curso |
| Grupos de trabajo del Plan y página de reemplazo | 🙋 del grupo (`PedidosCancion.ventana`) | solo canción y artista; al cargarla se suma al grupo |
| ⌨ Anotar (/rep) y grupos del Libro | `PedidosCancion.crear` | lista sin curso |
| Sesión del Entrenador | 🙋 Pedir canción | **otra ventana**, propia de `REPERTORIO/` (sigue el tema del Entrenador) |

## Lector de tablaturas (`tabs/index.html`, archivo único)

| Lugar | Cómo se abre |
|---|---|
| Workspace 🎸 Tablaturas | `?admin=1` (panel de administración) |
| Biblioteca | tablatura (`?storage=&nombre=`), una sección (`&seccion=`), crear cifrado (`?cifrado=1&cancion=`) |
| Entrenador | tablatura elegida → pestaña del Workspace (`ws-abrir`) o ventana nueva |
| Alumno / lecciones (congeladas) | asignaciones `alumno_tabs` y lecciones |
| Celular del estudiante | `?p=` en un celular → versión móvil horizontal (`html.movil`, deuda DP) |
| Enlace corto de una tablatura | `t/?a=<id>[&s=<sección>]` → `?a=` en modo público (solo publicadas; deuda DP) |

## Metalófono (`METALÓFONO APP/METAL21 (ALPHA).HTML`)

| Lugar | Modo |
|---|---|
| Workspace, Biblioteca, Plan (`?midi=&nombre=`) | profesor |
| Dentro del Entrenador (`#metal-overlay`) | profesor |
| Link / QR del alumno (`m/?a=&n=`) | alumno (sin Supabase) |
| Vista previa de la pestaña 🎵 del Editor de arreglos (`?modo=alumno&vista=arreglo`) | alumno + arreglo con grabación (HJ) |
| Link / QR del arreglo de metalófono (`m/?r=&n=`) | alumno + arreglo con grabación (HJ) |
| 🎭 Ensayo (`?modo=alumno&vista=arreglo&seguir=1`) | sin barra ni sonido, sigue el reloj del Ensayo (HO) |

## Editor de Melodías (`MELODIA/index.html`, deuda DK)

| Lugar | Cómo se abre |
|---|---|
| Workspace, menú + | ♬ Editor de Melodías: lista de canciones (✏️ / ＋ Nueva melodía) · 🎹 Piano: lista de melodías |
| Biblioteca, ficha de la canción | "+ Agregar asset" → ♬ Melodía (`?cancion=`) y ✏️ en cada melodía (`?asset=`): pestaña cerrable del Workspace (`ws-abrir`, guarda al cerrar) o ventana nueva |
| Piano del estudiante (`PIANO/`, deuda DL) | 🎹 en la ficha (pestaña del Workspace) y enlace `p/?a=&n=` (🔗 Compartir, solo publicadas); lee `melodia/<id>.json`, sin base de datos |
| Entrenador, Plan, celular | aún no abren "Melodía" (el Entrenador la esconde de su desplegable); su MIDI sí se abre en el Metalófono desde la ficha |
| Editor de Arreglos (`ARREGLO/`, deuda ES) | "Copiar" trae una copia de la melodía (de `melodia/<id>.json`) al arreglo; no queda vinculada |

## 🎼 Editor de arreglos (antes "Editor musical"; `EDITOR/index.html`, deuda FY)

| Lugar | Cómo se abre |
|---|---|
| Biblioteca, ficha de la canción | ＋ y ✏️ de Melodía y de Arreglo, "+ Arreglo de piano": `abrirEditorMusical(cancion, tab, asset)` → una pestaña `editor:<canción>` del Workspace (si ya está, `ws-ir` cambia de pestaña o recurso) |
| Workspace, menú + | 🎼 Editor de arreglos (entrada `melodias`): lista de canciones · también 🎼 Crear un arreglo del 🎹 Piano (`TECLADO/`, FZ) |
| 📋 Ficha de la canción (OI) | ⏱ Tempo y ✏️ de la Ficha en la Biblioteca · 📋 del Entrenador (también en el mínimo del Plan) · botones Tempo del Arreglo → pestaña `ficha` del editor de esa canción |
| Adentro | 📋 Ficha = `TEMPO/` (primera) · ♬ Melodía = `MELODIA/` · 🎹 Arreglo de piano = `ARREGLO/` (cada uno tal cual; sus avisos pasan al Workspace) |

## Arreglo de piano (`ARREGLO/index.html` + `PIANO/?r=`, deuda ES)

| Lugar | Cómo se abre |
|---|---|
| Biblioteca, ficha de la canción (grupo 🎹 Piano) | "+ Arreglo de piano" y "+ Agregar asset" → 🎹 Arreglo (`?cancion=`), ✏️ en cada arreglo y en cada uno de sus instrumentos (`?asset=&inst=`, NE): pestaña cerrable del Workspace (guarda al cerrar) o ventana nueva · cada instrumento del arreglo: 👁 como lo ve el estudiante · ✈ (solo publicados) con 📅 Disponible hasta |
| Editor de Arreglos, vista previa | el Piano dentro del editor (`PIANO/?vista=editor`, datos por mensaje) |
| Piano del estudiante | enlace `p/?r=&n=`; lee `arreglo/<id>.json` (sin base de datos), con la grabación por `grabacion-tono.js` |
| Entrenador, Plan, celular | aún no abren arreglos (el Entrenador los esconde de su desplegable) |

## Piezas compartidas (`comun/`)

| Pieza | Dónde se usa |
|---|---|
| `editor-bloques.js` | 🌱 Evaluación docente (Reflexiones, con ❝ Citar, deuda NZ) · Cursos (curso, ☀ Hoy y 📚 Estudios; tipo Cita y `insertar`, deuda EB) · Plan: Actividades, ✍🏼 Bitácora, bitácora por actividad, Historial · celular Cursos (`tactil`) · Cuaderno · Pizarra (solo lectura) |
| `pendientes.js` | Dashboard (☀ Hoy y Todos) · Plan (pestaña Pendientes) · ✍🏼 Bitácora (Pendientes → fecha) · Cursos (columna ☑ Pendientes, curso y Hoy) · celular inicio · ⌨ Anotar rápido del Workspace (GQ) |
| `anotar.js` (GQ) | Workspace PC: Ctrl + Shift + Ñ en cualquier pestaña (también las que van dentro de otra). Usa `pendientes.js` y `apoderados.js` |
| `apoderados.js` | Dashboard (👪 y citas de hoy) · Plan (👪) · celular sin clase (👪 y citas de hoy) (en Cursos se quitó, DR) · ⌨ Anotar rápido del Workspace (`/apod`, GQ) |
| `asistencia.js` | Plan (Pasar lista) · Libro · Pizarra (espejo) · celular Evaluar · Workspace |
| `libro-proyeccion.js` | Libro (📽️ Proyectar) · Pizarra · Workspace |
| `cuaderno.js` | Plan (📔) · Cursos (📔 Cuaderno) · Pizarra (espejo) |
| `compartir.js` | Biblioteca: ficha de la canción, ✈ de la melodía de metalófono, del piano, del arreglo de piano (con `plazo`, ES) y de cada tablatura y sección publicada (deudas DQ y DP) · `variante` (GK): ✂ Versión de la canción en el ✈ de la Letra (Cantar) |
| `ficha.js` (JS) | La Ficha se llena sola: al guardar, lo que le falte (tonalidad, cifra) lo toma del editor, sin pisar nada. Incluida en Editor de Melodías · Editor de arreglos · Cajón (profe). Todo editor nuevo que defina tonalidad o cifra de una canción debe llamar `Ficha.completar` al guardar |
| `iconos.js` (JQ) | Íconos propios: metalófono, cajón y bandera de Chile (`comun/iconos/*.svg`, JQ/JR; `Iconos.chile` para las vacaciones de septiembre, LD). Incluida en Workspace PC · Plan · Biblioteca/Entrenador · Editor de arreglos · Cajón · Ritmos · ⚙️ Configuración. Toda pantalla nueva que muestre el metalófono o el cajón debe incluirla y usar `Iconos.metal` / `Iconos.cajon` (en texto plano, `Iconos.texto()`) |
| `registro.js` (JM) | Registro del sonido y de la página en el equipo (2 h). Incluida en Workspace PC · Plan (Portal) · Biblioteca/Entrenador (todas sus versiones). ⌨ Anotar adjunta los últimos 10 min a un /bug o /mejora (🧾, plegado en Mejoras del PC; oculto en el celular) |
| `un-sonido.js` | Workspace PC: una sola pestaña suena y la que suena va en verde (FK). Incluida en Biblioteca/Entrenador (y su Plan mínimo) · Metalófono (pestaña y dentro del Entrenador) · Lector y Afinador · Ritmos (Metrónomo) · Cajón · Piano · Arreglo · Editor de Melodías · Ficha de la canción · Dashboard/Plan · Cursos. Toda app nueva que suene debe incluirla y registrar su stop y su estado con `UnSonido.alDetener(stop, estaSonando)` (fuera del Workspace no hace nada) |
| `grabacion-tono.js` | Mapa de tempo (`TEMPO/`, tocar más lento y marcar pulsos; EU) · Piano del estudiante con arreglo (grabación en el tono del arreglo, más lenta sin cambiar el tono; ES); 🎤/🎶 sin corte, ET); los saltos de una ✂ Adaptación (GK): Ficha y Piano del estudiante con un arreglo que sigue una adaptación |
| `tempo-mapa.js` (EU, EV, EW, EX) | Mapa de tempo = ficha oficial de la canción (segundo ↔ pulso ↔ compás, secciones por compás y por segundo —🧩 Estructura sin tempo, EW—, secciones ligadas a estrofas de la letra —EX: Ficha y Entrenador en todos sus lugares—, tonalidad, cifra n/d, tempo de referencia): app `TEMPO/` · Editor de Arreglos (resumen y vista previa) · Piano con arreglo (calce con la grabación, PC y celular) · Biblioteca (ficha de la canción: resumen de lo oficial) · Editor de Melodías (parte con lo oficial y avisa "≠ canción") · Editor de Arreglos (ídem, también el tono original de la grabación) · Cajón (ritmo nuevo de una canción: cifra y tempo; aviso en el compás; la versión estudiante no la carga) · Metrónomo de Ritmos (🎵 Canción: cifra y tempo como meta) · Lector (sincronización ⏱ Mapa de la canción, también el link de estudiantes). Siguen: Lector, loops del Entrenador, Cajón y Metrónomo con la grabación, Editor de Melodías |
| `dos-grabaciones.js` (ET, GA) | Melodía ↔ Karaoke exacto en un solo reproductor, más la 2ª voz como capa encima (GA): Entrenador en todas sus versiones (también es su motor de Pitch y velocidad; la copia de la Pizarra no suena) · Cantar. El Piano con arreglo hace lo mismo con `grabacion-tono.js` · ✂ saltos de una adaptación (GK etapa 2): Entrenador y Cantar · 🎤 Voz, mezcla Melodía / Karaoke (HA): Entrenador en todas sus versiones y Cantar |
| `saltos-barra.js` (MQ) | ✂ Barra de avance sin lo omitido por una adaptación: Entrenador en todas sus versiones · Cantar · Lector con guitarra / ukelele / bajo de un arreglo |
| `separador-voz.js` + `separador-voz-worker.js` (GZ) | 🎶 Crear karaoke: saca la voz de la Melodía en el computador (modelo UVR, varios Workers) y entrega un MP3 de 128 kbps: la ficha de la canción de la Biblioteca y la barra del Entrenador (solo PC) |
| `redactar-oa.js` | Libro: ✨ Redactar OA en Nueva evaluación y en la cabecera (solo cursos; DS) · llamada a Gemini compartida |
| `citar.js` | ❝ Citar de 📚 Estudios: Cursos del PC y Bitácora del celular (deuda EC) |
| `rubrica-ia.js` | Libro: ✨ Proponer con IA en el editor de instrumentos y en Plantillas (solo cursos; DT) |
| `cuenta.js` | Workspace PC · Configuración · celular (inicio, Bitácoras, Evaluar, Libros, Recortar, Subir) · Memoria (NR, NT) |
| `privados.js` | 📁 Archivos del curso · fotos de la clase (Cursos PC y celular, Plan) · Cuaderno (Plan, Cursos, Pizarra) · audios de la bitácora · Extractos y versiones (Biblioteca y Entrenador) · guía QR del Lector (NT) |
| `archivos-curso.js` | Cursos (📁 Archivos) · Cursos del celular (📁, EJ) · guía QR de `compartir.js` · 📷 Subir del celular · Extractos y versiones de la Biblioteca (DQ, DU) |
| `fotos-clase.js` | Bitácora: Cursos PC (curso y ☀ Hoy) · Plan (✍🏼 y 🕘 Historial) · Cursos del celular (DU fase 4) |
| `diapo.js` / `diapo.css` (FD) | Pizarra (diapositiva y modo remoto) · Plan: Vista previa y vista de clase (miniaturas = la diapositiva real a tamaño de la Pizarra, achicada) |
| `recurrentes.js` / `fecha-pizarra.js` | Plan (🔔) · Pizarra |
| `clase-vivo.js` | Plan · Pizarra · Libro · Biblioteca/Entrenador · Workspace · Bitácora (MEMORIA) · celular (inicio, Cursos, Evaluar) |
| `tiempo-real.js` | Plan · Pizarra · Libro · Biblioteca/Entrenador · Cursos · celular (Cursos, Evaluar) |
| `puntero.js` | Entrenador del profe (completo y mínimo, mientras proyecta) → copia en la Pizarra · Plan: Vista previa y vista de clase → Pizarra · Pasar lista (Plan y Libro) → Pizarra · Cuaderno del Plan → Pizarra · Metalófono del Entrenador → copia en la Pizarra · Participación del Libro → Pizarra (Evaluaciones y Entregas: no, la lámina proyectada es distinta). Un solo botón 🔴, en la barra del Plan |
| `volumen.js` | Entrenador del profe (Biblioteca, sesión del curso, mínimo del Plan): canción, ritmos (`ritmo-render.js`) y Metalófono · celular: 🔊 VOLUMEN en el inicio con la clase en curso · copia de la Pizarra: siempre muda |
| `mensajes.js` | Dashboard: pestaña ✉️ · celular: inicio sin clase, pestaña ✉️. Se anotan con `/mensaje` en todo cuadro de `pendientes.js` (Dashboard, Plan, Bitácora, Cursos, celular) |
| `ritmo-acordes.js` (KA) | Editor de arreglos (🥁 Ritmo por secuencia, y el ritmo de la Armonía en `desplegar`) · hoja de 🎶 Armonía (ritmo de la parte y del compás). Un cambio en la ventana o el modelo se revisa en los dos |
| `calendario.js` (JZ) | Dashboard: las 3 semanas y la vista Mes (LD: un día de vacaciones se ve solo con su emoticón y "Vacaciones", sin cursos) · Plan: aviso "Sin clases" junto al título · bitácora (LI: Cursos PC y celular, 🕘 Historial): por qué no hubo clase. Los días sin clases los salta también `Pendientes.proximaClase` (todos sus lugares) y el traspaso del jueves en Supabase |
| `ensayos.js` (FJ) | Dashboard: pestaña 🎭 · celular: inicio sin clase, pestaña 🎭. Se anotan con `/ensayo` o `/prueba` en todo cuadro de `pendientes.js` y en el editor de bloques (Dashboard, Plan, Bitácora, Historial, Cursos, celular) |
| `nombre-asset.js` | Biblioteca/Entrenador · Lector · Plan · Planificaciones · Workspace |
| `contextos.js` · cursos del año (OK etapa 2) | Nombre e ícono desde la base (copia `profe-cursos`) en toda página que lo incluye. Solo los del año en curso (`ctxVigente` / `ctxEnAnio`): menú de Bitácoras PC y celular, Estudios (Citar), Libros PC y celular, Biblioteca (botones de curso, ficha de la canción, archivos, 🙋 Pedir), guía QR (`compartir.js`), ⌨ Anotar, 📷 Subir y ✂ Recortar del celular. Sigla de la escuela con dos escuelas: Dashboard y paso Semana. Sin tocar: Planificación del mes (1° a 8° fijos) |
| `contextos.js` · año del Libro por fecha (OK etapa 3) | `libroAnioDe` / `libroAnioActual`: Libros PC, Dashboard (abrir el Libro), `semestres.js` sin año (Libro, Libros del celular), `apoderados.js`, `archivos-curso.js`, `compartir.js`, Configuración; `ctxAnioVigente` (listas de cursos) con la misma regla: el año del calendario, cambia el 1 de enero (etapa 5). 🗂 Archivo de Configuración ofrece los anteriores. Planificación del mes usa el año de sus meses |
| `horario.js` (OK) | Horario por año. ⚙️ Configuración (paso 2. Semana, lo escribe) · Dashboard y Plan · `pendientes.js` (toda página que la use debe incluir antes `horario.js`: Plan, Bitácoras PC y celular, inicio del celular, Workspace) · Memoria · ADMIN. Un año sin semana no tiene clases; solo la propuesta de Configuración y `pendientes.js` heredan la del anterior (`heredar`), como el traspaso del jueves en la base (`supabase/horario_anio.sql`) |
| `anio-nuevo.js` (OK) | "Comienza 2027": Workspace PC (pantalla) · inicio del celular (aviso) |
| `semestres.js` (LB) | ⚙️ Configuración (Año escolar: escribir las fechas; LC) · Libro del PC (📊 Promedios, se pone al día al guardar en Configuración; lista de evaluaciones y Archivo por semestre, ficha del estudiante) · 📒 Libros del celular (📊 Promedios). Las vacaciones van al Calendario como un Feriado de todo el colegio |

## Libro de clases (`LIBRO/index.html`)

| Lugar | Cómo se abre |
|---|---|
| Libro directo | `?ctx=&sesion=` |
| 📒 Libros (pestaña fija) | iframe a la derecha de la lista de instancias (`LIBROS/`); el 📒 del Plan lleva aquí |
| Pizarra | lo que el Libro proyecta (`libro-proyeccion.js`) |
| Celular 📝 Evaluar | evaluaciones por toques (`MOVIL/evaluar.html`, mismas tablas) |
| Celular 📒 Libros | solo consulta: evaluaciones abiertas (📋 Lista / 🔍 De a uno) y 📊 Promedios (`MOVIL/libros.html`, deudas LA y LB) |

## Ritmos (`RITMOS/index.html`, deuda DM)

| Lugar | Cómo se abre |
|---|---|
| Workspace, menú + | 🥁 Ritmos: pestañas ⏱ Metrónomo · 🪘 Cajón (`CAJON-PERUANO/` adentro, sin cambios) |

## Cajón (`CAJON-PERUANO/index.html`, deudas CH y EF)

| Lugar | Cómo se abre |
|---|---|
| 🎭 Ensayo del arreglo | `?vista=arreglo&seguir=1`: sin barra ni sonido, sigue el reloj del Ensayo (HO) |
| 🥁 Ritmos, pestaña 🪘 Cajón | adentro de Ritmos; 🎛️ Programar → 📂 Abrir los ritmos guardados |
| Biblioteca, ficha de la canción | ＋ recurso → 🪘 Cajón (`?cancion=`) o ✏️ de un recurso Cajón (`?asset=`): pestaña cerrable del Workspace |
| Suelto | `CAJON-PERUANO/index.html` (con `?midi=` carga un MIDI) |
| Estudiantes (celular) | ✈ del recurso Cajón publicado → enlace corto `c/?a=&n=` → `?modo=alumno` (solo mirar y tocar) |
