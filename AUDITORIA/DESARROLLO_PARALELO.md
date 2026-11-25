# Desarrollo Paralelo — Registro de trazabilidad

> **Propósito.** Durante la suspensión temporal del recorrido lineal del Bosquejo
> Conceptual V1 (pausa tras **F6A**; ver `BOSQUEJO_V1_ESTADO_Y_CONTINUIDAD.md`), el
> Product Owner puede implementar funcionalidades que la **práctica profesional
> docente** demuestre necesarias ahora, aunque el Bosquejo las contemplara para una
> fase posterior. Este documento es la **bitácora que deja trazable cada uno de esos
> desarrollos**, para poder reintegrarlos correctamente cuando se retome F6B.

## Reglas del período paralelo

- Un desarrollo paralelo **puede adelantarse** respecto del orden del Bosquejo.
- Eso **NO significa** que el Bosquejo se reordene.
- Que una funcionalidad **exista implementada NO implica** automáticamente que su
  **diseño conceptual esté cerrado**.
- Las **decisiones** tomadas durante estos desarrollos deben quedar **identificables**
  para la futura reintegración.
- Este registro **no** es normativo y **no** modifica el Bosquejo ni `CLAUDE.md`.
- La arquitectura real debe mantenerse **limpia, actualizada y fiel al código**
  también durante este período (nada de duplicaciones o arquitectura provisional sin
  registrar).

## Ciclo de trabajo obligatorio (procedimiento operativo)

Cada desarrollo paralelo sigue **obligatoriamente** este ciclo, sin saltarse pasos.
Es la regla permanente del proyecto (ver también `CLAUDE.md`, §9).

**Por cada desarrollo paralelo:**

1. **Necesidad profesional** — se identifica la necesidad docente real que lo
   origina (queda en la ficha, campo "Necesidad profesional que lo origina").
2. **Ficha de trazabilidad** — se crea la entrada en este documento copiando la
   plantilla y completando los campos conocidos.
3. **Auditoría técnica** — Claude audita estado actual, dependencias e impacto en la
   arquitectura vigente **antes** de proponer/implementar.
4. **Decisión del Product Owner** — el PO aprueba o ajusta el alcance. Las
   decisiones de producto son del PO; Claude no las toma por su cuenta.
5. **Implementación** — Claude implementa **solo el alcance autorizado**.
6. **Prueba / validación** — se verifica el resultado (funcional/visual según
   corresponda).
7. **Documentación y cierre** — se actualiza la ficha (estado, decisiones,
   documentación/código afectado, pendientes, observaciones para la reintegración).
8. **Git checkpoint** — commit propio del desarrollo.

**Al finalizar el período paralelo (reintegración):**

9. **Reintegración/auditoría global** de todo lo desarrollado en el período.
10. **Revisión frente al Bosquejo V1** (lo definido vs. lo realmente construido).
11. **Decisiones definitivas** sobre el estado de cada funcionalidad dentro de V1.
12. **Reanudación del Bosquejo en F6B**.

**Reglas de checkpoint:** cada desarrollo cerrado tiene **su propio checkpoint Git**;
**no se mezclan** checkpoints de desarrollos paralelos distintos. La reintegración
global ocurre **antes** de retomar F6B.

**Recordatorios (ver "Reglas del período paralelo" arriba):** adelantar una
funcionalidad no cambia su posición en el Bosquejo; una implementación no cierra
automáticamente su diseño conceptual; nada de esto modifica automáticamente el
Bosquejo V1.

### Participación de ChatGPT en el ciclo

> **SUSPENDIDA desde 2026-10-04 (marcha blanca, DECISIÓN del PO).** Se trabaja solo
> Pato + Claude con Notion como canal; lo que hacía ChatGPT en el ciclo lo cubre Claude y
> decide el PO. Lo de abajo se conserva por si se vuelve al esquema anterior. Ver
> `CLAUDE.md` §11.

ChatGPT (arquitecto y coordinador; opera fuera del repositorio, vía el PO) participa
así, **sin cambiar** el ciclo ni tomar decisiones:

- **Necesidad (1) y Ficha (2):** ayuda a formular la necesidad profesional y a redactar
  la ficha/especificación.
- **Auditoría técnica (3):** puede aportar **revisión arquitectónica** de alto nivel; la
  auditoría del repo la hace **Claude**.
- **Decisión (4):** **prepara las propuestas** para el PO; **decide el PO**.
- **Implementación (5):** la hace **Claude**; ChatGPT **transforma la decisión aprobada
  en prompts/especificaciones**.
- **Prueba (6) y Documentación/cierre (7):** **revisa** resultados/diffs y documentación
  **a través del PO**.
- **Checkpoint Git (8):** lo hace **Claude**; ChatGPT **no commitea**.
- **Reintegración (9–12):** participa en la **revisión conceptual** frente al Bosquejo y
  en la propuesta de decisiones definitivas; **decide el PO**.

ChatGPT **no implementa ni hace commits**. Contexto de entrada de ChatGPT:
`AUDITORIA/CONTEXTO_CHATGPT.md`.

## Cómo usar este registro

Copiar la plantilla de abajo por **cada desarrollo paralelo relevante** y completar
todos los campos. Mantener las entradas en orden cronológico bajo "Entradas".

---

## Plantilla

```
### Desarrollo paralelo: [nombre]

**Fecha:**
**Necesidad profesional que lo origina:**
**Funcionalidad desarrollada:**
**Estado:** propuesto / en desarrollo / implementado / auditado
**Relación con la arquitectura actual:**
**Relación con el Bosquejo Conceptual V1:**
**Fase del Bosquejo donde originalmente estaba contemplado:**
**Decisiones de producto adoptadas durante el desarrollo:**
**Documentación/código afectado:**
**Pendientes:**
**Observaciones para la reintegración:**
```

---

## Entradas

### Desarrollo paralelo: Instrumentos de Evaluación — Rúbricas y Listas de Cotejo (Libro de Clases)

**Fecha:** 2026-09-20
**Necesidad profesional que lo origina:** el profesor necesita evaluar con
**instrumentos formales** (rúbricas y listas de cotejo) que **generen la nota
automáticamente** a partir del puntaje, aplicarlos digitalmente por estudiante y por
grupo (con excepciones y adecuaciones), y producir **informes PDF para UTP** (uno
previo que informa cómo se evaluará y otro de resultados). Producto lo define como
**vital para V1.0** del Bosquejo Conceptual.
**Funcionalidad desarrollada:** especificación funcional cerrada por Producto (14
puntos): conversión puntaje→nota con piso configurable por evaluación (2,0–6,9; def.
2,0; máx 7,0) y redondeo a un decimal; estructura de rúbrica (criterios × 4 niveles
1–4) y lista de cotejo (ítems Sí/No = 2/1); sección **Plantillas** (copia independiente
al cargarse en una evaluación); integración con EVALUACIÓN (tradicional / rúbrica /
cotejo); cadena OA→instrumento→estudiante (varios instrumentos por evaluación, uno por
OA/adecuación); grupos con excepciones (incl. otro instrumento/adecuación individual);
cálculo en tiempo real y recálculo al cambiar el piso; pendientes/retiro/ingreso
posterior/"no aplica" y su efecto en el cierre; congelado al cerrar + reapertura;
pool previo + asignación y creación **in situ**; dos **PDF Carta** con identidad
institucional (hardcode permitido ahora, personalizable en V1.0). **Especificación
completa en `AUDITORIA/INSTRUMENTOS_EVALUACION_SPEC.md`.**
**Estado:** **CERRADA — EN MARCHA BLANCA / VALIDACIÓN EN USO REAL** (2026-09-21).
Resumen para lectura rápida (una ventana/contexto nueva puede entenderlo de inmediato):
- **IMPLEMENTACIÓN:** CERRADA (Etapas 1–7 completas y verificadas en vivo, 2026-09-20/21).
- **ESTADO OPERATIVO:** EN MARCHA BLANCA (publicada online; en uso real).
- **VALIDACIÓN REAL:** EN CURSO (recién iniciada; **NO** validada/aprobada aún).
- **DECISIONES PENDIENTES (de Producto):** NINGUNA dentro de esta línea.
- **REINTEGRACIÓN F6B:** PENDIENTE al final del período general de desarrollos paralelos.

**Publicación online (2026-09-21):** la implementación se **publicó mediante `git push` a
`origin/master`** (fast-forward `cf14b98..f883fd5`); **GitHub Pages** reconstruyó y **sirve
la implementación completa** en https://patolastra.github.io/profe-apps/ (LIBRO online
byte-idéntico al blob commiteado). El **backend Supabase** requerido (tablas/columnas/
triggers de las Etapas 1 y 5) está **operativo**. La evaluación tradicional sigue sin
regresiones.

**Marcha blanca (validación en uso real — EN CURSO, sin resultados aún):** el uso real
buscará detectar eventuales incidencias de (a) **funcionamiento**, (b) **persistencia/
sincronización**, (c) **integración con el Libro de Clases**, (d) **generación de
informes** y (e) **experiencia de uso**. **Regla:** las incidencias que aparezcan se
tratan como **correcciones de la implementación existente**, **no** como una nueva línea
de desarrollo paralelo **ni** como reapertura automática de las Etapas 1–7.

**Marcha blanca — registro de incidencias y correcciones:**
- **#1 — Descubribilidad de Plantillas (2026-09-21).**
  - **Incidencia:** en una evaluación **sin plantillas**, el bloque "Instrumentos de esta
    evaluación" mostraba el selector "— elegir plantilla —" vacío, **sin indicar dónde
    crear** una plantilla.
  - **Diagnóstico:** la funcionalidad de Plantillas **existía y funcionaba**; el problema
    era **de descubribilidad/UX**, no de funcionamiento, datos ni acceso (las plantillas
    se crean/gestionan en la sección global "Plantillas", accesible desde el panel del
    curso; el selector estaba vacío simplemente porque aún no se había creado ninguna).
  - **Corrección:** con 0 plantillas se muestra un **mensaje explicativo** ("No hay
    plantillas creadas todavía…") y un **acceso directo "Crear plantilla"** que lleva a la
    **sección global existente** de Plantillas (reutiliza `abrirPlantillas()`; **no**
    duplica el formulario). Con plantillas existentes, el selector y la carga se comportan
    igual que antes. **Solo UI en `LIBRO/index.html`; sin cambios de esquema ni de
    Supabase.**
  - **Verificación (con Supabase real):** estado vacío → mensaje + acceso; acceso lleva a
    la pantalla de Plantillas; creación de plantilla; aparición en el selector; **carga en
    la evaluación como copia independiente**; y **regresión** del flujo existente (0
    errores). Datos de prueba creados y **eliminados** (estado global restaurado a 0
    plantillas).
  - **Estado:** **corrección verificada y publicada online** (push `eb00137..b264d85`, 2026-09-21).
  - **Checkpoint:** `4100a2d`.
- **#2 — Creación directa de instrumentos (2026-09-21).**
  - **Incidencia:** el flujo permitía **cargar plantillas**, pero **no** crear directamente
    una **Rúbrica** o **Lista de cotejo** para una evaluación cuando ya existían plantillas;
    obligaba a convertir artificialmente la necesidad de crear un instrumento concreto en
    la creación previa de una plantilla.
  - **Diagnóstico:** la funcionalidad de Plantillas **funcionaba correctamente**; faltaba el
    **flujo operativo de creación directa** de un instrumento aplicado a una evaluación.
  - **Corrección:** se agregó **"＋ Crear instrumento"** dentro de la evaluación → elegir
    **Rúbrica / Lista de cotejo**, ingresar **nombre** y configurar directamente sus
    **criterios/ítems**. El instrumento directo: se crea en `libro_eval_instrumentos` con
    **`origen_plantilla_id = NULL`**; usa `libro_eval_instrumento_items`; funciona con el
    **pipeline existente** (asociación OA/adaptación, evaluación, cálculo, grupos/
    excepciones, informes) **sin modificarlo**; y **no crea ni modifica Plantillas**.
    Edición de estructura **solo con evaluación abierta y sin resultados**; con resultados,
    **bloqueada**; evaluación cerrada respeta el congelamiento de Etapa 5 (UI + triggers).
    **Solo UI en `LIBRO/index.html`; sin cambios de esquema ni de Supabase.**
  - **Verificación:** **16 pruebas E2E con Supabase real, todas OK** — creación directa de
    rúbrica; creación directa de lista de cotejo; persistencia; `origen_plantilla_id` NULL;
    asociación a OA; cálculo de resultados; compatibilidad con plantillas existentes;
    bloqueo de edición con resultados; bloqueo en evaluación cerrada (UI + BD); regresión
    de evaluación tradicional; consola sin errores relevantes.
  - **Datos:** datos de prueba **eliminados**; **datos reales del profesor intactos**
    (incl. su plantilla y su evaluación real con instrumentos).
  - **Estado:** **corrección verificada y publicada online** (push `eb00137..b264d85`, 2026-09-21).
  - **Checkpoint de implementación:** `9a5da65`.
  - **Deuda futura (identificada, NO implementada):** (1) "Guardar instrumento como
    plantilla"; (2) promover instrumento directo a plantilla; (3) reutilizar instrumentos
    sin convertirlos en plantilla; (4) gestión definitiva de instrumentos reutilizables;
    (5) diferenciación UX definitiva Instrumento vs. Plantilla; (6) acceso desde Talleres;
    (7) política definitiva de edición/versionado de instrumentos con resultados.

**Checkpoints Git (uno por etapa):** E1 `253982b` (precursor de esquema `2af798e`) · E2
`6471ded` · E3 `5659da0` · E4 `6f6c0b7` · E5 `3ba322f` · E6 `e05219c` · **E7 `7470a35`
(checkpoint final de implementación)**. Etapa documental previa: `44a0052`. **Cierre
documental de la línea: `f883fd5`.** Publicación online: push `cf14b98..f883fd5` a
`origin/master`.
Detalle por etapa:
**Etapa 1 (esquema base) implementada en código**
(`supabase/libro_schema.sql`, sección "F6 … ETAPA 1"): 5 tablas nuevas
(`libro_instrumento_plantillas`, `libro_plantilla_items`, `libro_eval_instrumentos`,
`libro_eval_instrumento_items`, `libro_eval_resultados`), columnas aditivas (`nota_min`,
`instrumento_id` en evaluaciones/adecuaciones/notas, `estado_eval`), integridad "mismo
ámbito" y RLS; aditivo e idempotente. **DDL ejecutado por el PO en Supabase y verificado
en vivo (2026-09-20): 5 tablas, columnas y defaults OK, RLS y CHECK activos, sin
regresión en las evaluaciones tradicionales.** **Etapa 2 (Plantillas CRUD) implementada
y verificada en vivo (2026-09-20)** en `LIBRO/index.html`: crear/editar/duplicar/eliminar/
listar plantillas (rúbrica 4 niveles / cotejo Sí-No), acceso desde el panel del curso,
copia independiente al duplicar; incluye una corrección de robustez en el alta de ítems
(guard de reentrada). Sin regresión en evaluaciones tradicionales; datos de prueba
limpiados. **Etapa 3 (Objetivos+instrumento+plantilla+piso+pool) implementada y
verificada en vivo (2026-09-20)** en `LIBRO/index.html`: card "Instrumentos de
evaluación" en el detalle (evaluación abierta); asociar OA/adecuación→instrumento
(Opción A), cargar plantilla como **copia independiente** (verificado: editar la original
no altera la aplicada), configurar el **piso** (`nota_min`, sin cálculo aún), pool y
"Quitar" (ON DELETE SET NULL). Sin regresión en evaluaciones tradicionales; datos de
prueba limpiados. **Etapa 4 (aplicación del instrumento + cálculo) implementada y
verificada en vivo (2026-09-20)** en `LIBRO/index.html`: aplicar el instrumento por
estudiante (modal con niveles rúbrica 1–4 / cotejo Sí=2/No=1), puntaje→nota en vivo con
piso y redondeo, guardado parcial (incompleto = sin nota), recálculo al cambiar el piso,
override individual (4a) respetado, persistencia y recuperación tras recarga. Incluye 3
correcciones de robustez (instrumento_id en el SELECT de notas; persistir objetivo con
instrumento; recalcular al asociar). E2E sobre evaluación desechable (creada y borrada);
sin regresión en la evaluación tradicional real. **Etapa 5 (estados, población, cierre,
reapertura) implementada y verificada en vivo (2026-09-20)** en `LIBRO/index.html` +
`supabase/libro_schema.sql`: estados Pendiente/Evaluado/No aplica, reconciliación con la
matrícula activa (cambio de I13 autorizado por el PO), guard de cierre en UI + BD
(trigger), congelado integral al cerrar (incl. tablas nuevas) y reapertura con
reconciliación. **Decisión del PO: aplica a TODAS las evaluaciones.** 14 tests E2E OK
(incl. protección de BD, tests 10 y 13); una corrección (estado_eval en el SELECT de
notas). Datos de prueba limpiados y datos reales restaurados. **CLAUDE.md sin cambios**
(consolidación normativa de I13/estados/cierre diferida a la reintegración; el comentario
de I13 en el esquema sí se actualizó). **Etapa 6 (grupos + excepciones con instrumentos)
implementada y verificada en vivo (2026-09-20)** en `LIBRO/index.html` (**sin cambios de
esquema**): evaluar el grupo con su instrumento (reparto/*fan-out* a los integrantes que
heredan, sobre `libro_eval_resultados`) y excepciones individuales arbitrarias por
integrante (evaluación individual, otra adecuación, otro instrumento por override 4a,
resultado propio) sin alterar al resto; el modal de grupo es instrument-aware (conserva la
nota grupal manual tradicional cuando no hay instrumento); reintegración del override 4a en
la persistencia y del congelado de Etapa 5 (verificado). 12 tests E2E OK contra Supabase
real (evaluación desechable en CUARTO, datos de prueba limpiados; evaluaciones reales y
matrículas intactas), incl. el cálculo con excepciones y el congelado al cerrar. **CLAUDE.md
sin cambios** (no cambia esquema/invariantes; consolidación normativa diferida a la
reintegración). **Etapa 7 (Informes PDF UTP + resultados) implementada y verificada en vivo
(2026-09-21)** en `LIBRO/index.html` (**sin cambios de esquema**): dos informes tamaño
**Carta** por impresión del navegador + CSS (Opción 8a, sin librerías) — (A) informe previo
de instrumentos para UTP (OA/adecuaciones + instrumento asociado + estructura completa) y
(B) informe de resultados por estudiante (objetivo, instrumento, resultado por
criterio/ítem, puntaje y nota) respetando estados (Evaluado/No aplica/Pendiente-incompleto);
**encabezado institucional repetido en todas las páginas** (vía `<thead>`) fiel a
`AUDITORIA/assets/ENCABEZADO PDF.pdf`, con los **logos extraídos de ese mismo PDF** e
incrustados como data-URI (sin pedir archivos aparte); los informes **solo leen** datos (no
tocan la lógica de evaluación). 12 tests E2E OK contra Supabase real (escenario rico en
CUARTO: evaluado/No aplica/incompleto/tradicional; datos de prueba limpiados; evaluaciones
reales y matrículas intactas); comparación visual del encabezado contra la referencia OK.
**CLAUDE.md sin cambios** (identidad institucional hardcodeada, data-driven en V1.0;
consolidación normativa diferida a la reintegración). **Con la Etapa 7 se CIERRA la línea
"Instrumentos de Evaluación" (Etapas 1–7 implementadas y verificadas).** Registro detallado
en `INSTRUMENTOS_EVALUACION_AUDITORIA_TECNICA.md` ("Registro de implementación — Etapa 1" a
"— Etapa 7").
**Identidad institucional del PDF (PO):** escuela *Escuela Juana de Lestonnac*;
sostenedor *Servicio Local de Educación Pública Los Parques*. **Logos [ACTUALIZADO
2026-09-21]:** ya estaban **embebidos en el PDF de referencia versionado**
`AUDITORIA/assets/ENCABEZADO PDF.pdf`; en la Etapa 7 se **extrajeron de allí** e incrustaron
como data-URI — **no** hubo que recibir archivos aparte. El **encabezado institucional** se
**repite en todas las páginas** replicando el layout de ese PDF (posición de nombres, logos
y proporciones); las versiones grandes de logos en ese PDF son solo material de referencia,
no van en el cuerpo. Detalle en `INSTRUMENTOS_EVALUACION_AUDITORIA_TECNICA.md` §0.2.
**Criterio de cierre (PO, aprobado):** bloquea el cierre el estudiante que está
**matriculado + no "No aplica" + instrumento incompleto**; retirado y "No aplica" no
bloquean (§0.3).
**Decisiones técnicas del PO (2026-09-20):** (1) Objetivos = **Opción A** (OA en
cabecera + adecuaciones; `instrumento_id` en ambos); (2) Instrumento por estudiante =
**4a** (override individual); (3) Nota **persistida y recalculada al cambiar el piso**,
estados **Pendiente/Evaluado/No aplica**, incompleto = pendiente sin nota; (4) Ingreso
posterior = **6b** (re-sync automático con la eval abierta; cerrada no incorpora;
reabrir re-reconcilia) **+ el PO autoriza modificar la invariante I13**; (5) Cierre =
**7b** (bloqueo en UI + BD); (6) PDF = **8a** (impresión del navegador/CSS, sin
bibliotecas). Detalle en `INSTRUMENTOS_EVALUACION_AUDITORIA_TECNICA.md` §0.
**Relación con la arquitectura actual:** se integra sobre la funcionalidad EVALUACIÓN
del Libro (`LIBRO/index.html`; tablas `libro_evaluaciones`, `libro_evaluacion_notas`,
`libro_evaluacion_adecuaciones`, `libro_evaluacion_grupos`). Producto **no prescribe**
persistencia (§A7). **Contradice comportamientos vigentes** que deberán resolverse en
la auditoría técnica (detalle en la spec §B): hoy el cierre **no** bloquea por
pendientes, y la población es un **snapshot inmutable** (invariante I13) que **no**
admite ingresos posteriores.
**Relación con el Bosquejo Conceptual V1:** funcionalidad **adelantada** durante el
período de desarrollo paralelo. No reordena ni sustituye el Bosquejo; su estado
definitivo en V1 se decidirá en la reintegración.
**Fase del Bosquejo donde originalmente estaba contemplado:** **F6H
(Evaluaciones/UTP)** — rúbricas y entrega a UTP; con tangencias a F6E (recursos/
plantillas), F6G (Libro/alumnos) y F6K (identidad institucional en el PDF /
multi-escuela #10).
**Decisiones de producto adoptadas durante el desarrollo:** las 14 de la especificación
(§A de `INSTRUMENTOS_EVALUACION_SPEC.md`).
**Documentación/código afectado:** `AUDITORIA/INSTRUMENTOS_EVALUACION_SPEC.md` y
`AUDITORIA/INSTRUMENTOS_EVALUACION_AUDITORIA_TECNICA.md` (spec + auditoría + registros de
implementación Etapas 1–7); `supabase/libro_schema.sql` (Etapas 1 y 5); `LIBRO/index.html`
(Etapas 2–7); esta ficha. Referencia institucional: `AUDITORIA/assets/ENCABEZADO PDF.pdf`.
**Pendientes (post-decisiones):** **no quedan decisiones de Producto pendientes** ni
etapas por implementar en esta línea. **[ACTUALIZADO 2026-09-21]** Resueltos: (a) la
autorización del PO para implementar/ejecutar en Supabase (Etapas 1 y 5); (b) el insumo de
logos — estaban en el PDF de referencia y se extrajeron en la Etapa 7. Detalle técnico
menor (descripciones de niveles de rúbrica): implementado como Opción 1a (`desc_n1..n4`).
**Mobile V1.0** sigue como **requisito futuro** (spec §C), fuera de esta línea.
**Consecuencia documental [ACTUALIZADO 2026-09-22]:** la invariante **I13** ya se
actualizó en `supabase/libro_schema.sql` durante la **Etapa 5** (conforme a la decisión
6b). `CLAUDE.md` no describe I13; decidir si I13/estados/cierre pasan a `CLAUDE.md` como
regla permanente queda **pendiente para la reintegración**.
**Observaciones para la reintegración:** contrastar contra F6H del Bosquejo; si Producto
lo confirma como V1 firme, evaluar la actualización de `CLAUDE.md` (§8 alcance V1 y §9
roadmap, hoy con rúbricas/UTP como "posible/identificado"). Registrar que esta línea
**cambia reglas vigentes** de EVALUACIÓN (cierre y snapshot), lo que debe quedar
reflejado en la Fuente de Verdad cuando se implemente y decida.

---

### Microiteración de uso real: Workspace — cierre de pestaña → Dashboard

> Entrada **breve** y **separada** de la línea de Instrumentos: es una **microiteración de
> UX** sobre un módulo activo (Workspace PC), surgida en uso real durante el período
> paralelo. **No** es una línea de desarrollo paralelo del Bosquejo ni una especificación
> general del sistema de pestañas.

**Fecha:** 2026-09-21
**Módulo / archivo:** Workspace PC — `PC/workspace.html` (función `cerrarTab`).
**Necesidad detectada en uso real:** al cerrar una **pestaña adicional activa**, cuando
quedaban únicamente las dos pestañas fijas **Dashboard** y **Repertorio**, la aplicación
dejaba activa **Repertorio**.
**Decisión puntual (PO):** cuando se cierra la pestaña **activa** y, tras el cierre, solo
quedan las **dos pestañas fijas** (Dashboard + Repertorio), activar **Dashboard**.
**Alcance:** **solo ese caso.** En cualquier otro escenario se conserva **exactamente** la
lógica actual (`tabs[i] || tabs[i-1] || null`): otras pestañas adicionales abiertas, cierre
de una pestaña no activa, cierre de una intermedia, o varias adicionales.
**Aclaración fundamental:** el **comportamiento general de cierre de pestañas sigue
deliberadamente sin definir** y queda **pendiente de observación mediante uso real**. Esta
microiteración **NO** constituye una especificación general de la política de pestañas.
**Estado:** **publicada online y verificada** (byte-idéntica al blob commiteado; 5 pruebas
en navegador OK; consola sin errores).
**Checkpoint:** `b81d5e6`.
**Nota de gobernanza:** cambio acotado a `PC/workspace.html`; sin cambios de Supabase, de
arquitectura de pestañas ni de `CLAUDE.md` (no es regla permanente; es UX provisional).

---

### Microiteración de uso real: Participación — Inhabilitar y Preseleccionar participante

> Entrada **breve** y **separada**: microiteración de UX sobre un módulo activo (Libro de
> Clases → Participación), surgida en uso real durante el período paralelo. **No** es una
> línea de desarrollo paralelo del Bosquejo ni una regla general del sistema.

**Fecha:** 2026-09-22
**Módulo / archivo:** Libro de Clases → Participación — `LIBRO/index.html` (vista normal
de la tabla y vista Proyector).
**Necesidad detectada en uso real:** durante el sorteo "🎲 Elegir al azar" el profesor
necesita (1) **excluir temporalmente** a un estudiante (ausente, no quiere participar u
otra razón puntual del momento) y (2) poder **decidir en secreto** quién saldrá en el
próximo sorteo.
**Ciclo seguido:** auditoría técnica (sin cambios) → **autorización del PO** →
implementación → pruebas → esta ficha → checkpoint propio.
**Decisión puntual (PO):** dos gestos nuevos, independientes entre sí:
- **Shift + clic** → **Inhabilitar / rehabilitar** participante.
- **Ctrl + Shift + clic** → **Preseleccionar / quitar preselección** para el próximo sorteo.

**Distinción de estados (clave de esta microiteración):**
| Estado | Naturaleza | Dónde vive | Al salir de la instancia |
|---|---|---|---|
| **Participó / En espera** | **persistente** (existente, sin cambios) | Supabase `libro_participacion_detalle.participo` | se conserva |
| **Inhabilitado** | **temporal, visible, no persistente** | solo memoria de la página | se descarta |
| **Preseleccionado** | **temporal, secreto, no persistente, consumido por el sorteo** | solo memoria de la página | se descarta |

**Comportamiento implementado:**
- **Inhabilitado:** no entra al sorteo; el clic normal (fila, casilla o tarjeta) **no**
  registra participación; se rehabilita con Shift + clic. Se ve **atenuado** en la tabla
  (con la etiqueta "inhabilitado") y **gris, punteado y tachado** en el Proyector, en su
  mismo lugar (el tablero no se reordena). El contador **"esperando su turno"** cuenta solo
  a quienes están en espera **y** habilitados; el botón del sorteo se desactiva si no queda
  nadie elegible.
- **Preseleccionado:** solo se puede preseleccionar a quien está en espera y habilitado. El
  próximo "🎲 Elegir al azar" lo elige; la animación y el destacado son **exactamente** los
  de un sorteo normal (el barajado nunca "aterriza" en una tarjeta, así que no delata nada).
  **Ninguna** marca visual en el Proyector ni en la vista normal (ni clase, ni texto, ni
  tooltip). Se **consume** al sortear; se **anula** si el preseleccionado se inhabilita o
  pasa a "Participó"; repetir el gesto sobre la misma persona la quita. **No** modifica
  "Participó" (igual que hoy, el sorteo solo destaca; el profesor registra la participación
  con el clic normal).
- **Fin de la instancia:** ambos estados temporales se descartan al volver a la lista, al
  volver al panel del curso ("← Curso"), al abrir una participación o al recargar. **Cerrar
  el Proyector no los descarta.**
- **Participación cerrada:** ambos gestos quedan bloqueados (igual que el clic normal).
- **Segunda ventana del Proyector:** sincronización por el canal local existente
  (`BroadcastChannel 'libro_participacion'`), **sin Supabase**: cambios de inhabilitación,
  preselección (solo como dato, **nunca se pinta**) y su consumo/anulación. Una ventana que
  abre la **misma** participación mientras otra la tiene abierta **recibe** el estado
  temporal vigente (así el sorteo del Proyector conoce lo marcado en la otra ventana).

**Pruebas (2026-09-22, navegador local contra Supabase real, sobre una participación
desechable en CUARTO):** 21/21 OK — inhabilitar/rehabilitar (clic simulado y clic real con
teclas); inhabilitado fuera del sorteo y del barajado (40 sorteos, 0 casos); participó fuera
del sorteo (40 sorteos, 0 violaciones); en espera + habilitado dentro; contador sin
inhabilitados; clic normal (fila, casilla, tarjeta) sobre inhabilitado no registra nada;
reflejo en tabla y Proyector; descarte al volver al panel/lista, al reabrir y al recargar;
"Participó" persistido intacto tras recargar (memoria = BD); preselección con clic real
Ctrl+Shift; el sorteo eligió al preseleccionado con presentación normal; sin señal en el
Proyector (tarjeta idéntica); consumo tras un sorteo (los siguientes vuelven al azar);
anulación al inhabilitar y al marcar "Participó"; no se puede preseleccionar a quien ya
participó o está inhabilitado; segunda ventana recibe el estado al abrir, refleja cambios en
vivo y su sorteo usó la preselección hecha en la otra ventana; cerrar el Proyector conserva
el estado; participación cerrada bloquea ambos gestos; guardado normal de la tabla sin
regresión; consola sin errores. Datos de prueba **eliminados** (conteos de
`libro_participaciones`/`libro_participacion_detalle` iguales a los previos: 10/273);
datos reales del profesor intactos.
**Supabase:** **sin cambios** de esquema, tablas, columnas, RLS, triggers ni migraciones.
**Nota de gobernanza:** cambio acotado a `LIBRO/index.html`; sin cambios de `CLAUDE.md` ni
de otros módulos. **No** es una regla general del sistema; es UX provisional en observación
de uso real, a considerar en la reintegración (F6G Libro/alumnos).
**Pendiente de observación (no decidido):** si en uso real conviene que abrir la misma
participación en una ventana nueva **no** herede el estado temporal de otra ventana abierta
(hoy lo hereda para mantener coherente el sorteo del Proyector). Ver "Deudas pendientes", D.
**Estado [ACTUALIZADO 2026-09-23]:** **implementada, verificada y publicada.** Checkpoint
`1dbb227`; publicado con `git push` a `origin/master` (fast-forward `74b0fe6..1dbb227`,
junto con el commit documental `b581c6b`, que es independiente); verificado a nivel Git:
`origin/master` = `1dbb227` y local/remoto sincronizados (0/0). No se registró una
verificación de la página servida por GitHub Pages.

---

### Desarrollo paralelo: Libro de Clases para contextos de Jefatura con población vinculada

**Fecha:** 2026-09-23
**Necesidad profesional que lo origina:** el profesor no podía usar el Libro de Clases en
ORIENTACIÓN ni en ENLACE (contextos de tipo `jefatura`). Para Producto, ser "jefatura" y
usar el Libro son dimensiones **independientes**: ORIENTACIÓN y ENLACE son **asignaturas
distintas dentro de OCTAVO**, deben tener **su propio Libro** (separado entre sí y del Libro
de Música de OCTAVO) y trabajar con **los mismos alumnos de OCTAVO**.
**Ciclo seguido:** auditoría acotada → propuesta técnica → **autorización del PO**
(incl. Supabase) → implementación → SQL ejecutado por el PO en Supabase → pruebas → esta
ficha → checkpoint propio → publicación.
**Nomenclatura:** la asignatura se denomina oficialmente **ENLACES** (así se muestra, vía
la identidad común `supabase/contextos.js`); el nombre técnico del contexto en la BD sigue
siendo `ENLACE` (clave `?ctx`, no se cambia). En esta ficha, "ENLACE" en contexto técnico =
ENLACES. Ver "Deudas pendientes", C.
**Estado [ACTUALIZADO 2026-09-23]:** **implementado, verificado contra Supabase real y
publicado.** Checkpoint **`b81c4bf`**; publicado con `git push` a `origin/master`
(fast-forward `1dbb227..b81c4bf`); verificado a nivel Git: `origin/master` = `b81c4bf`,
local/remoto sincronizados (0/0), commit propio sin squash. El SQL de Supabase ya estaba
ejecutado por el PO antes de la publicación. No se registró una verificación de la página
servida por GitHub Pages. El trabajo del Loop (`tabs/index.html`, `LOOP-LAB/`,
`.claude/launch.json`) quedó **fuera** del commit y del push.

**Causa (auditoría):** tres barreras superpuestas — (1) el Libro solo abría contextos
`curso`/`taller`; (2) triggers de BD exigían `tipo='curso'` (evaluaciones, entregas) o
`curso`/`taller` (participaciones); (3) ORIENTACIÓN/ENLACE no tienen alumnos, y no pueden
tenerlos por matrícula porque la BD admite **una sola matrícula activa por estudiante/año**
(los alumnos ya están en OCTAVO). Convertirlos en `curso` no resolvía el problema.

**Solución adoptada — distinción contexto DUEÑO / contexto de POBLACIÓN:**
- **Contexto dueño de los registros** (sin cambios): evaluaciones, participaciones y
  entregas se guardan con el `contexto_id` del Libro abierto; instrumentos, resultados,
  adecuaciones y grupos cuelgan de la evaluación. Por eso los Libros no se mezclan.
- **Contexto de población** (nuevo): de qué curso salen los alumnos (`libro_matriculas`).
  Por defecto es el propio contexto; si existe un vínculo para ese año, es el curso de
  origen. **No se duplican matrículas.**
- El Libro **ya no depende de que el contexto sea `jefatura`**: se habilita porque el
  contexto tiene una **población válida**, propia (`curso`) o **vinculada** (dato).

**Cambios realizados:**
- **Supabase / `supabase/libro_schema.sql`** (sección nueva "POBLACIÓN VINCULADA", aditiva
  e idempotente, **ejecutada por el PO** en el SQL Editor):
  - tabla `libro_contexto_poblacion (anio_id, contexto_id, poblacion_ctx_id)` — un origen
    por contexto/año; trigger de validez (el origen debe ser `curso`; el vinculado no puede
    ser `curso` ni `taller`); RLS `acceso_total` como el resto del Libro;
  - funciones `libro_ctx_poblacion(ctx, año)` y `libro_ctx_vinculado(ctx, año)`;
  - triggers de contexto de evaluaciones / participaciones / entregas: aceptan además un
    contexto vinculado (todo lo válido antes sigue válido);
  - `libro_eval_cierre_guard` (Etapa 5): busca pendientes en la matrícula de la población
    (sin este ajuste, una evaluación de ORIENTACIÓN se habría podido cerrar con pendientes
    sin error);
  - **datos 2026:** ORIENTACIÓN → OCTAVO, ENLACES (`ENLACE`) → OCTAVO.
  - **Intactos:** `libro_matriculas` y su unicidad, la tabla `contextos` (ORIENTACIÓN/ENLACE
    siguen siendo `jefatura`), talleres, congelamiento, datos existentes.
- **`LIBRO/index.html`:** al abrir, consulta el vínculo del año (si la tabla no existiera,
  sigue sin vínculo: retrocompatible); variables separadas `ctxId` (dueño) / `pobCtxId`
  (población); las condiciones "es curso" pasan a `libroModoCurso()` (curso **o**
  vinculado); **solo** las consultas de alumnos usan `pobCtxId` (crear/abrir/reconciliar
  evaluación, participación, entregas y posiciones); todas las consultas de registros siguen
  en `ctxId`. **Matrícula** en un contexto vinculado muestra "La matrícula se gestiona en
  OCTAVO" y no permite administrar ni crear matrícula. **Presentación:** títulos
  "OCTAVO · Orientación", migas "Orientación · alumnos de Octavo" e informes PDF
  "Curso: OCTAVO · Asignatura: Orientación".
- **Sin cambios:** `PORTAL/index.html` (ya abre cada Libro con su contexto y en su propia
  pestaña), `CLAUDE.md`, otros módulos.

**Pruebas (2026-09-23, navegador local contra Supabase real, datos desechables):** todas OK.
- **ORIENTACIÓN:** abre el Libro completo; toma los **14 alumnos activos de OCTAVO**;
  **0 matrículas propias**; evaluación, participación y entrega propias (con `contexto_id`
  de ORIENTACIÓN); instrumento directo + resultados → nota calculada (4,5); cierre con
  pendientes **bloqueado en UI y en BD**; cierre correcto con "No aplica", **resultados
  congelados** al cerrar, reapertura OK; informes previo y de resultados con
  "Curso: OCTAVO · Asignatura: Orientación"; Matrícula muestra el aviso.
- **ENLACE:** mismas verificaciones esenciales (14 alumnos, registros propios, cierre
  bloqueado en BD, informe, aviso de matrícula).
- **Separación:** ORIENTACIÓN y ENLACE solo ven lo suyo; OCTAVO no ve nada de ninguno
  (panel, listas, archivo); consulta directa por contexto confirma 1 evaluación,
  1 participación y 1 entrega en cada uno, 0 en OCTAVO.
- **Regresión:** OCTAVO igual que antes (sin vínculo, población propia, matrícula normal
  16/14); CUARTO: evaluación (26), cierre bloqueado UI/BD, cierre con "No aplica",
  cabecera congelada, reapertura, participación (26); taller CUERDAS sin cambios;
  **Instrumentos:** evaluación real "LECTURA RÍTMICA EN 6/8" (SEXTO) carga igual
  (36 notas, 1 instrumento, 99 resultados, informe) y sus datos quedaron **idénticos**.
- **Reglas de BD:** contexto sin vínculo (GENERAL) sigue rechazado; matrícula en
  ORIENTACIÓN rechazada; vínculo de un `curso` o hacia un no-`curso` rechazados.
- Consola: sin errores nuevos en un recorrido completo de ORIENTACIÓN (los únicos errores
  registrados fueron las operaciones rechazadas a propósito).
- **Datos:** datos de prueba **eliminados**; 17 conteos de tablas del Libro **idénticos** a
  los previos (p. ej. 233 matrículas, 4 evaluaciones, 151 resultados); quedan solo las 2
  filas de configuración 2026.

**Decisiones de producto adoptadas (PO):** ORIENTACIÓN y ENLACE = asignaturas propias de
OCTAVO con Libro propio y población de OCTAVO; presentación "Curso: OCTAVO · Asignatura:
…"; la matrícula se gestiona solo en OCTAVO; **las plantillas de instrumentos siguen
compartidas** entre todos los Libros del profesor (no se separan por asignatura).

**Configuración actual (dato):** el vínculo 2026 ORIENTACIÓN/ENLACE → OCTAVO es **un dato
administrado hoy directamente en Supabase** (`libro_contexto_poblacion`). Cada año nuevo
requiere su fila; sin ella el contexto vuelve a mostrar el aviso de "no aplica" sin romper
nada. En el futuro deberá gestionarse desde Producto/UI.

**Deudas asociadas (NO resueltas; detalle en "Deudas pendientes identificadas durante el
desarrollo paralelo"):** A — configuración futura de Jefatura; B — deuda conceptual de
`jefatura`; C — nomenclatura "Enlaces".
**Relación con el Bosquejo:** funcionalidad adelantada; tangencias con F6A (Jefatura como
posibilidad futura), F6C (Curso: curso/asignatura/población) y F6G (Libro/alumnos).
**Observaciones para la reintegración:** decidir si la distinción dueño/población y
`libro_contexto_poblacion` se consolidan en `CLAUDE.md`; revisar el concepto `jefatura`;
diseñar la configuración de Jefatura en la UI.

---

### Microiteración de uso real: Informes UTP — cabecera, introducción y tipografía

> Entrada **breve** y **separada**: primera capa de rediseño documental común de los dos
> informes UTP del Libro (Instrumentos de Evaluación, Etapa 7). **No** es una línea nueva
> de desarrollo paralelo ni reabre la Etapa 7.

**Fecha:** 2026-09-23
**Módulo / archivo:** Libro de Clases → Evaluación → informes PDF — `LIBRO/index.html`.
**Necesidad:** los informes funcionaban, pero su aspecto no era el de un documento
institucional sobrio (encabezado con líneas negras y texto grande, subtítulos y datos
innecesarios, tipografía mezclada heredada del Libro, leyenda final).
**Ciclo seguido:** auditoría técnica de los informes (sin cambios) → **decisión del PO**
(especificación de esta microiteración) → implementación → pruebas → esta ficha →
checkpoint propio.
**Decisión de Producto (PO):**
- **Encabezado** (ambos): se conservan logos y composición izquierda/centro/derecha; se
  eliminan las líneas negras; texto institucional a **8px** con menor interlineado.
- **Introducción** (ambos): encabezado → título → **sin subtítulo** → datos → contenido.
  Títulos exactos: **"Instrumento de Evaluación"** (previo) e **"Informe de Resultados"**.
  Datos: **Curso, Asignatura, Evaluación, Fecha, Docente**. Se eliminan **Estado, Año y
  Piso de nota**.
- **Docente:** "Patricio Lastra", provisional y fijo en el código.
- **Asignatura:** con la información que el sistema ya dispone.
- **Leyenda final** "Generado desde el Libro de Clases · …" eliminada, sin reemplazo.
- **Tipografía** de ambos documentos completos: **Arial**; texto común **12px**; título
  en bold y mayor (16px); secciones en bold a 12px.

**Implementación (solo `LIBRO/index.html`, solo presentación de los informes):**
- **Las "dos líneas negras"** eran: (1) el borde inferior de `.rep-head` y (2) un borde
  superior que las celdas de la tabla envolvente (`.rep-table`) heredaban de la regla
  global `th, td` del Libro (una sobre el encabezado y otra justo debajo). Se quitaron
  ambas (`border:0` en esas celdas).
- Estilos `.rep-*`: Arial en todo `#rep-page`; tamaños en pt → 12px (incluye tablas y
  etiquetas de estado); título 16px bold; `.rep-head-txt` 8px, interlineado 1.35 → 1.15.
  Se retiraron los estilos `.rep-sub` y `.rep-foot`, que quedaron sin uso.
- `INFORME_INSTITUCION.docente = 'Patricio Lastra'`.
- Nueva `informeAsignatura()`: un contexto **vinculado** (Orientación, Enlaces) usa su
  nombre visible (`ctxNombreVisible`, ya existente); el resto muestra **"Música"**, la
  asignatura por defecto del sistema (profesor de música; el Libro propio de un curso es
  el de Música). Es la única fuente disponible hoy; no se creó configuración nueva.
- `informeMetaHTML()` rehecha con los 5 datos; títulos cambiados; subtítulos y leyenda
  final retirados; se quitó la variable del piso, que solo alimentaba la introducción.
- **Sin cambios:** cálculos, notas, resultados, instrumentos, estructura de tablas y del
  detalle, márgenes, paginación, Supabase, otros archivos.

**Pruebas (2026-09-23, navegador local contra Supabase real, solo lectura):** evaluación
real "LECTURA RÍTMICA EN 6/8" (SEXTO, 36 estudiantes). Las 16 comprobaciones de la
especificación, OK:
- **Encabezado:** 0 líneas (bordes de `.rep-head` y de las celdas envolventes en 0);
  logos intactos (60px / 57px, misma disposición); texto a 8px con interlineado 9,2px
  (antes 21,6px).
- **Introducción:** títulos exactos, sin subtítulo, con Curso, Asignatura (Música),
  Evaluación, Fecha (2026-09-22) y Docente (Patricio Lastra). Ya no aparecen Estado, Año,
  Piso de nota ni la leyenda final.
- **Tipografía:** una sola familia en todo el documento (Arial); todo el texto común a
  12px; solo el título a 16px/700 y el encabezado a 8px.
- **Contenido evaluativo idéntico:** el texto de objetivos, instrumentos y las 36 fichas
  de resultados es igual carácter por carácter al de la versión anterior (comparado
  contra `HEAD` en el mismo navegador).
- **Asignatura en otros Libros:** ORIENTACIÓN (vinculado) → "Curso: OCTAVO · Asignatura:
  Orientación"; taller CUERDAS → "Música".
- Consola sin errores; ningún dato creado ni modificado.

**Observación (no resuelta, fuera de alcance):** los títulos de columna de las tablas
siguen heredando del Libro las mayúsculas, el gris y el corte con "…"; con 12px el corte
de "Medianamente logrado" / "Logrado con distinción" en la rúbrica sigue visible. Estaba
diagnosticado en la auditoría previa y queda para una próxima capa del rediseño, con
decisión del PO.
**Deudas registradas:** E — Docente configurable; F — Asignatura configurable (ver
"Deudas pendientes").
**Estado [ACTUALIZADO 2026-09-23]:** **CERRADA — aprobada por el PO y publicada.**
- **Aprobación del PO:** implementación aprobada tal como quedó, incluida la regla
  **provisional** de Asignatura: ORIENTACIÓN → "Orientación"; ENLACE → "Enlaces"; demás
  cursos y talleres → "Música". Sigue siendo provisional (deuda F); no se implementa
  ninguna configuración ahora.
- **Deudas vigentes:** E — Docente configurable; F — Asignatura configurable.
- **Checkpoint de implementación:** `a723b8a` (implementación + ficha); `af91c67` anota el
  checkpoint en la ficha.
- **Publicación:** `git push` fast-forward `5d8cb14..af91c67` a `origin/master`; verificado a
  nivel Git: `origin/master` = `af91c67` y local/remoto sincronizados (0/0). El cierre
  documental (esta actualización) se publica en un commit posterior. No se registró una
  verificación de la página servida por GitHub Pages.
- El trabajo del Loop (`tabs/index.html`, `LOOP-LAB/`, `.claude/launch.json`) quedó
  **fuera** de los commits y del push.
**Nota de gobernanza:** cambio acotado a `LIBRO/index.html`; sin cambios de Supabase ni de
`CLAUDE.md` (son decisiones provisionales, no reglas permanentes).

---

### Microiteración de uso real: Informes UTP — ajuste de encabezado e introducción

> Entrada **breve** y **separada**: segunda capa de ajuste visual fino de los dos informes
> UTP del Libro, **independiente** de la microiteración anterior (cabecera, introducción y
> tipografía, `a723b8a`, ya cerrada). **No** reabre la Etapa 7.

**Fecha:** 2026-09-23
**Módulo / archivo:** Libro de Clases → Evaluación → informes PDF — `LIBRO/index.html`.
**Necesidad:** tras la primera capa, el PO observó que el bloque institucional quedaba
corrido hacia la derecha, que sobraba espacio entre el encabezado y el título, que el curso
salía con el nombre técnico en mayúsculas ("SEXTO"), que la fecha salía en formato
`YYYY-MM-DD` y que los tamaños tipográficos debían ajustarse.
**Ciclo seguido:** auditoría del encabezado, espaciado, curso y fecha (medición en el
navegador) → **decisión del PO** → implementación → pruebas → revisión y **aprobación del
PO** → esta ficha → checkpoint propio → publicación.
**Decisiones de Producto (PO):**
- **Encabezado:** los tres elementos (logo SLEP, texto institucional, logo de la escuela)
  con el **mismo centro vertical**; texto institucional **centrado horizontalmente**; logos
  sin cambios de posición ni tamaño; sin líneas.
- **Separación:** reducir claramente el espacio entre encabezado y título, sin eliminarlo.
- **Curso:** nombre con capitalización normal ("Sexto", "Séptimo"…), usando la fuente que ya
  tiene el sistema; solo presentación, sin tocar el nombre técnico.
- **Fecha:** `DD/MM/YYYY`, sin nombres de meses.
- **Tipografía** (reemplaza la de la microiteración anterior): encabezado Arial **10px**;
  texto normal Arial **13px**; secciones Arial 13px bold; título Arial 16px bold.

**Auditoría (qué producía cada problema):**
- **Desplazamiento horizontal:** el texto ocupaba con `flex:1` el espacio entre logos de
  anchos distintos (SLEP 104px, escuela 42px), por lo que su centro quedaba **31px a la
  derecha** del centro de la hoja.
- **Alineación vertical:** en pantalla ya coincidían los centros de las cajas (126,1px) y
  de la tinta de los logos (diferencia < 0,5px); se reforzó con la nueva grilla.
- **Espacio encabezado→título:** padding superior del cuerpo (6mm) + margen superior del
  título (5mm), ~57px entre el borde inferior de los logos y el título.
- **Curso:** se imprimía `ctxNombre` / `pobCtxNombre` (nombre técnico en mayúsculas).
- **Fecha:** se imprimía `evalActual.fecha` tal como está guardada.

**Implementación (solo `LIBRO/index.html`, solo presentación de los informes):**
- `.rep-head` pasa de flex a **grilla `1fr auto 1fr`** con `align-items:center`; logo
  izquierdo `justify-self:start`, derecho `justify-self:end` (mismas posiciones y tamaños).
- `.rep-title` margen superior 5mm → 0; `.rep-body` padding superior 6mm → 3mm.
- **Curso:** `ctxNombreVisible(...)` de la identidad común `supabase/contextos.js` (ya
  existente), aplicado al contexto propio o al de población en los Libros vinculados.
- **Fecha:** nueva `informeFecha()` que solo formatea para el informe (`YYYY-MM-DD` →
  `DD/MM/YYYY`; sin fecha → "—").
- **Tipografía:** `.rep-head-txt` 8px → 10px; texto común de los informes 12px → 13px
  (incluye tablas y etiquetas); título 16px bold sin cambios.
- **Sin cambios:** cálculos, notas, resultados, instrumentos, estructura de tablas y del
  detalle, asignatura, docente, Supabase, otros archivos.

**Pruebas (2026-09-23, navegador local contra Supabase real, solo lectura):** evaluación
real "LECTURA RÍTMICA EN 6/8" (SEXTO), en ambos informes; las 14 comprobaciones pedidas,
OK.
- **Encabezado:**
  - Centros verticales: SLEP 126,11 / texto 126,10 / escuela 126,11 px.
  - Texto centrado en la hoja: 408px, igual al centro de la hoja; antes estaba 31px a la
    derecha.
  - Logos en la misma posición (52,9px / 763,1px) y con el mismo alto (60,5px / 56,7px).
- **Espacio encabezado→título:** 26,5px (antes ~57px).
- **Curso y fecha:**
  - Curso "Sexto"; la misma lógica verificada para Primero…Octavo y para los talleres.
  - ORIENTACIÓN muestra "Curso: Octavo · Asignatura: Orientación".
  - Fecha "22/09/2026".
- **Tipografía:** solo Arial; encabezado 10px, texto 13px, título 16px/700.
- **Se mantienen** los cambios de la microiteración anterior (sin líneas, sin subtítulo,
  los 5 datos, sin Estado/Año/Piso, sin leyenda final).
- **Datos evaluativos idénticos:** el contenido es igual carácter por carácter a la versión
  publicada, comparado en el mismo navegador.
- Consola sin errores; ningún dato creado ni modificado.
- Revisión visual en el navegador de ambos informes.

**Fuera de alcance (NO resuelto):** los títulos de columna de las tablas siguen heredando
del Libro las mayúsculas, el gris y el **corte con "…"**; con 13px el corte en la rúbrica
es algo mayor ("MEDIANAMENTE LO…", "LOGRADO CON DIST…"). Queda pendiente para una próxima
iteración, con decisión del PO. Tampoco se tocaron las deudas E (docente) y F (asignatura).
**Aprobación del PO:** implementación revisada y **aprobada** (2026-09-23).
**Estado [ACTUALIZADO 2026-09-23]:** **CERRADA / PUBLICADA.**
- **Checkpoint:** `af081eb` (implementación + ficha).
- **Publicación:** `git push` fast-forward `374fd38..af081eb` a `origin/master`; verificado a
  nivel Git: `origin/master` = `af081eb` y local/remoto sincronizados (0/0). Este cierre
  documental se publica en un commit posterior. No se registró una verificación de la
  página servida por GitHub Pages.
- El trabajo del Loop (`tabs/index.html`, `LOOP-LAB/`, `.claude/launch.json`) quedó
  **fuera** de los commits y del push.
**Nota de gobernanza:** cambio acotado a `LIBRO/index.html`; sin cambios de Supabase ni de
`CLAUDE.md`.

---

### Informe UTP previo — cuatro microiteraciones consolidadas (2026-09-23)

> Cuatro microiteraciones **sucesivas** sobre el **Informe Previo** ("Instrumento de
> Evaluación") del Libro, cada una con su propio ciclo: especificación del PO → auditoría →
> implementación → pruebas → revisión del PO.
> **Checkpoints:** ninguna tuvo commit propio. Se trabajaron una tras otra sobre el mismo
> archivo **sin commit intermedio**, así que **no existen checkpoints Git individuales** y
> no se inventan. Las cuatro quedan **consolidadas en un único checkpoint final** (ver
> "Cierre de las cuatro" al final de esta sección), por orden del PO.
> **Alcance común:** solo `LIBRO/index.html` (función `abrirInformePrevio`, función
> `instrEstructuraInforme` y estilos `.rep-*` del informe). Sin cambios de Supabase, datos,
> lógica de evaluación, cálculo de notas ni `CLAUDE.md`.
> **Pruebas comunes:** navegador local contra Supabase real, **solo lectura**, sobre la
> evaluación real "Lectura rítmica en 6/8" (SEXTO). El contenido de las tablas y el texto del
> Informe de Resultados se compararon **carácter por carácter** contra la versión publicada
> (`HEAD`) en el mismo navegador. Consola sin errores. Ningún dato creado ni modificado.

#### Microiteración 1 — Orden objetivo → instrumento

**Necesidad:** en el informe previo aparecían primero todos los objetivos (OA y
adecuaciones) y después todos los instrumentos juntos, y costaba saber qué instrumento
evaluaba qué.
**Decisión de Producto (PO):**
- Secuencia **OBJETIVO → INSTRUMENTO**: OA original → su instrumento → cada adecuación →
  su instrumento.
- "Objetivo de aprendizaje: [OA]" en una sola línea.
- Título del instrumento "Rúbrica de X criterio(s)" / "Lista de cotejo de X criterio(s)",
  con singular/plural según la cantidad real.
- Conservar la relación real de los datos; no rediseñar las tablas.

**Auditoría:** la relación ya era **explícita** en los datos. El OA usa
`evalActual.instrumento_id` y cada adecuación su `instrumento_id`; hay un OA por evaluación.
Se pudo reordenar sin tocar datos.
**Implementación:**
- `abrirInformePrevio` rehecha: por cada objetivo, su línea y luego su instrumento.
- Si dos objetivos comparten instrumento, este se muestra completo tras cada uno (antes se
  mostraba una sola vez).
- Adecuaciones como "Adecuación:" sin número, según el ejemplo del PO.
- Sin instrumento: se conservan los textos previos ("Sin instrumento (evaluación
  tradicional)." / "Sin instrumento.").
- Se retiraron los títulos de sección "Objetivo de Aprendizaje y adecuaciones" y
  "Estructura completa de los instrumentos".
- Nuevo estilo `.rep-instr-tit`.

**Pruebas:**
- SEXTO real: OA con rúbrica y 2 adecuaciones sin instrumento.
- TERCERO real: OA con rúbrica, sin adecuaciones.
- PRIMERO real: sin instrumentos, 3 adecuaciones.
- **Casos simulados solo en la memoria de la página** (sin guardar nada, datos restaurados
  al terminar), porque los datos reales no los tienen:
  - listas de cotejo de 1 y de 2 criterios;
  - rúbrica compartida entre objetivos;
  - rúbrica de 1 criterio.
- Resultado: orden, relación y singular/plural correctos; Informe de Resultados sin
  cambios.

**Estado:** implementada, aprobada, **consolidada en el checkpoint final**.

#### Microiteración 2 — Limpieza visual de rúbricas

**Necesidad:** dentro de cada rúbrica se repetía una línea "nombre · Rúbrica · N criterios"
y todo iba dentro de un gran marco; además, el título de cada criterio quedaba pegado a la
tabla anterior.
**Decisión de Producto (PO):**
- Eliminar esa línea redundante y el **marco contenedor general** de la rúbrica.
- Conservar los bordes de cada tabla de criterio.
- Más espacio antes de cada criterio y menos entre el criterio y su tabla.
- Listas de cotejo sin cambios internos.

**Implementación:**
- `instrEstructuraInforme` devuelve la rúbrica en un contenedor sin borde (`.rep-rub`), sin
  la línea `in-nom`.
- Espaciado de criterios en `.rep-rub .rep-crit`, que además no queda separado de su tabla
  en un salto de página.
- Las listas de cotejo conservan su marco y su línea interior.

**Pruebas (SEXTO):**
- Línea y marco eliminados; bordes de tabla intactos.
- Criterios "1. Lectura rítmica", "2. Pulso" y "3. Coordinación" presentes.
- Espacio antes de cada criterio: 18,9px (antes 0); criterio→tabla: 3,8px (antes ~11px).
- Tablas idénticas; Resultados sin cambios.

**Observación:** con la línea eliminada, el nombre propio del instrumento (p. ej. "Lectura
rítmica en 6/8") ya no aparece en el informe previo.
**Estado:** implementada, aprobada, **consolidada en el checkpoint final**.

#### Microiteración 3 — Ajuste de espaciados y encabezados de nivel

**Necesidad:** había demasiado aire en el bloque de datos inicial, entre cada adecuación y
su información y entre criterio y tabla; además, los nombres de nivel salían cortados con
"…" ("MEDIANAMENTE LOG…", "LOGRADO CON DISTI…").
**Decisión de Producto (PO):**
- Bloque de datos compacto, con las dos columnas.
- Cada objetivo junto a su información.
- Criterio pegado a su tabla.
- Nombres de nivel **siempre completos**, con salto de línea dentro de la celda si hace
  falta, sin "…" ni abreviar.

**Auditoría:**
- Datos: 2mm entre filas + interlineado 1,45 heredado del Libro.
- El corte con "…" venía de la regla global `th, td` (`overflow:hidden;
  text-overflow:ellipsis`) más `white-space:nowrap` en `.rep-niv th`.

**Implementación:**
- `.rep-meta` con 0,5mm entre filas e interlineado 1,3.
- Bloque `.rep-blq` que agrupa cada objetivo con su instrumento.
- Criterio→tabla a 0,5mm.
- `.rep-niv th` con `white-space:normal; overflow:visible; text-overflow:clip`.

**Pruebas (SEXTO):**
- Filas de datos a 1,9px (antes ~7,5px).
- Adecuación→información a 1,9px; entre bloques 15,1px.
- Criterio→tabla a 1,9px; entre criterios 18,9px.
- Los cuatro niveles completos, con salto de línea en "MEDIANAMENTE / LOGRADO (2)" y
  "LOGRADO CON / DISTINCIÓN (4)".
- Tablas idénticas; texto de Resultados sin cambios.

**Observación:** `.rep-meta` es el **bloque de datos común a ambos informes**, por lo que
su interlineado compacto se aplica también a la introducción del **Informe de Resultados**.
El texto de ese informe no cambia; su bloque de datos solo se ve más compacto.
**Estado:** implementada, aprobada, **consolidada en el checkpoint final**.

#### Microiteración 4 — Ajuste final: adecuaciones, centrado vertical y jerarquía

**Necesidad:**
- "Adecuación: …" y "Sin instrumento." aún se veían separadas.
- Los nombres de nivel de una línea quedaban pegados arriba de su celda.
- Sobraba espacio entre "Rúbrica de X criterios" y el primer criterio, y faltaba entre el
  OA y ese título.

**Decisión de Producto (PO):**
- Espaciado normal dentro de cada adecuación.
- **Centrado vertical real** (por CSS) de los cuatro nombres de nivel, con un centro común.
- Jerarquía espacial: cada encabezado más cerca de lo que introduce que de lo anterior.

**Auditoría:**
- La fila de encabezados toma la altura del nombre de dos líneas.
- Todas las celdas tenían `vertical-align:top` por la regla compartida
  `.rep-niv td,.rep-niv th`.
- OA→título estaba a 0,5mm y título→primer criterio a 2mm.

**Implementación:**
- `.rep-blq > .rep-obj` sin margen, con interlineado 1,25.
- `.rep-blq > .rep-instr-tit` con margen 3mm arriba y 1mm abajo.
- `.rep-niv th` con `vertical-align:middle`.

**Pruebas (SEXTO):**
- Adecuación→"Sin instrumento.": 1,3px entre textos.
- Entre adecuaciones: 15,1px.
- OA→título del instrumento: 11,3px.
- Título→primer criterio: 3,8px.
- Criterio→tabla: 1,9px.
- Entre criterios: 18,9px.
- Los cuatro niveles con el mismo centro vertical (1px de diferencia, que corresponde al
  borde de la celda).
- Tablas idénticas; Resultados sin cambios.

**Estado:** implementada, aprobada, **consolidada en el checkpoint final**.

#### Cierre de las cuatro microiteraciones

**Aprobación del PO:** estado actual del Informe Previo **aprobado** (2026-09-23), con
orden de consolidar, documentar, publicar y cerrar.
**Estado [ACTUALIZADO 2026-09-23]:** las cuatro microiteraciones quedan **IMPLEMENTADAS /
PUBLICADAS / CERRADAS**.
- **Checkpoint de consolidación:** `01cd292` ("Libro: informe UTP previo — cierre del
  desarrollo hasta este punto"), único checkpoint de las cuatro; no hay checkpoints
  individuales.
- **Publicación:** `git push` fast-forward `21c4527..01cd292` a `origin/master`; verificado
  a nivel Git: `origin/master` = `01cd292` y local/remoto sincronizados (0/0). Este cierre
  documental se publica en un commit posterior. No se registró una verificación de la
  página servida por GitHub Pages.
**Pendientes derivados (NO resueltos):** deudas G (rúbricas de adecuaciones), H (listas de
cotejo en el Informe Previo) e I (información del Informe de Resultados). Ver "Deudas
pendientes".
**Nota de gobernanza:** sin cambios de Supabase ni de `CLAUDE.md`. El trabajo del Loop
(`tabs/index.html`, `LOOP-LAB/`, `.claude/launch.json`) queda **fuera**.

---

### Desarrollo paralelo: Observación general de la evaluación (Libro de Clases)

**Fecha:** 2026-09-23
**Necesidad profesional que lo origina:** el profesor necesita registrar, para cada
evaluación completa, una **apreciación general del proceso evaluativo**, distinta de las
notas y de los comentarios por estudiante.
**Ciclo seguido:** auditoría técnica (solo lectura) → **decisión y autorización del PO**
(incluido el cambio de esquema en Supabase) → implementación → SQL ejecutado por el PO →
pruebas contra Supabase real → esta ficha → checkpoint propio.

**Decisiones de producto (PO):**
- Pertenece a una evaluación completa y es independiente de notas, comentarios
  individuales, grupos, OA e instrumentos.
- Tarjeta propia titulada **"Observación general"**, **al final** de la evaluación
  (después de Estudiantes). Se muestra **siempre**, incluso vacía y con la evaluación
  cerrada.
- Texto libre, multilínea, sin límite práctico; conserva los saltos de línea.
- **Guardado:** automático al salir del campo **y** con el botón **"Guardar observación"**.
- **Al cerrar** con cambios sin guardar, se guarda automáticamente antes de cerrar.
- **Cerrada:** congelada; campo y botón deshabilitados; la **base de datos también
  rechaza** modificarla. **Reabierta:** vuelve a ser editable y conserva el contenido.
- **No** aparece en el Informe Previo ni en el Informe de Resultados.

**Solución técnica:**
- **Supabase — `supabase/libro_schema.sql`** (sección nueva "OBSERVACIÓN GENERAL DE LA
  EVALUACIÓN", aditiva e idempotente, **ejecutada por el PO** en el SQL Editor):
  - columna `libro_evaluaciones.observacion_general TEXT NOT NULL DEFAULT ''`; las
    evaluaciones existentes quedan vacías;
  - redefinición de `libro_eval_bloqueo_cerrada()` con los mismos campos protegidos de la
    Etapa 5 **más `observacion_general`**. El trigger existente sigue apuntando a ella.
  - No se tocaron otras reglas, triggers ni tablas. La política RLS `acceso_total` ya cubre
    la columna.
- **`LIBRO/index.html`:**
  - tarjeta nueva al final de `renderDetalle()`;
  - funciones `obsGen*`: borrador `obsGenBorrador` que sobrevive a los redibujados,
    guardado al salir del campo y con el botón, y guardados en cola, uno detrás de otro;
  - `cerrarEval()` guarda la observación antes de cerrar. Si no logra guardarla, **no
    cierra** y avisa.
  - Si la columna no existiera en Supabase, la tarjeta se muestra deshabilitada con un aviso
    y el Libro sigue funcionando.
  - La lectura no cambió: `abrirDetalle` ya trae toda la fila de la evaluación.
  - Los informes no se tocaron.

**Comportamiento abierto / cerrado / reabierto:** editable → congelada en pantalla y en la
base de datos → editable conservando el texto.

**Pruebas (2026-09-23, navegador local contra Supabase real):**
- **Datos de prueba:** una evaluación desechable en CUARTO (26 estudiantes) y otra en cada
  Libro vinculado (ORIENTACIÓN y ENLACE). Las 24 comprobaciones pedidas, OK.
- **Escritura y guardado:**
  - escribir con teclado real, con salto de línea;
  - guardar con el botón;
  - **guardado automático al salir del campo** (clic real fuera);
  - persistencia tras recargar;
  - multilínea (los `\n` se conservan);
  - texto largo: 20.691 caracteres y 200 líneas, idéntico en la base y tras recargar.
- **Redibujados:** el texto sin guardar **sobrevive** a `refrescarDetalle()`, al cambio de
  orden de estudiantes, a la creación de un grupo y a la creación/asociación de un
  instrumento. Mientras tanto, la base conserva lo último guardado.
- **Cierre:**
  - cerrar con la observación modificada (sin salir del campo) → se guardó y luego cerró;
  - cerrada: campo y botón deshabilitados;
  - **la base rechaza** modificar y vaciar la observación de una evaluación cerrada (error
    I12); los demás campos siguen congelados;
  - reabrir → editable y conserva el texto; se editó y se guardó de nuevo;
  - cerrada y vacía → tarjeta visible y vacía.
- **Archivo:** la evaluación cerrada abierta desde Archivo muestra la observación en solo
  lectura.
- **Informes:** la observación no aparece en ninguno. En la evaluación real "Lectura
  rítmica en 6/8" ambos informes salen **idénticos en su HTML completo** a la versión
  publicada.
- **Regresión:**
  - nota puesta desde la tabla + "Guardar notas";
  - grupo creado (1 grupo, 2 integrantes en la base);
  - instrumento directo creado y asociado al OA;
  - **cierre con pendientes** bloqueado en pantalla (26 pendientes) y en la base; la
    observación se guardó igual antes del intento;
  - reapertura;
  - ORIENTACIÓN y ENLACE: 14 alumnos de OCTAVO cada uno, evaluación en su propio contexto,
    observación guardada;
  - la evaluación real de SEXTO carga igual (36 estudiantes, 1 instrumento, 99 resultados).
- **Consola:** un recorrido normal completo (abrir, reabrir, editar, guardar, redibujar,
  informes, cerrar) no produjo errores. Los 400 registrados corresponden a la fase de
  rechazos provocados a propósito: el guard de cierre en la base y los intentos sobre la
  evaluación cerrada. Uno de los cinco no se pudo atribuir con certeza porque la consola no
  guarda la dirección de cada petición; no se repitió en el recorrido normal.
- **Datos:** las 3 evaluaciones de prueba se **eliminaron**. Los 11 conteos de tablas del
  Libro quedaron **idénticos** a los previos (p. ej. 4 evaluaciones, 123 notas,
  151 resultados, 233 matrículas), y las 4 evaluaciones reales quedaron **idénticas campo
  por campo**, con `observacion_general` vacía.
- **Límite de la herramienta:** con el navegador de pruebas sin foco no se dispara el evento
  de salida del campo. El guardado automático se verificó con clic real y el panel
  enfocado; en los pasos sin foco se usó el botón o el cierre.
- **Observado, sin cambio:** al asociar al OA un instrumento incompleto, el Libro recalcula
  la nota desde el instrumento (comportamiento vigente de la Etapa 4), por lo que la nota
  manual de prueba quedó vacía. No es una regresión.

**Estado [ACTUALIZADO 2026-09-23]:** **CERRADO Y PUBLICADO.** Implementado y verificado
contra Supabase real.
- **Checkpoint:** `8fb5b90` (implementación + SQL + esta ficha).
- **Publicación:** `git push` fast-forward `29f5f09..8fb5b90` a `origin/master`; verificado a
  nivel Git: `origin/master` = `8fb5b90` y local/remoto sincronizados (0/0). Esta
  actualización documental se publica en un commit posterior. No se registró una
  verificación de la página servida por GitHub Pages.
**Deudas / pendientes:**
- Si el profesor recarga o cierra la pestaña **sin salir antes del campo**, lo escrito desde
  el último guardado se pierde (no hay aviso al salir de la página). El PO pidió evitar un
  sistema de borradores complejo.
- `CLAUDE.md` no se modificó. **Pendiente para la reintegración (antes de F6B):** registrar
  que `libro_evaluaciones` tiene
  una columna nueva protegida por I12.

**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6H**
(Evaluaciones/UTP) y **F6G** (Libro).
**Nota de gobernanza:** archivos `LIBRO/index.html`, `supabase/libro_schema.sql` y esta
ficha. El trabajo del Loop (`tabs/index.html`, `LOOP-LAB/`, `.claude/launch.json`) quedó
**fuera**.

---

### Microiteración de uso real: Workspace — cierre con clic central + retiro del badge "Demo"

> Entrada **breve** y **separada**: microiteración de UX sobre un módulo activo (Workspace
> PC), surgida en uso real. **No** redefine la política general de pestañas (que sigue
> pendiente de observación, ver la microiteración "cierre de pestaña → Dashboard").

**Fecha:** 2026-09-23
**Módulo / archivo:** Workspace PC — `PC/workspace.html` (única modificación).
**Necesidad observada:**
1. Cerrar las pestañas cerrables con **clic central** del mouse, como en los navegadores.
2. Quitar el badge visual **"Demo"** que aparecía junto a las pestañas.

**Ciclo seguido:** auditoría técnica (solo lectura) → **decisión y autorización del PO** →
implementación → pruebas → esta ficha → checkpoint propio.

**Decisiones de producto (PO):**
- **Clic central sobre una pestaña cerrable → cerrarla**, reutilizando `cerrarTab(key)`.
  - Dashboard y Repertorio (fijas): el clic central no hace nada y no muestra aviso.
  - La ✕, el clic normal, el guardado previo de los Planes y la elección de la pestaña que
    queda activa (incluida la regla que activa Dashboard cuando solo quedan las fijas)
    **no cambian**.
  - Una pestaña inactiva se cierra **sin activarse** antes.
  - Evitar el desplazamiento automático del botón central de Windows.
- **Retirar el badge "Demo"** por completo, sin reemplazo y sin otros cambios visuales.

**Auditoría técnica (resumen):**
- Las pestañas nacen en un único punto, `abrirInstancia()`, con la marca `fijo`. Solo
  Dashboard y Repertorio son fijas; las que se abren desde las apps nunca lo son.
- `cerrarTab()` ya ignora las fijas.
- El clic central no dispara `click` (no activa la pestaña), sino `auxclick`.
- No existen arrastrar y soltar ni otros manejadores del mouse en las pestañas.
- Ningún otro archivo participa.

**Implementación:**
- **Cambio 1:** en `abrirInstancia()`, **solo para pestañas no fijas**:
  - `auxclick` con `button === 1` llama a `cerrarTab(key)`;
  - `mousedown` con `button === 1` hace `preventDefault()`, para evitar el desplazamiento
    automático.
  - Las fijas no reciben estos manejadores, y además `cerrarTab()` las ignora (doble
    protección).
- **Cambio 2:** eliminado el `<span class="demo-badge">Demo</span>` de la barra y su estilo
  `.demo-badge`, que quedó sin uso.
- **No tocado:** el título de la pestaña del navegador ("Workspace (demo) — PROFE") y los
  comentarios internos que dicen "demo". No forman parte del badge visual; queda anotado
  por si el PO quiere revisarlos.

**Pruebas (2026-09-23, navegador local):**
- **Método:** el panel de pruebas no puede hacer un clic central físico, así que se
  enviaron a las pestañas los mismos eventos que genera el mouse (`mousedown` / `mouseup`
  / `auxclick` con el botón central).
- **Resultado de las 13 comprobaciones:**
  1. Central sobre la pestaña cerrable activa → cierra. Si solo quedan las fijas, activa
     Dashboard; con otra adicional a la derecha, activa la vecina (lógica existente).
  2. Central sobre una cerrable **inactiva** → cierra y la activa no cambia.
  3–4. Central sobre Dashboard y sobre Repertorio → no pasa nada; en ellas tampoco se
     bloquea el comportamiento del botón central.
  5. Plan: pestaña con guardado previo (`guardarAlCerrar`) sobre una página vacía,
     registrando cada pedido de guardado:
     - el clic central **pide el mismo guardado previo que la ✕** y cierra;
     - si el guardado **falla**, ni el clic central ni la ✕ cierran, y muestran el mismo
       aviso.
     - No se usó un Plan real, porque su cierre escribe en Supabase y editarlo alteraría
       datos del profesor.
  6. La ✕ funciona igual en pestañas activas e inactivas.
  7. El clic normal sigue activando pestañas.
  8. Desplazamiento automático: el `mousedown` central sobre las pestañas cerrables queda
     bloqueado. El efecto visual del desplazamiento de Windows no se pudo observar con
     eventos simulados.
  9. Central sobre el ícono, el título y la zona de la ✕ → cierra.
  10. El badge "Demo" no aparece; la barra muestra solo "📅 Dashboard · 🎵 Repertorio · +",
      y el estilo `.demo-badge` ya no existe.
  11. Recorrido abriendo Entrenador, Metalófono y 3 Planes, cerrándolos con central y ✕
      mezclados: resultados coherentes y sin marcos de contenido sobrantes (2 al final).
  12. Consola sin errores.
  13. El diff contiene solo los dos cambios.

**Guardado previo de los Planes (aclaración):** `cerrarTab()` pide el guardado a toda
pestaña con `guardarAlCerrar` (los Planes) **sin importar si está activa o inactiva**. Una
pestaña inactiva solo está oculta y su Plan sigue vivo, así que puede responder el pedido de
guardado. Si el Plan no responde en 4 s, se cierra igual (tolerancia existente). Las demás
apps (Entrenador, Metalófono) no tienen ese paso y se cierran directo, igual que con la ✕.
Nada de esto cambió en esta microiteración.
**Validación física con mouse:** el PO informó (2026-09-23) que **realizó la validación
física pendiente** y autorizó la publicación. No se registraron más detalles de esa prueba.
**Título del navegador:** "Workspace (demo) — PROFE" **no se modificó**; no formaba parte
de esta microiteración.
**Estado [ACTUALIZADO 2026-09-23]:** **CERRADA Y PUBLICADA.**
- **Checkpoint:** `78f04d5` (implementación + ficha).
- **Publicación:** `git push` fast-forward `35de1fd..78f04d5` a `origin/master`; verificado a
  nivel Git: `origin/master` = `78f04d5` y local/remoto sincronizados (0/0). Esta
  actualización documental se publica en un commit posterior. No se registró una
  verificación de la página servida por GitHub Pages.
**Nota de gobernanza:** solo `PC/workspace.html` y esta ficha. Sin cambios de Supabase ni
de `CLAUDE.md`. El Loop quedó **fuera**.

---

### Desarrollo paralelo: Gestión semanal de pendientes (Portal)

**Fecha:** 2026-09-23
**Necesidad profesional que lo origina:** los pendientes no terminados quedaban
"olvidados" en clases ya pasadas (34 de 63 al momento de la auditoría) y solo se veían en
el Dashboard. Además, el Dashboard mezclaba 14 pendientes antiguos de SRP/ADMIN (mayo) que
no aparecían en ningún Plan.
**Ciclo seguido:** auditoría técnica del flujo de pendientes (solo lectura) → auditoría
breve + plan técnico → **decisión y autorización del PO** (incluido Supabase) →
implementación → SQL ejecutado por el PO (dos scripts) → pruebas contra Supabase real →
esta ficha → checkpoint propio.

**Decisiones de producto (PO):**
- Se dan de baja los 14 pendientes antiguos de SRP/ADMIN; solo participan los
  `tarea_proxima`.
- **Cierre semanal: jueves 18:00.** Cada pendiente no completado se **traslada** a la
  próxima clase disponible de su mismo contexto. Es el **mismo** pendiente; no se duplica.
- Antigüedad: primer traslado **"(1 sem)"**, luego "(2 sem)", "(3 sem)"… Los pendientes
  ya atrasados parten desde "(1 sem)" en el primer cierre.
- Completar y desmarcar **conserva** la antigüedad; el indicador solo se ve mientras el
  pendiente está activo.
- El indicador aparece en **Dashboard, Plan y Bitácora**, fuera del texto editable.
- Vacaciones y feriados: **fuera de alcance**.

**Solución técnica:**
- **Supabase** (`supabase/schema.sql` §14, aditivo e idempotente; **ejecutado por el PO**
  en dos scripts):
  - baja: `UPDATE pendientes SET estado='descartado'` en los activos que no son
    `tarea_proxima` (14 filas; **no se borran**, se conserva el histórico de SRP);
  - columnas `pendientes.semanas_pendiente` (antigüedad, 0 por defecto) y
    `pendientes.ultimo_cierre` (último cierre que movió la fila);
  - tabla `pendientes_cierres` (una fila por jueves ejecutado; RLS `acceso_total`);
  - función `pendientes_cierre_aplicar(p_cierre, p_ids)`: mueve los `tarea_proxima`
    activos, con texto, cuya clase es ≤ jueves del cierre y que no fueron movidos en ese
    cierre. El destino es la primera fecha posterior al jueves en el horario activo de su
    contexto (sirve para cualquier día; `dia_semana` 0 = lunes). Si esa clase no existe,
    la crea (`UNIQUE contexto_id+fecha`). Un contexto sin horario → no se mueve (queda
    contado);
  - función `pendientes_cierre_semanal(p_ahora, p_ids)`: con candado, ejecuta en orden
    los cierres vencidos (jueves 18:00 **hora de Chile** ya pasado), desde el **primer
    cierre, 2026-09-24**, que no estén registrados. `p_ahora`/`p_ids` solo sirven para
    pruebas (en modo prueba no se registra el cierre);
  - reloj `pg_cron` `pendientes-cierre-semanal`, **cada hora** (`5 * * * *`); la función
    decide si hay un cierre vencido. Creado OK (job 1).
- **`PORTAL/index.html`:**
  - respaldo del reloj: `cierreSemanalPendientes()` llama a la función al abrir el
    Portal, antes de leer pendientes (idempotente; si falla, el Portal sigue igual);
  - Dashboard: filtra `categoria='tarea_proxima'`;
  - Dashboard, Plan ("PENDIENTES DE ESTA CLASE") y Bitácora: indicador "(n sem)" con
    `semIndicador()`, como elemento aparte del texto. En Plan y Bitácora se oculta por CSS
    mientras la fila está completada;
  - `consultaPendientes()`: si la columna nueva no existiera, repite la consulta sin ella
    (retrocompatible; verificado antes de ejecutar el SQL).
- **Garantías:**
  - sin duplicados: solo se cambia `sesion_id` de la misma fila;
  - sin cierre doble: tabla de cierres + candado + guardia por fila `ultimo_cierre`;
  - sin mover completados: `estado='activo'` dentro del mismo `UPDATE`.
- **Sin cambios:** ADMIN, SRP, MEMORIA, Libro, `CLAUDE.md`.

**Pruebas (2026-09-23, navegador local contra Supabase real):**
- **SQL aplicado:** 0 antiguos activos, 63 `tarea_proxima` activos intactos, registro de
  cierres vacío. Llamada real con la hora actual (miércoles) → **no hace nada**.
- **Datos de prueba:** 7 pendientes desechables: pasado CUARTO; OCTAVO en el propio jueves
  del cierre; completado; clase futura; texto vacío; GENERAL sin horario; categoría
  antigua. Más 1 clase GENERAL de prueba.
- **Hora del cierre:** jueves 24/09 17:59 → sin cierre. 18:01 → se movieron **exactamente
  2** (CUARTO 21/09→28/09, OCTAVO 24/09→01/10), ambos "(1 sem)"; 1 contado sin horario.
  No se movieron el completado, el de clase futura, el vacío ni el de categoría antigua.
- **Repetición:** repetir el cierre y **3 llamadas simultáneas** → 0 movidos; mismas filas
  (sin duplicados).
- **Cierres acumulados:** simulación al 01/10 18:30 → se ejecutan en orden los dos jueves;
  CUARTO → 05/10 "(2 sem)", OCTAVO → 08/10 "(2 sem)", el de clase futura → 05/10
  "(1 sem)". Clases de destino creadas una sola vez.
- **Completado:** un pendiente completado no se mueve en un cierre posterior; desmarcado
  conserva "(2 sem)".
- **Camino real del registro, sin tocar datos:** con un cierre registrado a mano, la
  función responde "ya ejecutado" y no hace nada; registro eliminado después.
  **Los 93 `tarea_proxima` reales quedaron idénticos** (clase, estado, antigüedad, texto).
- **Pantallas:**
  - Dashboard: "(2 sem)"/"(1 sem)" junto al texto, sin categorías antiguas;
  - Plan de destino (CUARTO 05/10): ambos con su indicador; completar con clic real lo
    oculta y desmarcar lo muestra (BD: completado→activo, antigüedad 2); editar el texto
    con teclado guarda solo el texto;
  - Bitácora del 28/09: destino "→ lun 5/10" con los mismos pendientes e indicadores.
- **Consola:** sin solicitudes fallidas en una carga limpia del Dashboard. Los 401 que
  aparecen al abrir un Plan son de `eventos_uso`, un hallazgo previo (F5).
- **Datos:** 7 pendientes, 3 clases de prueba (GENERAL 22/09, CUARTO 05/10, OCTAVO 08/10,
  con su presentación en cascada) y la presentación automática creada al abrir el Plan del
  28/09 **eliminados**. No quedan filas "PRUEBA-CIERRE"; el registro de cierres quedó
  vacío.
- **No verificable desde aquí:** que `pg_cron` efectivamente dispare el jueves (no hay
  acceso de lectura a `cron.job`). El **primer cierre real es el jueves 24/09 18:00**; se
  puede confirmar con `select * from pendientes_cierres;`. Si el reloj no corriera, el
  respaldo del Portal ejecuta el cierre al abrirlo.

**Resultado:** los pendientes antiguos de SRP/ADMIN quedaron dados de baja (descartados,
no borrados). Los `tarea_proxima` no completados se trasladan cada jueves 18:00 a la
próxima clase de su contexto, conservando el mismo pendiente, y muestran su antigüedad
"(n sem)" en Dashboard, Plan y Bitácora. Verificado sin duplicados, sin cierres
repetidos, sin mover completados y con los datos reales intactos.
**Estado [ACTUALIZADO 2026-09-24]:** **CERRADO Y PUBLICADO.** Implementado y verificado
contra Supabase real; SQL (dos scripts: estructura/función y reloj `pg_cron`) ejecutado
por el PO.
- **Checkpoint:** `3127ca0` (implementación + SQL + esta ficha).
- **Publicación:** `git push` fast-forward `e4d7ea1..3127ca0` a `origin/master`
  (2026-09-23); verificado a nivel Git (`origin/master` = `3127ca0`, local/remoto
  sincronizados 0/0). **GitHub Pages** reconstruyó ese commit (build `built`);
  `PORTAL/index.html` y `supabase/schema.sql` servidos online son **idénticos** a los del
  commit. No se abrió la página en un navegador.
- **Primer cierre real: pendiente de confirmar.** Al momento de este cierre documental
  (2026-09-24, antes de las 18:00 de Chile), `pendientes_cierres` está vacío, como
  corresponde. El primer cierre real ocurre el jueves 24/09 a las 18:00 y se confirma con
  `select * from pendientes_cierres;`. Sigue vigente lo anotado arriba: no se puede
  verificar desde aquí que `pg_cron` dispare; si no lo hiciera, el respaldo del Portal
  ejecuta el cierre al abrirlo.
- Registro histórico del hito en `AUDITORIA/HISTORIA_HITOS.md` (ya incluía el commit y la
  publicación). El cierre documental se publica en un commit posterior.
**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6B** (Dashboard:
pendientes) y **F6D** (Clase/Planificación).
**Nota de gobernanza:** archivos `PORTAL/index.html`, `supabase/schema.sql` y esta ficha.
`CLAUDE.md` no se modificó; queda para la reintegración registrar la regla del cierre
semanal y la baja de los pendientes antiguos. El Loop quedó **fuera**. Deudas asociadas:
J (ver "Deudas pendientes").

---

### Desarrollo paralelo: Eliminar actividades, OA y adecuaciones (Libro de Clases)

**Fecha:** 2026-09-24
**Necesidad profesional que lo origina:** el profesor no podía eliminar actividades
abiertas creadas por error (evaluaciones, participaciones, entregas), ni quitar el OA o
una adecuación de una evaluación.
**Ciclo seguido:** auditoría técnica breve (solo lectura) → **decisión del PO** (+ una
aclaración: el instrumento del OA se *desasocia*, no se borra) → implementación → pruebas
→ SQL de protección ejecutado por el PO → prueba en BD → esta ficha → checkpoint propio.

**Decisiones de producto (PO):**
- Se pueden eliminar las **tres** actividades abiertas, **aunque tengan datos**: borrado
  **real**, con confirmación fuerte que muestra lo que se pierde.
- **Actividades cerradas no se eliminan:** primero se reabren. La protección existe
  también en la BD.
- **"Eliminar OA"** (hay un solo OA por evaluación): vaciar su texto y **desasociar** su
  instrumento, que sigue en la lista de la evaluación. No hay múltiples OA.
- **Eliminar adecuación**, aunque esté asignada: aviso con estudiantes y grupos afectados.
  Estos vuelven al OA original y se recalcula la nota cuando corresponde. **Bloqueada** si
  un grupo **terminado** depende de ella (hay que reabrirlo primero).

**Implementación:**
- **`LIBRO/index.html`** (nueva sección "ELIMINACIONES"):
  - **Botones:** "Eliminar evaluación/participación/entrega" en la cabecera (solo
    abiertas), "Eliminar OA" bajo el OA original y ✕ en cada adecuación (solo con la
    evaluación abierta).
  - **Confirmación fuerte** (`confirmarEliminacion`): resumen de lo que se pierde
    (estudiantes, notas, comentarios, adecuaciones, grupos, instrumentos aplicados,
    resultados, observación general; o participaron/entregaron) + escribir **ELIMINAR**.
    Otra palabra o cancelar → no se borra.
  - **Borrado:** `borrarActividadAbierta` borra con `estado='abierto'`. Si la actividad se
    cerró en otra ventana, no borra y avisa. Luego vuelve al panel del curso (o a la lista
    en un taller, con `volverAtras`, que además descarta el estado temporal de
    Participación). La cascada existente de la BD borra todo lo dependiente; las
    plantillas no se tocan.
  - **Eliminar adecuación:** primero pasa los grupos y estudiantes afectados al OA
    original, luego borra la adecuación y recalcula la nota de los afectados que quedan
    con instrumento. Es la **misma regla existente** que al cambiar el objetivo de un
    estudiante.
  - **Eliminar OA:** `oa_original=''` + `instrumento_id=NULL` y recalcula, con la misma
    regla que ya usaba el selector "Objetivo → instrumento".
- **Supabase — `supabase/libro_schema.sql`** (sección nueva "ELIMINACIÓN DE ACTIVIDADES",
  aditiva e idempotente, **ejecutada por el PO**): trigger `BEFORE DELETE` en
  `libro_evaluaciones`, `libro_participaciones` y `libro_entregas`
  (`libro_actividad_bloqueo_borrado_cerrada`) que rechaza borrar una actividad cerrada.
  Antes la BD solo impedía modificarlas.

**Pruebas (2026-09-24, navegador local contra Supabase real, datos desechables en CUARTO
y CUERDAS):** todas OK. Las confirmaciones se simularon para poder comprobar el texto
exacto que ve el profesor.
- **Borrado en cascada:** una evaluación abierta con un grupo **terminado** se borra
  completa, sin dejar filas huérfanas (conteos idénticos a los previos).
- **Eliminar evaluación con datos:** 26 estudiantes, 2 con nota, comentario, adecuación,
  grupo, 2 instrumentos, 7 resultados; el resumen lo mostró todo. "eliminar no" y
  cancelar → no se borra; "ELIMINAR" → se borra y vuelve al panel.
- **Participación** (5 participaron) y **entrega** (10 deben entregar, 3 entregaron): se
  borran con todo su detalle.
- **Taller CUERDAS:** tras eliminar vuelve a la lista de participaciones.
- **Actividad cerrada:** sin botones (evaluación: tampoco "Eliminar OA" ni ✕); la función
  se niega. Si otra ventana la cerró, la eliminación se rechaza.
- **Protección en BD (tras el SQL):** borrar directamente una evaluación, una
  participación y una entrega **cerradas** → rechazado con "reábrela primero".
- **Adecuación asignada** (3 estudiantes, 2 de ellos en un grupo que la usaba): los 3 y el
  grupo quedaron en el OA original. Sus notas (7,0 con el instrumento de la adecuación)
  pasaron a pendientes: el instrumento del OA no tenía resultados. La nota manual de otro
  estudiante (5,5) y la de un estudiante del OA (7,0) no cambiaron. La lista se renumera y
  el selector "Objetivo aplicado" se actualiza.
- **Adecuación sin uso:** cancelar no borra; confirmar borra.
- **Grupo terminado:** aviso de bloqueo y nada cambia; la BD también rechaza el borrado
  directo. Tras reabrir el grupo, se elimina.
- **Eliminar OA:** texto vacío, OA sin instrumento, instrumento todavía en la lista. El
  aviso indica cuántos estudiantes quedan sin instrumento.
- **Informes:** el previo ("Objetivo de aprendizaje: (sin texto)") y el de resultados se
  generan sin errores.
- **Regresión:** la evaluación real "Lectura rítmica en 6/8" (SEXTO) carga igual
  (36 estudiantes, 1 instrumento, 99 resultados, informe previo).
- **Datos:** todo lo de prueba **eliminado**; los conteos de 16 tablas (Libro + sesiones)
  quedaron **idénticos** a los previos y las 4 evaluaciones reales quedaron **idénticas
  campo por campo**.

**Resultado:** las tres actividades abiertas, el OA y las adecuaciones se pueden eliminar
según las decisiones del PO. Las actividades cerradas quedaron protegidas contra el
borrado en la interfaz y en la BD. Sin regresiones en las funcionalidades existentes y
sin datos huérfanos.
**Estado [ACTUALIZADO 2026-09-24]:** **CERRADO Y PUBLICADO.** Implementado y verificado
contra Supabase real; SQL de protección ejecutado por el PO.
- **Checkpoint:** `088d5c9` (implementación + SQL + esta ficha).
- **Publicación:** `git push` fast-forward `c4bc6bb..088d5c9` a `origin/master`; verificado
  a nivel Git (`origin/master` = `088d5c9`, local/remoto sincronizados 0/0). **GitHub
  Pages** reconstruyó ese commit (build `built`); `LIBRO/index.html`,
  `supabase/libro_schema.sql` y esta ficha servidos online son **idénticos** a los del
  commit. No se abrió la página en un navegador. El cierre documental se publica en un
  commit posterior.
**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6G** (Libro) y
**F6H** (Evaluaciones).
**Nota de gobernanza:** archivos `LIBRO/index.html`, `supabase/libro_schema.sql` y esta
ficha. `CLAUDE.md` no se modificó; queda para la reintegración registrar que las
actividades abiertas son eliminables y las cerradas están protegidas también contra el
borrado. El Loop quedó **fuera**. Observaciones: deuda K.

---

### Desarrollo paralelo: Repertorio — audio Melodía + Karaoke (EN PAUSA)

> **ESTADO: CONGELADA / EN PAUSA — NO CERRADA** (2026-09-29). Decisiones y plan
> aprobados; **implementación pendiente**. No hay código ni cambios en Supabase de esta
> iteración (ni commits, ni cambios sin commitear). Se retoma ejecutando el plan de abajo.

**Fecha:** auditoría y plan 2026-09-24/29; pausa 2026-09-29.
**Necesidad profesional que lo origina:** una canción puede tener varios audios, pero el
profesor no puede elegir cuál reproducir. Quiere un audio **Melodía** (por defecto) y un
**Karaoke** seleccionable, reutilizando la misma letra y su sincronización (subirá
karaokes con exactamente la misma duración y estructura temporal que la melodía).

**Diagnóstico (auditoría técnica, solo lectura):**
- La sincronización (LRC) vive en el asset `letra` (`synced`), **no** en el audio: es
  reutilizable para cualquier audio de igual duración.
- Todos los reproductores eligen el audio con "el primer `tipo='audio'` que aparezca".
  Con dos audios la elección es **indeterminada**: ya ocurre en 2 canciones.
- Datos al momento de la auditoría: 51 audios en 49 canciones (47 con 1 audio, 2 con 2);
  79 letras, 64 con sincronización.

**Decisiones de producto (PO, aprobadas):**
- Por defecto se reproduce **siempre Melodía**.
- Máximo **1 Melodía + 1 Karaoke** por canción en esta iteración.
- Selector **solo en el Entrenador**.
- **Visor de letras** (en desuso) y **Pizarra** (tendrá una iteración profunda futura):
  **no se modifican**; se registrarán como deudas al implementar.
- La sincronización sigue perteneciendo a la letra; **solo se edita con Melodía**
  seleccionada.
- Los audios únicos actuales se migran como `melodia`.
- **Advertencia** si Karaoke y Melodía difieren en más de ~0,5 s.
- No se implementan relaciones entre subconjuntos de assets ni el modelo futuro de
  Biblioteca.
- **Los dos audios dobles existentes (confirmado):** "con voz" = Melodía, "karaoke" =
  Karaoke:
  - Amenaza de Ultracumbia: Melodía `mu4g4tvcdqb3`, Karaoke `mu4g5ij9qotq`;
  - Severla god level: Melodía `mu4hl18gz8mo`, Karaoke `mu4hmfw8p9l7`.
- **Canción que queda solo con Karaoke (confirmado):** si una canción queda
  temporalmente solo con Karaoke, el Entrenador **reproduce ese Karaoke sin selector**,
  para que la canción no quede sin audio.

**Plan de implementación aprobado (5 etapas):**
1. **Estructura y migración (SQL ejecutado por el PO):**
   - columna `repertorio_assets.rol` (`melodia`|`karaoke`, solo audio);
   - índice único parcial canción+rol (máx. 1+1);
   - 47 audios únicos → `melodia`; los 2 dobles por id según la tabla;
   - verificación: 49 Melodías / 2 Karaokes / 0 sin rol;
   - documentado en `REPERTORIO/supabase_schema.sql`.
2. **Selección determinista:** una función única `audioDe(cancion, rol)`. Melodía = rol
   `melodia`; si no hay, el primer audio no-karaoke por `orden`/fecha. Reemplaza la
   elección en el Entrenador (`abrirEntrenador`, `abrirEntrenadorConConfig`), el modo
   pitch (`entActivarPitch`) y las sesiones (`seConfigurarLoops`).
3. **Subir/editar con tipo:** control Melodía/Karaoke al subir y editar un audio. Se
   bloquea si el tipo ya existe en la canción. Advertencia de duración (> ~0,5 s) al
   subir/editar un Karaoke.
4. **Selector en el Entrenador:** solo si la canción tiene ambos audios; abre siempre en
   Melodía.
   - Al cambiar conserva el punto, la reproducción, la velocidad, los loops y el verso.
   - Con Karaoke, **Sync** desactivado; mientras se edita la sincronización, el selector
     queda bloqueado en Melodía.
   - El audio del modo pitch se guarda en memoria por audio, no por canción.
   - Advertencia de duración al pasar a Karaoke.
5. **Documentación y deudas:** cierre de esta ficha + deudas **L (Visor de letras)** y
   **M (Pizarra)**: siguen con "primer audio"; en la Pizarra las 2 canciones dobles
   pueden seguir sonando en karaoke.

**Pruebas previstas:**
- foto previa de los datos (conteo de assets, huella de la sincronización de todas las
  letras, audios de las 2 canciones dobles);
- canción desechable "PRUEBA-AUDIO" con dos audios generados en el navegador;
- verificar todo lo anterior;
- las 64 sincronizaciones reales deben quedar idénticas;
- borrar los datos y archivos de prueba.

**Pendiente al retomar:**
- ejecutar las etapas 1–5 (el SQL de la etapa 1 lo ejecuta el PO). No quedan decisiones
  de producto abiertas.

**Archivos que se modificarán al implementar:** `REPERTORIO/index.html`,
`REPERTORIO/supabase_schema.sql`, esta ficha. Sin cambios en `PIZARRA/`, el Visor ni
`CLAUDE.md`.

**REANUDADA (PO, 2026-10-08: "quiero implementar ese doble audio").**
- **Revisión previa:** datos sin cambios relevantes (53 audios en 51 canciones; las únicas con dos audios siguen siendo
  Amenaza de Ultracumbia y Severla god level, mismos ids). Columna `rol` aún no existe. Novedad desde la pausa: la
  copia del Entrenador en la Pizarra (espejo, AJ/AR) es el mismo Entrenador → copia también el audio elegido (en
  silencio); la Pizarra propiamente tal (`PIZARRA/`) sigue sin tocarse.
- **Etapa 1:** el SQL quedó en `supabase/repertorio_audio_rol.sql` (convención actual de la carpeta `supabase/`;
  incluye la verificación: melodia 51 · karaoke 2). Lo corre el PO.
- **Etapas 2–4 implementadas (`REPERTORIO/index.html`):** `audiosDe` / `audioDe(c, rol)` (elección determinista;
  solo-karaoke → ese) en `abrirEntrenador`, `abrirEntrenadorConConfig`, `seConfigurarLoops` y el modo pitch (memoria
  por audio, no por canción); siempre abre en Melodía. Botón "🎤 Melodía / 🎶 Karaoke" en el header (solo con los
  dos): conserva punto, reproducción, velocidad, loops y verso; aviso si las duraciones difieren > 0,5 s; con Karaoke
  Sync queda desactivado y no se puede pasar a Karaoke mientras se sincroniza. Subir audio: "Este audio es Melodía /
  Karaoke" (propone el que falta; bloquea si ya existe; aviso de duración al subir un Karaoke). Editar audio: mismo
  campo con las mismas reglas. El panel de la canción muestra "Audio · 🎤 Melodía / 🎶 Karaoke".
**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6E**
(Biblioteca/Repertorio/Recursos).

---

### Desarrollo paralelo: Dashboard — jerarquía visual del calendario

**Fecha:** 2026-09-29
**Necesidad:** en el calendario del Dashboard (tres semanas: pasada, en curso y
siguiente) las tres semanas competían visualmente. El profesor quería que la **semana en
curso** fuera claramente el foco, con las otras dos en segundo plano pero legibles y
activas, que el día de hoy se reconociera de inmediato y que los días se leyeran con su
nombre completo.
**Ciclo seguido:** auditoría técnica breve (solo lectura) → propuesta visual → decisión
del PO → implementación en microiteraciones sucesivas, cada una revisada por el PO en el
navegador → verificación final → esta ficha → checkpoint propio.

**Estado final implementado** (solo se describe lo vigente; las variantes intermedias que
se probaron y descartaron no forman parte del resultado):
1. **Semanas no actuales atenuadas** (pasada y siguiente, solo cuando la semana en curso
   está entre las tres visibles):
   - días con fondo gris muy claro (`#f1f5f9`);
   - clases con texto gris (`#536171`) y fondo neutro (`#e8edf3`);
   - fecha y clases con **desenfoque de 0,9 px** y **saturación al 60 %** (emojis
     incluidos).
2. **Semana en curso:** sin atenuación; conserva su tratamiento previo (fondo celeste,
   borde y título azules).
3. **Nombres completos de los días** en las tres semanas: "lunes 28", "martes 29",
   "miércoles 30", "jueves 01" (se mantiene el número con dos cifras).
4. **Día actual — acento ámbar terroso, no relleno:**
   - card en crema cálida (`#faf3ee`) con **borde fino ámbar `#b45309`**;
   - la fecha, en **pastilla ámbar `#b45309`** con texto blanco (contraste 5,0:1), es la
     principal señal de "hoy";
   - las clases conservan su aspecto azul/celeste;
   - con el cursor encima, la card de hoy no cambia.
5. **Paleta aprobada:** ámbar terroso **`#b45309`**, el mismo tono del indicador
   "(n sem)" del panel de Pendientes del Dashboard, con dos derivados mezclados con
   blanco: crema `#faf3ee` (7 %) y hover `#fdfaf8` (3 %). No se usa el naranja
   `#ea580c`.
6. **Hover por día:** la card bajo el cursor toma un realce cálido casi imperceptible
   (`#fdfaf8`, borde `#ecd4c2`), sin afectar a las otras cards. En una semana atenuada,
   además, **solo esa card recupera nitidez**: sin desenfoque y con color normal; el
   resto de la semana sigue atenuado.
7. **Hover por clase** (sin cambios de comportamiento): la clase bajo el cursor queda
   nítida, con fondo celeste y borde azul.
8. **No existe hover por semana completa:** pasar el cursor sobre una semana atenuada no
   la desatenúa.
9. **Navegación:** si al navegar la semana en curso no está entre las tres visibles, no se
   aplica la atenuación.

**Implementación:** solo `PORTAL/index.html`.
- Un bloque de estilos del calendario.
- En `renderCalSemanas()`, tres líneas nuevas:
  - `CAL_DIA_NOMBRE` (reemplaza `CAL_DIA_ABBR`);
  - la clase `hoy` en la card del día actual;
  - la marca `con-actual` en el calendario cuando la semana en curso está visible.
- Sin cambios en tamaños, distribución, navegación de semanas, clics hacia el Plan,
  panel de pendientes, Plan, datos, Supabase ni otras páginas.

**Verificación (navegador local, mouse real):**
- semana en curso nítida y las otras dos atenuadas (0,9 px / 60 %), legibles;
- nombres completos sin cortes ("miércoles 30" ocupa 68 px de 148 px, también a 900 px de
  ancho);
- día actual con crema, borde y pastilla ámbar, y sin cambio al pasar el cursor;
- hover de día en la semana en curso y en una semana atenuada (solo esa card recupera
  nitidez);
- hover de clase en una semana atenuada y dentro del día actual;
- el cursor sobre el título de una semana atenuada no la desatenúa;
- sin atenuación al navegar fuera de la semana en curso; reaparece al volver;
- un clic en una clase atenuada sigue abriendo su Plan;
- consola sin errores.

**Estado:** **CERRADA — implementada, verificada y publicada.** El checkpoint es el
commit de cierre que contiene esta ficha ("Dashboard: cierre de la jerarquía visual del
calendario"), publicado con `git push` a `origin/master` y servido por GitHub Pages.
**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6B** (Dashboard).
**Nota de gobernanza:** sin cambios de Supabase ni de `CLAUDE.md` (decisión puramente
visual; `CLAUDE.md` no describe la apariencia del Dashboard). El Loop quedó **fuera**. El
problema posterior de recorte (*clipping*) del calendario **no** forma parte de esta
iteración; se tratará como un desarrollo aparte.

**Deuda registrada tras el cierre (2026-09-29) — PENDIENTE DE DISEÑO: tratamiento de las
semanas fuera del horizonte inmediato.**
- **Qué queda sin definir:** la jerarquía visual se diseñó para el horizonte inmediato
  (semana pasada, en curso y siguiente). Falta decidir cómo se ven las semanas **más
  lejanas** al presente cuando el profesor navega hacia ellas: qué jerarquía tienen
  respecto de la semana en curso y de las semanas inmediatamente anterior y siguiente.
- **No forma parte** de la implementación cerrada.
- **No es una decisión:** lo que hoy ocurre al navegar (punto 9: sin semana en curso
  visible no se atenúa nada) es solo el comportamiento actual.
- Requiere una **futura decisión de producto/diseño del PO**; su implementación será una
  iteración posterior.
- Esta deuda **no reabre** la iteración, que sigue cerrada, implementada, verificada y
  publicada.

---

### Microiteración: Libro de Clases — nombres de PDF UTP

**Fecha:** 2026-09-30
**Estado:** **CERRADA — implementada, verificada y publicada.**
**Problema original:** los dos PDF UTP del Libro (Informe Previo "Instrumento de
Evaluación" e "Informe de Resultados") se guardaban con un nombre genérico, **"Libro de
Clases.pdf"**. Dentro del Workspace, el cuadro "Guardar como PDF" proponía **"Workspace
(demo) — PROFE"**.
**Causa:**
- "Guardar como PDF" propone el título de la **ventana principal**. Dentro del Workspace
  esa ventana es el Workspace, no el Libro (que corre en un iframe).
- Con el sistema abierto como archivo local (`file://`), el navegador trata cada archivo
  como un sitio distinto y **el Libro no puede modificar el título del Workspace**
  directamente.

**Ciclo seguido:**
1. Auditoría y propuesta.
2. Decisión del PO sobre el formato.
3. Primera implementación: título temporal del documento.
4. Prueba física: en el Workspace seguía proponiendo "Workspace (demo) — PROFE".
5. Auditoría de la causa (`file://`).
6. Solución por `postMessage` aprobada por el PO.
7. Implementación y pruebas.
8. **Verificación física del PO en Brave:** correcta.
9. Esta ficha y checkpoint propio.

**Formatos finales (todo en MAYÚSCULAS, conservando tildes y Ñ):**
- `DD-MM-YY - CURSO - ASIGNATURA - RÚBRICA`
- `DD-MM-YY - CURSO - ASIGNATURA - LISTA DE COTEJO`
- `DD-MM-YY - CURSO - ASIGNATURA - RESULTADOS`
- Ejemplo: `22-09-26 - 6TO - MÚSICA - RÚBRICA`.

**Reglas de cada parte:**
- **Fecha:** la de la **evaluación** (no la de impresión), en formato DD-MM-YY.
- **Curso:** se normaliza según la tabla implementada: PRIMERO→1RO, SEGUNDO→2DO,
  TERCERO→3RO, CUARTO→4TO, QUINTO→5TO, SEXTO→6TO, SÉPTIMO→7MO, OCTAVO→8VO.
  - PREKÍNDER y KÍNDER se conservan; también se reconoce la forma "N° BÁSICO".
  - Un curso fuera de la tabla conserva su nombre visible en mayúsculas (no se inventan
    abreviaturas).
  - En un Libro vinculado (Orientación, Enlaces) el curso es el de la población (8VO).
- **Asignatura:** la del informe (`informeAsignatura()`), en mayúsculas: MÚSICA,
  ORIENTACIÓN, ENLACES.
- **Tipo** (solo Informe Previo): el del instrumento asociado al OA y a las adecuaciones.
  - Casos que el formato del PO no especificaba, resueltos así en la implementación:
    - sin instrumento asociado → `INSTRUMENTO DE EVALUACIÓN`;
    - con ambos tipos → `RÚBRICA Y LISTA DE COTEJO`.
- **Caracteres no válidos en Windows** (`\ / : * ? " < > |`): se reemplazan por "-".

**Solución implementada:**
- **`LIBRO/index.html`:** `imprimirInforme()` genera el nombre (`informeNombreArchivo()`)
  y lo pone como título del Libro. Luego:
  - **dentro del Workspace:** envía por `postMessage` el pedido `ws-titulo-ventana`,
    **espera la confirmación** (`ws-titulo-ventana-ok`) y recién entonces llama a
    `window.print()`. Si no hay respuesta en 1,5 s, imprime igual para no bloquear;
  - **fuera del Workspace:** imprime de inmediato con su propio título.
  - Al terminar la impresión, **también al cancelar** (`afterprint`), o al cerrar el
    informe, restaura el título del Libro y pide `ws-titulo-ventana-restaurar`.
- **`PC/workspace.html`:** el canal `postMessage` existente (que solo acepta mensajes de
  sus propios iframes) suma `ws-titulo-ventana` (cambia el título de la ventana, guarda el
  original y confirma) y `ws-titulo-ventana-restaurar` (vuelve a "Workspace (demo) —
  PROFE").
- **Funciona también en `file://`**, porque no depende de acceder a la otra ventana, sino
  del intercambio de mensajes.
- **Sin cambios:** contenido y diseño de los informes, cálculos, notas, instrumentos,
  otras funciones del Libro, Supabase.

**Verificación:**
- **Navegador de pruebas** (título de la ventana principal en el instante de imprimir):
  - Workspace: Rúbrica, reimpresión tras cancelar, Lista de cotejo (tipo simulado solo en
    memoria) y Resultados, todos con el nombre correcto; tras cancelar, el Workspace vuelve
    a "Workspace (demo) — PROFE";
  - Libro abierto directamente: nombre correcto e impresión inmediata;
  - otros cursos: 3RO; Libro vinculado: 8VO · ORIENTACIÓN;
  - consola sin errores; ningún dato creado ni modificado.
- **Verificación física del PO en Brave**, con el sistema abierto como archivo local
  (`file://…/PC/workspace.html` → Libro → Informe → Guardar como PDF): **el cuadro real
  propone el nombre correcto.**

**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6H**
(Evaluaciones/UTP).
**Nota de gobernanza:** archivos `LIBRO/index.html`, `PC/workspace.html` y esta ficha. Sin
cambios de Supabase ni de `CLAUDE.md`. **Para la reintegración:** `CLAUDE.md` §3
enumera los mensajes del canal `postMessage` del Workspace (`ws-abrir`, `ws-titulo`,
`ws-guardar`/`ws-guardado`); habrá que sumar `ws-titulo-ventana` /
`ws-titulo-ventana-restaurar`, hoy documentados en el propio `workspace.html`. El Loop
quedó **fuera**.

---

### Desarrollo paralelo: Metalófono Web — Etapa 1: modo alumno (celular)

**Fecha:** 2026-09-30
**Estado:** **CERRADA — implementada, validada físicamente por el PO y guardada en su
checkpoint Git.** La **Etapa 2** (compartir por link) **NO está implementada**; ver el
final de esta ficha.
**Objetivo / necesidad:** que un niño pueda abrir desde su celular, en casa, una melodía
del Metalófono y practicarla sin configurar nada. La Etapa 1 construye el **modo
alumno**; la Etapa 2 construirá el **link compartible** desde el Repertorio.
**Punto de partida:** el Metalófono era un solo archivo pensado para PC
(`METALÓFONO APP/METAL21 (ALPHA).HTML`). Tenía 25 placas, reproducción con luces,
precuenta configurable, práctica ("Pool de notas" y "Melodía sin ritmo"), cifrado,
colores y pantalla completa, y abría un MIDI desde un archivo o con `?midi=<url>` (así lo
abren el Repertorio y el Portal).

**Arquitectura:**
- **Mismo archivo, dos modos.** `?modo=alumno` activa el modo alumno. Todo lo nuevo
  depende de la clase `html.modo-alumno` o de `MODO_ALUMNO`. No hay una segunda
  aplicación ni un segundo motor de audio.
- **Carga en modo alumno:** `?a=<id del asset metalofono del Repertorio>` → descarga el
  MIDI **público** `…/storage/v1/object/public/repertorio-assets/midi/<id>.mid` y usa el
  cargador existente (`cargarMidiBuffer`).
  - **Sin Supabase:** no carga `supabase/config.js` ni consulta tablas.
  - El ID solo admite letras y números.
  - Link incompleto o MIDI inexistente → mensaje en la pantalla de inicio.
- **Nombre visible:** `?n=<nombre>`; si falta, el nombre guardado dentro del MIDI.
- **Móvil:** el modo alumno agrega por JS la etiqueta viewport y `color-scheme: only
  light`. El modo profesor no las recibe.

**Decisiones de producto cerradas (PO) — no reinterpretar:**
- **Instrumento completo siempre:** 25 placas (15 naturales + 10 sostenidos). **No** se
  reduce al rango de la melodía.
- **Orientación horizontal:** en vertical, pantalla "Gira tu celular 🔄".
- **Inicio:** nombre de la melodía y botón grande **"Tocar"**, que habilita el audio (el
  celular exige un primer toque).
- **Barra superior** (una fila, en este orden):
  - 🎯 Práctica;
  - nombre de la melodía (secundario; se acorta con "…" si no cabe);
  - velocidad **− · valor · +**;
  - ▶ REPRODUCIR / ⏹ DETENER.
  - **Sin** el badge "¡Listo para tocar!".
- **Colores:**
  - Práctica apagada = **gris**; encendida = **naranja** (mismo texto, sin anillo ni
    brillo);
  - Reproducir disponible = **naranja**; durante la Práctica = **gris y bloqueado** (no
    inicia la reproducción); vuelve a naranja al apagar la Práctica;
  - − y + = **naranjas**;
  - el **valor de velocidad** no es botón: neutro, no editable, sin foco ni clic; solo −
    y + lo cambian;
  - bloqueado = gris; mismo color al tocar (sin el gris de hover del modo profesor).
- **Precuenta siempre obligatoria**, sin control. No lee ni escribe la preferencia del
  profesor (`metal_precuenta`).
  - El velo se mide sobre el **área real del instrumento** (unidades de contenedor
    `cqh`), así que no desborda en celulares.
  - Tiene un **retiro garantizado** al entrar la melodía (reloj de audio +
    temporizador), porque el retiro original (`Tone.Draw`) puede descartarse si el
    navegador no dibuja a tiempo.
- **Práctica del alumno ("melodía sin ritmo"):**
  - **un toque = una posición**: el 1.er toque ilumina la nota 1 y cada toque pasa directo
    a la siguiente, **sin** el paso "apagar";
  - nota **repetida** consecutiva: se apaga y se reenciende tras **200 ms fijos**
    (interno, no configurable); un toque durante esa pausa completa la nota y avanza;
  - al terminar, a los **2 s** la Práctica se apaga sola y Reproducir queda disponible;
  - apagar la Práctica durante una pausa cancela todo lo pendiente.
- **Cifrado y colores del instrumento:** los predeterminados, sin controles.
- **Ocultos en modo alumno:** Nuevo MIDI, Modo Práctica/Pool de notas, Cifrado, Colores,
  Precuenta, Pantalla completa y el deslizador de velocidad.
- **Robustez ante zoom:** todas las medidas del modo alumno usan una unidad proporcional
  `--u = min(100dvh/390, 100vw/844)` (referencia: celular horizontal 844×390).
  - Con cualquier zoom se mantiene la misma composición: barra al 11,3 % del alto y los
    mismos controles en las mismas posiciones.
  - La altura de las placas se recalcula por JS (`alumnoAjustarPlacas`, con
    `ResizeObserver`).
  - No se bloquea el zoom del navegador.
- **Modo oscuro del sistema:** no altera la apariencia (`color-scheme: only light`).

**Rendimiento (común a ambos modos, sin cambio funcional):**
- **Diagnóstico:** el motor es liviano (procesar el MIDI ~1 ms; preparar la reproducción
  ~1 ms). La lentitud venía de la cadena de carga:
  - librerías pedidas **sin versión**, con una redirección que caducaba a los 60 s y que
    bloqueaba la página;
  - el MIDI se pedía recién después.
- **Cambios:**
  - librerías con **versión fija**, las mismas que ya se usaban (Tone.js 15.1.22 y
    @tonejs/midi 2.0.28): caché de un año, sin redirección;
  - **descarga anticipada del MIDI** en el `<head>`, en paralelo con las librerías y
    reutilizada por el cargador. Aplica a `?a=` (alumno) y a `?midi=` (profesor); sin
    melodía no descarga nada.
  - Resultado: el MIDI se pide a ~15–20 ms en vez de ~474 ms, una sola vez.
- **Sin tocar a propósito** (cambiaría el aspecto visual o arriesga el primer sonido):
  - el brillo de las placas al sonar (sombras de hasta 220 px) y el "latido" animado de la
    Práctica, que son lo más costoso de dibujar;
  - el momento en que se prepara el motor de audio;
  - la duración de la precuenta.

**Separación del modo profesor:** sin cambios de comportamiento.
- Barra de 70 px, todos sus controles, mensaje de estado, precuenta configurable.
- Su propia "Melodía sin ritmo" con la secuencia antigua (mostrar → apagar → siguiente).
- **La lógica de Práctica del alumno no se traslada al profesor** sin decisión del PO.
- Solo recibe las dos mejoras de rendimiento.

**Archivos modificados:** solo `METALÓFONO APP/METAL21 (ALPHA).HTML`, más esta ficha,
`AUDITORIA/HISTORIA_HITOS.md` y `CLAUDE.md` (protocolo de links y fila del Metalófono).
Sin cambios de Supabase ni de otros módulos.

**Pruebas:**
- **Validación física del PO** (celular real): funcionamiento general, composición, zoom,
  estados de Práctica, Reproducir bloqueado en Práctica, valor de velocidad no editable,
  nueva secuencia de Práctica y carga inicial mejorada.
- **Navegador de pruebas** (Claude):
  - vertical/horizontal;
  - zoom simulado 50/75/100/125/150/175 % y pantallas de otras proporciones (568×320,
    640×260, 360×180): sin scroll, cortes ni superposiciones, 25 placas dentro, precuenta
    contenida;
  - modo oscuro simulado;
  - Práctica con una triple repetición real (Sol♯×3) y las 33 notas sonando una vez cada
    una;
  - link inválido;
  - modo profesor sin melodía y con `?midi=`;
  - mediciones de carga y reproducción.
- **No realizadas:** prueba en **iPhone** (sin registro); simulación de zoom que agranda
  **solo el texto**. El zoom se probó como reducción del espacio disponible.

**Limitaciones conocidas:**
- La dirección del MIDI asume la extensión `.mid`: una melodía está guardada como `.MID`
  (ver Etapa 2).
- Un MIDI sin cifra de compás no se reproduce en modo alumno, porque la precuenta es
  obligatoria y el aviso del estado está oculto. Se resolverá impidiendo compartirlo
  (Etapa 2).

**Etapa 2 — decisiones tomadas por el PO al cierre de la Etapa 1** (registro histórico;
la Etapa 2 ya está **implementada**: ver la ficha siguiente, "Metalófono Web — Etapa 2"):
- **Link permanente:** `https://patolastra.github.io/profe-apps/m/?a=<ID>&n=<nombre>`.
  - Siempre apunta a la versión en línea.
  - `n` codificado (espacios, tildes, caracteres especiales).
- **`m/index.html`:** página mínima que **solo redirige** a
  `../METALÓFONO APP/METAL21 (ALPHA).HTML?modo=alumno&a=…&n=…`. No es una aplicación.
- **Botón "Compartir"** en `REPERTORIO/index.html`, en las tarjetas de melodías
  `metalofono` (zona de `assetItemHTML`), **solo si están PUBLICADAS**.
  - Usa el menú nativo de compartir (`navigator.share`) o, si no existe, copia el link.
- **Identificador:** el ID del asset del Repertorio. Sin tablas, permisos ni Supabase
  nuevos.
- **Antes de compartir:**
  - el Repertorio verifica que el MIDI tenga **cifra de compás**, sin cargar el motor de
    audio; si no la tiene, **no se comparte** y se informa el motivo;
  - se usa la **extensión real** del archivo del asset, porque existe
    `midi/mrj8x2fagmcu.MID` ("MELODÍA VOCAL 2 DINOSAURIO ANACLETO"). **No** renombrar
    archivos del almacenamiento. Esto probablemente exige que el modo alumno acepte la
    extensión (a definir al implementar).
- **Datos al cierre de la Etapa 1:** 21 melodías `metalofono`, **todas en borrador**. El
  botón no aparecerá hasta que el PO publique alguna (esperado).

**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6E**
(Biblioteca/Repertorio/Recursos) y **F6J** (Creación de recursos/apps).
**Nota de gobernanza:** el Loop (`tabs/index.html`, `LOOP-LAB/`, `.claude/launch.json`)
quedó **fuera** del checkpoint.

---

### Desarrollo paralelo: Metalófono Web — Etapa 2: compartir melodías desde el Repertorio

**Fecha:** 2026-09-30
**Estado:** **CERRADA — implementada, probada técnicamente, probada físicamente en celular Android
y aprobada por el PO (2026-09-30).** La prueba física incluyó abrir una melodía cuyo
archivo está guardado como `.MID`. Checkpoint de implementación: `093af2a`; cierre
documental en su propio commit.
**Objetivo / necesidad:** que el profesor mande a sus alumnos, con un link corto, una
melodía del Metalófono para practicar en el celular (modo alumno de la Etapa 1).
**Punto de partida:** checkpoint de la Etapa 1 (`bba8f96`), verificado antes de empezar:
local = remoto y GitHub Pages sirve exactamente ese commit.

**Qué se implementó:**
- **Link permanente:** `https://patolastra.github.io/profe-apps/m/?a=<ID>&n=<nombre>`.
  - `a` = ID del asset `metalofono` del Repertorio.
  - `n` codificado para URL (`encodeURIComponent`: espacios, tildes, "—", "#"…).
  - Siempre apunta a la versión en línea, aunque se comparta desde una copia local.
- **`m/index.html`:** página mínima que solo redirige (`location.replace`) a
  `../METALÓFONO APP/METAL21 (ALPHA).HTML?modo=alumno&a=…&n=…`. No carga librerías ni
  consulta nada.
- **Botón "🔗 Compartir"** en `REPERTORIO/index.html` (`assetItemHTML`), **solo** en assets
  `metalofono` con estado **publicado**. Aparece o desaparece al cambiar el estado desde el
  badge P/B/E/A (el panel ya se redibuja).
- **Al compartir** (`compartirMetalofono`):
  1. Descarga el MIDI con su **dirección real** (`storage_path`, con la extensión real) y
     verifica la **cifra de compás** con un lector mínimo de eventos MIDI
     (`midiTieneCifraCompas`, meta evento `FF 58`), sin cargar el motor de audio. El
     resultado se recuerda por asset durante la sesión.
  2. Sin cifra de compás → **no comparte** y avisa: "No se puede compartir esta melodía:
     al MIDI le falta la cifra de compás…".
  3. Con `navigator.share` → menú nativo de compartir. Sin él → copia el link al
     portapapeles ("Link copiado"). Cancelar el menú no muestra error; si el navegador
     exige un toque reciente, pide volver a tocar Compartir.

**Decisiones del PO tomadas durante la implementación (2026-09-30):**
- **Extensión del MIDI — "probar ambas".** El link aprobado no lleva extensión y el modo
  alumno no consulta la base de datos. Por eso el modo alumno pide `<id>.mid` y, **si no
  existe**, `<id>.MID`. El link queda exactamente como se aprobó y no se renombran
  archivos del almacenamiento.
  - Aplica **solo al modo alumno**. El modo profesor (`?midi=`) sigue con una única
    descarga, sin segundo intento.
  - Único cambio en el Metalófono: la función de descarga `metalDescargarMidi`, que usan
    la descarga anticipada y el cargador. La UX aprobada del modo alumno no cambia.
- **Nombre visible (`n`) — "Canción — etiqueta".** Ej.: "El Crack — Parte 1, en C". Si
  el asset no tiene etiqueta, solo el nombre de la canción.

**Archivos modificados:** `REPERTORIO/index.html`, `METALÓFONO APP/METAL21 (ALPHA).HTML`,
`m/index.html` (nuevo), más esta ficha, `AUDITORIA/HISTORIA_HITOS.md` y `CLAUDE.md`
(protocolo de links). Sin tablas, permisos ni cambios de Supabase.

**Pruebas (navegador de pruebas, Claude):**
- `m/?a=mrj8x2fagmcu&n=…` (la melodía `.MID`): redirige al modo alumno, `.mid` responde
  400 y `.MID` 200, la melodía carga (54 notas, 4/4) y el nombre con tildes, "—" y "#"
  llega intacto.
- Melodía `.mid` normal: una sola descarga, carga correcta.
- ID inexistente → "No se pudo cargar la melodía."; `m/` sin `a` → "Link incompleto".
- Modo profesor con `?midi=`: una sola descarga, carga igual que antes; con un `.mid`
  inexistente, el mismo error de siempre (sin segundo intento).
- Lector de cifra de compás: coincide con `@tonejs/midi` (la librería del Metalófono) en
  las **21 melodías reales** (todas tienen cifra) y en MIDIs sintéticos con y sin cifra
  (incluye running status) y en un archivo no MIDI.
- Botón: 0 botones con las 21 en borrador. Con una melodía marcada publicada **solo en la
  memoria del navegador** (sin escribir en la base): aparece "🔗 Compartir"; con
  `navigator.share` simulado recibe título y link correctos; sin él copia el link y
  muestra "Link copiado"; forzando "sin cifra" no comparte y muestra el aviso. Estado
  restaurado y página recargada al terminar.
- **No realizadas:** menú nativo de compartir real (el navegador de pruebas no lo tiene) y
  prueba en celular/iPhone → quedan para la **validación física del PO**.

**Validación física del PO (2026-09-30):** realizada en celular **Android**; funciona correctamente,
incluida la melodía guardada como `.MID`. **Etapa 2 aprobada.** **iPhone: sin probar**
(pendiente de validación, igual que en la Etapa 1).
**Deuda derivada (no resuelta):** densidad del menú de acciones de los assets; ver
"Deudas pendientes", punto **L**.
**Relación con el Bosquejo:** funcionalidad adelantada; encaja en **F6E** y **F6J**.
**Nota de gobernanza:** el Loop (`tabs/index.html`, `LOOP-LAB/`, `.claude/launch.json`)
quedó **fuera** del checkpoint.

---

### Desarrollo paralelo: Modo Clase — Pasos 1 y 2: "Comenzar clase", temporizadores y Pizarra en el proyector

**Fecha:** 2026-10-04 / 05
**Estado:** **CERRADOS — Paso 1 y Paso 2 implementados, validados físicamente por el PO
(proyector en "Extender", versión en línea) y publicados.** Tabla `clase_tiempos` creada
por el PO en Supabase y verificada (lectura/escritura). El Modo Clase como línea sigue
abierto: próximos pasos y deudas al final de esta ficha.
Primer desarrollo bajo la marcha blanca sin ChatGPT (Notion: *Modo live para clases*).
**Necesidad profesional que lo origina:** un modo "en vivo" para la clase, con el
Planificador como centro de operaciones del profesor y la Pizarra en el proyector
(pantallas en **Extender**). Primer paso pequeño: medir el **tiempo de clase** y el
**tiempo perdido**, y mostrar el tiempo perdido a los alumnos.
**Funcionalidad aprobada (alcance del Paso 1):**
1. En el Planificador, el botón "📽️ Presentar" pasa a **"Comenzar clase"**: abre la
   Pizarra y comienza la clase. **Deja de abrir el Entrenador** en una segunda ventana
   (el navegador siempre la bloqueaba).
2. En el Planificador, dos temporizadores siempre visibles mientras dure la clase:
   - **Tiempo de clase:** parte solo, acumulativo, no se pausa; termina al terminar la clase.
   - **Tiempo perdido:** parte en 00:00, acumulativo, se inicia/detiene con
     **Ctrl + Shift + Espacio** (desde el Planificador o la Pizarra), cuantas veces se quiera.
3. Mientras el tiempo perdido corre, la Pizarra lo muestra **encima, muy grande,
   parpadeando entre rojo y verde**; al detenerlo desaparece y la Pizarra sigue donde estaba.
   El tiempo de clase **no** se proyecta.
4. El botón cambia a **"Terminar clase"**, que pide confirmación con la **clave del
   sistema** (día del mes; a cambiar en V1).
5. Al terminar, se guardan ambos tiempos de esa sesión (**nuevo espacio en la base de
   datos, autorizado por el PO**). Se consultan en una sección plegable nueva
   **"DATOS DE LA CLASE"** en el panel izquierdo del Planificador (separada de la bitácora).
6. Si algo se cierra por error y se reabre, los tiempos **siguen donde iban**.
**Decisiones del PO (2026-10-04):** recorrido del modo = sigue el plan con saltos libres;
tiempos = "estadísticas de la clase", no bitácora; Pizarra como **ventana aparte**
(proyector) — indiferente para el PO si existe un "espejo" para operar la proyección
desde su pantalla (idea futura, fuera de este paso); nombre "Comenzar clase" provisorio;
"tiempo de juego" (relación con el tiempo perdido) postergado.
**Relación con la arquitectura actual:** Planificador (`PORTAL/`) + Pizarra (`PIZARRA/`);
Pizarra ya tiene control remoto por celular y un temporizador de cuenta regresiva, que no
se tocan.
**Relación con el Bosquejo Conceptual V1:** adelanta parte de **F6D (Clase)** y **F6F (Pizarra)**.
**Implementación (técnica):** `comun/clase-vivo.js` (nuevo, compartido): estado de la
clase en `localStorage` (marcas de tiempo → sobrevive a cierres/recargas y funciona sin
internet; las ventanas se enteran por el evento `storage`), atajo global en fase de
captura (no dispara el Espacio = avanzar/reproducir), cola de registros por subir.
Incluido en Planificador, Pizarra, Libro, Repertorio/Entrenador y Workspace. Planificador:
botón Comenzar/Terminar clase, temporizadores en la barra, botón 📽️ para reabrir la
Pizarra (ventana con nombre fijo; desde el Paso 2, `profe-proyeccion`), modal con clave, sección DATOS DE LA
CLASE en el registro de clase anterior (cerrada por defecto). Pizarra: capa del tiempo
perdido (parpadeo rojo/verde, no bloquea clics). Tabla nueva `clase_tiempos`
(sesion_id, inicio, fin, tiempo_clase_seg, tiempo_perdido_seg, episodios_perdido; RLS
acceso_total); varias filas por sesión permitidas.
**Pruebas (Claude, navegador de pruebas):** comenzar → estado creado y Pizarra abierta;
atajo en la Pizarra muestra/oculta la capa sin mover la diapositiva (Espacio solo sigue
avanzando); clic en 🎮 desde otro Planificador → la capa aparece en la Pizarra; reabrir el
Planificador conserva los tiempos; clave errónea no termina, correcta termina y deja el
registro en cola (tabla aún no creada → aviso correcto). Datos de prueba borrados. No
probado: dos pantallas reales, ni abriendo desde archivos locales.
**Paso 2 — Pizarra en el proyector (2026-10-04, IMPLEMENTADO; falta prueba física del PO):**
aprobado por el PO tras evaluar la viabilidad de la nota "Modo live" (dos vistas, ventana
aparte, detección de pantallas, asignación manual, Flip, degradación progresiva).
- Con permiso del navegador para manejar pantallas (Window Management API: Chrome/Edge;
  **Brave por probar**), "Comenzar clase"/📽️ abre la Pizarra como ventana sin barras en
  el proyector. Regla: pantalla recordada **en ese computador** (por nombre); si no está
  conectada, la primera que **no es la principal**. Al abrirse, la Pizarra también se
  ubica sola si quedó en la principal.
- **↔** en el Planificador (solo con permiso y clase en curso) pasa la Pizarra a la otra
  pantalla; si queda en una no principal, ese computador la recuerda. No mueve la
  ventana del Planificador (el navegador no lo permite) — aceptado por el PO.
- Pantalla completa: sigue siendo con F (el navegador exige un gesto) — aceptado por el PO.
- Sin la función o sin permiso: todo como antes (Windows + Shift + flecha). La primera
  vez el navegador pregunta si se autoriza; queda guardado.
- Código: `comun/clase-vivo.js` (bloque `Proyeccion`), Planificador (`abrirPizarra`,
  botón ↔), Pizarra (escucha ↔ y se ubica al abrir).
- **Corrección tras la primera prueba física (falló en Brave y Chrome):** diagnóstico con
  página temporal `comun/diagnostico-pantallas.html`. Chrome entrega datos reales y puede
  abrir una ventana en el proyector; **Brave con escudos entrega pantallas falsas** (sin
  nombre, tamaño 0, misma posición). Causas propias corregidas: (1) el Workspace no
  delegaba `window-management` al iframe del Planificador; (2) la primera apertura era una
  pestaña normal y al reabrir se reutilizaba (no se puede mover). Ahora la Pizarra se abre
  siempre como ventana emergente (`profe-proyeccion`), el destino se elige evitando la
  pantalla del Planificador, se ignoran pantallas de tamaño 0, y la Pizarra se reubica
  sola al cargar según el destino que dejó el Planificador.
- **Causa final del fallo en la prueba física:** el PO abría el Workspace como archivo local
  (`file://`); el permiso de pantallas estaba concedido solo en la versión en línea. Desde
  la versión en línea, **funciona: la Pizarra se abre en el proyector (validado por el PO,
  Brave con escudos bajos)**. Recomendación al PO: usar siempre la versión en línea.
- Barra del Planificador: con clase en curso (📽️ y ↔ extra) el título y los botones se
  partían en dos líneas en pantallas de ~1536 px; ahora nunca se parten y los tamaños se
  ajustan al ancho (probado a 1536 y 1280 px). Segundo reporte del PO (seguía partida):
  red de seguridad — si la barra no cabe en una línea, los botones Libro/Repertorio/
  Bitácora/Remoto quedan solo con ícono (nombre en el globo); se recalcula al cambiar el
  ancho real de la barra.
- ↔: la Pizarra quedaba detrás del navegador al llegar a la pantalla del profe; ahora el
  Planificador la trae al frente con el mismo clic (y la Pizarra pide foco al moverse).
  Segundo reporte (seguía quedando detrás): ahora el **Planificador** mueve la ventana y la
  trae al frente dentro del mismo clic (obtiene la ventana existente por su nombre, sin
  recargarla); la Pizarra emite un latido para no abrir una ventana en blanco si no está.
- Pruebas (Claude): solo el camino sin permiso (navegador de pruebas de una pantalla):
  la Pizarra abre como antes, ↔ oculto, sin errores. **Dos pantallas reales: sin probar.**
**Deuda técnica (PO, 2026-10-04):** hoy una misma sesión puede acumular **varios
registros** de tiempos (si se comienza y termina la clase más de una vez en la misma
fecha). Debe haber **uno solo por clase**; definir cómo se resuelve (impedir comenzar de
nuevo, retomar el registro existente, o reemplazarlo).
**Deuda (PO, 2026-10-05): botón ↔ propio en la Pizarra**, para devolverla a la pantalla
de proyección desde la misma Pizarra (hoy ↔ solo está en el Planificador).
**Notas operativas:** usar la **versión en línea** (`https://patolastra.github.io/profe-apps/`);
abierta como archivo local (`file://`) el navegador no aplica el permiso de pantallas. En
Brave hay que bajar los escudos para el sitio. Cada computador acepta el permiso una vez.
La página temporal `comun/diagnostico-pantallas.html` se conserva por ahora para revisar
otros computadores; retirarla cuando ya no sea necesaria.
**Pendientes:** futuros: espejo de la proyección, notas
por diapositiva, proyectar recursos del Libro, invitación a la bitácora al terminar.
**Observaciones para la reintegración:** primera pieza del "Modo Clase"; nombre definitivo
pendiente.

---

> **Nota de trazabilidad (2026-10-05):** las seis fichas siguientes se registraron **de forma
> retroactiva**, al cierre del día: se implementaron con plan y aprobación del PO en el chat y
> en Notion, pero **sin crear la ficha antes de implementar** (paso 2 del ciclo, omitido por
> Claude). Cada una tuvo su propio checkpoint Git. Desde ahora la ficha se crea antes de
> implementar. Todas quedan **pendientes de comprobación en uso real** (ítem de Notion
> *"Comprobar en uso real los arreglos del 5 de octubre"*).

### Microiteración: Repertorio — subir y borrar assets sin perder tabs ni sincronización

**Fecha:** 2026-10-05 · **Checkpoint:** `fb3c9b7` · **Estado:** CERRADA (falta uso real).
**Necesidad:** la tab de bajo y una de ukelele de Baby Shark "desaparecieron". Auditoría con el
registro de Supabase (DELETE del 2026-10-04, 19:49–19:58): el bajo se había subido **3 veces en
3 segundos** (Guardar aceptaba varios clics mientras subía) y al limpiar las copias se borraron
también el bajo bueno y el ukelele del 28-09 (la confirmación no decía qué se borraba). Además:
el ✏️ (editar datos) y "mover a otra canción" reenviaban el asset completo desde memoria y
**podían borrar la sincronización** guardada desde el Lector.
**Decisión del PO:** aprobar los tres arreglos y probar con una canción de prueba.
**Implementación (`REPERTORIO/index.html`):** Guardar se bloquea ("Subiendo…") al subir tab/
metalófono/flauta; la confirmación del 🗑 muestra qué se borra; ✏️ y mover actualizan solo sus
campos (`update` parcial), sin tocar `tab_sync`/estado.
**Prueba (Claude):** canción "PRUEBA CLAUDE": 3 clics → 1 tab; sync simulada intacta tras editar
y mover; borrado con nombre visible. Canción, tab y archivo de prueba borrados.
**Deuda derivada (Notion):** guardar letras y ritmos también reenvía el asset completo (Baja).

### Microiteración: Nombre de cortesía de los assets

**Fecha:** 2026-10-05 · **Checkpoint:** `0765f63` · **Estado:** CERRADA (falta uso real).
**Necesidad:** el sistema mostraba el nombre del archivo original (p. ej. en la confirmación
del 🗑) y en "asignar tabs a estudiantes" no se distinguía melodía de armonía.
**Decisión del PO:** regla **Canción · Instrumento · Descripción · Dificultad**, para los **7
tipos** de asset (en no-tab, el tipo hace de instrumento); versión corta sin canción donde ya
se ve. Registrada como regla en `CLAUDE.md` §3.
**Implementación:** `comun/nombre-asset.js` (`nombreAsset`/`partesAsset`; quita de la etiqueta
el instrumento/dificultad/tonalidad autogenerados); aplicada en Repertorio, Lector (Biblioteca,
panel lateral, asignación a estudiantes, Lecciones, cabecera) y Planificador (selector de
metalófono). Sin columna nueva; el nombre del archivo solo se usa al descargar. Los cambios
del Loop (en pausa) en `tabs/index.html` se apartaron (stash) y quedaron **fuera** del checkpoint.
**Prueba (Claude):** regla corrida sobre los 104 assets reales; pantallas revisadas.

### Microiteración: Lector — tab sin sincronización real y "Abrir archivo"

**Fecha:** 2026-10-05 · **Checkpoint:** `cb6db9c` · **Estado:** CERRADA (falta uso real).
**Necesidad:** el bajo de Doma se quedaba pegado en la primera nota (el audio sonaba). Causa:
las secciones que el Lector guarda en `tab_sync` al abrir cualquier tab se tomaban como
"sincronizada" (falso "✓ Tempo map (0 pts)"). Además, "Abrir archivo" desde el computador
heredaba audio/sincronización/asset de la tab anterior. (El desfase de un compás del bajo de
Baby Shark resultó ser de una subida que se perdió; resubido, sincroniza bien.)
**Decisión del PO:** anotar ambos como deuda y luego arreglarlos juntos.
**Implementación (`tabs/index.html`):** `tieneSyncReal()` (solo grilla o tempo map cuentan);
abrir archivo local limpia audio, sincronización, asset y sección. Loop apartado del checkpoint.
**Prueba (Claude):** bajo de Doma avanza ("Sin sincronización"); guitarra de Baby Shark sigue
"✓ Tempo map (5 pts)" (no se reprodujo); archivo local sin audio heredado.

### Microiteración: Entrenador — versos borrosos, Alt+clic y botón Letra

**Fecha:** 2026-10-05 · **Checkpoint:** `8c456be` · **Estado:** CERRADA (falta uso real).
**Necesidad:** al esconder versos (doble clic) no gustaba el aspecto (bloques en caja gris);
el doble clic además movía el audio y la vista.
**Decisión del PO:** texto muy borroso; **Alt+clic** = verso, **Alt+doble clic** = estrofa,
sin mover audio ni vista; doble clic simple sin función; vuelve el botón **Letra** (nunca
desaparece, solo se atenúa).
**Implementación (`REPERTORIO/index.html`):** clase `.oculta` con `filter: blur`; esconder/
mostrar por clase sin re-render; atajos y ayuda actualizados.
**Prueba (Claude):** canción "1313", tema claro y oscuro; estado de la canción restaurado.
**Deuda derivada (Notion):** los botones Sync, Guardar y Pitch aún aparecen/desaparecen.

### Microiteración: Libro — notas de grupos terminados y "Evaluar individualmente"

**Fecha:** 2026-10-05 · **Checkpoint:** `299dede` · **Estado:** CERRADA (falta uso real).
**Necesidad:** (1) la nota "congelada" no se recalculaba al cambiar el piso ni al reevaluar
(caso Zoraida Arrieta); (2) "Evaluar individualmente" no permitía usar la rúbrica.
**Causa (1):** el trigger `libro_nota_grupo_terminado_congela` protegía también la columna
`nota`; la rúbrica sí se guardaba. 10 notas desfasadas en "Repertorio (Chicos y chicas)".
**Decisión del PO (opción A):** "terminado" congela la organización del grupo, no las cuentas.
**Cambio en Supabase (corrido por el PO):** `nota` sale del bloqueo del trigger
(`supabase/libro_schema.sql` actualizado).
**Implementación (`LIBRO/index.html`):** al abrir una evaluación se corrigen las notas
calculadas que no coinciden con su instrumento (solo instrumento completo, con aviso); el
recálculo avisa si falla; nota manual de integrante de grupo terminado bloqueada en la
pantalla; "Evaluar individualmente" abre la rúbrica si hay instrumento.
**Prueba (Claude):** 9 notas reales corregidas (Zoraida 5,8 → 6,0), verificadas en la base;
rúbrica abierta para Odalis Bustillos sin evaluar. Cambio de piso no probado con datos reales.

### Microiteración: Entrenador — loops, edición protegida y Escape

**Fecha:** 2026-10-05 · **Checkpoint:** `38cafcb` · **Estado:** CERRADA (falta uso real).
**Necesidad:** "los loops no se guardan como corresponde"; al editar la letra, Diapositiva/
Scroll borraba lo escrito; Escape cerraba el Entrenador (al editar y al reproducir).
**Causas (loops):** loops de canción suelta solo en `localStorage` del navegador; en sesión,
Ctrl+clic y renombrar no se guardaban; cerrar tras una sesión pisaba los loops de la canción.
**Decisión del PO:** loops en Supabase; bloquear lo que borra la edición; Escape paso a paso.
**Cambio en Supabase (corrido por el PO):** columna `repertorio_canciones.loops JSONB`
(`supabase/repertorio_loops.sql`).
**Implementación (`REPERTORIO/index.html`):** punto único `entGuardarLoops` (sesión → sesión;
canción → Supabase) + rescate único de loops locales; editar/guardar canción ya no reenvía
loops; en edición, Vista/Sync/recursos/‹ › atenuados y cerrar guarda antes; Escape: edición →
Sync (guarda si hubo cambios) → pausar → cerrar.
**Prueba (Claude):** "1313" y sesión "Pancho Caraballo": rescate, crear, renombrar, borrar y
cierre sin pisar; verso de prueba no se pierde con Scroll y Escape guarda sin cerrar; Escape
pausa. Estado de prueba restaurado.

---

### Desarrollo paralelo: Pasar lista — asistencia de la clase (Libro + Planificador)

**Fecha:** 2026-10-05 · **Estado:** APROBADO, en implementación (2 pasos). Ficha creada
**antes** de implementar. Notion: *"asistencia… snapshot de la asistencia ligada a la fecha
de la clase…"* (Alta).
**Necesidad profesional:** saber en el momento quién está en la sala para que lo que hago en
el Libro (participación, evaluaciones, entregas) considere a los ausentes: p. ej. saber al
tiro si puedo evaluar a los pendientes de una evaluación o no, porque están ausentes.
**Decisiones del PO (2026-10-05):**
- "Pasar lista" aparece al **Comenzar clase** (Planificador) y también desde el **Libro**
  (botón "Asistencia de hoy") para pasarla o corregirla; se puede omitir ("Ahora no").
- Se pasa **en negativo**: solo se marcan los ausentes. Corregible durante la clase
  (llegó / se fue), sin registrar horas ni estado "atrasado".
- Una lista por **clase** (sesión = contexto + fecha). Cursos, talleres y jefatura (cada uno
  con su población: matrícula, integrantes del taller, población vinculada).
- Visual: el **mismo render del tablero de Participación en modo proyector** (tiles).
- **Participación:** los ausentes de **hoy** (solo la clase actual) quedan **inhabilitados**
  como con Shift+clic (fuera del sorteo/tablero; Shift+clic los rehabilita).
- **Evaluaciones:** marca "ausente hoy"; salen de los pendientes de hoy; se pueden evaluar igual.
- **Entregas:** marca "ausente hoy" (distinta de "no entregó").
- Sin internet: se guarda en el computador y se sube sola al volver.
- Fuera de alcance: historial / % de asistencia (más adelante).
**Arquitectura prevista:** pieza compartida `comun/asistencia.js` (ventana "Pasar lista",
población por contexto, guardado con cola sin conexión) usada por Planificador y Libro.
Tabla nueva `libro_asistencia` (1 fila por sesión: `sesion_id` PK → `sesiones`, `ausentes`
uuid[] de `libro_estudiantes`, `actualizada_en`; RLS acceso_total), DDL en
`supabase/libro_asistencia.sql`, a correr por el PO.
**Pasos:** Paso 1 = pasar lista (Planificador + Libro + sin conexión), checkpoint propio.
Paso 2 = efectos en Participación / Evaluaciones / Entregas, checkpoint propio.
**Tabla creada por el PO en Supabase (2026-10-05):** `supabase/libro_asistencia.sql`.
**Paso 1 — IMPLEMENTADO (2026-10-05):** `comun/asistencia.js` (`Asistencia.abrir/obtener/
guardar/iniciar/onCambio`): tablero de tiles Presentes/Ausentes (layout sin scroll, nombre o
nombre+apellido si se repite, orden alfabético), cada toque se guarda (cola sin conexión,
subidas en serie), "Ahora no"/"Cerrar"/"Listo" ("Listo" sin marcar = todos presentes),
Escape cierra. Planificador: al "Comenzar clase" abre Pasar lista si el contexto es curso/
taller/jefatura. Libro: botón "📋 Asistencia" en el encabezado (lista de la sesión con que se
abrió el Libro).
**Pruebas Paso 1 (Claude):** Tercero (26), Cuerdas (15), Orientación → población de Octavo
(14); marcar ausente se guarda; sin conexión simulada queda en cola y sube al volver;
reabrir recuerda los ausentes; "Ahora no" no crea fila. Listas de prueba borradas.
Checkpoint Paso 1: `c80ca18`.
**Paso 2 — IMPLEMENTADO (2026-10-05):** Libro carga la lista de la clase (`ausentesHoy`, de
`ref.sesion`) al abrir y la actualiza al cerrar "Asistencia" o si otra ventana (Planificador)
la cambia (evento `storage`). Participación: al abrir una instancia, los ausentes entran a
`partInhab` (inhabilitados, como Shift+clic); los cambios de lista se aplican como diferencia.
Evaluaciones: marca "ausente hoy" en la tabla y en Disponibles; "Pendientes" excluye a los
ausentes de hoy. Entregas: marca "ausente hoy".
**Pruebas Paso 2 (Claude):** Tercero con 2 ausentes de prueba: 2 marcas en la evaluación
"Repertorio", Pendientes 12 → 10, 2 marcas en Disponibles, 2 inhabilitados en la participación
abierta. Entregas: sin entregas en Tercero → marca no probada con datos. Lista de prueba borrada
(tabla vacía).
**Pendiente de comprobación en uso real.**
**Deuda anotada en la misma conversación (Notion):** el Libro por defecto en modo
"Nombre Apellido" (sin coma) y siempre en orden alfabético.
**Iteración pedida por el PO (Notion, Alta):** barra del Planificador solo con íconos + botón
Asistencia; Pasar lista **no** se abre solo al comenzar (invasivo), se abre/corrige desde ese botón.

---

### Microiteración: Entregas — sentido de la entrega (Libro de Clases)

**Fecha:** 2026-10-05 · **Estado:** APROBADA, en implementación. Ficha creada antes de implementar.
**Necesidad profesional:** registrar también lo que el **profe entrega a los estudiantes**
(guías, fotocopias, partituras: material que se quedan), no solo lo que los estudiantes
entregan al profe.
**Decisiones del PO (2026-10-05):** el sentido se elige **al crear** y es **editable mientras
la entrega esté abierta**; por defecto "Estudiantes → Profe" (las existentes quedan así).
Préstamos/devoluciones = futuro, como casillero **"con devolución"** dentro de una entrega
(Notion).
**Alcance:** formulario de creación con sentido; textos según sentido ("deben entregar /
entregaron / Entregó" ↔ "deben recibir / recibieron / Recibió"); listas (panel del curso,
lista de entregas, archivo) distinguen "Material entregado"; cambio de sentido en el detalle
(abierta); ficha del estudiante: el material recibido **no** cuenta como deuda, línea aparte
"Material recibido: X de Y"; "ausente hoy" igual en ambos sentidos.
**Cambio en Supabase (corrido por el PO, 2026-10-05):** columna `libro_entregas.sentido`
('estudiantes' | 'profe', por defecto 'estudiantes') — `supabase/libro_entregas_sentido.sql`.
**Implementación (`LIBRO/index.html`):** `entTxt()`/`entEsProfe()` centralizan los textos por
sentido; selector "Sentido" al crear y en la cabecera del detalle (guardar cabecera; con la
entrega abierta); lista de entregas con "📤 material entregado por el profe"; panel del curso y
archivo con etiqueta "Material entregado"; ficha del estudiante con "Material recibido: X de Y"
aparte de "Entregas".
**Pruebas (Claude):** Tercero: crear "Profe → Estudiantes" ("¿A quiénes se les entrega?",
"deben recibir 26", casilla "Recibió"); cambiar a "Estudiantes → Profe" y volver; etiqueta en el
panel; "ausente hoy" visible en la entrega; ficha: "Entregas 0 · Material recibido 1 de 1".
Entregas y lista de prueba borradas. **Pendiente de comprobación en uso real.**
**Relación con el Bosquejo:** adelanta parte de **F6D (Clase)** y **F6G (Libro/alumnos)**.

---

### Microiteración: Barra del Planificador solo íconos + botón Pasar lista

**Fecha:** 2026-10-05 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** barra de la clase más limpia y pasar lista **cuando el profe
decide**, no obligado al comenzar (pedido Alta en Notion).
**Decisiones del PO (2026-10-05):**
- Botones de la barra **solo con ícono**; el nombre aparece al pasar el mouse.
  **"Comenzar / Terminar clase" conserva su texto** (botón principal; evita confusión con 📽️).
- Nuevo botón **Pasar lista** a la izquierda de Libro, con ícono **casilla con visto verde**
  (mismo ícono en el botón Asistencia del Libro y en la ventana de la lista).
- Mientras no se ha pasado lista, el ícono tiene un **brillo discreto** (llamado a la acción);
  pasada la lista, queda normal y el globo dice **"Modificar lista"** en vez de "Pasar lista".
- Aparece en curso, taller, jefatura y **recreo**; no en General.
- **"Comenzar clase" ya no abre la lista sola.**
**Alcance:** `PORTAL/index.html` (barra, botón, estado de la lista), `comun/asistencia.js`
(ícono compartido), `LIBRO/index.html` (ícono del botón Asistencia). Sin cambios en Supabase.
**Nota:** si un recreo no tiene estudiantes vinculados en el Libro, la lista dice que no hay
estudiantes registrados (comportamiento ya existente).
**Implementación:** `comun/asistencia.js` exporta `Asistencia.ICONO` y lo pone solo en toda
etiqueta `.icono-lista`; Planificador: `pasarLista()` + `renderBotonLista()` (consulta
`Asistencia.obtener`, se refresca al cerrar la lista y cuando otra ventana la cambia); se quitó
la apertura automática al comenzar.
**Pruebas (Claude):** Tercero 05-10: botón visible con brillo, "Pasar lista"; Tercero 26-10:
pasar lista (26 estudiantes, ícono en la ventana) → botón sin brillo, "Modificar lista"; lista de
prueba borrada; tipos: aparece en cursos/talleres/jefaturas/recreo, no en General; Libro muestra
el nuevo ícono en "Asistencia".
**Ajuste del PO (2026-10-05, tras ver la primera versión):** barra más alta (título, fecha e
íconos más grandes); el nombre de cada ícono aparece **arriba, en la barra de pestañas del
Workspace**, con la letra de la barra (mayúsculas, negrita), no como globo del navegador; ↔
reemplazado por un ícono de dos pantallas ("Cambiar de pantalla"). Nuevo mensaje del Workspace
`ws-etiqueta` (`texto`, `x`); con el Planificador suelto, la etiqueta aparece bajo el ícono.
**2º ajuste del PO (en uso, 2026-10-05):** la barra quedó muy alta → vuelve a **52 px, igual
que la barra del Workspace** (nunca más alta), con los tamaños de letra e íconos ya aprobados;
el botón Pasar lista suma un **saltito** al brillo para llamar más la atención.
**Deuda registrada (PO, prueba real en clases 2026-10-05):** el botón ↔ (pasar la Pizarra a la
otra pantalla) **no apareció** en el computador de la escuela. Ver deuda **M**.
**Relación con el Bosquejo:** adelanta parte de **F6D (Clase)**.

### Microiteración: ↔ siempre disponible + ausente queda en su lugar (deudas M y O)

**Fecha:** 2026-10-05 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** en clases el ↔ no aparecía (deuda **M**) y en Pasar lista el ausente
cambiaba de lugar, lo que confunde al leer la lista con los estudiantes (deuda **O**).
**Decisión del PO (2026-10-05):** arreglar ambas.
**Alcance:**
- **↔:** aparece siempre durante la clase en curso si el navegador puede mover ventanas y el
  computador tiene más de una pantalla (no depende de que el permiso ya esté dado). Al apretarlo,
  si falta el permiso, lo pide; si el permiso está bloqueado, avisa cómo activarlo.
  (`comun/clase-vivo.js` `Proyeccion.flip`, `PORTAL/index.html` `renderClase`).
- **Pasar lista:** un solo tablero; el ausente **se queda en su lugar** con aspecto inhabilitado
  (gris, borde punteado, tachado, como Shift+clic en Participación). (`comun/asistencia.js`)
Sin cambios en Supabase.
**Pruebas (Claude):** Tercero 26-10: marcar/desmarcar ausentes no cambia el orden del tablero;
el ausente se ve gris y tachado; contador correcto; lista de prueba borrada. El ↔ no se pudo
probar aquí (computador de prueba con una sola pantalla: el botón queda oculto, como corresponde).

### Microiteración: Pasar lista — resumen de ausentes + tablero en la Pizarra (deudas S y N)

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** traspasar los ausentes al libro oficial sin buscarlos (S) y que los
estudiantes ayuden a pasar lista leyendo el tablero en el proyector (N).
**Decisión del PO (2026-10-06):** hacer ambas.
**Alcance (`comun/asistencia.js`, `PIZARRA/index.html`):**
- **Resumen:** franja abajo del tablero, solo en la pantalla del profe, con los ausentes
  ordenados por **número de lista + apellido** (número = posición de la matrícula). En talleres
  no hay número de lista: se muestra apellido y nombre.
- **Pizarra:** mientras la lista está abierta (desde el Planificador o el Libro), la Pizarra
  muestra **el mismo tablero**, solo para mirar (se maneja desde la pantalla del profe), y se
  actualiza con cada toque; al cerrar la lista, desaparece. Si la Pizarra se abre con la lista
  ya abierta, la pide y la muestra.
Sin cambios en Supabase.
**Implementación:** `poblacion()` trae `posicion` como número de lista; franja `.asis-res`;
canal `BroadcastChannel('profe-asistencia')` (estado / pedir / cerrar) y `Asistencia.espejo()`
llamado desde la Pizarra (que ahora carga `comun/asistencia.js`).
**Pruebas (Claude):** Tercero 26-10 en dos pestañas (Planificador + Pizarra): resumen
"1 ECHEÑIQUE · 22 FIGARI"; la Pizarra muestra los 26 nombres con los mismos 2 ausentes, sin botones
ni resumen; Pizarra recargada con la lista abierta → la vuelve a mostrar; al cerrar la lista
desaparece de la Pizarra. Lista de prueba borrada.

### Desarrollo paralelo: Nombre social del estudiante (deuda R)

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** hay estudiantes que usan un nombre social distinto del legal; el
profe debe poder registrarlo y que se use en clases.
**Decisiones del PO (2026-10-06):**
- Por ahora reemplaza **solo el nombre de pila**; los apellidos siguen siendo los legales.
- Se ingresa en la **ficha del estudiante** (Matrícula), campo opcional; en la ficha se ven los
  dos nombres.
- Se usa en **todo el Libro y en Pasar lista** (tablero, Pizarra, Participación, Evaluaciones,
  Entregas, orden alfabético, búsqueda).
- Van con el **nombre legal**: el **Informe previo** y el **Informe de resultados** (UTP).
- El **resumen de ausentes** de Pasar lista va con número de lista + **apellido** (no cambia).
- **Sin ninguna señal** visible en pantallas de clase (el nombre social se ve como cualquier otro).
**Cambio en Supabase (lo corre el PO):** columna `libro_estudiantes.nombre_social` (texto,
opcional) — `supabase/libro_nombre_social.sql`.
**Alcance técnico:** `LIBRO/index.html` (consultas de estudiantes, formato de nombres, ficha,
informes con nombre legal), `comun/asistencia.js` (tablero y Pizarra).
**Cambio en Supabase corrido por el PO (2026-10-06).**
**Implementación:** `nombrePila(est)` (social o legal) usado por `nombreFmt` (con `legal=true`
para el Informe de resultados), orden alfabético, búsqueda, nombres del proyector de
Participación; las 10 consultas de estudiantes traen `nombre_social`; ficha con "Nombre legal" +
campo "Nombre social" (Guardar / Enter; vacío = vuelve al legal) — `matGuardarNombreSocial`.
`comun/asistencia.js` usa el nombre social en el tablero y la Pizarra. La coincidencia por
identidad al matricular (`matEstKey`) sigue usando el nombre legal. El Informe previo no lista
estudiantes.
**Pruebas (Claude):** Tercero, ECHEÑIQUE NEREA con nombre social "ELOÍSA": ficha "ECHEÑIQUE, ELOÍSA"
con nombre legal "ECHEÑIQUE, NEREA"; lista de Matrícula y tablero de Pasar lista muestran ELOÍSA;
el formato del informe da el nombre legal. Nombre social de prueba borrado y sin lista guardada.

### Desarrollo paralelo: Listas de las actividades según la matrícula al día (deuda P)

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** Ramona Garmendia (retirado el 28-09) seguía apareciendo en la
participación "EL MUSEO" y en una entrega abiertas; lo mismo Leonora Garmendia (retirada el 24-09).
**Auditoría (Claude):** Participación y Entregas guardan la lista del curso del día en que se
crean y no se actualizan; Evaluaciones abiertas suman a los nuevos pero no sacan a los retirados.
**Decisiones del PO (2026-10-06):**
- Mientras la actividad (participación, entrega, evaluación) está **abierta**, su lista sigue la
  **matrícula al día**: los nuevos se agregan solos; los **retirados dejan de aparecer** y no
  cuentan en totales, sorteo ni pendientes — **aunque tengan algo anotado**.
- **No se borra nada:** lo anotado del retirado queda guardado (ficha); si se reintegra, vuelve.
- **Cerradas = foto** del momento del cierre (historial); para corregir, se reabre.
- **Talleres:** igual, según quién pertenece hoy al taller.
**Alcance:** `LIBRO/index.html`. Sin cambios en Supabase.
**Implementación:** `listaAlDia()` (con `poblacionContexto(hoy)`) al abrir el detalle de una
participación o entrega **abierta**: inserta las filas que faltan y oculta a los no vigentes.
Evaluación abierta: oculta a los no vigentes (los nuevos ya se agregaban). Entrega: el nuevo queda
"pendiente" si la entrega era para todo el curso; si era para algunos, "no aplica".
**Pruebas (Claude):** Cuarto: participación "EL MUSEO" (abierta, 26 filas guardadas) muestra 25,
sin Ramona; entrega "cuaderno…" muestra 25, sin Ramona, y su fila sigue guardada; evaluación
abierta "CHICOS" muestra 25, sin Ramona.

### Microiteración: Nombre social — aviso al guardar (deuda T)

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** confirmar a la vista que el nombre social quedó guardado.
**Decisión del PO (2026-10-06):** al guardar, mostrar un aviso "Nombre social guardado".
**Alcance:** `LIBRO/index.html` (ficha del estudiante). Si se guarda vacío, el aviso dice
"Nombre social borrado" (vuelve el nombre legal). Sin cambios en Supabase.
**Pruebas (Claude):** Cuarto: guardar "PRUEBA" → "Nombre social guardado"; guardar vacío →
"Nombre social borrado"; el estudiante quedó sin nombre social.

### Microiteración: ↔ visible también con una sola pantalla (deuda Q)

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** que el botón no "desaparezca" sin explicación cuando el proyector
no está conectado.
**Decisión del PO (2026-10-05/06):** el ↔ aparece siempre durante la clase; con una sola
pantalla, al apretarlo dice explícitamente que no hay dos pantallas conectadas; al conectar la
segunda (sin recargar), funciona normalmente.
**Alcance:** `comun/clase-vivo.js` (`Proyeccion.flip` devuelve el motivo: 'una-pantalla',
'sin-api', 'sin-pizarra', 'denegado'), `PORTAL/index.html` (botón visible en la clase en curso
y aviso según el motivo). Sin cambios en Supabase.
**Pruebas (Claude):** computador con una pantalla: el ↔ se ve con la clase en curso y se oculta
sin clase; al apretarlo avisa "No hay dos pantallas conectadas…". Con dos pantallas no se pudo
probar aquí (queda para uso real con el proyector).

### Desarrollo paralelo: Control de la Pizarra desde el Planificador

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** manejar la proyección desde la pantalla del profe sin ir a la ventana
de la Pizarra, y que lo que se escribe en la presentación se vea al tiro en el proyector.
**Decisiones del PO (2026-10-06):**
- Botones **◀ ▶** ("Anterior" / "Siguiente") en la barra del Planificador, junto a 📽️ y ↔,
  solo con la clase en curso; hacen lo mismo que las flechas en la Pizarra (en canción: verso o
  estrofa según el modo). Con la Pizarra cerrada avisan "La Pizarra no está abierta".
- **Clic en una diapositiva de la vista previa** con la clase en curso → la Pizarra salta a esa.
- **Texto al día:** al dejar de escribir (~1 s, con el guardado automático) la Pizarra se rehace
  con el texto nuevo; se queda en la diapositiva que mostraba (aunque cambie de número) y solo
  redibuja la actual si su texto cambió (no reinicia un video).
- Sin contador "3 / 12" por ahora. Todo funciona sin internet (misma computadora).
**Alcance:** `comun/clase-vivo.js` (canal de órdenes Planificador → Pizarra), `PORTAL/index.html`,
`PIZARRA/index.html`. Sin cambios en Supabase.
**Implementación:** `Proyeccion.ordenar(sesionId, orden)` / `Proyeccion.pizarraViva()` (por
`localStorage`, como ↔); la Pizarra las atiende en `ordenDelPlanificador` (filtra por sesión) y
`textoAlDia`. Planificador: `navPizarra`, `controlaPizarra`, orden 'ir' en el clic de la vista
previa (lleva el texto actual) y orden 'texto' en `guardarPres` (antes de subir a internet).
**Pruebas (Claude):** Planificador + Pizarra en dos pestañas: ◀ ▶ visibles solo con la clase en
curso; ▶ ▶ lleva de la 1ª a la 3ª; borrar la 1ª diapositiva deja la Pizarra en la misma ("C");
editar otra diapositiva no redibuja la actual; clic en la vista previa salta a esa diapositiva
con el texto actual. Sin guardar nada en la base (textos de prueba solo enviados a la Pizarra).

### Desarrollo paralelo: Entrenador en la Pizarra (espejo)

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** durante la clase, mostrar en el proyector la letra del Entrenador que
el profe está usando, sin dejar la Pizarra de lado y sin manejar dos ventanas.
**Decisiones del PO (2026-10-06):**
- Botón tipo interruptor en el Entrenador, **solo si hay una clase en curso**. Encendido: la
  Pizarra muestra una copia de la vista del Entrenador (canción, recurso, verso activo, versos
  coloreados y escondidos, Scroll/Diapositiva, tema, avance). Apagado: la Pizarra se "suelta" y
  vuelve **exactamente** a la diapositiva donde estaba.
- **Suena solo el computador del profe;** la copia del proyector va en silencio y sigue el avance.
- Si la Pizarra no está abierta, el botón la abre en el proyector (igual que "Comenzar clase").
- Botones y menús del Entrenador no se proyectan: solo la letra.
**Alcance:** `REPERTORIO/index.html` (botón + emisión del estado; modo `?espejo=1` que obedece),
`PIZARRA/index.html` (capa a pantalla completa con el Entrenador espejo). Misma computadora, sin
internet (BroadcastChannel + `localStorage`). Sin cambios en Supabase.
**Fuera de alcance:** sincronizar la reproducción de ritmos/metalófono (se muestra el recurso, no
se sincroniza su reproductor), loops como tales (la copia sigue el tiempo del audio).
**Implementación:** Entrenador: botón `#ent-btn-espejo` ("📽️ Pizarra", naranjo encendido),
visible según `ClaseVivo`; `entToggleEspejo` abre la Pizarra si no está viva (`Proyeccion.abrir`),
marca `localStorage.profe_espejo_entrenador` y emite el estado cada 300 ms y al
reproducir/pausar/saltar (canal `profe-espejo-entrenador`). Con `?espejo=1` el mismo archivo solo
muestra la letra (`body.espejo`), aplica el estado (`espejoAplicar`) con el audio en silencio y
corrige el avance si se desfasa más de 0,35 s. Pizarra: capa `#espejo-entrenador` (iframe) bajo el
tiempo perdido y Pasar lista; se quita al soltar. Terminar la clase o cerrar el Entrenador suelta el espejo.
**Pruebas (Claude):** Entrenador + Pizarra en dos pestañas con una clase simulada: botón visible
solo con clase; al encender, la Pizarra muestra la canción sin botones, en silencio; coinciden
versos coloreados, Diapositiva y posición; sonando, la copia va a la par (diferencia de
centésimas); al soltar desaparece la capa; una Pizarra abierta después también lo muestra;
terminar la clase oculta el botón y suelta el espejo. Con proyector real queda para uso en clases.

### Microiteración: Entrenador en la Pizarra — ritmos

**Fecha:** 2026-10-06 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** que en el Modo Clase se proyecten también los recursos del Entrenador
que no son letra. Orden aprobado: ritmo → metalófono. **Tablaturas: postergadas por el PO**
(no las necesita por ahora).
**Decisión del PO (2026-10-06):** partir por el ritmo: con el espejo encendido, la Pizarra muestra
el ritmo (Partitura/Infantil, tresillo) y sigue la reproducción del profe (cursor y destellos de
los golpes). Sin los controles del ritmo en el proyector; suena solo el computador del profe.
**Alcance:** `REPERTORIO/index.html` solamente. **No se toca `ritmo-render.js`** (protegido): el
Entrenador del profe envuelve su propio objeto de dibujo para avisar cada movimiento del cursor y
cada golpe; la copia los repite en su dibujo, sin reproductor ni sonido.
**Implementación:** `espejoEnvolverLayout` (profe) envuelve `setCursor`/`fx`/`limpiarFx` del dibujo
del ritmo y avisa cada llamada (mensaje `ritmo`); `espejoRitmo` (copia) las repite. El estado
lleva `ritmoModo` y `ritmoTresillo`; la copia redibuja si cambian. Controles del ritmo ocultos.
**Pruebas (Claude):** ritmo real ("Figuras rítmicas en 6/8") con clase simulada: la copia muestra
el ritmo sin controles; al hacerlo sonar en el Entrenador del profe, la copia recibe el cursor y
los destellos de los golpes y los dibuja; al terminar se limpia; Partitura→Infantil y Tresillo se
copian. (En el navegador de pruebas la animación del profe va frenada por estar oculta; la
fluidez real se comprueba en clases.)
**Ajuste (PO, 2026-10-06):** en uso real el cursor del ritmo en la Pizarra no tenía fluidez (llegaban
pocos avisos). Ahora cada aviso trae la hora y el BPM; la copia pone el cursor al tiro y entre
avisos lo avanza por su cuenta a cada cuadro (`espejoRitmoPintar`), solo si el del profe avanza
(precuenta quieta) y hasta 1 s sin avisos. Probado simulando 3 avisos/s: 38 posiciones distintas
en 3 s, avance parejo y vuelta al inicio al terminar la repetición.
**Ajuste 2 (PO, 2026-10-06):** seguía pegado ("en el primer golpe, y de repente en otro"), aunque
en la pantalla del profe iba fluido. Causa probable: probando con una sola pantalla, la Pizarra
tapa al Entrenador y el navegador frena la ventana tapada (deja de mover su cursor y de avisar;
el sonido sigue). Ahora el espejo no depende de eso: al dar Play, el Entrenador avisa **una vez**
la hora de inicio del patrón (con la precuenta) y el BPM (`espejoEnvolverPlayer`); la copia
calcula con su propio reloj el cursor y los destellos (`espejoRitmoPintar`), y Detener avisa
'stop'. Reemplaza al envoltorio del dibujo y a los avisos por cuadro. Probado: un solo aviso →
cursor quieto en la precuenta, luego 39 posiciones distintas en 5 s y 12 destellos; Detener lo limpia.
**Pendiente del pedido "todos los recursos en la Pizarra":** metalófono (siguiente).
Tablaturas: postergadas por el PO (deuda V).

### Microiteración: Entrenador en la Pizarra — metalófono

**Fecha:** 2026-10-06 · **Estado:** CERRADA — comprobada por el PO en uso real (2026-10-06): las placas se encienden al tocar y el instrumento se ve centrado. Ficha creada antes de implementar.
**Necesidad profesional:** proyectar el metalófono que el profe usa desde el Entrenador.
**Decisión del PO (2026-10-06):** seguir con el metalófono tras el ritmo (orden aprobado).
Con el espejo encendido y el Metalófono abierto (botón "Abrir en Metalófono" del Entrenador),
la Pizarra muestra las placas con sus nombres y colores, las notas que se encienden al tocar,
la práctica (nota destacada) y la precuenta. Sin los botones del Metalófono; suena solo el
computador del profe. Al cerrar el Metalófono, la Pizarra vuelve a mostrar el Entrenador.
**Alcance:** `REPERTORIO/index.html` solamente. **No se modifica el Metalófono**
(`METAL21 (ALPHA).HTML`): el Entrenador del profe observa lo que se ve en su ventana del
Metalófono (mismo sitio) y la copia en la ventana del Metalófono del espejo.
**Implementación:** profe: `espejoMetalObservar` (MutationObserver sobre su Metalófono, a cada
carga) → `espejoMetalFoto` (por placa: clases, estilo y nombre; precuenta; colores) enviada como
mensaje `metal` (máx. una por cuadro) y también en la emisión periódica. El estado lleva `metal`.
Espejo: `espejoMetalVista` abre/cierra su Metalófono (sin canción, sin barra de botones) y
`espejoMetalAplicar` copia solo lo que cambió.
**Pruebas (Claude):** melodía real ("Aló, Aló") con clase simulada: al abrir el Metalófono con el
espejo encendido, la Pizarra lo muestra sin botones; se copian el cambio de nombres de las
placas, el color de fondo, una placa encendida y la precuenta; al cerrar el Metalófono la Pizarra
vuelve al Entrenador. La melodía sonando no se pudo ver avanzar aquí (el navegador de pruebas,
oculto, frena la animación del propio Metalófono); queda para uso real.
**Ajuste tras la primera prueba del PO (2026-10-06):** la Pizarra quedaba mostrando el botón
"Abrir en Metalófono". Ahora el espejo abre el Metalófono si el profe lo abrió **o** si el recurso
activo es un metalófono (aunque el profe no haya apretado el botón). Probado: con solo el botón en
la pantalla del profe, la Pizarra muestra las 25 placas; al volver a la letra, vuelve la letra.
Nota: tras cada actualización, recargar el Workspace (Ctrl+Shift+R) y abrir de nuevo la Pizarra,
porque las ventanas ya abiertas siguen con la versión anterior.
**Ajuste (PO, 2026-10-06):** "funciona"; el instrumento quedaba arriba con una franja negra
abajo. Ahora ocupa toda la Pizarra y las placas quedan centradas (sin la barra, `#viewport` al
alto completo). Probado: caja 0–768 px, placas 79–695 px.
**Ajuste (PO, 2026-10-06):** en uso real las placas se encienden al tocar ("todo funciona"), pero
seguía la franja negra: la Pizarra cargaba una copia guardada (vieja) del Entrenador (el sitio se
guarda 10 min en el navegador). Ahora la Pizarra carga el espejo con un parámetro `v` distinto cada
vez (siempre la versión al día) y el estilo del Metalófono proyectado se asegura en cada foto.

### Microiteración: Entregas — solo los que aplica (deuda Z)

**Fecha:** 2026-10-07 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** en una entrega para algunos estudiantes, ver solo a quienes les corresponde
y poder corregir si alguien quedó mal como "No aplica".
**Decisión del PO (2026-10-07):** propuesta aprobada: lista solo con los que aplica + botón "Mostrar no
aplica (N)" que despliega al resto con el botón "Aplicar" (y "No aplica" en los pendientes), como en
Evaluaciones.
**Alcance:** `LIBRO/index.html` (detalle de la entrega). El cambio se guarda con "Guardar entrega",
como las marcas. Sin cambios en Supabase (el estado ya existe).
**Implementación:** `entMostrarNA` (se reinicia al abrir cada entrega), botón "Mostrar/Ocultar no aplica (N)"
junto a "Pendientes", `filtrarEntregas` oculta los `no_aplica`, botones "Aplicar" (no aplica → pendiente) y
"No aplica" (pendiente → no aplica, solo con los no aplica a la vista); la vista se redibuja conservando
búsqueda y filtro.
**Pruebas (Claude):** entrega real de Tercero ("guía con QR…": 8 pendientes, 15 no aplica, 3 entregados):
se ven 11; "Mostrar no aplica (15)" muestra 26 con 15 "Aplicar" y 8 "No aplica"; Aplicar sube "deben" a
12 y No aplica lo baja a 11; Ocultar vuelve a 11. Sin guardar: la base quedó igual (8/15/3).

### Microiteración: Pasar lista — resumen de ausentes en vertical (deuda AA)

**Fecha:** 2026-10-07 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** traspasar los ausentes al libro oficial sin leer una línea horizontal.
**Decisión del PO (2026-10-07):** vertical, uno por línea `N° - APELLIDO`; si no cabe, botón "Resumen"
con pantalla aparte (Claude recomendó la pantalla aparte para no quitar espacio al tablero).
**Alcance:** `comun/asistencia.js`: el pie del tablero muestra la cantidad de ausentes y el botón
"Resumen (N)", que abre una pantalla con la lista vertical en letra grande y "Volver" (Esc vuelve al
tablero). Solo en la pantalla del profe. Sin cambios en Supabase.
**Implementación:** pie `.asis-res` = "AUSENTES n" + botón "📋 Resumen (n)" (desactivado si no hay);
`abrirResumen` pinta `.asis-resumen` sobre el tablero (uno por línea, `N° - APELLIDO`, orden por n°;
talleres: `APELLIDO NOMBRE`) y se mantiene al día si está abierto; "Volver" o Esc vuelven al tablero.
**Pruebas (Claude):** Tercero (26) con el guardado desconectado (sin tocar la base): 3 ausentes →
pie "Resumen (3)"; resumen: "7 - HUIDOBRO / 10 - ITURBE / 27 - JARAMILLO", "3 estudiantes"; Esc vuelve al
tablero sin cerrar Pasar lista. La base no recibió ninguna lista.
**Iteración 2 (PO, 2026-10-07) — IMPLEMENTADA (pendiente de uso real), aprobada:** (1) el botón "📋 Resumen (N)" va en la
barra de arriba y se quita la barra de abajo (sin ausentes, el botón no aparece); (2) el resumen nunca se
desborda: se reparte en columnas y ajusta la letra para que todo quepa, sin scroll (orden por n° de lista,
de arriba abajo por columna); (3) botones sin redundancia (auditoría: "Cerrar" y "Listo" hacían lo mismo
salvo con la lista sin tomar y sin ausentes): lista sin tomar y sin toques → "Ahora no" (no registra; el
botón del Planificador sigue brillando) y "Todos presentes" (guarda la lista vacía); después de un toque o
con la lista ya tomada → solo "Listo". Esc cierra igual que antes.
*Implementación:* botón `data-acc="resumen"` en `.asis-bar` (oculto sin ausentes); se eliminó `.asis-res`;
`layoutResumen` elige 1–6 columnas y la letra más grande que hace caber todo (grid por columnas, sin
scroll), también al cambiar el tamaño; `botones()` decide "Ahora no" + "Todos presentes" / solo "Listo".
*Pruebas (Claude), Tercero con guardado desconectado:* al abrir → "Ahora no" + "Todos presentes", sin
botón Resumen ni barra de abajo; tras marcar → solo "Listo" y "📋 Resumen (22)"; resumen a 1280×720:
22 líneas en 3 columnas × 8, letra 47 px, sin desborde ni scroll; a 1024×600 con 26: 3 × 9, 33 px, sin
desborde. La base no recibió ninguna lista.

### Desarrollo paralelo: Libro por nombre de pila, A–Z (deuda Y)

**Fecha:** 2026-10-07 · **Estado:** IMPLEMENTADA, pendiente de comprobación en uso real. Ficha creada antes de implementar.
**Necesidad profesional:** reconocer rápido a cada estudiante en el Libro (por su nombre, en orden alfabético),
sin confundir nombres repetidos o que suenan igual.
**Decisión del PO (2026-10-07):** plan Y autorizado completo (ver deuda Y): (1) todo el Libro por nombre de pila
(o nombre social), A–Z por defecto; (2) nombre + apellido si el nombre se repite en el curso/taller o si el
estudiante tiene marcada "mostrar con apellido"; (3) orden por n° de lista como opción secundaria (botón
actual, con APELLIDO, NOMBRE); (4) informes UTP con nombre legal completo (sin cambio); (5) resumen de
ausentes de Pasar lista sin cambio; (6) opción "mostrar con apellido" en la ficha de Matrícula; (7) el nombre
mostrado es siempre el nombre completo registrado; (8) la ficha de Matrícula permite corregir el nombre legal.
**Alcance:** `LIBRO/index.html`, `comun/asistencia.js` (Pasar lista usa la misma regla). Supabase: columna
nueva `libro_estudiantes.mostrar_apellido` (boolean, por defecto falso) en `supabase/libro_mostrar_apellido.sql`,
**a correr por el PO**; la corrección del nombre legal escribe el campo `nombre` existente.
**Columna creada por el PO en Supabase (2026-10-07):** `supabase/libro_mostrar_apellido.sql`.
**Implementación:** `ordenModo` parte en 'alfa' (botón "NOMBRE · A–Z" / "APELLIDO, NOMBRE · 1–N");
`nombreCorto` (nombre completo o nombre social; + apellido si se repite en `nombresRepes` o si
`mostrar_apellido`); `cargarNombresRepes` cuenta la población del contexto (curso: matrícula del año
con retirados; taller: pertenencias) al iniciar y al recargar la matrícula / cambiar nombres;
`nombreFmt(est, true)` (informes y ficha) = APELLIDO, NOMBRE fijo; búsquedas con `nombreBuscar`
(nombre + social + apellido); todas las consultas traen `mostrar_apellido`; Proyector de Participación
y Pasar lista (`comun/asistencia.js`, también su espejo) respetan la opción. Ficha de Matrícula:
nombre legal editable (nombres + apellidos, en mayúsculas, con confirmación; aviso "Nombre legal
guardado") y casilla "Mostrar con apellido" (se guarda al marcar).
**Pruebas (Claude):** Primero: A–Z por nombre, "ELOÍSA LARRAGUIBEL / ELOÍSA MONTALBÁN" y "BRÍGIDA NOGALES /
BRÍGIDA OZORES" con apellido, el resto solo nombre; Pasar lista igual (23). Quinto: "CASILDA", "DELFINA
FABIOLA" completa; marcar "mostrar con apellido" → "CASILDA PEÑARANDA", desmarcar → "CASILDA" (revertido en la
base); buscar "peñaranda" encuentra a CASILDA; corregir nombre legal "casilda griselda" (guardado desconectado) →
envía "CASILDA GRISELDA"/"PEÑARANDA", muestra "CASILDA GRISELDA" y legal "PEÑARANDA, CASILDA GRISELDA"; Entregas: botón
"NOMBRE · A–Z" ↔ "APELLIDO, NOMBRE · 1–N" con "QUIÑONES, HERMINIA"… Base sin cambios (Casilda sigue
"CASILDA", ninguna casilla marcada). Sin errores en consola.

---

## Deudas pendientes identificadas durante el desarrollo paralelo

> Registro **agrupado** de las deudas que quedaron **explícitamente identificadas** en los
> desarrollos del período paralelo. **Ninguna está resuelta.** Cada una se aborda en una
> iteración futura o en la reintegración, **con decisión del PO**. No reemplaza a las
> "Deudas futuras" ya listadas dentro de la ficha de Instrumentos de Evaluación.

### A. Configuración futura de Jefatura
*Origen: Libro de Clases para contextos de Jefatura (`b81c4bf`).*
- **Hoy:** las relaciones de población (2026: ORIENTACIÓN → OCTAVO, ENLACES → OCTAVO) se
  cargan como **datos** en Supabase (`libro_contexto_poblacion`).
- **No es un hardcode en el código:** la relación ya está expresada como dato por año; el
  Libro no conoce nombres de contextos. La deuda es hacer esa configuración
  **administrable desde Producto/UI**.
- **Deuda futura:** configuración desde la interfaz — ¿soy profesor jefe? (Sí/No) → ¿de qué
  curso? → ¿qué asignaturas/contextos complementarios corresponden a esa jefatura? — y, a
  partir de ello, generar/administrar las filas de población vinculada, evitando que cada
  año se requiera configuración manual directa en Supabase.
- **Fuera de alcance por ahora:** interfaz de Jefatura, perfil docente, creación automática
  de contextos, cambios generales al modelo de contextos.

### B. Deuda conceptual de "jefatura"
*Origen: auditoría del Libro para contextos de Jefatura.*
- Hoy `jefatura` (tipo de contexto) mezcla: **rol del profesor** (ser profesor jefe),
  **asignatura/contexto** (Orientación, Enlaces) y **relación con un curso** (OCTAVO; además
  cableada en el Portal como `esOctavo`).
- La implementación actual **no la profundiza**: el Libro funciona por tener población
  (propia o vinculada), no por ser de tipo `jefatura`.
- **Pendiente:** determinar cómo encaja Jefatura en el modelo V1, considerando lo ya
  señalado en F6A ("Jefatura" no es opción de tipo en V1.0; posible área funcional futura).
  **No se resuelve ahora.**

### C. Nomenclatura "Enlaces"
*Origen: presentación del Libro de ENLACES.*
- La asignatura se denomina oficialmente **Enlaces**. El nombre visible lo determina la
  identidad común del ecosistema, `supabase/contextos.js` (etiqueta "Enlaces"); el nombre
  técnico del contexto en la BD es `ENLACE` (clave de `?ctx`, que por regla no se cambia).
- **Pendiente:** revisar la nomenclatura de forma **global** en una iteración futura. **No
  se modifica ahora** el archivo compartido.

### D. Participación — herencia de estado temporal entre ventanas
*Origen: microiteración de Participación (`1dbb227`).*
- **Hoy:** si una segunda ventana abre la misma participación mientras otra la tiene
  abierta, **hereda** su estado temporal (inhabilitados y preselección), para que el sorteo
  del Proyector sea coherente con lo marcado en la otra ventana.
- **Pendiente (observación de uso real):** evaluar si conviene que **no** lo herede. **No se
  cambia ahora.**

### E. Docente configurable
*Origen: microiteración de informes UTP (cabecera, introducción y tipografía).*
- **Hoy:** el campo "Docente" de ambos informes UTP muestra "Patricio Lastra", **fijo en el
  código** (`INFORME_INSTITUCION.docente` en `LIBRO/index.html`).
- **Deuda futura:** el nombre del docente deberá ser **configurable** y no depender de un
  valor fijo (se relaciona con la identidad del profesor de F6A y con cuentas/F6K).
- **No se implementa ahora.**

### F. Asignatura configurable
*Origen: microiteración de informes UTP (cabecera, introducción y tipografía).*
- **Hoy:** la asignatura de los informes sale de lo que el sistema ya sabe: un contexto
  **vinculado** usa su nombre visible (Orientación, Enlaces); todo otro contexto muestra
  **"Música"** (`informeAsignatura()` en `LIBRO/index.html`). Regla **aprobada por el PO
  como provisional** (2026-09-23).
- **Deuda futura:** un mecanismo **formal y configurable** para saber qué asignatura
  corresponde a cada contexto (p. ej. Música, Enlaces, Literatura…). Se relaciona con la
  deuda B (jefatura), la C (nomenclatura "Enlaces") y la asignatura por defecto de F6A.
- **No se resuelve en esta microiteración.**

### G. Informe Previo — rúbricas de adecuaciones
*Origen: microiteraciones del Informe UTP previo (2026-09-23).*
- **PENDIENTE:** revisar específicamente cómo se muestran las **rúbricas asociadas a las
  adecuaciones**.
  - En los datos reales actuales ninguna adecuación tiene instrumento; solo se probó con
    casos simulados en memoria.
  - Si una adecuación usa el mismo instrumento que el OA, este se repite completo.
- **No resuelto.**

### H. Informe Previo — listas de cotejo
*Origen: microiteraciones del Informe UTP previo (2026-09-23).*
- **PENDIENTE:** revisar y definir la **presentación visual de las listas de cotejo** en el
  Informe Previo.
- Hoy conservan el marco y la línea interior "nombre · Lista de cotejo · N ítems" (que dice
  "1 ítems" con un solo ítem). Su título dice "criterios", pero adentro se habla de "ítems".
- **No resuelto.**

### I. Informe de Resultados — información y estructura
*Origen: auditoría de los informes UTP y microiteraciones del Informe Previo (2026-09-23).*
- **PENDIENTE:** definir y modificar qué información presenta el **Informe de Resultados**
  y cómo la estructura.
- Temas señalados en la auditoría:
  - ficha por estudiante que repite el OA completo;
  - largo del documento (~9 páginas para 36 estudiantes);
  - falta de resumen o estadísticas;
  - títulos de columna en mayúscula gris heredados del Libro.
- **No resuelto.**

### J. Pendientes semanales — observaciones abiertas
*Origen: gestión semanal de pendientes (2026-09-23).*
- **Configuración fija:** "jueves 18:00" y el primer cierre (24/09) están como constantes
  en `pendientes_cierre_semanal()`. Responden a la semana L–J del Autor; para V1 (varios
  profesores/horarios) deberán ser configurables (principio F3.1).
- **Vacaciones y feriados:** no existen en el sistema; en esos períodos los pendientes se
  seguirán trasladando y sumando semanas (fuera de alcance por decisión del PO).
- **Pantallas abiertas:** el Dashboard lee los pendientes una sola vez; si queda abierto
  durante el cierre, muestra el estado anterior hasta recargarlo (comportamiento previo).
- **Destino de la Bitácora:** la Bitácora elige "la siguiente clase existente", no el
  horario; en casos raros (clases sueltas fuera del horario) puede diferir del destino del
  cierre. El cierre siguiente lo corrige.
- **Pendiente vacío:** "＋ Agregar" crea la fila con texto vacío; si se cierra la pestaña a
  mitad, queda una fila en blanco visible en el Dashboard. El cierre no la mueve.
- **ADMIN:** si alguien creara un pendiente de categoría antigua desde ADMIN (sin enlace),
  no se vería en el Dashboard ni participaría del cierre.
- **No resuelto.**

### K. Eliminaciones en el Libro — observaciones abiertas
*Origen: eliminar actividades, OA y adecuaciones (2026-09-24).*
- **Nota de quien pierde el instrumento:** se sigue la regla existente del Libro. Si un
  estudiante queda **sin** instrumento (p. ej. al eliminar el OA o una adecuación cuyo
  destino no tiene instrumento), conserva la nota que tenía, que pasa a verse como nota
  manual. Si queda **con** instrumento, la nota se recalcula. Observar en uso real si
  conviene otra cosa.
- **Resultados del instrumento de una adecuación eliminada:** siguen guardados porque el
  instrumento sigue en la lista de la evaluación (no quedan huérfanos). Si luego se
  "Quita" ese instrumento, se borran con él.
- **No hay papelera:** el borrado es real e irreversible (decisión del PO); la protección
  es la confirmación con la palabra ELIMINAR.
- **No resuelto.**

### L. Repertorio / Biblioteca — densidad del menú de acciones de los assets
*Origen: Metalófono Web — Etapa 2 (`093af2a`), observación del PO al aprobarla (2026-09-30).*
- Cada asset concentra varias acciones y el botón **"🔗 Compartir"** ocupa demasiado
  espacio visual.
- A futuro, revisar la organización y presentación de esas acciones para:
  - aumentar la densidad útil;
  - liberar espacio vertical;
  - mejorar especialmente la experiencia en **móvil**;
  - evitar que la acumulación de botones haga perder espacio y legibilidad.
- Corresponde al **futuro rediseño del área de Repertorio**, que más adelante se llamará
  **Biblioteca** (Bosquejo **F6E**).
- **No resuelto.** No rediseñar ni cambiar el botón Compartir fuera de esa iteración.

### M. Modo Clase — el botón ↔ no aparece en el computador de la escuela
*Origen: prueba real en clases (PO, 2026-10-05).*
- En el computador de la escuela (no el del profe) el botón **↔** para pasar la Pizarra a la
  otra pantalla **no apareció**. El botón solo se muestra si el navegador dio permiso para
  manejar pantallas; probablemente ese permiso no se concedió o el navegador no lo ofrece.
- Auditar: navegador usado, si se abrió la versión en línea, si hubo pedido de permiso.
- 2026-10-05 (tarde): tampoco apareció en el uso del PO probando la barra nueva.
- **Resuelto** en la microiteración "↔ siempre disponible + ausente queda en su lugar" (pendiente de uso real).

### N. Pasar lista — el mismo tablero en las dos pantallas
*Origen: PO, uso en clases (2026-10-05).*
- Pasar lista es una acción propia de la clase: el tablero de nombres debe verse **también en
  la Pizarra (proyector)**. El profe controla desde su pantalla; los estudiantes leen la lista y
  le dicen a quién marcar ausente.
- **Resuelto** en la microiteración "Pasar lista — resumen de ausentes + tablero en la Pizarra" (pendiente de uso real).

### O. Pasar lista — el ausente no cambia de lugar
*Origen: PO, uso en clases (2026-10-05).*
- Hoy el ausente baja a una lista aparte (como en Participación cuando alguien participa).
  Se quiere que el ausente **se quede en su lugar del tablero**, con aspecto **inhabilitado**
  (como Shift+clic en Participación).
- **Resuelto** en la microiteración "↔ siempre disponible + ausente queda en su lugar" (pendiente de uso real).

### P. Participación — estudiante retirado sigue apareciendo
*Origen: PO (2026-10-05).*
- Ramona Garmendia fue retirado de la matrícula hace un tiempo y **sigue saliendo en las
  participaciones**. Auditar cómo Participación arma su lista (relacionado con
  "sincronización de población con Matrícula": hoy las listas son una foto del momento de crearlas).
- **Resuelto** en el desarrollo "Listas de las actividades según la matrícula al día" (pendiente de uso real).

### Q. Modo Clase — ↔ visible también con una sola pantalla
*Origen: PO (2026-10-05).*
- Hoy, con una sola pantalla, el ↔ queda oculto. Se quiere que **aparezca igual** durante la
  clase y, al apretarlo, **diga explícitamente** algo como "No hay dos pantallas conectadas".
- Una vez conectada la segunda pantalla (sin recargar), el ↔ debe **funcionar normalmente**.
- **Resuelto** en la microiteración "↔ visible también con una sola pantalla" (pendiente de uso real).

### R. Libro / Matrícula — nombre social
*Origen: PO (2026-10-05). **Importante.***
- Hay estudiantes que usan un **nombre social** distinto del nombre legal. En la **ficha de
  matrícula** debe poder agregarse ese dato a quien lo necesite.
- El nombre social se usa **en todo** (Participación, Pasar lista, Evaluaciones, Entregas,
  tableros, etc.), **excepto en los documentos formales** que se generen (principalmente los
  **informes de resultados para UTP**), donde va el nombre legal.
- Implica un cambio en Supabase (dato nuevo del estudiante): requiere autorización del PO.
- **Resuelto** en el desarrollo "Nombre social del estudiante" (pendiente de uso real).

### S. Pasar lista — cuadro resumen de ausentes
*Origen: PO (2026-10-06).*
- En la parte de abajo del tablero de Pasar lista, un **cuadro resumen** con los ausentes:
  **número de lista y apellido**, para traspasarlos al libro de clases oficial.
- Uso transitorio: a futuro caerá en desuso.
- **Resuelto** en la microiteración "Pasar lista — resumen de ausentes + tablero en la Pizarra" (pendiente de uso real).

### T. Nombre social — aviso al guardar
*Origen: PO (2026-10-06).*
- Al guardar un nombre social en la ficha, mostrar un aviso (badge) **"Nombre social guardado"**.
- **Resuelto** en la microiteración "Nombre social — aviso al guardar" (pendiente de uso real).

### U. Lector Tabs — juego formativo "¿Esta postura es correcta?"
*Origen: PO (2026-10-06).*
- Hoy existe como **material de clase en PowerPoint** (`MATERIAL CLASE/Postura mano izquierda - guitarra.pptx`, fuera de las apps): 5 fotos de la mano izquierda en el diapasón; cada foto aparece con "?" y luego con la respuesta (✕ incorrecta; la última ✓ correcta y cierre con "LA PINZA"). Fondo de las fotos difuminado.
- **Deuda:** formalizarlo como un **juego formativo dentro del Lector Tabs**: se muestra la foto, los estudiantes responden **"sí" o "no"** (¿es correcta?) y luego se revela la respuesta.
- Hay **más imágenes** que el PO sumará a esta colección.
- Pendiente de diseño con el PO (dónde vive, quién responde, si se registra algo). **No implementar** sin ficha y aprobación.

### V. Entrenador en la Pizarra — tablaturas (postergada)
*Origen: PO (2026-10-06).*
- Hoy el Entrenador **no muestra** las tablaturas/partituras (archivos MXL): intenta abrir el archivo
  tal cual. Para verlas en la Pizarra habría que mostrar el Lector Tabs dentro del Entrenador y copiarlo.
- **Postergada por decisión del PO** ("no lo necesito por de pronto"). No implementar sin nueva decisión.

### W. PWA móvil — grabar audios de la clase (biblioteca de audios del curso)
*Origen: PO (2026-10-07). **Diseño propuesto, pendiente de revisión detallada del PO** (pidió que se le presente más adelante). No implementar.*
- **Necesidad:** con clase en curso, grabar audios desde el celular que queden ligados al día/fecha/curso, formando una biblioteca de audios del curso, consultable desde la sesión de cada curso. Uno de los fines: determinar con exactitud el **tono conveniente** para cantar cada canción del repertorio del curso.
- **Hallazgos (auditoría):** el móvil hoy solo tiene la Bitácora (`MEMORIA/`); la PWA aún no existe (Backlog, prioridad alta). El celular no sabe si hay clase en curso (`ClaseVivo` vive en el `localStorage` de cada computador). La tabla `horario` sí tiene `hora_inicio`/`hora_fin`. Los audios de `memorias` (bucket `memorias-audio`) son históricos y protegidos: no se reutilizan.
- **Propuesta (Claude, no decidida):**
  1. Clase deducida por horario + hora del celular; si no hay clase en ese momento, elegirla a mano.
  2. Grabar con un toque; datos opcionales después: canción del repertorio del curso, tono usado (semitonos −6..+6 respecto del original, como el Pitch del Entrenador), cómo les acomodó (bien / alto / bajo), nota corta.
  3. Sin internet: se guarda en el celular y se sube sola al volver la conexión.
  4. Consulta: sección "Audios del curso" en la sesión del Planificador (por fecha, filtro por canción) y resumen de tonos por curso en la canción (Repertorio/Entrenador).
  5. Privacidad: almacenamiento privado (voces de menores), sin links para compartir.
  6. Espacio (por decidir): ~15 MB por hora de audio liviano; el plan gratuito trae 1 GB (~60 h).
  7. Futuro: detección automática del tono cantado.
- **Implica:** tabla y almacenamiento nuevos en Supabase (requiere autorización del PO). Sería el primer paso concreto de la PWA móvil.

### X. Entrenador — "Pedido de repertorio" por curso
*Origen: PO (2026-10-07). Idea registrada; diseño pendiente. No implementar.*
- **Necesidad:** en las sesiones del Entrenador ligadas a un curso, un botón para anotar una canción pedida (un recordatorio), que después permita agregar la canción de verdad al repertorio/sesión.
- **Por definir con el PO:** qué se anota (solo nombre/artista, quién la pidió), dónde se ven los pedidos pendientes, y cómo se "convierte" el pedido en canción (buscar en la biblioteca o importar una nueva).
- **Decisión del PO (2026-10-07):**
  1. Botón **"Pedir canción"** en el Entrenador, siempre que sea una sesión: canción, artista y (opcional) quién la pidió.
  2. El pedido aparece en el **cancionero** de la sesión (tecla C), distinguido como **"en espera de ser cargada"**
     (no se puede abrir), con botón **Descartar**.
  3. **"+ Canción"** abre una página nueva: botón **"Nueva"** (canción normal) y los **contextos con sus canciones
     pedidas**; cada pedido se **carga** formalmente (ficha de canción nueva con nombre/artista escritos; letra,
     carátula, audio como siempre) y queda **de inmediato en la sesión que la pidió**. Botón **Descartar**.
  4. Autoriza el cambio en Supabase.
- **Auditoría:** las sesiones viven en `repertorio_sesiones_entrenamiento` (`canciones` JSON + `contexto_id`
  opcional; una sesión por contexto). `guardarSesion` envía solo nombre/canciones/creada_en/contexto_id, así que una
  columna aparte no se pisa. El cancionero es `entRenderListaSesion` sobre `entSesionActual` (copia de la sesión).
- **Supabase:** columna `pedidos` (JSON) en `repertorio_sesiones_entrenamiento`, versionada en
  `supabase/repertorio_pedidos.sql` (la corre el PO). Sin la columna, el botón avisa y nada más cambia.
- **Fuera de alcance:** ver pedidos en el Planificador/Dashboard; pedidos hechos por los alumnos.
- **Implementado (2026-10-07, `REPERTORIO/index.html`):** botón `#ent-btn-pedir` en el header del Entrenador (solo en
  modo sesión) → cuadro "Pedir canción" (Enter anota, Esc cierra; las teclas no llegan a los atajos del Entrenador).
  `entPedidosListaHTML()` suma al cancionero la sección "Pedidas" (gris, "⏳ en espera de ser cargada", sin abrir, con
  "✕ Descartar"). "+ Canción" abre `#pedidos-overlay` (recarga las sesiones; "+ Nueva" = ficha de siempre; grupos por
  contexto, luego sesiones sin curso; Cargar / Descartar). `pedidoCargar` abre la ficha con nombre/artista escritos y
  la búsqueda de carátula lanzada; al guardar, `pedidoVincular` lee la sesión fresca, agrega la canción al final y
  marca el pedido `cargada` (con `cancion_id`). Todo cambio de pedidos lee antes de escribir y se avisa a las otras
  pestañas (`BroadcastChannel` 'profe-repertorio-pedidos'): el Entrenador abierto en otra pestaña ve la canción nueva.
  Nada se borra: estados `pendiente` / `cargada` / `descartada`.
- **Prueba (2026-10-07, servidor local, sin la columna aún):** botón visible solo en sesión y cabe en 1366 px; anotar
  sin la columna avisa "Falta activar los pedidos en Supabase…" (sin otros errores); pedidos simulados en memoria: el
  cancionero los muestra en gris al final (texto escapado; los descartados no aparecen); la página de "+ Canción" los
  agrupa (Cuarto / sesión sin curso, fecha "07 OCT"); "Cargar" abre "Cargar canción pedida" con los datos y la búsqueda
  de carátula; cerrar la ficha suelta el pedido. **Falta:** que el PO corra `supabase/repertorio_pedidos.sql` y probar
  anotar → cargar → canción en la sesión con datos reales.
- **Implementación:** commit `fb2a8eb` (2026-10-07). Pendiente: SQL del PO + prueba con datos reales.
- **SQL corrido por el PO (2026-10-07).** Prueba con datos reales en la sesión "Mine" (sin curso): anotar 2 pedidos → guardados en `pedidos` y visibles en el cancionero; descartar uno → `descartada` y sale de la lista; "+ Canción" lo agrupa; Cargar + Guardar → canción creada, agregada al final de la sesión y pedido `cargada` con `cancion_id`; el Entrenador abierto en otra pestaña con la misma sesión mostró la canción nueva al instante y quitó el pedido. Datos de prueba borrados (sesión vuelta a sus 2 canciones, pedidos vacíos, canción eliminada). Probar en clase.
- **Ajustes del PO (2026-10-07):** (1) el cuadro "Pedir canción", el botón y los pedidos del cancionero siguen el tema claro/oscuro del Entrenador; (2) campo **Enlace (opcional)** en el pedido (`url`; sin "https://" se agrega; solo http/https), visible como "🔗 Enlace" en el cancionero y en la página de pedidos; (3) botón **"✕ Volver a la biblioteca"** junto a "+ Nueva". Probado en el servidor local (ambos temas, enlace, botones).
- **Ajuste 2 del PO (2026-10-07):** el enlace debe **pasar a la canción** al cargarla ("necesito el link para verla en YouTube"). Columna nueva `repertorio_canciones.url` (`supabase/repertorio_canciones_url.sql`, la corre el PO). Campo "Enlace" en la ficha de canción (nueva/editar; al cargar un pedido viene escrito); se muestra como "▶ Ver en YouTube" / "🔗 Abrir enlace" en el panel de la canción y junto al nombre en el Entrenador. Sin enlace, la canción se guarda como antes (no se envía el campo).
- **SQL corrido por el PO (2026-10-07).** Prueba con datos reales (sesión "Mine"): pedido con enlace sin "https://" → guardado completo y visible en el cancionero; Cargar trae el enlace a la ficha; la canción se guarda con `url` y el panel muestra "▶ Ver en YouTube"; editar cambia el enlace y dejarlo vacío lo quita (el botón desaparece). Commit `7093505`. Datos de prueba borrados. Probar en clase.
- **Ajuste 3 del PO (2026-10-07):** **todos los campos del pedido son opcionales** (basta con uno). Sin nombre, el pedido se muestra como "Canción de <artista>" / "Canción del enlace" / "Canción sin nombre"; al cargarlo, el nombre se completa en la ficha (la canción sí necesita nombre) y la búsqueda de carátula solo se lanza si hay nombre o artista.

### Y. Libro — todo por nombre de pila (sin apellido) y A–Z, salvo los informes
*Origen: PO (2026-10-07). Deuda registrada tras auditoría; no implementar sin ficha y aprobación.*
- **Pedido:** en todo el Libro los estudiantes se ven por **nombre** (sin apellido) y en orden **A–Z**,
  excepto en los **informes** (UTP), que siguen con el nombre legal completo.
- **Ya estaba pendiente en parte (reemplaza y unifica):** (1) idea de 2026-09-04: en el modo A–Z mostrar
  solo el nombre salvo nombres repetidos (memoria del proyecto); (2) Notion: "Libro: por defecto modo
  'Nombre Apellido' (sin coma) y siempre en orden alfabético"; (3) Notion: "Nombres que suenan igual
  (Matias/Mathias): mostrar apellido".
- **Estado actual (auditoría):** el Libro tiene un interruptor `ordenModo` 'oficial' (APELLIDO, NOMBRE ·
  1–N, por defecto, no se recuerda) / 'alfa' (NOMBRE, APELLIDO · A–Z) en `nombreFmt`/`cmpEstudiantes`.
  "Solo nombre salvo repetidos" ya existe en el Proyector de Participación (`nombreProyector` /
  `mapaNombresRepetidos`) y en Pasar lista (`comun/asistencia.js`). Los informes usan
  `nombreFmt(est, true)` (nombre legal). El nombre social ya reemplaza el nombre de pila.
- **Por decidir con el PO:** (a) dos estudiantes con el mismo nombre o que suenan igual (Matías/Mathías):
  ¿nombre + apellido, o nombre + inicial del apellido?; (b) ¿se elimina el interruptor 1–N o queda como
  opción secundaria? (el n° de lista sirve para traspasar al libro oficial); (c) el resumen de ausentes de
  Pasar lista (n° de lista + apellido) es para el libro oficial: ¿queda igual? (recomendado: sí).
- **Decisiones del PO (2026-10-07):** (a) nombre repetido o que suena igual → **nombre + apellido**;
  (b) el orden por n° de lista **queda como opción secundaria**; (c) el resumen de ausentes de Pasar lista
  **queda igual** en contenido (ver deuda AA para su forma).
- **Complemento del PO (2026-10-07) — "falsos cognados":** nombres que suenan igual pero se escriben
  distinto (Matías / Mathías) no se detectan como repetidos. Se pide una **opción en la ficha de
  matrícula** para que ese estudiante se muestre siempre con **nombre completo** (nombre + apellido).
  Origen: tarjeta Notion "Nombres que suenan igual (Matias/Mathias)".
  - *Implica (auditoría):* un dato nuevo por estudiante (p. ej. `libro_estudiantes.mostrar_apellido`,
    sí/no), versionado en un `.sql` y **corrido con autorización del PO**; se edita en la ficha de
    Matrícula junto al nombre social. Va en el estudiante (sirve todos los años).
  - *Propuesta complementaria (no decidida):* además, detección automática de parecidos simples
    (h muda, th/t, y/i, z/s/c, v/b, ll/y, tildes) para sugerir marcar la opción.
- **Plan Y actualizado (no implementar aún):** (1) todo el Libro por nombre de pila (o nombre social),
  orden A–Z por defecto; (2) nombre + apellido si el nombre se repite en la lista o si el estudiante
  tiene marcada la opción "mostrar con apellido"; (3) botón de orden por n° de lista como opción
  secundaria; (4) informes UTP con nombre legal completo (sin cambio); (5) resumen de ausentes de Pasar
  lista con n° + apellido (sin cambio de contenido); (6) la opción nueva en la ficha de Matrícula.
- **Complemento del PO (2026-10-07) — nombres compuestos:** regla general: **si un nombre es compuesto, se
  muestra completo** (nunca solo la primera palabra).
  - *Auditoría (Quinto):* las apps **no recortan** nombres: muestran el campo `nombre` tal como está guardado.
    "DELFINA FABIOLA" (n° 21) está guardada completa. El estudiante n° 31 está guardado solo como "CASILDA" (apellido
    PEÑARANDA): así venía en la planilla del colegio importada en septiembre (`supabase/import_2026/registros_2026.txt`).
    Es un tema de **datos**, no de la app.
  - *Hoy la ficha de Matrícula solo permite editar el nombre social*, no el nombre legal.
  - *Agregado al plan Y:* (7) regla explícita: el nombre de pila que se muestra es el campo `nombre` completo
    (todos los nombres registrados), nunca la primera palabra; (8) **por decidir:** permitir corregir el nombre
    legal en la ficha de Matrícula (para casos como "CASILDA" → "CASILDA GRISELDA"), o corregir esos casos directo en la
    base con autorización del PO.
  - **Decisión del PO (2026-10-07) sobre (8):** opción **A** — la ficha de Matrícula permitirá **corregir el
    nombre legal** (también se verá en los informes UTP, por ser el legal). Sin cambios de estructura en
    Supabase (el campo ya existe); sí escribe datos del estudiante. Sigue dentro del plan Y (no implementar aún).

### Z. Libro / Entregas — ocultar a quienes "no aplica" y poder volver a "sí aplica"
*Origen: PO (2026-10-07). Aprobada e implementada (ver cierre).*
- **Pedido:** en una entrega que no es para todo el curso, la lista muestra solo a quienes **sí aplica**;
  los "No aplica" quedan ocultos. Y debe poder cambiarse un "No aplica" a "Sí aplica".
- **Estado actual (auditoría):** al crear la entrega, los no seleccionados quedan `no_aplica`
  (`libro_entregas`… detalle por estudiante); los nuevos de una entrega "para algunos" también entran
  como `no_aplica`. En el detalle se listan **todos**, con el rótulo "No aplica" sin acción posible: hoy
  **no se puede** volver a "aplica" en Entregas (en Evaluaciones sí existe el botón "Aplicar",
  `setNoAplica`). El encabezado ya cuenta aparte "deben: N".
- **Propuesta (Claude, no decidida):** lista solo con los que aplica + un botón "Mostrar no aplica (N)"
  que despliega a los demás con un botón "Aplicar" (y "No aplica" en los que sí aplican), igual que en
  Evaluaciones. Sin cambios en la base de datos (el estado ya existe).
- **Decisión del PO (2026-10-07):** propuesta aprobada ("ok").
- **Cierre:** commit `74ed738` (2026-10-07). Hecho; falta probar en clase. *(Cierre anotado el 2026-10-07 al ordenar el Backlog.)*

### AA. Pasar lista — resumen de ausentes en vertical
*Origen: PO (2026-10-07). Aprobada e implementada (ver cierre).*
- **Pedido:** el resumen de ausentes se lee mal porque va en una sola línea horizontal. Debe ir en vertical,
  uno por línea: `N° - APELLIDO`. Si no cabe en la misma pantalla de pasar/modificar lista, un botón
  **"Resumen"** que abre una pantalla aparte con la lista de los que faltan.
- **Estado actual (auditoría):** `comun/asistencia.js` pinta el resumen como una franja al pie del tablero
  (`.asis-res`, en línea, con salto automático), solo en la pantalla del profe (no en el espejo de la Pizarra).
  El tablero ocupa toda la pantalla sin scroll, así que una lista vertical al pie le quitaría espacio a los
  nombres.
- **Propuesta (Claude, no decidida):** botón "Resumen (N)" en el pie del tablero → pantalla aparte con la
  lista vertical `N° - APELLIDO` (talleres sin n° de lista: `APELLIDO NOMBRE`), letra grande, y un botón para
  volver.
- **Cierre:** commits `73cb0aa` + `fdd3c69` (2026-10-07): botón "Resumen (N)" en la barra, lista vertical en columnas sin
  scroll. Hecho; falta probar en clase. *(Cierre anotado el 2026-10-07 al ordenar el Backlog.)*

### AB. Workspace — las pestañas siguen con la versión anterior tras una actualización
*Origen: PO (2026-10-07). Deuda registrada; no implementar sin ficha y aprobación.*
- **Problema (visto varias veces: espejo de la Pizarra, Metalófono centrado, plan Y):** tras subir un cambio, las
  pestañas ya abiertas del Workspace (iframes persistentes) y las ventanas abiertas (Pizarra) siguen con la versión
  vieja; además el navegador guarda el sitio hasta 10 min (GitHub Pages, `max-age=600`). Hay que cerrar pestañas,
  recargar con Ctrl+Shift+R y reabrir.
- **Ya aplicado en un caso:** la Pizarra carga el espejo del Entrenador con un parámetro `v` distinto cada vez.
- **Propuesta (Claude, no decidida):** un archivo pequeño de versión (p. ej. `version.json`, actualizado en cada
  subida) que el Workspace consulta cada pocos minutos sin usar lo guardado; si cambió, muestra un aviso "Hay una
  versión nueva — Recargar", que recarga el Workspace y sus pestañas pidiendo los archivos al día. Alternativa
  mínima: que reabrir una pestaña del Workspace siempre pida la versión al día.
- **Decisión del PO (2026-10-07):** propuesta aprobada (aviso de versión nueva).
- **Implementado (2026-10-07):**
  - `version.json` en la raíz (`{ "version": "<fecha>" }`). Lo actualiza solo el gancho de Git `.githooks/pre-commit`
    cuando el commit cambia `.html`/`.js`/`.css` (activado en este repo con `git config core.hooksPath .githooks`;
    en otro computador hay que repetir ese comando).
  - `PC/workspace.html`: consulta `version.json` sin usar lo guardado al abrir, cada 3 min y al volver a la ventana.
    La última versión cargada se recuerda en el computador (`localStorage ws_version_cargada`): si al abrir ya hay
    otra, el aviso aparece de inmediato. Botón verde "🔄 Hay una versión nueva — Recargar": guarda los Planes abiertos
    (mismo handshake que al cerrar), pide al servidor las páginas abiertas y sus scripts/estilos (`cache:'reload'`) y
    recarga las pestañas en su lugar; si cambió el propio Workspace, lo recarga entero. En `file://` no hace nada.
  - Fuera de alcance: la ventana de la Pizarra ya abierta en el proyector (se recarga a mano).
- **Prueba (2026-10-07, servidor local):** versión nueva simulada → aparece el aviso; "Recargar" recarga Dashboard y
  Repertorio sin cerrarlos, el aviso se oculta y la versión queda recordada. Sin errores.
- **Cierre:** commits `1fb920a` + `1ed9e2b` (2026-10-07).

### AC. Libro — varios (hoja Notion "varios del libro de clases")
*Origen: PO (2026-10-07). Plan revisado por el PO ("todo ok"). **Aprobado para implementar (PO, 2026-10-07).** En implementación.*
1. **Evaluación en pestañas.** Hoy una sola página larga: Cabecera (nombre, fecha, OA, adecuaciones) · Instrumentos ·
   Grupos de trabajo · Estudiantes · Observación general. *Plan:* barra de pestañas con esas cinco; se ve solo la
   elegida; se recuerda la última; por defecto Estudiantes. Mismo contenido y guardados.
2. **Guardar al instante.** Hoy Entregas y Participación (vista normal) guardan solo con "Guardar entrega" /
   "Guardar participación" (el Proyector de Participación sí guarda al tiro). *Plan:* cada marca se guarda al
   instante (entregó, Aplicar/No aplica, participó); los botones de guardar dejan de ser necesarios. *Sin conexión
   (agregado por el PO, 2026-10-07):* estas marcas quedan guardadas en el computador y se suben solas al volver la
   conexión (como Pasar lista), con aviso de que hay marcas pendientes de subir.
3. **Clics repetidos crean duplicados.** *Auditoría de todo el Libro (63 acciones que escriben en la base):*
   - **Pueden duplicar** (crean algo nuevo con cada clic, sin bloqueo ni regla en la base): crear evaluación,
     participación, entrega, plantilla, instrumento; agregar ítem de plantilla y de instrumento; agregar adecuación;
     crear grupo de trabajo; crear estudiante nuevo (Matrícula: duplicaría la identidad); guardar observación (taller);
     duplicar plantilla; cargar plantilla en una evaluación.
   - **Protegidos por la base** (un segundo clic da error, no duplica): matrícula nueva (1 activa por estudiante/año),
     pertenencia a taller, filas por estudiante de evaluación/participación/entrega (únicas por actividad y estudiante;
     incluye la "lista al día" al abrir dos veces seguidas).
   - **Sin riesgo de duplicar** (cambian o borran algo existente): guardar cabeceras, notas, cerrar/reabrir, retirar/
     reintegrar, renombrar, eliminar (piden confirmación).
   *Plan:* un mismo seguro para todos los botones que escriben: al primer clic el botón se desactiva y dice
   "Creando…" / "Guardando…" hasta que termina (si falla, vuelve a activarse); y la "lista al día" de cada actividad
   corre una sola vez a la vez (evita el aviso de error al abrir dos veces).
   *Si falla (agregado por el PO, 2026-10-07):* aviso claro "No se guardó: revisa la conexión e intenta de nuevo";
   lo escrito queda en el formulario; el botón vuelve a activarse para reintentar; antes de reintentar una creación,
   el Libro revisa si ya quedó creada (respuesta perdida) y, si la encuentra, no la duplica y avisa "ya estaba
   creado". Sin guardado local en el computador para estas acciones.
4. **Participación: "ausente" en vez de "inhabilitado".** Hoy ausente (Pasar lista) e inhabilitado a mano (Shift+clic)
   comparten marca y texto. *Plan:* si está en los ausentes de hoy dice "ausente"; si se inhabilitó a mano, "inhabilitado".
   Mismo comportamiento (fuera del sorteo).
- *Orden recomendado:* 3 y 4 → 2 → 1. Sin cambios en Supabase.
- **Implementado (2026-10-07, `LIBRO/index.html`, sin cambios en Supabase):**
  - *4:* clase `fila-aus` → la fila dice "ausente" si el inhabilitado está en los ausentes de hoy; en el Proyector,
    el `title` del casillero dice "ausente" / "inhabilitado".
  - *3:* `seguro(clave, botón, texto, fn)` — una acción a la vez, botón desactivado con "Creando…"/"Guardando…".
    Creaciones con id fijado en el navegador (`idCreacion` + `insertarUnaVez`): al reintentar con los mismos datos se
    usa el mismo id; si ya existía, avisa "ya estaba creada" y no duplica. Filas por estudiante con `upsert …
    ignoreDuplicates`. Aplicado a las 13 creaciones y a Guardar cabecera/Guardar notas/Cerrar/Reabrir. "Lista al día"
    corre una sola vez a la vez por actividad. Aviso de falla único: `avisoFallo()`.
  - *2:* `guardarMarca()` con cola `localStorage profe_libro_marcas_cola`, subida en serie, al volver la conexión
    (`online`) y cada 20 s; lo pendiente se aplica encima al recargar (`marcasSobre`). Aviso amarillo "⏳ N marcas sin
    subir". Participó (vista normal y Proyector), Entregó/Recibió y Aplicar/No aplica. Se retiraron los botones
    "Guardar participación" y "Guardar entrega".
  - *1:* barra de pestañas Cabecera · Instrumentos · Grupos de trabajo · Estudiantes · Observación general; las demás
    quedan armadas pero ocultas (mismos guardados); última recordada (`localStorage libro_eval_tab`), por defecto
    Estudiantes; la Observación general se guarda al salir de su pestaña.
- **Prueba (2026-10-07, servidor local):** pestañas en una evaluación real de Tercero; duplicados y cola sin conexión
  con base simulada (reintento sin duplicar, 3 clics = 1 acción, marcas subidas al volver). Sin errores. Falta probar
  en clase marcas reales y el Proyector.
- **Cierre:** commit `9110394` (2026-10-07). Queda en marcha blanca hasta probarlo en clase.

### AD. Libro / Evaluaciones — reevaluar a un estudiante ya evaluado
*Origen: PO (2026-10-07). Plan **aprobado por el PO (2026-10-07)** e implementado.*
- **Necesidad profesional:** a algunos estudiantes les va muy mal en una prueba; ya quedaron evaluados y se necesita
  dejarlos otra vez pendientes para reevaluarlos la semana siguiente, sin perder la primera nota.
- **Estado actual (auditoría):** "Evaluado" = tener nota (`estadoEfectivo`). Sin instrumento, borrar la nota lo deja
  "Pendiente" pero la primera nota se pierde. Con rúbrica/lista de cotejo no hay forma: la nota sale de
  `libro_eval_resultados` y "No aplica → Aplicar" la recupera. Alternativa actual: otra evaluación marcando "No aplica"
  al resto (lenta y separada de la original).
- **Decisiones del PO (2026-10-07):** la nota nueva **reemplaza** a la primera (no se promedian); los informes de UTP
  muestran **solo la nota final**.
- **Plan (Claude, por aprobar):**
  1. Botón **"Reevaluar"** en cada estudiante evaluado (pestaña Estudiantes, evaluación abierta), con confirmación.
  2. El estudiante vuelve a "Pendiente" (entra al filtro Pendientes). La primera nota queda guardada y visible junto a
     la celda: "1ª nota: 2,8" (si se reevalúa otra vez: "notas anteriores: 2,8 · 3,4").
  3. Con rúbrica/lista de cotejo: las respuestas actuales se guardan como intento anterior y el instrumento queda en
     blanco para evaluar de nuevo.
  4. Integrante de grupo que heredaba la nota del grupo: pasa a evaluación individual (como "Evaluar individual") y su
     nota/respuestas del grupo quedan como intento anterior; el resto del grupo no cambia.
  5. La nota nueva es la oficial en todo el Libro (ficha del estudiante, informes UTP). Los informes no muestran las
     anteriores.
  6. Opción "Deshacer reevaluación" mientras siga pendiente (vuelve la nota anterior), por si fue un clic equivocado.
- **Implica (Supabase, requiere autorización del PO):** una columna nueva en `libro_evaluacion_notas`:
  `intentos_anteriores JSONB NOT NULL DEFAULT '[]'` — lista de `{ nota, fecha, resultados: [{ item, valor }] }`.
  Versionada en `supabase/libro_reevaluacion.sql` y **corrida por el PO** en Supabase. No cambia datos existentes.
- **Fuera de alcance:** reevaluar en evaluaciones cerradas (hay que reabrirlas primero); promedios entre intentos.
- **Implementado (2026-10-07):** `supabase/libro_reevaluacion.sql` (columna `intentos_anteriores`, **corrida por el PO
  en Supabase el 2026-10-07**; verificado: la columna responde y aparecen los 14 botones en Tercero). `LIBRO/index.html`: `cargarIntentos()` en consulta aparte (si la columna no existe,
  la función queda oculta y el Libro sigue igual; la consulta da un 400 esperado); `reevalHTML()` en la celda de nota
  ("1ª nota: X" / "notas anteriores: X · Y", botones Reevaluar / Deshacer reevaluación); `reevaluar()` guarda el
  intento (nota, fecha, excepción previa, respuestas) y deja la nota en blanco, luego borra las respuestas (si eso
  falla, revierte); `deshacerReevaluacion()` repone respuestas, nota y excepción. Integrante de grupo → `nota_excepcion`.
  El reevaluado no vuelve a "Disponibles" de Grupos ni queda congelado por grupo terminado. Usa el seguro AC-3.
- **Prueba (2026-10-07, servidor local, base simulada para las escrituras):** sin la columna no aparece el botón;
  simulada: 14 botones para 14 evaluados; reevaluar (integrante de grupo, 4 respuestas) → Pendiente con "1ª nota: 6,0";
  deshacer → vuelven nota y 4 respuestas. Falta probar con la columna real.
- **Cierre:** commit `93fb3cc` (2026-10-07).
- **Estado (PO, 2026-10-07):** **pendiente de validación en uso real.** Se cierra cuando el PO lo use con estudiantes
  reales.

### AE. Libro — contador en "Pendientes" y botón "Copiar" la nómina
*Origen: PO (2026-10-07). Plan **aprobado por el PO (2026-10-07)** e implementado.*
- **Necesidad profesional:** saber de un vistazo cuántos faltan, y llevar la lista de pendientes al Planificador para
  la clase siguiente (p. ej. quiénes deben rendir o entregar).
- **Estado actual (auditoría):** hay dos botones "Pendientes" (filtro), ambos en `LIBRO/index.html`:
  - *Evaluaciones* (pestaña Estudiantes): muestra a los que no tienen nota y no están ausentes hoy.
    **Hallazgo:** también muestra a los marcados **"No aplica"** (no tienen nota), lo que es un error.
  - *Entregas*: muestra a los que están "Pendiente" (sin entregar/recibir; "No aplica" no cuenta).
  Ninguno muestra cuántos son ni permite copiar la lista. Participación no tiene filtro Pendientes.
- **Propuesta (Claude, por decidir):**
  1. El botón dice **"Pendientes (N)"** y el número se actualiza al instante al marcar notas o entregas.
  2. Corregir Evaluaciones: "No aplica" deja de contar como pendiente.
  3. Botón **"📋 Copiar"** junto a cada filtro: copia la nómina de pendientes como texto para pegar en el Plan,
     con el formato de abajo, y muestra "Copiado (N)".
  4. Ausentes de hoy: en Evaluaciones siguen fuera del filtro en pantalla (como hoy), pero **sí van en la copia**,
     porque para la clase siguiente también deben rendir; marcados "(ausente hoy)".
- **Formato propuesto de la copia:**
  ```
  Pendientes · Prueba unidad 1 (5)
  - Ana
  - Iluminada Montalbán
  - Jacinta (ausente hoy)
  ```
  Nombres como se muestran en el Libro (nombre; nombre + apellido si se repite), en el orden activo.
- **Por decidir con el PO:** formato de la copia (lista con guiones / una sola línea separada por comas); si los
  ausentes de hoy van en la copia; si se agrega también a Participación ("quiénes no han participado").
- **Decisiones del PO (2026-10-07):** uno por línea (con guion); los ausentes de hoy **sí** van en la copia;
  Participación **no**.
- **Implementado (2026-10-07, `LIBRO/index.html`):** `evalEsPendiente()` (sin nota y no "No aplica") en el filtro de
  Evaluaciones; el contador "Pendientes (N)" se actualiza en `filtrarEstudiantes()` / `filtrarEntregas()` (cuenta lo que
  muestra el filtro: en Evaluaciones sin los ausentes de hoy); botón "📋 Copiar" → `copiarNomina()` (portapapeles con
  respaldo), muestra "✔ Copiado (N)". La copia lleva a todos los pendientes, ausentes de hoy marcados "(ausente hoy)".
- **Prueba (2026-10-07, servidor local, solo lectura):** Tercero, evaluación "Repertorio (Chicos y chicas)":
  "Pendientes (12)" y copia de 12 nombres; entrega con "Pendientes (8)" y copia de 8; un "No aplica" simulado baja el
  contador a 11 y sale del filtro.
- **Cierre:** commit `db68735` (2026-10-07).

### AF. Metalófono — se pierde el 1er tick de la precuenta (n°4) y loop que acelera (n°1)
*Origen: PO (2026-10-07), tarjeta Notion "cuatro deudas en metalófono" (n°4 y n°1, las urgentes). n°2 y n°3 quedan
para después.*
- **Necesidad profesional:** la precuenta coordina a los niños; si el 1er tick no suena, se descoordinan (n°4). Para
  practicar, repetir la melodía subiendo la velocidad de a poco (n°1).
- **Auditoría n°4 (2026-10-07):** en `METAL21 (ALPHA).HTML` la precuenta va en la misma línea de tiempo del Transport
  (`agendarPrecuenta`). Medido en el navegador (contexto de audio recién reactivado, como al primer Play): el 1er tick
  se programa con el mismo margen (~60 ms) que los demás → **la app lo entrega a tiempo**. Causa más probable: la
  **salida de audio dormida** (parlantes por HDMI del proyector / Bluetooth se apagan con el silencio y se comen el
  primer sonido al despertar). No reproducible sin ese hardware.
- **Arreglo n°4 (alcance técnico, dentro de lo pedido):** antes de la precuenta suena un tono **inaudible** que
  despierta la salida, y la reproducción parte **0,5 s** después del clic. Aplica a profesor y alumno; no cambia la
  precuenta ni el ritmo.
- **Implementado n°4 (2026-10-07):** `despertarSalida()` (oscilador 40 Hz a −60 dB desde el clic hasta 0,3 s después
  del 1er tick, luego se libera) y `Tone.Transport.start("+0.5")` en `startAudio()`. Prueba local: 1er tick a ~0,6 s del
  clic con el mismo margen que los demás; Play→Detener→Play seguido sin errores; modo alumno: velo, sonido y fin de
  precuenta OK. **Falta probar en clase con los parlantes del proyector** (Probar en clase).
- **Auditoría n°1:** hoy no existe repetición en bucle; ▶ toca la melodía una vez (con precuenta opcional). BPM entre
  40 y 250, botones −/+ de a 5.
- **Plan n°1 (por decidir con el PO):** botón "🔁 Repetir +5" (modo profesor): al terminar la melodía vuelve a empezar
  sola con 5 BPM más, hasta que se detenga. Por decidir: ¿precuenta entre vueltas?, ¿tope de velocidad?, ¿al detener
  vuelve al BPM inicial?, ¿también en el modo alumno?
- **Decisiones del PO (2026-10-07):** con precuenta entre vueltas; tope configurable; al detener vuelve a la velocidad
  inicial; solo modo profesor.
- **Implementado n°1 (2026-10-07):** botón "🔁 +5" (encendido/apagado, se recuerda) + campo "hasta [140]" (tope, se
  recuerda; visible solo con el botón encendido). `agendarVuelta()`: cada vuelta deja agendada la siguiente al empezar;
  en el tick final sube +5 hasta el tope (`Tone.Transport.bpm.setValueAtTime`), suena un compás de precuenta
  (`agendarPrecuenta(compas, offset)`) y repite; sin cifra de compás, repite sin precuenta. Estado "🔁 Vuelta N · BPM
  (tope)". Al detener: vuelve a la velocidad inicial. Oculto en modo alumno. Pantalla y fin de melodía con temporizador
  (`alTiempo`) en vez de `Tone.Draw` (que se salta eventos si la página no dibuja; ahora la melodía también termina sola
  con la pestaña oculta). Para que quepa la barra a 1280 px: "🔤 Cifrado", "🎨 Colores" y "⛶" (antes "Cambiar
  Cifrado", "Cambiar Colores", "PANTALLA COMPLETA").
- **Prueba (2026-10-07, servidor local):** Zapatero desde 240 con tope 250: vueltas a 240 → 245 → 250 → 250, cada una
  con 4 ticks de precuenta a su velocidad; al detener vuelve a 240; apagado: toca una vez y termina solo; Play→Detener→
  Play sin cortes; modo alumno sin el botón. Falta probar en clase.
- **Cierre AF (n°4 + n°1):** commits `12bfef9` + `48c4338` (2026-10-07). Probar en clase.

### AF (cont.). Metalófono — n°2 listado de notas y n°3 práctica del alumno en el modo profesor
*Origen: PO (2026-10-07), misma tarjeta Notion; n°2 también es la tarjeta "renderizar melodía completa como listado
de notas (diferenciando octavas), PARA ESCRIBIR EN EL CUADERNO" (agrupada). Aprobado e implementado (ver abajo).*
- **Auditoría n°3:** hay dos prácticas "Melodía sin ritmo". *Profesor:* cada toque alterna mostrar → apagar la misma
  nota (2 toques por nota). *Alumno* (Etapa 1): cada toque avanza directo a la nota siguiente; si se repite la nota,
  se apaga 200 ms y vuelve a encender para que se note; al terminar, 2 s y se apaga sola. **Ojo:** la ficha de la
  Etapa 1 y `CLAUDE.md` dicen "el modo profesor no se altera"; copiar la práctica del alumno al profesor cambia eso
  y requiere decisión explícita del PO.
- **Auditoría n°2:** no existe una vista de la melodía como texto. El MIDI trae las notas (rango La 81 → La 105:
  tres "La", dos octavas y algo) y la cifra de compás (se puede cortar por compás).
- **Propuesta (Claude, por decidir):** botón "📝 Notas" (modo profesor) que muestra la melodía completa como texto
  grande sobre el metalófono, un compás por línea, notas separadas por " - ", en el cifrado elegido (Do/C), con
  botón "📋 Copiar". Por decidir: cómo marcar las octavas; un compás por línea o todo seguido; si también va en el
  modo alumno.
- **Decisiones del PO (2026-10-07):** n°3 sí, reemplazar la práctica del profesor por la del alumno; octavas con coma
  (graves) y comilla (agudas); un compás por línea (*"está por probarse; quizá no sea lo mejor pedagógicamente"*);
  no en el modo alumno.
- **Implementado (2026-10-07):** n°3: `advanceManualMelody()` usa siempre `alumnoAvanzarMelodia()`; `stopPractice()`
  cancela sus temporizadores en ambos modos; el estado muestra "Modo Práctica: i/N". n°2: "📝 Ver notas (para el
  cuaderno)" en el panel de Modo Práctica → capa a pantalla completa con la melodía (título, número de compás, notas
  con " - "), "📋 Copiar" (texto plano) y ✕/Esc; `nombreNotaLista()`: graves 81–83 con coma, agudas 96–105 con
  comilla, en el cifrado elegido (latino; americano si se muestra solo el americano). Oculto en modo alumno.
  `CLAUDE.md` actualizado (excepción a "el modo profesor no se altera").
- **Prueba (2026-10-07, servidor local):** profesor: cada toque avanza a la nota siguiente (0→1→2→3→4); Zapatero en
  líneas por compás (`Do♯'` agudo); rango 81→`La,` · 83→`Si,` · 84→`Do` · 96→`Do'` · 105→`La'`; Copiar y Esc OK;
  alumno sin cambios y sin el botón. Falta probar en clase.
- **Cierre n°2 + n°3:** commit `b86a70d` (2026-10-07). Probar en clase.

### AG. Lector de Tabs — también se pierde el comienzo del audio (como AF n°4)
*Origen: PO (2026-10-07). Registrada para después; el PO pidió hacerla el mismo día ("sigue con la deuda AG").*
- **Pedido:** en el Lector (`tabs/index.html`) ocurre algo parecido a lo del Metalófono: se pierde el comienzo del
  sonido al reproducir.
- **Hipótesis (por auditar):** la misma causa de AF n°4 (salida de audio dormida: HDMI del proyector / Bluetooth). El
  arreglo probable es el mismo: despertar la salida con un tono inaudible y partir medio segundo después.
- **Ojo:** `tabs/index.html` tiene cambios del Loop sin commitear (pausa controlada); no mezclarlos con este arreglo.
- **Auditoría (2026-10-07):** el Lector no usa Tone; avanza con `requestAnimationFrame` desde el Play y agenda la
  precuenta/metrónomo con `playClick` en un `AudioContext` propio; el audio sincronizado (`<audio>`) entra al mismo
  contexto. El primer click de la precuenta suena apenas se da Play → mismo problema de salida dormida.
- **Implementado:** `despertarSalidaYLuego(fn)`: tono 40 Hz a −60 dB y la acción parte 0,5 s después; Pausa,
  Reiniciar, Espacio o el botón de audio durante la espera la cancelan (`cancelarDespertar`). Aplicado a los 4 inicios:
  botón ▶ (con y sin audio), Espacio, botón de audio (`toggleTabAudio`) y `doRestart` (cancela). Si ya está sonando, ▶
  actúa como antes, sin espera.
- **Separación del Loop:** se commitea solo este arreglo (índice armado desde `HEAD` + el arreglo); los cambios del Loop
  siguen sin commitear en la copia de trabajo, idénticos (verificado contra un respaldo).
- **Prueba (2026-10-07, servidor local, "ESCALA DE DO"):** Play → parte a los 0,5 s; Play+Pausa a los 0,2 s → no
  parte; Espacio parte y pausa; Espacio-Espacio rápido → no parte. Falta probar en clase con el proyector.
- **Cierre:** commit `df9bb48` (2026-10-07). Probar en clase.
- **Complemento del PO (2026-10-07):** no pasa solo con Bluetooth: también en los parlantes de los computadores. Los
  primeros sonidos (metrónomo y primeras notas) suenan "arcaicos" y muy fuertes, luego se normaliza; cuando pasa, el
  audio se atrasa.
- **Auditoría 2 (2026-10-07):** causa encontrada. Los sonidos de guitarra (soundfont MusyngKite, de internet) se
  cargaban recién al **primer Play** y se volvían a cargar al cambiar de partitura/instrumento
  (`aplicarTimbreInstrumento` ponía `guitarSF = null`). Mientras tanto sonaba el **sonido de reemplazo** (Karplus-
  Strong): otro timbre ("arcaico") y **~6× más fuerte, saturado** (medido: pico 1,65 vs 0,27 de la guitarra; > 1 =
  distorsión). Y la descarga + decodificación ocurría justo al partir → computador cargado → audio atrasado.
- **Arreglo 2:** `cargarSoundfont()` con caché por instrumento (`sfCache`); **precarga al abrir el Lector**
  (`ensureAudio()` al final del script: el contexto nace suspendido y se activa con el primer Play); al cambiar de
  instrumento se usa lo ya cargado; el Play **espera** a los sonidos (`esperarSonidos`, máx. 8 s, aviso "Cargando
  sonidos…") en vez de tocar con el reemplazo; el reemplazo queda solo si la carga falla y a nivel de la guitarra
  (`KS_NIVEL = 0.17`: pico 0,26).
- **Prueba 2 (2026-10-07, servidor local):** sin tocar nada, sonidos listos al abrir; abrir partitura no recarga; Play
  parte a ~0,58 s; carga lenta simulada (2 s): aviso y parte a los ~2 s con la guitarra; reemplazo 0,26 vs guitarra
  0,27; bajo ↔ guitarra: la vuelta a guitarra es inmediata. Loop sin commitear intacto.
- **Cierre parte 2:** commit `7e7a09d` (2026-10-07). Probar en clase (parlantes del computador y del proyector).
- **Estado (PO, 2026-10-07):** **pendiente de revisión en uso real** (partes 1 y 2). Se cierra cuando el PO lo
  compruebe en clase.

### AH. Libro — fechas cortas "07 OCT" y marca HOY en el historial de observaciones
*Origen: Backlog Notion "Historial pedagógico: fecha legible, badge HOY, una nota editable por fecha" (2026-09-23).
Alcance ajustado por el PO (2026-10-07).*
- **Decisión del PO:** (1) la fecha legible es **el mismo formato en todo el Libro: día + mes, "07 OCT"**; (2) marca
  **HOY** en el historial pedagógico: sí; (3) "una sola nota por fecha, editable y bloqueada después de una semana":
  **no se hace**.
- **Auditoría:** el Libro mostraba las fechas tal como se guardan ("2026-09-21") en: historial de observaciones, filas
  de actividades (panel de abiertas y Archivo), listas de evaluaciones/participaciones/entregas y avisos de eliminar.
- **Fuera de alcance:** los **informes de UTP** (documento oficial, mantienen DD/MM/AAAA y su nombre de archivo) y los
  campos para elegir fecha (los dibuja el navegador). El dato guardado no cambia.
- **Prueba (2026-10-07):** fechaCorta('2026-10-07') = '07 OCT', '2026-01-21' = '21 ENE', vacía = '—'; página sin errores.
- **Cierre:** commit `ac89e8f` (2026-10-07). Probar en clase.

### AI. Libro — proyectar evaluaciones, participaciones y entregas (Pizarra o pantalla completa)
*Origen: Backlog Notion "Proyectar desde el Libro: grupos de trabajo (evaluaciones) y entregas" (prioridad Aprobada).
Plan aprobado por el PO (2026-10-07) en dos etapas; esta ficha cubre la **Etapa 1**.*
- **Necesidad:** que el curso vea en el proyector lo que el profe trabaja en el Libro: la evaluación, su instrumento y,
  sobre todo, el **armado de los grupos de trabajo en vivo** (el profe arma en su pantalla y el curso lo ve).
- **Decisión del PO:**
  - Botón **"📽️ Proyectar"**. Con la clase en curso se proyecta en la **Pizarra** (como el Entrenador en la Pizarra:
    solo mirar, al instante, al soltarlo la Pizarra vuelve a su diapositiva); sin clase, pantalla completa en la misma
    ventana (como el Proyector de Participación).
  - Evaluaciones: la pestaña "Cabecera" pasa a llamarse **"General"**; se proyecta la pestaña abierta: General (nombre,
    fecha, OA), Instrumentos (rúbrica / lista de cotejo en grande), Grupos de trabajo (grupos e integrantes, el grupo que
    se está armando y quienes aún no tienen grupo). Estudiantes y Observación general **no** se proyectan.
  - **Etapa 2 (pendiente):** pestaña Resultados (✓ evaluado / pendiente; notas solo con botón "Mostrar notas" —
    recomendación de Claude, **decisión del PO pendiente**), Entregas (tablero) y Participación hacia la Pizarra.
- **Auditoría:** ya existen dos patrones: Entrenador en la Pizarra (`profe-espejo-entrenador`: la Pizarra carga una
  copia del Entrenador en una capa) y Pasar lista (`comun/asistencia.js`: pieza compartida que dibuja el mismo tablero
  en la Pizarra). Para el Libro conviene el segundo: una pieza liviana **`comun/libro-proyeccion.js`** que recibe una
  "foto" de lo que se muestra (sin notas ni comentarios) y la dibuja en la Pizarra o a pantalla completa; la Pizarra no
  necesita cargar el Libro ni Supabase. El Libro arma la foto desde lo que ya tiene en memoria (evaluación, adecuaciones
  no, instrumentos, grupos, selección en curso). Sin cambios en Supabase.
- **Privacidad:** la foto no lleva notas, comentarios, adecuaciones ni observaciones; los nombres usan la regla del
  Libro (nombre, A–Z).
- **Implementado (Etapa 1, 2026-10-07):** `comun/libro-proyeccion.js` (`LibroProyeccion`: dibuja la foto, se agranda
  hasta llenar la pantalla sin scroll; `abrirLocal` pantalla completa con ✕ Salir / Esc; `encender`/`emitir`/`apagar`
  hacia la Pizarra por el canal `profe-espejo-libro` + `localStorage` para una Pizarra recién abierta; `espejo()` en la
  Pizarra, capa encima de la diapositiva). `LIBRO/index.html`: pestaña "General", botón "📽️ Proyectar" en la barra de
  pestañas de la evaluación, `proyFoto()` (General / Instrumentos: el abierto con "Ver", si no el del OA, si no el
  primero / Grupos: grupos con integrantes, "Nuevo grupo…" con la selección en curso y "Sin grupo aún" / otras pestañas:
  solo el nombre), envío cada 0,3 s solo si cambió; sin clase en curso → pantalla completa; si la clase termina se suelta
  solo. `PIZARRA/index.html`: carga la pieza y llama `LibroProyeccion.espejo()`.
- **Prueba (2026-10-07, servidor local, Tercero, "Repertorio (Chicos y chicas)", sin guardar nada):** pestañas
  General / Instrumentos / Grupos de trabajo / Estudiantes / Observación general; sin clase → pantalla completa; las
  cuatro vistas caben sin scroll en 1366×768 (rúbrica de 4 niveles completa); seleccionar estudiantes en Grupos aparece
  al instante como "Nuevo grupo…" y sale de "Sin grupo aún"; Pizarra de la misma sesión en otra pestaña: muestra la foto
  encima, se actualiza con el armado y desaparece al soltar; sin errores. **Falta:** probar en clase con el proyector y
  el Modo Clase real.
- **Decisión del PO para la Etapa 2 (2026-10-07):** **nunca** proyectar las notas del curso. Pestaña **Resultados**
  en la pantalla del profe: buscar un nombre y ver su nota (grupo, ausente hoy, notas anteriores); proyectada muestra
  **solo los pendientes de la prueba** (ausentes de hoy aparte). **Entregas:** tablero completo **con énfasis en quienes
  no han entregado**. **Participación:** con la clase en curso, el Proyector actual además se ve en la Pizarra (nombres,
  quién participó, contador, 🎲 elegido en grande; la preselección secreta nunca se proyecta).
- **Cierre Etapa 1:** commit `08440d6` (2026-10-07). Probar en clase. Etapa 2 pendiente (decisión del PO sobre notas).
- **Implementado (Etapa 2, 2026-10-07):** `LIBRO/index.html`: pestaña **Resultados** (`resPaneHTML`/`resBuscar`:
  contador evaluados/pendientes, buscador grande, tarjeta con nota —roja bajo 4,0— o Pendiente / No aplica, grupo,
  ausente hoy y notas anteriores; la búsqueda se conserva al redibujar); `proyFoto` suma `pend` (solo pendientes
  presentes + ausentes de hoy aparte, sin notas), `entrega` (faltan en grande con borde naranjo, listos chicos en verde
  con ✓, "no aplica" fuera, textos según el sentido: entregaron / recibieron) y `part` (esperando / participaron /
  inhabilitados tenues, contador, nombre elegido en grande o "🎲 Eligiendo…"). Botón "📽️ Proyectar" en la cabecera de
  cada entrega. Participación: con la clase en curso, abrir el Proyector también lo envía a la Pizarra y cerrarlo lo
  suelta; sin clase, igual que antes. `comun/libro-proyeccion.js`: vistas `pend`, `entrega`, `part`.
- **Prueba (2026-10-07, servidor local, Tercero, sin guardar nada):** Resultados: "Evaluados 14 de 26 · Pendientes 12";
  buscar "agus" → LUDMILA Pendiente / MELISA Grupo 1 5,8; la foto no contiene ninguna nota; proyectada cabe en
  1366×768. Entrega "guia con QR…": "3 de 11 recibieron · faltan 8", marcar uno (solo en memoria) → "4 de 11" al
  instante y vuelta. Participación "EL MUSEO" con clase simulada: el Proyector abre en la pantalla del profe y la
  Pizarra muestra el tablero (5 participaron · 21 esperando) y el nombre elegido en grande; al cerrar el Proyector la
  Pizarra se libera. Sin errores. **Falta:** probar en clase con el proyector y el Modo Clase real.
- **Cierre Etapa 2:** commit `9bfad74` (2026-10-07). Probar en clase.
- **Ajuste: cualquier resolución del proyector (PO, 2026-10-07).** La escala ya no tiene tope fijo: crece con el alto de la pantalla y se busca por bisección el mayor tamaño que entra (también al cambiar el tamaño de la ventana o pasar a pantalla completa). Medido con las 6 vistas + cursos simulados de 40 nombres en 800×600, 1024×768, 1280×800, 1366×768, 1920×1080 y 3840×2160: todo cabe sin scroll, usa el 100 % del alto y la letra queda en la misma proporción de la pantalla en todas (p. ej. nombres de Entregas ≈ 6 % del alto; rúbrica ≈ 3 %).
- **Ajuste: el resto de lo que se proyecta en la Pizarra (PO, 2026-10-07).** Auditoría con la misma medición (800×600,
  1024×768, 1366×768, 1920×1080, 3840×2160): todo cabía, pero había **topes fijos de letra** pensados para pantallas
  de ~1080 px que en un proyector más grande dejaban la letra chica (en 4K, a la mitad de su proporción):
  - **Diapositivas de la Pizarra** (`PIZARRA/index.html`): texto ≤ 250 px, letra de canción ≤ 220 px, modo pantalla ≤
    200 px, modo scroll ≤ 46 px. Ahora `topeFuente(base)` (igual hasta 1080 px de alto; más grande, en proporción) y
    scroll `max(20px, 3.4vh)`; además el ajuste de texto revisa también el ancho (palabras muy largas).
  - **Pasar lista** (`comun/asistencia.js`): nombres ≤ 110 px, resumen ≤ 64 px, barra superior ≤ 28 px → topes en
    proporción a la pantalla. Arreglo extra (pasaba en cualquier resolución): el cálculo no descontaba el borde del
    cuadro y un nombre largo podía salir cortado con "…" por 3 px.
  - **Entrenador** (`REPERTORIO/index.html`, también su copia en la Pizarra): Scroll ≤ ~60 px y Diapositiva ≤ 96 px →
    topes en proporción a la pantalla.
  - **Resultado medido:** en las seis resoluciones todo cabe, sin nombres cortados, y la letra mantiene la misma
    proporción del alto (p. ej. diapositiva corta ≈ 23 %, Pasar lista con 12 estudiantes ≈ 6,5 %, Entrenador Scroll ≈
    5,5 %; en 4:3 algo menos porque manda el ancho). Una canción larga en Diapositiva en un proyector de 800×600 queda
    en letra chica (cabe completa a ~10 px): para esos casos conviene el modo Scroll.

### AJ. Entrenador en la Pizarra — la copia sigue el desplazamiento de la letra del profe (modo Scroll)
*Origen: PO (2026-10-07), hallazgo en uso. Complementa "Desarrollo paralelo: Entrenador en la Pizarra (espejo)".*
- **Pedido:** en modo Scroll, el scroll de la Pizarra tiene que copiar el de la pantalla del profe.
- **Auditoría:** la copia solo seguía el verso activo (se centraba sola al cambiar de verso); el desplazamiento a mano
  del profe no viajaba. Las pantallas miden distinto, así que copiar la posición en píxeles no sirve.
- **Implementado (`REPERTORIO/index.html`):** `espejoAnclaScroll()` = verso más cercano al centro de la vista del profe +
  su altura relativa; va en cada estado y, además, al instante con cada movimiento (`tipo:'scroll'`, una vez por
  cuadro). `espejoAplicarScroll()` en la copia ubica ese mismo verso a la misma altura. En la copia, modo Scroll, ya no
  se centra sola en el verso activo (manda el profe; cuando suena, la vista del profe se centra y la copia la sigue).
- **Prueba (2026-10-07, servidor local):** profe en 1366×768 y copia en 1920×1080 con la misma canción: al 60 % de la
  letra, el verso 69 queda al 51,6 % de la altura en ambas; arriba, el verso 13 al 47,5 % en ambas. Falta probar en
  clase.

### AK. Participación en la Pizarra — idéntica al tablero del profe
*Origen: PO (2026-10-07): "la pantalla de participación que se proyecta en la Pizarra debe ser idéntica a la que se
presenta en la pantalla del profe". Corrige la Etapa 2 de AI, que dibujaba en la Pizarra una versión simplificada.*
- **Implementado:** el diseño del tablero pasó del Libro a **`comun/participacion-tablero.css`** (lo usan el Libro y la
  Pizarra; con sus propias variables, tipografía e interlineado para verse igual en ambas páginas; máximos de letra que
  crecen con la pantalla). El cálculo de tamaños (`LibroProyeccion.layoutTablero`) y el nombre gigante
  (`LibroProyeccion.dimensionarBig`) pasaron a `comun/libro-proyeccion.js` y el Libro los usa (`proyectorLayout`,
  `proyectorMostrarBig`). El Libro envía el tablero tal cual (`proyTableroFoto`: contador, cuadros con sus clases
  —inhabilitado, barajando, entra—, zonas vacías, cerrada, nombre gigante) y cada cambio sale al instante
  (`MutationObserver`); la Pizarra lo arma con la misma estructura y actualiza los cuadros en su lugar (las animaciones
  no se reinician). Botones "Elegir al azar" / "Salir" invisibles en la Pizarra (ocupan su lugar: misma barra). Con el
  Proyector abierto, la página del Libro oculta su barra de desplazamiento (el tablero usa todo el ancho).
- **Prueba (2026-10-07, servidor local, "EL MUSEO", clase simulada):** profe y Pizarra en 1366×768: mismos valores de
  columnas / ancho / alto / letra (5 · 253 · 80 · 37 px), mismos cuadros y contador; 🎲 sorteo: el barajado se ve en la
  Pizarra y termina en el mismo nombre gigante con el mismo tamaño (NOELIA, 179 px); Pizarra en 1920×1080: mismo
  tablero agrandado (letra 55 px, 5,1 % del alto), sin nombres cortados. Falta probar en clase.
- **Validado por el PO (2026-10-07):** "ahora sí se ve igual". **Ajustes pedidos:**
  1. **"🎲 Elegir al azar" visible en la Pizarra y lo más grande que da el espacio** (en ambas pantallas): ocupa todo
     el espacio libre de la barra, letra como el contador; en la Pizarra se ve (gris mientras sortea, igual que el
     profe) pero no se aprieta; "Salir" sigue invisible ocupando su lugar. `line-height` fijo en los botones para que
     ambas pantallas midan igual.
  2. **El parpadeo del sorteo pasa por TODOS los válidos antes del resultado:** orden al azar sin repetir; con menos de
     10, una segunda vuelta (nunca el mismo dos veces seguidas); parte rápido y se frena; el último también alcanza a
     parpadear (antes se borraba al instante). El orden no depende del elegido (la preselección no se delata).
  - **Prueba:** 3 sorteos con 21 válidos → los 21 parpadean, solo válidos, ~2,9 s; con 3 válidos → 6 pasos (dos
    vueltas), todos vistos, sin repetidos seguidos; profe y Pizarra en 1366×768 con los mismos valores
    (5 · 253 · 78 · 37 px).
  3. **"Elegir al azar" centrado en la Pizarra** (foto del PO en el proyector: el espacio de "Salir", invisible,
     lo corría a la izquierda): en la copia "Salir" ya no ocupa lugar; la barra mide lo mismo (su alto lo da el botón
     grande), así que el tablero sigue idéntico (5 · 253 · 78 · 37 px en ambas). Centro del botón a 3 px del centro
     del espacio libre.

### AL. Versión nueva — "Recargar" también renueva la ventana de la Pizarra
*Origen: PO (2026-10-07): tras AK, "no veo los cambios, se ve la pantalla simplificada antigua, y eso que le di a lo
de hay una nueva versión". Complementa AB.*
- **Auditoría:** la versión estaba publicada (Pages construyó `043026c`; el sitio entregaba el archivo nuevo). El
  "Recargar" del Workspace (AB) renueva solo sus pestañas; la **Pizarra es una ventana aparte** (proyector) y seguía con
  el código anterior en memoria: recibía el tablero nuevo, no sabía dibujarlo y dejaba en pantalla la versión
  simplificada. Además el navegador guarda cada archivo hasta 10 min (`Cache-Control: max-age=600` de GitHub Pages).
- **Implementado:** `PC/workspace.html`: al "Recargar", tras renovar los archivos, avisa por el canal
  `profe-version`. `PIZARRA/index.html`: al recibirlo pide al servidor sus archivos al día (incluido
  `comun/participacion-tablero.css`, que se carga solo al usarlo) y se recarga **en la misma diapositiva**
  (`?slide=` actual).
- **Prueba (2026-10-07, servidor local):** Pizarra en la diapositiva 4; aviso desde otra pestaña → se recargó sola y
  quedó en la diapositiva 4 (`?slide=3`).
- **Una sola vez:** la Pizarra que estaba abierta antes de esta versión no tiene el aviso; hay que recargarla a mano
  (Ctrl + Shift + R en esa ventana) o cerrarla y volver a abrirla. Desde ahí, "Recargar" la renueva sola.
- **Segundo hallazgo del PO (2026-10-07, foto de la Pizarra en Sexto):** la Pizarra ya era nueva, pero el **Libro** que
  proyectaba era una copia anterior (envió la Participación "Director musical" en el formato viejo y la Pizarra solo
  pudo mostrar el nombre). Causa probable: ese Libro se abrió después del "Recargar" con la misma dirección que uno
  abierto minutos antes, y el navegador usó su copia guardada (hasta 10 min).
- **Arreglo 2 (`PC/workspace.html`):** (1) toda pestaña nueva se pide con la versión en su dirección (`wsv=<versión>`):
  tras una subida, la dirección cambia y el navegador la pide al servidor; (2) al detectar una versión nueva, se piden
  al día de inmediato las piezas compartidas (`comun/*`, `supabase/config.js`, `contextos.js`), también al "Recargar".
  Prueba local: pestaña de Libro abierta con `&wsv=…`, carga normal y con el código nuevo; sin errores.

### AM. Una sola clase en curso, y todo el sistema lo sabe (también el celular)
*Origen: PO (2026-10-08), al definir AN: "cuando hay una clase en curso no puede haber otra en curso; y cuando hay una
clase en curso todo el sistema debe poder saberlo, porque el sistema está adaptándose a funcionar distinto estando en
clases o no, eso incluye al cel". **DECISIÓN del PO** (registrada en `CLAUDE.md` §3).*
- **Necesidad:** el celular (AN) solo evalúa con una clase en curso; hoy "Comenzar clase" queda guardado solo en el
  computador donde se apretó (`ClaseVivo`, `localStorage`), así que el celular y otros equipos no lo saben.
- **Auditoría:** `comun/clase-vivo.js` guarda la clase en `localStorage` (`profe_clase_activa`); la usan Planificador,
  Pizarra, Libro, Repertorio y Workspace. El Planificador ya impide comenzar otra clase en el mismo computador (botón
  desactivado), pero no entre equipos. `clase_tiempos` se escribe solo al terminar (no sirve para saber "en curso").
- **Aprobado (PO 2026-10-08):**
  1. "Comenzar clase" deja la clase en curso registrada en internet (tabla nueva `clase_en_curso`, una sola fila;
     `supabase/clase_en_curso.sql`, la corre el PO). Todos los equipos y módulos pueden saber cuál es.
  2. Con otra clase en curso (en este u otro equipo), "Comenzar clase" avisa "Hay una clase de X en curso" y, con la
     clave, la termina y comienza la nueva.
  3. Una clase olvidada se termina sola a las **2 horas**.
  4. Esta etapa es solo la base; cómo cambia cada módulo "en clase" se ve módulo a módulo (primero el celular, AN).
- **Implementado:** `comun/clase-vivo.js`: `comenzar` / `terminar` publican la clase en `clase_en_curso` (sin internet
  queda en `profe_clase_publicar` y sale después; última foto en `profe_clase_remota`); `conectar(sb)` lee la fila al
  abrir, con avisos al instante (realtime), cada 60 s, al volver a la pestaña y al volver la conexión; si otro equipo
  comenzó otra clase, la de aquí se termina (sus tiempos se guardan); `enCurso()` = clase en curso de cualquier equipo;
  vencimiento a las 2 h (los tiempos quedan con fin = inicio + 2 h). Conectan: Planificador, Libro, Repertorio.
  `PORTAL/index.html`: "Comenzar clase" con otra clase en curso abre el aviso "Hay otra clase en curso" con la clave
  ("Terminarla y comenzar esta"); la clase de otro equipo se ve en la barra (curso + tiempo, sin tiempo perdido).
- **Prueba (2026-10-08, servidor local, tabla simulada):** dos "equipos": A comienza → la tabla queda con A; B ve la
  clase de A; B comienza otra → la tabla queda con B y A termina la suya sola; B termina → tabla vacía y A sin clase.
  Sin internet → queda pendiente y sale al volver. Planificador con clase de otro equipo: barra "Sexto 25:06", botón
  activo y aviso con clave. Sin la tabla creada, todo sigue como antes.
- **Prueba con la tabla real (PO corrió el SQL):** comenzar → fila en `clase_en_curso`; otro equipo (simulado) comienza
  otra → el aviso llega al instante y la clase local se termina sola. Datos de prueba borrados. Commit `c40dae0`.

### AN. Celular — evaluar por toques (primer paso de la PWA móvil)
*Origen: PO (2026-10-08). Depende de AM.*
- **Necesidad:** evaluar en la sala desde el celular: todos los estudiantes a la vista, cada uno parte con 7 y cada
  toque en su nombre le resta nota.
- **Auditoría:** las evaluaciones del Libro existen solo en **cursos** (no talleres); ya tienen grupos de trabajo
  (`libro_evaluacion_grupos`), instrumentos (rúbrica / lista de cotejo), nota mínima por evaluación (`nota_min`, 2,0 por
  defecto) y reevaluación (AD). El celular hoy solo tiene la Bitácora; no hay PWA (ni manifiesto ni modo sin internet).
- **Aprobado (PO 2026-10-08):**
  1. **Libro:** nuevo instrumento **"Por toques"** al crear la evaluación, con "descuento por toque" (0,1 por defecto).
  2. **Celular:** botón "📝 Evaluar" junto a la Bitácora; requiere **clase en curso** (AM) y muestra las evaluaciones
     "Por toques" abiertas de ese curso. Con grupos, se elige un grupo; si no, el curso completo. Cuadrícula vertical
     de nombres; **los ausentes no aparecen**; solo aparecen los **pendientes** (en una segunda clase, los que faltan;
     un reevaluado vuelve a ser pendiente).
  3. El celular **solo acumula toques** (la palabra es "toque"). "↩" deshace el último; mantener apretado resta uno.
     Sin internet guarda en el celular y sube después.
  4. **"Terminar" en el celular** (por grupo o curso): los que estaban en pantalla quedan evaluados; sin toques = 7.
     Lo evaluado no se toca más desde el celular.
  5. **Libro, Resultados:** toques de cada estudiante y nota que corresponde (7 − toques × descuento, nunca bajo la nota
     mínima); se puede cambiar cualquier nota a mano.
  6. Celular instalable como app (ícono en la pantalla de inicio) y abre sin señal: base de la PWA.
  7. Columnas y tamaño de los nombres: **3 columnas y el tamaño actual, aprobados por el PO (2026-10-08)**.
- **Implementado:**
  - Supabase (`supabase/libro_toques.sql`, corrido por el PO): `libro_evaluaciones.descuento_toque` (NULL = normal) y
    `libro_evaluacion_notas.toques`.
  - `LIBRO/index.html`: casilla "Por toques (desde el celular)" + descuento al crear; "📱 por toques" en la lista;
    descuento editable en General; Resultados de una evaluación por toques = lista completa (toques · corresponde ·
    nota editable a mano, "(a mano)" si difiere · estado); Reevaluar guarda los toques en el intento y parte en 0
    (Deshacer los devuelve). Se implementó como **forma de evaluar de la evaluación** (no como instrumento con ítems).
  - `MOVIL/evaluar.html` (nueva): clase en curso (`ClaseVivo.enCurso`) → evaluaciones por toques abiertas del curso
    (si hay una, entra directo) → grupo (si hay grupos; "Sin grupo" para los sueltos) → cuadrícula de 3 columnas con
    pendientes presentes de matrícula activa; nombres con la regla del Libro (deuda Y). Toque = +1, mantener 0,55 s =
    −1, "↩" deshace, color según toques (1 / 3 / 5+). "Terminar" escribe 7 − toques × descuento (piso = nota mínima)
    y `nota_excepcion` si está en un grupo. Cola sin conexión `profe_toques_cola`; copias para abrir sin señal.
  - `MOVIL/index.html`: botón "📝 EVALUAR"; manifiesto (`MOVIL/manifest.webmanifest`, íconos `icono-192/512.png`) y
    **`sw-movil.js`** en la raíz: solo atiende las páginas del celular (MOVIL, MEMORIA, `comun/clase-vivo.js`,
    `comun/asistencia.js`, `supabase/config.js`, `contextos.js`, supabase-js); primero internet, sin señal la copia.
- **Prueba (2026-10-08, servidor local, Segundo, evaluación "PRUEBA TOQUES (borrar)", descuento 0,5):** creada desde el
  formulario; clase comenzada → el celular entra directo al tablero (31 de 37: los 6 ausentes reales de hoy no
  aparecen); 3 toques a uno, ↩, mantener apretado → 2; los toques llegan a Supabase al instante; Terminar → 29 con
  7,0, 1 toque 6,5, 2 toques 6,0; los 6 ausentes siguen pendientes. Libro/Resultados: lista correcta; nota a mano 5,5
  → "(a mano)"; Reevaluar → toques 0 y nota vacía; Deshacer → vuelven 2 toques y 5,5. App: el celular registró la
  pieza sin señal y guardó sus 12 archivos. Todo lo de prueba borrado (evaluación, clase en curso; sin tiempos).
- **Pendiente:** probar en el celular real (instalar, tamaño de nombres/columnas, sin señal en la sala). Commit `017ad1b`.
- **Prueba del PO en su celular (2026-10-08):** los toques sin señal quedan "⏳ N sin subir" y suben al volver internet
  (bien). **Error:** al abrir Evaluar en modo avión quedaba "Cargando…" sin fin (la consulta a internet no respondía y
  no había límite). **Arreglo:** sin conexión no se consulta internet y se usa la copia del celular al instante; con
  conexión mala, se espera hasta 5 s y luego la copia; la lista de ausentes también sale de la copia. Sin copia, avisa:
  "ábrela una vez con internet". Prueba local: conexión que no responde → aviso a los 5 s; sin señal → al instante;
  con copia guardada → tablero al instante con sus toques. Validar en uso real.

### AO. Workspace — insignia de "clase en curso" en la barra (deuda)
*Origen: PO (2026-10-08). Anotada; **aprobada el mismo día**.*
- Con clase en curso, una insignia en la barra del Workspace; al apretarla abre el Planificador de esa clase.
- **Aprobado (PO 2026-10-08):** insignia a la derecha de todo en la barra: "Hay una clase en curso, ir". Lleva al Plan
  de esa clase; si ese Plan ya está abierto, va a esa misma pestaña (nunca se abre dos veces). Mientras se está en
  el Plan de esa clase, la insignia no se ve.
- **Auditoría:** las pestañas de Plan usan la clave `plan:<contexto_id>|<fecha>` y la dirección
  `PORTAL/index.html?ctx=<NOMBRE>&fecha=<fecha>`; la clase en curso (`ClaseVivo.enCurso`, AM) trae `ctx` y `fecha`
  (no el id del contexto). El Workspace no tiene `sb`: se entera por el `localStorage` que escriben sus pestañas.
- **Implementado (`PC/workspace.html`):** botón `#ws-clase` a la derecha de todo (tras el aviso de versión nueva),
  rojo; visible con clase en curso salvo cuando la pestaña activa es el Plan de esa clase; `title` con el curso (y "otro
  equipo" si corresponde). Toda pestaña de Plan guarda su clase (`clasePlan`: "NOMBRE|fecha" de su dirección) y
  `abrirInstancia` reconoce un Plan ya abierto por su clase aunque la clave sea otra: la insignia y el Dashboard nunca
  abren el mismo Plan dos veces. Se actualiza con `ClaseVivo.onCambio`, al cambiar de pestaña y cada 30 s.
  Carga `supabase/contextos.js` (nombre visible del curso).
- **Prueba (2026-10-08, servidor local, Segundo):** sin clase → no se ve; clase comenzada → "Hay una clase en curso,
  ir" a la derecha; clic → abre el Plan de Segundo y la insignia se oculta; en Dashboard reaparece; clic → misma
  pestaña (3 pestañas); el Dashboard pidiendo el mismo Plan con su clave → misma pestaña; al revés (Plan abierto
  desde el Dashboard, luego la insignia) → misma pestaña; terminar → la insignia desaparece. Sin datos de prueba.

### AP. Insignia de clase en curso — no mostrarla en las pestañas de esa misma clase (deuda)
*Origen: PO (2026-10-08), tras AO en uso: "en clase en curso voy a distintas pestañas que sí son de la clase: el
repertorio del curso, el libro, etc.; ahí el badge no corresponde". Anotada para iterar después; no implementar aún.*
- **Necesidad:** la insignia solo debe verse fuera de la clase en curso; en el Libro, la Sesión del Entrenador u otras
  pestañas de ese mismo curso sobra.
- **Hallazgo previo (para la auditoría):** esas pestañas usan claves con el id del contexto (`libro:<cid>`,
  `sesion:<cid>`); el Libro lleva `ctx=<NOMBRE>` en su dirección, la Sesión del Entrenador no (solo `practicar=<id>`).
  Habría que marcar cada pestaña con su curso al abrirla desde el Plan.
- **Propuesta (Claude, no decidida):** ocultar la insignia en toda pestaña abierta desde la clase en curso (Plan, Libro,
  Sesión del Entrenador, Pizarra…), y mostrarla solo en Dashboard, Repertorio general y pestañas de otros cursos.
- **Aprobado e implementado el mismo día (PO: "iterémoslo altiro"; se adoptó la propuesta):** `PC/workspace.html`:
  cada pestaña guarda su curso al abrirse (`curso`): el de su Plan (`clasePlan`), el `?ctx=` de su dirección (Libro)
  o, si no lo trae, el de la pestaña que la pidió abrir (`cursoOrigen`, p. ej. la Sesión del Entrenador abierta desde
  el Plan). La insignia no se ve en el Plan de la clase en curso ni en las demás pestañas de ese curso; sí en el
  Dashboard, el Repertorio general, el Entrenador del catálogo y los Planes de otros cursos o de otra fecha.
- **Prueba (2026-10-08, servidor local, clase de Segundo):** Dashboard → se ve; su Plan → no; Libro de Segundo (desde
  el Plan) → no; Sesión de Segundo (desde el Plan) → no; Repertorio general → se ve; Plan de Octavo → se ve.
  Clase de prueba terminada sin guardar tiempos.

### AQ. Entrenador — canción sin letra (error de la letra anterior + agregar letra desde la sesión)
*Origen: PO (2026-10-08): "Cafuné" (pedido → cargado desde la Biblioteca) quedó en la sesión de Octavo sin letra, y
el Entrenador mostraba la letra de la canción anterior.*
- **Auditoría:** al cargar un pedido, la canción se crea y se busca su letra en LRCLIB; si no está, queda solo con
  audio (aviso breve "sin letra en LRCLIB"). En el Entrenador, `entRenderChips` no cargaba nada cuando la canción no
  tenía recursos y dejaba vivas las líneas de la canción anterior (`entrenadorLines/Stanzas`): se veían y **se podían
  editar encima** de la canción nueva. Con recursos sin letra (ritmo, metalófono) las líneas viejas también quedaban.
- **Arreglo (error, sin esperar decisión):** `entLimpiarLetra()` al abrir una canción sin recursos (muestra "Sin
  letra", sin Sync) y al cargar un recurso que no es letra; `entRenderZona` ya no dibuja letra sobre un ritmo /
  metalófono / PDF.
- **Prueba (2026-10-08, servidor local, sesión "Octavo 2026"):** Para No Verte Más → Doma → Loco → Cafuné: "Sin letra"
  (0 líneas), Editar no se abre; de vuelta a Loco su letra vuelve bien.
- **Propuesta pendiente de decisión del PO:** en el Entrenador, si la canción no tiene letra, recuadro "➕ Agregar
  letra" (🔎 buscar en internet, repetible cambiando nombre/artista · 📋 pegar la letra), y aviso claro y fijo al
  "Cargar" un pedido sin letra.
- **Aprobado por el PO (2026-10-08, "hazlo altiro") e implementado (`REPERTORIO/index.html`):**
  - Canción sin ninguna letra → en el Entrenador, recuadro "Esta canción no tiene letra": buscador con nombre + artista
    (editable, Enter busca) que lista hasta 6 resultados de LRCLIB ("con tiempos" / "solo texto") para elegir, o
    "📋 Pegar la letra". Al guardar se crea el recurso `letra` de la canción y se abre de inmediato (listo para Sync).
    Lo que se escribe en el recuadro no activa los atajos del Entrenador. En la copia de la Pizarra solo "Sin letra".
  - `lrclibBuscar`: si no hay resultados, reintenta **sin tildes** (hallazgo: "Cafuné Micro TDH" no daba resultados y
    "Cafune Micro TDH" sí). Lo usa también la creación de canciones/pedidos, que además toma el primer resultado
    **con** letra.
  - Pedido cargado que queda sin letra → aviso fijo: "quedó en la sesión, pero SIN LETRA… agrégala desde el Entrenador".
- **Prueba (2026-10-08, sesión "Octavo 2026", Cafuné):** recuadro visible; escribir con espacios no reproduce; con la
  tilde ahora encuentra 6 resultados; elegir el primero (guardado simulado, sin escribir en Supabase) → 93 versos en
  pantalla y Sync disponible. Cafuné quedó intacta en Supabase (solo audio): **el PO elige su letra**.

### AR. Entrenador — portada de la canción y cancionero en tarjetas en la Pizarra
*Origen: PO (2026-10-08): "render del título de la canción, el artista y el año si hay, en todas las canciones del
Entrenador"; y "al estar abierto el cancionero como lista en el Entrenador del profe, que en la proyección se vean las
canciones a pantalla completa, como cards, tipo los nombres de Pasar lista pero más grandes, sin artista; mismo botón
y atajo; las pedidas no se muestran".*
- **Decisiones del PO:** cancionero = la lista de la sesión (☰, mismo botón y atajo); en la pantalla del profe nada
  cambia; en la Pizarra se ven las tarjetas mientras la lista esté abierta; sin pedidas. Portada: se adoptó la
  recomendación (portada al comienzo de la letra; en Diapositiva, una línea arriba).
- **Implementado (`REPERTORIO/index.html`):**
  - `entPortadaHTML` / `entPortadaPartes`: título (1,2 × letra) y debajo "artista · año" (campo `año` de la canción, si
    hay), antes del primer verso en Scroll (se va con la letra). Diapositiva: línea "Título · artista · año" arriba,
    con su alto descontado del espacio de la letra (sigue sin desbordes). No aparece en Sync ni en Edición.
  - Espejo: el estado incluye `cancionero` (canciones de la sesión con la actual marcada) solo si la lista ☰ está
    abierta en modo sesión; la Pizarra lo muestra en `#espejo-cancionero` a pantalla completa, fondo oscuro, tarjetas
    verdes estilo Pasar lista (la canción actual en naranjo), tamaño máximo sin cortar títulos (mejor nº de columnas,
    ajuste fino si algo no cabe); se reacomoda al cambiar el tamaño. Al cerrar la lista vuelve la letra.
- **Prueba (2026-10-08, servidor local, sesión "Octavo 2026", copia en otra pestaña):** portada "Para No Verte Más /
  La Mosca Tsé-Tsé · 1999" en Scroll; Diapositiva en 1920×1080 con la línea arriba y sin desbordes; lista abierta →
  4 tarjetas (actual en naranjo; 1 columna en 800×755, 2×2 en 1920×1080); lista cerrada → vuelve la letra.
- **Ojo (uso):** en la sesión la lista suele estar abierta; mientras se proyecte el Entrenador, la Pizarra mostrará
  el cancionero hasta cerrar la lista (☰).
- **Validado por el PO (2026-10-08): "todo está ok".** Ajuste pedido: las tarjetas respetan el tono claro/oscuro del
  Entrenador del profe (`claro` del estado del espejo): claro = fondo #eef2f6 (el del Entrenador claro), tarjetas verde
  claro con texto verde oscuro y la actual en naranjo claro; oscuro = como antes. Prueba: claro → tarjetas claras;
  cambiar el profe a oscuro → la Pizarra pasa a oscuro al instante.
- **Ajuste del PO (2026-10-08): usar los colores propios del Entrenador.** Oscuro: fondo #0f172a, tarjetas #1e293b
  con borde #334155 y texto #cbd5e1; la actual #140d06 con naranjo #ea580c (como la canción activa de la lista).
  Claro: fondo #eef2f6, tarjetas blancas con borde #e2e8f0 y texto #334155; la actual #fff7ed con naranjo #ea580c.
  Prueba: ambos tonos en la copia, cambio al instante.
- **SQL corrido por el PO (2026-10-08):** verificación karaoke 2 · melodia 51 (correcta).
- **Prueba (servidor local, datos reales):** 0 audios sin tipo; canciones con los dos: Amenaza de Ultracumbia y
  Severla god level. Amenaza abre en Melodía (botón visible "🎤 Melodía"); en 0:42 a 0,75× → Karaoke: mismo punto
  (42 s) y velocidad, botón "🎶 Karaoke" en naranjo, Sync desactivado y no entra; vuelta a Melodía en 42 s con Sync
  activo. Duraciones Melodía/Karaoke iguales en ambas canciones (0 s de diferencia). Canción con un solo audio
  (Cafuné): sin botón. El botón usa el mismo estilo que Pitch (claro y oscuro). No se tocó ninguna letra ni su
  sincronización (el cambio no escribe en `letra`).
- **Deudas registradas (etapa 5):** el **Visor de letras** (en desuso) y el modo canción de la **Pizarra** (`PIZARRA/`)
  siguen eligiendo "el primer audio": en las 2 canciones dobles podrían sonar en karaoke. Se corrigen cuando se
  trabaje cada uno (decisión del PO del 29-09: no tocarlos ahora).
- **Cerrada la implementación; pendiente probar en clase.**
- **DECISIÓN del PO (2026-10-08), al revisar las deudas de la etapa 5:** el **Visor de letras** y las **diapositivas de
  canción de la Pizarra** (`@rep:`) están **en desuso** (la sesión de repertorio del curso las reemplazó): no se les
  corrige el audio. "Todo asset del repertorio (salvo las tablaturas) lo consume el Entrenador: si quiero escuchar la
  canción o ver la letra, que se abra el Entrenador."
- **Implementado:** en la Biblioteca, "▶ Ver letra" abre el Entrenador (se quitó el botón 🎯, que quedaba repetido);
  el Entrenador se abre también sin audio (solo la letra). Prueba: Amenaza de Ultracumbia (con audio, 118 versos) y
  "Cuando se apaga la PC" (solo letra, 49 versos, sin audio) abren en el Entrenador.

### AS. Retirar el Visor de letras y las diapositivas de canción de la Pizarra (deuda)
*Origen: DECISIÓN del PO (2026-10-08): ambos en desuso. Pendiente decidir su retiro (regla §4.10: no conservar legacy
como respaldo).*
- **Hoy:** el Visor (`abrirVisor` y su pantalla, `REPERTORIO/index.html`) ya no tiene botón; el selector de canciones
  del Planificador (`@rep:`) y su diapositiva en la Pizarra siguen existiendo y eligen "el primer audio".
- **Propuesta (Claude, no decidida):** retirar ambos en una limpieza propia (código, botón del selector de canciones
  del Planificador y soporte `@rep:` en la Pizarra), revisando antes si alguna presentación guardada aún usa `@rep:`.
- **Auditoría (2026-10-13):** 50 presentaciones guardadas usan `@rep:`, todas de clases pasadas (la última, 2026-08-24);
  ninguna futura. Sin soporte, esas diapositivas se verían como texto crudo (`@rep:Nombre|id`).
- **DECISIÓN del PO (2026-10-13, opción 1 recomendada):** retirar Visor, selector de canciones del Planificador y la
  diapositiva de canción de la Pizarra (letra, audio, modos, coloreado). Las `@rep:` guardadas se muestran como una
  diapositiva de texto simple con "🎵 Nombre" (Pizarra y vista previa del Planificador). **No se tocan los datos.** La
  tecla T de la Pizarra (abrir el Entrenador) se conserva.
- **Implementación (2026-10-13, `d416d43`):** ~1.800 líneas fuera (Pizarra, Planificador, Biblioteca). Probado en local:
  la clase del 24-08 de Tercero muestra sus 7 canciones como "🎵 Nombre" en la Pizarra y en la vista previa; el menú
  Insertar queda en Metalófono / YouTube / Imagen; el Entrenador abre y cierra igual. **Cerrada.**

### AT. Repertorio pasa a llamarse Biblioteca (en todo el sistema)
*Origen: DECISIÓN del PO (2026-10-08): "formalizar que Repertorio ahora se llama Biblioteca, en todo el sistema".*
- **Auditoría:** "Repertorio" aparece como nombre visible en la pestaña del Workspace, el título de la página, el Lector
  (botones de abrir/elegir tablatura, avisos), avisos del Planificador y el buscador de la Pizarra; y en CLAUDE.md /
  fichas. Internamente es carpeta `REPERTORIO/`, tablas `repertorio_*`, bucket `repertorio-assets`, clave de pestaña
  `repertorio` y direcciones que ya circulan (links a alumnos).
- **DECISIÓN del PO (adopta las 2 recomendaciones de Claude):**
  1. Cambia **solo el nombre visible**; carpeta, tablas, bucket, claves y direcciones **no se tocan** (romperían links
     y datos).
  2. La palabra **"repertorio" se conserva en su sentido pedagógico**: el repertorio **del curso** (sesión del
     Entrenador) y el **de un alumno** (Lector). Biblioteca = todo lo que hay; repertorio = lo que trabaja un curso o
     alumno.
  3. La **"Biblioteca Musical"** del roadmap queda **absorbida por esta Biblioteca** y sale de los módulos futuros.
- **Implementación (2026-10-08):** título y encabezado de la página (`REPERTORIO/index.html`), pestaña del Workspace
  (`PC/workspace.html`, ícono 🎵 sin cambio), avisos del Planificador (`PORTAL/`), buscador del selector de la Pizarra
  ("Buscar canción de la Biblioteca…", "Cargando canciones…") y textos del Lector (`tabs/index.html`: columna
  "📚 Biblioteca" del panel de asignación, "Desde Biblioteca", "Elegir tablatura de la Biblioteca", avisos y toast).
  Se conservan, por su sentido pedagógico: botón "Repertorio" del Planificador (repertorio del curso), "Repertorio de
  <alumno>" en el Lector y la categoría de pendiente "Repertorio" (ADMIN/Portal). CLAUDE.md actualizado (regla en §3;
  Biblioteca Musical retirada de §2, §8 y §9). Los cambios del Loop en `tabs/index.html` siguen sin guardar: solo se
  guardaron las líneas de este cambio.
- **Prueba (servidor local):** Biblioteca con título y encabezado "Biblioteca"; Pizarra y Lector con los textos nuevos;
  sin errores en consola.
- **Cerrada; pendiente que el PO la vea en uso.**

### AU. Biblioteca ↔ cursos: una sola verdad (la sesión del curso)
*Origen: PO (2026-10-08): "quiero conectar más la Biblioteca con los cursos; hoy la vinculación es a través de las
sesiones, pero la Biblioteca tiene un menú de cursos que debería apuntar a lo mismo y no lo hace; cada curso tiene un
subconjunto de la Biblioteca y debe poder administrarse directamente desde la Biblioteca, no desde Sesiones".*
- **Auditoría:** hay dos vínculos canción↔curso que no se hablan: (a) la **sesión del curso** del Entrenador
  (`repertorio_sesiones_entrenamiento.contexto_id` + `canciones` JSONB, una por curso), que es la que se usa en clase y
  abre el Planificador; (b) la tabla `repertorio_cancion_contextos` (por **nombre** de contexto), que alimenta los
  botones "Curso" de la Biblioteca y se marca a mano en la ficha de la canción. Datos (2026-10-08): casi no coinciden
  (Sexto 3 vs 10, Tercero 1 vs 9; Segundo/Octavo/Castigadas/Kids 0 vs 9/4/4/2; Cuarto y Quinto con 1 canción solo en
  el botón; Recreo 5 canciones y sin sesión). `PERSONAL` vive en la misma tabla pero no es curso (lo usan Lector y
  Planificador para excluir). Sesiones sin curso (Salsas, Cuecas 2026, Mine, Pancho Caraballo) son listas libres.
- **DECISIÓN del PO (adopta las recomendaciones):**
  1. La **sesión del curso es la única verdad**; los botones de curso de la Biblioteca la muestran (todos los cursos con
     sesión, aunque estén vacíos).
  2. Se **administra desde la Biblioteca**: marcar/desmarcar un curso en la ficha de la canción la agrega (al final) o la
     saca de la sesión del curso (sacarla pide confirmación: se pierden sus loops en esa sesión).
  3. Curso sin sesión → se crea sola al marcar su primera canción ("<Curso> <año>").
  4. **⭐ Personal** sigue como marca aparte (tabla actual).
  5. Ordenar sigue en el Entrenador.
  6. Antes del cambio se suman a sus sesiones las canciones que hoy están solo en el botón (Sexto y Quinto: "Si Antes Te
     Hubiera Conocido"; Cuarto: "Melodía Andina"; Recreo: 5 canciones → sesión nueva). Autorizado por el PO (escritura
     de datos, sin cambio de tablas).
  7. Vínculo **por canción** (con todos sus recursos); por recurso suelto, más adelante si hace falta.
- **Implementación (2026-10-08, `REPERTORIO/index.html`):** `recalcCursos()` arma los cursos de cada canción desde las
  sesiones con `contexto_id`; de `repertorio_cancion_contextos` solo se lee la fila `PERSONAL`. Botones de curso = cursos
  con sesión (aunque vacía). En la ficha, `toggleCurso` → `cursoAsignar` lee la sesión al día, agrega al final o saca
  (con confirmación), crea la sesión si falta y avisa a las otras pestañas por el canal `profe-repertorio-pedidos`
  (`tipo: 'curso'`, `cursoAplicar` actualiza la lista del Entrenador abierto). ⭐ Personal escribe solo su fila
  (`sbGuardarPersonal`). Las filas de curso antiguas de la tabla quedan sin uso (no se borraron).
- **Datos (autorizado por el PO):** sumadas "Si Antes Te Hubiera Conocido" a Sexto 2026 (11) y Quinto 2026 (3),
  "Melodía Andina, loop inicial" a Cuarto 2026 (4); creada **Recreo 2026** con Las Avispas, Waka Waka, Hakuna Matata,
  Baianá y Nunca Me He Sacado un 7.
- **Prueba (servidor local, datos reales):** botones Personal 13 · Castigadas 4 · Cuarto 3 · Kids 2 · Octavo 4 ·
  Quinto 2 · Segundo 9 · Séptimo 2 · Sexto 10 · Tercero 9 (antes de sumar); con el Entrenador de Recreo abierto en otra
  pestaña, sacar "Nunca Me He Sacado un 7" desde la ficha la quitó de su lista al instante y volver a marcarla la
  devolvió al final (Supabase igual); ⭐ Personal marcar/desmarcar sin tocar otras filas. Sin errores.
- **Cerrada; pendiente probar en clase.**

### AV. Biblioteca — sin pestaña "Sesiones", botón "🏋️ Practicar" y barra ordenada
*Origen: PO (2026-10-08), tras AU: "la pestaña Sesiones en la Biblioteca está un poco demás"; "ordena el toolbar de la
Biblioteca, es un desastre".*
- **Auditoría:** "🎯 Sesiones" abre la misma lista que la pestaña 🏋️ Entrenador del Workspace (`?vista=sesiones`):
  practicar, crear, renombrar, ordenar, vincular a curso, borrar, y las 4 listas libres (Salsas, Cuecas 2026, Mine,
  Pancho Caraballo). Tras AU, lo de cursos ya se maneja en la Biblioteca. La barra de filtros ocupaba 3 filas: tipo, orden
  (3 botones) y "Filtrar" con cursos en columna angosta + ~30 estilos como botones; curso y estilo se excluían entre sí.
- **DECISIÓN del PO:** quitar "🎯 Sesiones" de la Biblioteca; al elegir un curso, botón mínimo **"🏋️ Practicar"** que
  abre la sesión de ese curso; la lista de sesiones (y las listas libres) queda solo en el Entrenador, igual que hoy.
  Ordenar la barra (diseño a criterio de Claude).
- **Implementación (2026-10-08, `REPERTORIO/index.html`):**
  - "🎯 Sesiones" oculto (`#btn-sesiones { display: none }`; la función y `?vista=sesiones` siguen para el Entrenador).
  - Barra en **una línea**: tipo (Todo · 🎵 Canciones · 📚 Materiales) | cursos ("Todos los cursos", ⭐ Personal y los
    cursos con sesión; bajan a una 2ª fila si no caben) | **🏋️ Practicar** (solo con un curso con canciones; abre su
    sesión en el Entrenador sobre la Biblioteca) | a la derecha, **listas desplegables** de estilo y orden.
  - Curso y estilo ahora **se combinan** (`filtroCurso` + `filtroEstilo`, antes `filtroExtra` excluyente); `?ctx=` sigue
    preseleccionando el curso.
  - Celular: la barra se acomoda en filas y el encabezado ya no se sale de la pantalla (se oculta el conteo).
- **Prueba (servidor local):** 1400 px en 2 filas; Sexto → 11 canciones y Practicar visible; Sexto + Cueca → 3; orden
  A–Z canción; ⭐ Personal sin Practicar; Practicar abre "Sexto 2026" (11) y al cerrar vuelve a la Biblioteca filtrada;
  pestaña Entrenador (`?vista=sesiones`) sin cambios; 375 px sin desborde. Sin errores en consola.
- **Ajuste del PO (2026-10-08): orden de los botones de curso.** Fila 1: "📚 Todos", 1°–6°; fila 2: 7°, 8°, talleres
  (Castigadas, Kids, Recreo) y ⭐ Personal, cada uno con su ícono. Alias compactos "Kids" y "Recreo" (regla §4.8, nombre
  completo en `title`). Solo aparecen cursos con sesión (hoy Primero no tiene). Prueba: 1400 px, filas como lo pedido.
- **Ajuste del PO (2026-10-08): cursos de la ficha de la canción** en filas: 1°–3° | 4°–6° | 7°–8° | Castigadas, Kids,
  Recreo | ⭐ Personal. Salen de la ficha Orientación, Enlace, Cuerdas y General (no llevan canciones; no tenían sesión).
  Prueba: filas exactas como lo pedido.
- **Ajuste del PO (2026-10-08): Cuerdas en ambos menús, con los talleres** (Castigadas, Kids, Cuerdas, Recreo). La barra
  muestra ahora siempre la lista completa (también cursos aún sin sesión, como Primero y Cuerdas; Practicar solo aparece
  si la sesión tiene canciones). Botones de la ficha sin mayúsculas forzadas, para que los 4 talleres quepan en una fila.
  Prueba: barra 2 filas y ficha 5 filas como lo pedido; Cuerdas → 0 canciones, sin Practicar.
- **Cerrada; pendiente que el PO la vea en uso.**

### AW. Entrenador — buscar letras: aviso honesto y probar sincronizaciones contra el audio
*Origen: PO (2026-10-12): en el Entrenador, "Mi Buen Amor (feat. Bunbury)" mostraba "Sin conexión para buscar" con
internet; y "me gustaría ir probando los resultados de la búsqueda para dar con uno con el timing correcto según mi
audio: escoger, revisar contra el audio y aprobar o descartar, hasta dar con el que se acerque más".*
- **Auditoría:** `entSinLetraBuscar` mostraba "Sin conexión" ante cualquier falla de LRCLIB; la misma búsqueda, minutos
  después, dio 20 resultados con tiempos (falla momentánea del buscador, no del internet). Los resultados de LRCLIB traen
  la duración de su versión: buena pista para elegir el que calza con el audio. Hoy solo se podía elegir a ciegas y solo
  en canciones sin letra.
- **DECISIÓN del PO (adopta las recomendaciones):** (1) reintentar 1 vez y avisar "el buscador de letras no respondió"
  (solo "sin conexión" si de verdad no hay internet); (2) lista (hasta 10 con tiempos) ordenada por cercanía de duración
  con el audio; (3) "▶ Probar" carga esa letra sin guardar y la reproduce con el audio; barra de prueba "Probando n de
  N · ✓ Usar esta · ✕ Descartar · ◀ ▶"; (4) también en canciones con letra: "🔎 Buscar otra sincronización", que
  reemplaza la letra solo al "Usar esta".
- **Implementación (2026-10-12, `REPERTORIO/index.html`):** `lrclibBuscar` reintenta 1 vez; el aviso distingue "el
  buscador no respondió" de "sin conexión" (`navigator.onLine`). Resultados (`entBusq`) con tiempos primero, ordenados por
  diferencia de duración con el audio (✓ si ≤ 2 s), con "▶ Probar" y "Usar". La prueba (`entPrueba`) carga un recurso
  temporal `_prueba` (nunca se guarda: guarda en `entGuardarAssetActivo`; Sync, Editar, recursos y 🔎 bloqueados) y
  reproduce desde 0:00; barra azul con ◀ ▶, ✕ Descartar (pasa a la siguiente no descartada), ✓ Usar esta y Volver (vuelve
  a la letra de antes y a la lista, que se conserva con los descartes). Botón 🔎 junto a Editar: misma búsqueda en una
  ventana; "Usar esta" reemplaza la letra actual con confirmación (mismo recurso, `contenido` + `synced` + `lrclib_id`).
  `entLetraDeResultado` usa el texto con estrofas solo si calza con los versos con tiempos. Cambiar de canción/recurso o
  cerrar el Entrenador termina la prueba sin guardar.
- **Prueba (servidor local, sin guardar nada):** "Mi Buen Amor" (audio 3:45, sin letra): 10 resultados, el 1° de 3:45 ✓;
  Probar → 37 versos y suena, Sync bloqueado, en 1:00 resalta "Mi buen amor"; Descartar pasa al 2°, ◀ vuelve al 1°
  marcado "descartada"; Volver → recuadro con la lista y 1 descartada, la canción sigue sin letra. "Para No Verte Más"
  (con letra): 🔎 → 10 resultados; Probar y Volver → vuelve su letra (62 versos) y Supabase sin cambios. "Amenaza de
  Ultracumbia" no está en LRCLIB (aviso "No se encontró"). Sin errores en consola.
- **Cerrada; pendiente probar en uso (el PO elige la letra de Mi Buen Amor y de Cafuné).**
- **Error en uso (PO, 2026-10-12):** al probar desde 🔎 la pantalla quedaba oscura y no respondía: el fondo de la ventana
  de búsqueda seguía encima (su `display: flex` anulaba `hidden`). Arreglo: `#ent-busq-modal[hidden] { display: none }`.
  Prueba: tras ▶ Probar la ventana queda oculta y "Usar esta" es lo que está bajo el puntero.

### AX. Planificador — diapositivas recurrentes en clase (1ª: "Silencio y atención")
*Origen: PO (2026-10-12): "en el Planificador, con clase en curso, un botón de la barra que me permita disparar
diapositivas recurrentes; la primera, una que invite al silencio y la atención": una imagen (sala con 5 estudiantes
atentos y el profe) en 3 versiones por edad.*
- **Auditoría:** el Planificador ya ordena a la Pizarra de la misma computadora (`Proyeccion.ordenar`, `localStorage`);
  la Pizarra tiene capas encima de la diapositiva (copia del Entrenador z 8500) y el contador de tiempo perdido encima de
  todo (`#clase-perdido`, z 9999). Claude no puede generar imágenes: entregó 3 textos para generarlas con IA.
- **DECISIÓN del PO:** botón en la barra (solo con la clase en curso de este equipo) con menú de recurrentes; la imagen
  queda en la Pizarra **hasta quitarla** (mismo botón o Esc) y vuelve a la diapositiva; **no** activa el tiempo perdido
  (se enciende aparte y se ve encima); versiones: 1°–2° infantil, 3°–5° intermedia, 6°–8° + talleres y Recreo
  adolescente; **por ahora el dibujo en blanco y negro del PO** para las 3 (se reemplazan los archivos cuando lleguen).
- **Implementación (2026-10-12):** pieza compartida **`comun/recurrentes.js`** (`Recurrentes`: catálogo `DIAPOS`,
  `version(ctx)`, `poner/quitar/actual/onCambio`, `capaEnPizarra(sesionId)`); estado en `localStorage`
  (`profe_recurrente` = { sesionId, diapo, version }). Planificador (`PORTAL/index.html`): botón 🔔 "Diapositivas
  recurrentes" en la barra, visible solo con la clase en curso de este equipo; menú con 🤫 Silencio y atención (tocarla de
  nuevo = Quitar); el botón se pinta ámbar mientras está puesta. Pizarra (`PIZARRA/index.html`): capa blanca a pantalla
  completa (z 9000: sobre diapositiva y copias del Entrenador/Libro, bajo el tiempo perdido z 9999) con
  `comun/diapositivas/<diapo>-<versión>.png`; Esc la quita y el Planificador se entera. Imágenes provisionales: las 3 son
  el dibujo del PO (`silencio-infantil|intermedia|adolescente.png`); al llegar las definitivas solo se reemplazan esos
  archivos.
- **Prueba (servidor local, sesión de Castigadas, sin comenzar clase real):** Planificador: menú con "🤫 Silencio y
  atención"; elegir pone/quita y el botón se enciende/apaga; versión de Castigadas = adolescente (1°–2° infantil, 3°–5°
  intermedia, resto adolescente). Pizarra en otra pestaña: aparece la imagen a pantalla completa; Esc la quita y el botón
  del Planificador se apaga solo. Sin errores nuevos (solo el 401 conocido de `eventos_uso`).
- **Imágenes definitivas (PO, 2026-10-12):** 3 versiones a color en 4:3 ("los proyectores muchas veces son más bien
  cuadrados"), en `.webp` (170–250 KB). **Ajuste del PO de cursos:** 1°–3° infantil, 4°–6° intermedia, 7°–8° (y talleres
  y Recreo) adolescente. Fondo de la capa negro (bandas a los lados en proyectores 16:9). Prueba: Tercero → infantil,
  Cuarto y Sexto → intermedia, Séptimo y Castigadas → adolescente; las 3 cargan (1448×1086).
- **Error en uso (PO, 2026-10-12): "selecciono Silencio y no aparece nada en la Pizarra".** En línea funcionaba (prueba con
  Planificador y Pizarra en pestañas): la ventana de la Pizarra del PO venía de antes de la actualización (sin la capa).
  Arreglo: la Pizarra acusa recibo (`profe_recurrente_ok`, `Recurrentes.recibida()`); si a los 1,5 s no lo hizo, el
  Planificador avisa "ciérrala y ábrela de nuevo con 📽️" (o "no está abierta"). Prueba: con la Pizarra al día, acuse ok
  y sin aviso.
- **Cerrada; pendiente probar en clase.**

### AY. Planificador — marco en la diapositiva que se está mostrando en la Pizarra
*Origen: PO (2026-10-12), deuda: "que la diapo que se esté mostrando (si es de las hechas en el cuadro de texto del
Planner) se muestre en el Planner con un distintivo visual (puede ser un marco)".*
- **Decisión del PO:** marco simple en la vista previa. Implementado el mismo día (alcance pedido explícitamente).
- **Implementación:** la Pizarra publica su diapositiva en `localStorage` (`profe_pizarra_slide` = { sesionId, idx }) al
  cambiar (`actualizarContadores`); el Planificador enmarca en ámbar (`.slide-prev.en-pizarra`, sombra, convive con el
  contorno de "activa") esa vista previa si es de la misma sesión y la Pizarra está viva; se repinta al redibujar la
  vista previa, al recibir el aviso y en el reloj de la clase (si la Pizarra se cierra, el marco se va).
- **Prueba (servidor local, sin guardar):** 3 diapositivas; "ir a la 3" → marco en la 3; "◀" → marco en la 2.
- **Cerrada; pendiente probar en clase.**

### AZ. Terminar clase cierra la Pizarra · título en "Silencio y atención"
*Origen: PO (2026-10-12), tras probar AX en uso ("ahora funciona"): "'Terminar clase' tiene que cerrar la ventana de la
Pizarra; además, la diapo de Silencio y atención que diga arriba de todo, y del ancho de la imagen, SILENCIO Y ATENCIÓN".*
- **Implementación (alcance pedido explícitamente):**
  - `PORTAL/index.html` (`confirmarFinClase`): al terminar, quita la recurrente y ordena a la Pizarra de esa sesión
    `{ accion: 'cerrar' }` (`Proyeccion.ordenar`); si se termina para pasar a otra clase, no se cierra (la ventana se
    reutiliza para la nueva). `PIZARRA/index.html` (`ordenDelPlanificador`): `cerrar` → `window.close()` (funciona porque
    la abrió el Planificador).
  - `comun/recurrentes.js`: bloque título + imagen 4:3 que cabe entero en la pantalla; título en mayúsculas (del catálogo
    `DIAPOS`), blanco sobre negro, del ancho de la imagen (letra en % del ancho del bloque).
- **Prueba (servidor local):** 1280×720 y 1024×768: título y imagen del mismo ancho (818 / 873 px), letras ~93 % del
  ancho, todo dentro de la pantalla. Orden "cerrar" a otra sesión: ignorada; a la propia: la Pizarra se cierra (no se
  pudo abrir una ventana emergente real en el panel de pruebas).
- **Ajuste del PO (2026-10-12):** toda la diapositiva con fondo blanco y el título en negro. Prueba: fondo blanco, texto
  negro.
- **Cerrada; pendiente probar en clase.**

### BA. Cursos — bitácoras de cada curso como páginas (estilo Notion)
*Origen: PO (2026-10-12): "una página en la que pueda seleccionar los contextos e ir viendo sus bitácoras… que las
bitácoras de los cursos funcionen como páginas de Notion".*
- **Auditoría:** hoy la bitácora es 1 texto por clase (`memorias.contenido` + `audios`, 1:1 con `sesiones`); la escriben
  el Planificador (modal ✍🏼, autoguardado) y el celular (`MEMORIA/`). No existe lugar para notas del curso fuera de una
  clase. El contexto `GENERAL` (virtual) ya existe en `contextos`.
- **DECISIÓN del PO:** página nueva **"Cursos"** (PC y celular; **primero escritorio**). Por curso: **página del curso**
  (notas generales), **subpáginas** de un solo nivel y **clases por fecha** (= las bitácoras existentes, título
  automático). Página **General** para notas de los consejos de profesores. Editor por bloques como Notion: **＋** (clic =
  bloque abajo, Alt + clic = arriba), **⋮⋮** (arrastrar = mover; clic = menú sencillo: Convertir en, Duplicar,
  Eliminar); títulos, viñetas, listas numeradas, casillas, imágenes, enlaces a la Biblioteca; **audio en cualquier
  página**. En dos pasos: **(1)** página + editor por bloques; **(2)** imágenes, audio y enlaces a la Biblioteca.
- **Diseño técnico:** el contenido se guarda como **texto con marcas simples** (`# `, `- `, `1. `, `- [ ] `), una línea por
  bloque: el Planificador y el celular siguen leyendo/escribiendo `memorias.contenido` igual. Páginas de curso y
  subpáginas en tabla nueva **`bitacora_paginas`** (`supabase/bitacora_paginas.sql`, la ejecuta el PO).
- **Implementación paso 1 (2026-10-12):** `CURSOS/index.html` (pestaña "📓 Cursos" del Workspace, guarda al cerrar).
  Panel lateral: General arriba y luego cursos, talleres, Recreo y jefaturas; al desplegar uno, sus subpáginas,
  "＋ Agregar página" y "🗓 Clases" (sesiones hasta hoy, punto azul = con bitácora). Página: título (fijo en curso/clase,
  editable en subpáginas), audios existentes de la clase (solo escuchar) y editor por bloques: ＋ (abajo / Alt arriba,
  abre "Bloques básicos"), ⋮⋮ (arrastrar con línea guía; clic = menú Convertir en ▸ / Duplicar Ctrl+D / Eliminar Supr,
  con última edición y palabras), "/" en un bloque vacío, atajos `#`/`##`/`###`/`-`/`1.`/`[]`, Enter/Retroceso/Supr/
  flechas entre bloques, pegar varias líneas = varios bloques. Guardado automático (0,8 s; al cambiar de página, al ocultar
  y al cerrar la pestaña). Menú ⋯ de la página: eliminar subpágina (con confirmación). `?ctx=<NOMBRE>` abre ese curso.
- **Prueba (servidor local, sin escribir datos reales: guardado reemplazado en la prueba):** Séptimo carga 22 clases; la
  bitácora del 8 oct se ve completa; en una clase vacía, los atajos y Enter dan título, viñetas, casilla y lista numerada
  y el texto guardado queda `# … / - … / - [ ] … / 1. … 2. …`; ＋, Alt + ＋, menú de tipos con teclado, ⋮⋮ → Duplicar,
  Convertir en Casilla, Eliminar; arrastre con línea guía; Retroceso convierte a texto y une. Sin la tabla nueva, la página
  avisa "Falta crear la tabla…".
- **Tabla creada por el PO (2026-10-12)** (prueba: crear y borrar una subpágina, ok). **Pendiente:** probar página del curso, General y subpáginas con la
  tabla real; paso 2 (imágenes, audio, enlaces a la Biblioteca) y celular.
- **Ajuste del PO (2026-10-12): "un solo histórico".** Sin colapsables ni página fija del curso. **3 columnas:** cursos |
  entradas del curso (clases + notas, por mes, lo más nuevo arriba) | **una sola página con todo el histórico** (cada
  clase y cada nota es un título con su editor). Al recorrer la página se marca la entrada; al tocarla, la página salta
  ahí. **Todas las clases hasta hoy** (las vacías en gris, se puede escribir en ellas). **Notas** = `bitacora_paginas`
  con **fecha editable** (por defecto hoy; el mismo día van sobre la clase); "＋ Nota" en la 2ª columna; ⋯ = eliminar.
  Columna nueva `bitacora_paginas.fecha` (`supabase/bitacora_paginas_fecha.sql`, la ejecuta el PO; mientras no esté, la
  fecha sale del día de creación y cambiarla avisa). Las filas `tipo='curso'` que existan se muestran como notas.
- **Prueba (servidor local, sin escribir bitácoras reales):** Tercero: 23 clases en orden, meses en la 2ª columna, clic en
  "Lun 31 ago" salta y la marca; al bajar se marca la entrada de arriba. General: "＋ Nota" crea la nota arriba con el
  cursor en su título (nota de prueba borrada). Las 3 notas vacías de General y 1 página vacía de otro curso son de la
  prueba del PO (no borradas).
- **PO ejecutó `bitacora_paginas_fecha.sql` (2026-10-12).** Nuevos pedidos del PO, mismo día:
  - **Separador** `---` (escribirlo en un bloque vacío, o "Separador" en el menú); se guarda como la línea `---`.
  - **General sin clases:** el PO pidió borrar sus 6 "clases" (11–18 may); **no se borraron** porque tienen **39 pendientes**
    asociados: Cursos oculta las sesiones de General (solo notas), los datos quedan intactos.
  - **Barra de formato al seleccionar texto:** negrita, cursiva, subrayado, color 1 (normal), color 2 (naranjo `#ea580c`) y
    color 3 (azul `#2563eb`); también Ctrl+B/I/U. Se guarda en el mismo texto: `**negrita**`, `*cursiva*`, `__subrayado__`,
    `{2:…}`, `{3:…}`; "\" solo cuando hace falta, para no alterar enlaces ni textos antiguos (prueba: las 158 bitácoras
    existentes quedan idénticas al abrir y volver a guardar). Las viñetas conservan su signo (`-`, `*`, `•`).
  - **Selección de bloques como Notion:** arrastrar desde fuera del texto dibuja un marco y selecciona los bloques que toca;
    arrastrar desde un texto hacia otro bloque selecciona bloques completos; Esc en un bloque lo selecciona. Con bloques
    seleccionados: Supr/Retroceso elimina, Ctrl+D duplica, Ctrl+C/Ctrl+X copia/corta como texto, Enter vuelve a escribir,
    Esc suelta; ⋮⋮ arrastra el grupo y su menú (Convertir en / Duplicar / Eliminar) actúa sobre todos.
  - **Prueba (servidor local, sin guardar datos reales):** formato y su texto guardado, Enter en medio de una palabra con
    formato (lo cortado conserva negrita y color), separador y Retroceso que lo quita, marco de selección (3 bloques),
    texto→otro bloque (3 bloques), Supr sobre la selección, arrastre de grupo, menú "3 bloques".
- **Ajustes del PO (2026-10-12):** título de las notas del mismo tamaño que el de las clases; **"🎨 Color"** en el menú ⋮⋮
  (de un bloque o de los seleccionados): Color 1 (normal) / 2 (naranjo) / 3 (azul) para todo el bloque, reemplazando los
  colores que tuviera adentro (negrita/cursiva se conservan). Prueba: `hola **mundo** {3:azul}` → color 2 =
  `{2:hola **mundo** azul}`; color 1 sobre la selección quita los colores.
- **Pedido del PO (2026-10-12): "la Bitácora del Planificador tiene que verse y sentirse igual que Cursos", en blanco.**
  El editor salió de Cursos a una **pieza compartida `comun/editor-bloques.js` + `comun/editor-bloques.css`**
  (`EditorBloques.crear(caja, { texto, alCambiar, vacio, alSubir, actualizado })`, `.zona(el)` para el marco de selección,
  `.html(texto)` solo lectura, `.menu(...)`; clases e ids con prefijo `eb-` para no chocar con cada página). Cursos la usa
  (un editor por entrada). Planificador (`PORTAL/index.html`): la ventana ✍🏼 Bitácora (más ancha, blanca) cambia el cuadro
  de texto por el editor (audios y "Pendientes para la próxima clase" igual; guardado automático 1,2 s como antes); el
  panel "Clase anterior" muestra la bitácora con su formato, solo lectura. Ajustes: Ctrl+Z y "?" (ayuda) no interfieren
  con el editor; Esc en el editor selecciona el bloque (no cierra nada).
- **Prueba (servidor local, sin guardar bitácoras reales):** Cursos igual que antes (22 bitácoras de Séptimo intactas,
  atajos, separador). Planificador, Séptimo 16 jul: el editor abre con el cursor listo; título, casilla, texto con "?"
  (no abre la ayuda); Esc selecciona el bloque y la ventana sigue abierta; el texto a guardar sale con el formato
  esperado; "Clase anterior" (9 jul) se ve en bloques. Efecto lateral de la prueba deshecho: abrir el Plan creó la
  diapositiva inicial automática de esa clase pasada; se borró.
- **DEUDA A FUTURO (PO, 2026-10-12):** controlar el aspecto de **toda la app con un solo interruptor central de tema
  claro/oscuro**. No implementado.
- **Ajuste del PO (2026-10-13):** el ícono de Cursos pasa de 📓 a 🎓 (pestaña del Workspace y la página).

### BB. Pendientes — una sola lista en todo el sistema (paso 1)
*Origen: PO (2026-10-12), tras el informe de pendientes; tarjeta Notion "Pendientes: Dashboard ↔ sesiones de clase
(agrupa 6 tarjetas)" (centro de F6B: se adelanta una parte, como permite el período paralelo).*
- **Auditoría (informe al PO):** 3 lugares con comportamientos distintos: Dashboard (solo marcar; al marcar desaparece; sin
  agregar ni editar; no dice para qué clase), Planificador "Pendientes de esta clase" y Bitácora "Pendientes para la
  próxima clase" (agregar/editar/marcar tachado/borrar). Sin actualización al instante entre ellos. Traspaso semanal del
  jueves 18:00 funcionando (3 cierres: 33, 43, 34 movidos). 41 activos (17 con 3 semanas), 54 completados; 216 antiguos
  SRP/ADMIN cerrados.
- **Limpieza pedida por el PO:** borrados los 39 pendientes antiguos (todos completados) de las 6 sesiones de General.
  Las 6 sesiones **no** se borraron: tienen 7 registros de `sesiones_srp` (SRP congelado, datos a conservar).
- **DECISIÓN del PO (paso 1):** misma lista en todos lados; completados en gris y cursiva, abajo en "Completados";
  agregar y editar desde el Dashboard; actualización al instante. Paso 2 (después, a diseñar): lista "HOY", qué hacer con
  los que se arrastran semanas, pendientes en Cursos, nombres "de esta clase" / "para la próxima".
- **Implementación paso 1 (2026-10-12):** pieza compartida **`comun/pendientes.js` + `comun/pendientes.css`**
  (`Pendientes.conectar/cargar/lista/guardarTodo`): un solo almacén en memoria y listas que lo filtran; activos arriba,
  "Completados · n" abajo en gris y cursiva (se puede plegar); agregar, editar (se guarda solo), marcar/desmarcar,
  borrar; "(n sem)" y, si se pide, la clase a la que va. **Al instante:** entre pestañas/ventanas del mismo computador
  (BroadcastChannel `profe-pendientes`) y entre equipos con Supabase Realtime (`supabase/pendientes_realtime.sql`, lo
  ejecuta el PO). Planificador (`PORTAL/index.html`): **Dashboard** = un grupo por curso con ＋ en el encabezado (va a la
  próxima clase del curso, hoy incluida; si no existe se crea según el horario; General sin clase), cada pendiente dice
  su clase ("lun 12/10"), completados de clases desde el lunes de la semana pasada (plegados); **Pendientes de esta
  clase** y **Bitácora → Pendientes para la próxima clase** usan la misma lista. Se retiró el código anterior de las tres
  listas (sin respaldo, regla §4.10).
- **Prueba (servidor local, datos reales con pendientes de prueba borrados al final):** Dashboard 15 grupos, 41 activos,
  11 completados recientes; ＋ en Primero → nuevo pendiente a "mié 14/10" con el cursor listo; escribir lo guarda;
  marcar lo pasa a Completados (gris) y a Supabase. Con el Plan de Primero 14/10 abierto en otra pestaña: aparece en sus
  Completados; desmarcarlo allí lo devuelve a activos también en el Dashboard; editarlo allí cambia el texto en el
  Dashboard; borrarlo desde el Dashboard lo quita del Plan y de Supabase. Bitácora: "→ mié 21/10", lista vacía con su
  ＋. Error encontrado y corregido: si el mismo pendiente estaba en dos listas de la página (Dashboard oculto + Plan),
  lo escrito no se guardaba.
- **PO ejecutó `pendientes_realtime.sql` (2026-10-12).** Prueba: un pendiente creado y borrado desde otra conexión (simula otro equipo) aparece y desaparece solo en el Dashboard. **Pendiente:** probar en uso; paso 2.

### BC. Pendientes — paso 2 (HOY, arrastrados, completados viejos, nombres, Cursos, sublistas, Bitácora → pendiente)
*Origen: PO (2026-10-12), tarjeta Notion "Pendientes: Dashboard ↔ sesiones de clase" (paso 2 de BB + anotaciones del PO).*
- **DECISIÓN del PO (2026-10-12):**
  1. **HOY:** ☀ en cada pendiente lo suma a una lista "HOY" arriba del Dashboard (todos los cursos, dice el curso).
     **Cada día la lista parte vacía.**
  2. **Arrastrados:** desde 3 semanas se ven en naranjo con "Sigue" (el contador vuelve a cero) y "Archivar" (sale de
     la lista sin borrarse, estado `descartado`). Nunca se archivan solos.
  3. **Completados:** dejan de verse 2 semanas después de completados (no se borran).
  4. **Nombres:** "Pendientes" en todos lados, con la clase al lado (Bitácora: "Pendientes → mié 21/10").
  5. **Cursos:** arriba de cada curso sus pendientes activos; cada clase del histórico muestra los suyos.
  6. **Sublistas:** un nivel, plegables.
  7. **Bitácora → pendiente:** clic derecho o menú ⋮⋮ de un bloque (Bitácora del Planificador y Cursos) → "Convertir en
     pendiente": se copia (el texto queda en la bitácora) a la próxima clase del curso.
  8. Apoderados: paso 3 aparte (no en este desarrollo).
- **Supabase (`supabase/pendientes_paso2.sql`, lo ejecuta el PO):** columnas `hoy DATE`, `completado_en TIMESTAMPTZ`
  (se rellena con la fecha de la clase en los ya completados), `padre_id UUID` (borrar el padre borra sus
  subpendientes); el traslado del jueves mueve solo los pendientes principales y sus subpendientes van con ellos.
- **Implementación (2026-10-12):** `comun/pendientes.js` + `.css`: ☀ por pendiente (columna `hoy` = fecha; la lista HOY
  filtra por la fecha de hoy, así cada día parte vacía; ＋ de HOY crea uno General marcado hoy); subpendientes de un
  nivel (↳, Tab / Shift+Tab, Enter en un subpendiente crea el siguiente; ▸/▾ plegar, recordado en el equipo; plegado
  muestra "hechos/total"; borrar el padre pregunta y se lleva los hijos); desde 3 semanas fila naranja con "Sigue" /
  "Archivar"; completados con `completado_en`, ocultos a los 14 días (salvo el historial de cada clase en Cursos);
  `Pendientes.proximaClase(curso)` (reemplaza la búsqueda del Dashboard). Planificador: grupo ☀ HOY arriba del
  Dashboard (dice el curso), títulos "Pendientes" en el Plan y la Bitácora (con "→ fecha"). `comun/editor-bloques.js`:
  opción `alPendiente` → "Convertir en pendiente(s)" en el menú ⋮⋮ y con clic derecho (Bitácora del Planificador →
  próxima clase; Cursos → próxima clase del curso, General sin clase). Cursos: cuadro "Pendientes" bajo el título y
  "Pendientes de esta clase" en cada clase (solo si tiene).
- **PO ejecutó `pendientes_paso2.sql` (2026-10-12).** Prueba (servidor local, datos reales; pendientes de prueba
  borrados al final): pendiente en Primero → ☀ aparece en HOY con "Primero"; 2 subpendientes (↳ y Enter) guardados con
  su padre; Shift+Tab lo suelta y Tab lo vuelve a meter; marcar un subpendiente guarda `completado_en`; con 3 semanas se
  ve naranjo con Sigue/Archivar y "Sigue" lo limpia; Cursos muestra el cuadro y los pendientes de cada clase; clic
  derecho en un bloque de la clase → "Convertir en pendiente" lo crea en la próxima clase y el texto queda; borrar el
  padre borró sus hijos en Supabase. **Pendiente:** probar en uso; paso 3 (Apoderados).
- **Ajuste del PO (2026-10-12):** en Cursos los completados parten plegados. En el Dashboard, Pendientes tiene **dos
  vistas** con selector: **☀ Hoy** (lista grande y limpia: texto grande, curso como etiqueta, sin "(n sem)" ni
  Sigue/Archivar; ＋ agrega uno general a Hoy; el selector muestra cuántos hay) y **Todos** (por curso, como antes;
  el grupo HOY de arriba se retiró). Al abrir: Hoy si ya tiene pendientes (pueden venir del celular), si no Todos.
  Probado en servidor local (abre en Hoy con 2 de prueba, en Todos sin ellos; borrados al final).
- **Ajuste del PO (2026-10-12):** Hoy con letra normal y sin margen a la izquierda (la flecha de plegar queda en el
  borde); espacio fijo para la barra de desplazamiento (Dashboard y Cursos) para que nada baile; subpendientes con
  sangría clara en todas las listas (su casilla bajo el texto del pendiente principal). Medido en servidor local.
- **DECISIÓN del PO (2026-10-12) — sugerencias en Hoy:** lo marcado ☀ un día anterior y no hecho aparece arriba de la
  vista Hoy, en un recuadro "De días anteriores · ¿siguen para hoy?", con **Aceptar** (queda para hoy) o **Rechazar**
  (sale de Hoy; sigue como pendiente de su curso). Opción `sugerencias` de `Pendientes.lista`. El Dashboard abre en Hoy
  también si hay sugerencias. Probado en servidor local (2 de prueba marcados "ayer": uno aceptado → en Hoy; otro
  rechazado → solo en su curso; borrados al final).
- **Ajuste del PO (2026-10-13): ¿para qué clase es el pendiente que nace de un texto?** En Cursos iba a "la próxima
  clase desde hoy": al revisar la clase de hoy (Recreo, mar 13/10), sus pendientes quedaban en esa misma clase.
  **DECISIÓN del PO:** de la bitácora de una clase X → la clase **siguiente a X**; si esa ya pasó, la próxima que **aún
  no ocurre** (la de hoy no cuenta si ya se dio —quedó su registro de tiempos— o está en curso); de una **nota** → la
  primera clase **desde la fecha de la nota** que aún no ocurre; General → sin clase. Al crearlo se avisa
  "Pendiente para la clase del mar 20/10". Igual en Cursos y en la ✍🏼 del Planificador. `Pendientes.proximaClase(cid,
  { despuesDe | desde })`. Los dos pendientes de Recreo ("ejercicio: …") se movieron al mar 20/10 (autorizado por el PO).
  Prueba: Recreo, desde la clase del 13 → 20/10; desde la del 06 → 13/10 (hoy, porque no quedó registro de que ya se dio).

### BD. Celular — inicio según haya clase en curso; pendientes en el celular
*Origen: PO (2026-10-12): iterar la app del celular; distinguir con / sin clase en curso; sin clase, ver y gestionar
los pendientes como en el Dashboard.*
- **DECISIÓN del PO (2026-10-12):**
  - **Sin clase en curso:** el inicio muestra la fecha, ✍🏼 Bitácora y los **pendientes** con ☀ Hoy / Todos (Hoy igual
    que el Dashboard, con sugerencias Aceptar / Rechazar; Todos = cursos plegables con su número y ＋). Tocar la casilla
    = hecho; tocar el texto = editar. **Deslizar a la derecha** = poner/sacar de ☀ Hoy; **a la izquierda** = borrar,
    con aviso "Borrado · Deshacer". **Subpendiente:** mantener presionado y arrastrar un pendiente sobre otro (queda
    bajo él); arrastrarlo a un espacio vacío lo vuelve principal (a probar si es cómodo). **Sin señal:** se ve la
    última lista y lo que se marque, agregue o borre se sube al volver la señal.
  - **Con clase en curso:** el inicio muestra qué curso está en clase, ✍🏼 Bitácora y 📝 Evaluar si hay evaluaciones
    por toques abiertas de ese curso (los pendientes no se muestran en clase, por ahora).
- **Implementación (2026-10-12):** `MOVIL/index.html` rehecho sobre la misma entrada: decide con `ClaseVivo.enCurso()`
  (y vuelve a decidir al cambiar). En clase: tarjeta "En clase · curso", ✍🏼 Bitácora y 📝 Evaluar (solo si el curso
  tiene evaluaciones por toques abiertas; usa la misma copia que Evaluar para verlo sin señal). Sin clase: Bitácora +
  pendientes (☀ Hoy con sugerencias / Todos con cursos plegables, abiertos recordados en el celular). Gestos propios de
  la página (deslizar, mantener 0,45 s y arrastrar; aviso con Deshacer). `comun/pendientes.js`: modo
  `conectar(sb, { sinSenal: true })` = cola en el equipo (`profe_pend_cola`, ids creados en el celular, upsert) + copia
  de la última lista (`profe_pend_copia`); un pendiente creado sin señal en un curso toma su próxima clase al subir;
  opción `tactil` (el texto se edita al tocarlo); nuevas `cambiar`, `borrar` (devuelve lo borrado), `restaurar`,
  `get`, `restaurarCopia`, `enCola`, `alCola`. `sw-movil.js` v2 suma `comun/pendientes.js/.css`.
- **Prueba (servidor local, tamaño celular, datos reales; pendientes de prueba borrados al final):** ＋ en Tercero crea
  en su próxima clase; deslizar → lo pone en Hoy; ← lo borra y "Deshacer" lo devuelve (mismo id, en la base);
  mantener + arrastrar B sobre A → subpendiente con sangría; arrastrarlo al título → vuelve a principal; sin señal
  (simulada): marcar uno y crear otro dejan "⏳ 2 sin subir" y al volver la señal suben solos (el creado tomó la
  próxima clase de Tercero); clase en curso simulada solo en el navegador → "En clase · Cuarto" + Bitácora, sin
  Evaluar (Cuarto no tiene evaluaciones por toques). Dashboard del PC sin cambios. **Falta:** probar en el celular
  real (gestos con el dedo, instalada).
- **Ajuste del PO (2026-10-12):** en las listas por curso (Todos, PC y celular) lo que está en Hoy lleva la etiqueta
  "☀ Hoy" (opción `sinMarcaHoy` para la propia lista Hoy). **Tiempo real en el celular verificado:** un pendiente
  creado, marcado para hoy y borrado desde otra conexión (otro equipo) aparece, gana la etiqueta, pasa a Hoy y
  desaparece solo. Hoy solo pendientes y clase en curso tienen tiempo real en todo el sistema (PEDIDO del PO: tiempo
  real en toda la app → auditoría aparte, ver BE).
- **DECISIÓN del PO (2026-10-12) — nombre mínimo del curso:** solo su ícono (2️⃣, 💼 General, 🎸 Cuerdas…), con el
  nombre completo al pasar el mouse. Regla única `ctxMinimo(nombre)` en `supabase/contextos.js`. Por ahora en las listas
  Hoy (y sus sugerencias) del Dashboard y del celular. **Arreglo:** el celular podía mezclar piezas nuevas con viejas
  (copias del navegador de hasta 10 min) → `sw-movil.js` v3 pregunta siempre al servidor (`cache: 'no-cache'`) y la
  página tolera un `contextos.js` viejo. Probablemente por eso la etiqueta "☀ Hoy" aún no se veía en el celular.
- **Ajuste (2026-10-13, pedido del PO con captura): subpendientes en el celular.** En ☀ Hoy, los pendientes con
  subpendientes quedaban corridos a la derecha por su flecha y los subpendientes no quedaban bajo el texto. Ahora la
  flecha va al margen (todas las casillas alineadas) y la casilla del subpendiente queda justo bajo el texto del
  pendiente, en Hoy y en Todos (`MOVIL/index.html`, solo estilos).

### BE. Tiempo real en toda la app — DEUDA (anotada, sin diseñar)
*Origen: PO (2026-10-12): "todo debería ser con actualización en tiempo real, en general en toda la app y
específicamente en el celular".*
- **HECHO hoy:** solo **pendientes** (`comun/pendientes.js`) y **clase en curso** (`comun/clase-vivo.js`) se
  actualizan al instante entre equipos (Supabase Realtime). Bitácora, toques de Evaluar, Libro (participación, notas,
  asistencia), Biblioteca, Plan, etc. se ven al día solo al abrir o recargar.
- **Próximo paso propuesto:** auditoría módulo por módulo (qué se vería al instante, prioridades; recomendación de
  partida: Bitácora y Asistencia) y un SQL corto por tabla que ejecuta el PO. No implementar sin aprobación.
- **Auditoría (2026-10-13):** al instante entre equipos hoy: pendientes, citas a apoderados y clase en curso. Lo demás
  (bitácora y notas, Libro, Plan, Biblioteca, Materiales, Dashboard) se pone al día solo al abrir o recargar; y el
  celular corta la conexión al apagar la pantalla o cambiar de app.
- **DECISIÓN del PO (2026-10-13):** (1) **base común + Fase 1 (Bitácora y notas)** ahora: Cursos del PC y del
  celular, ✍🏼 del Planificador y "Clase anterior" del Plan; además, cada página se pone al día sola **al volver a
  ella**. Fase 2 (Libro: toques, asistencia, marcas) y Fase 3 (Plan, Dashboard, Biblioteca, Materiales) después de
  probarla. (2) Regla: nunca se pisa lo que se está escribiendo (lo de otro equipo se aplica al dejar de escribir); si
  los dos editaron lo mismo, **queda lo último guardado + aviso** "cambió en otro equipo".
- **Implementación Fase 1 (2026-10-13):** pieza común `comun/tiempo-real.js` (`TiempoReal`: escuchar una tabla,
  "al volver" —pantalla visible de nuevo, página traída de vuelta o señal recuperada—, aviso breve abajo, y comparar
  fechas-hora para reconocer los guardados propios). Conectada en **Cursos del PC**, **Cursos del celular** y el
  **Planificador** (ventana ✍🏼 y "Clase anterior"). Tablas `memorias` y `bitacora_paginas` sumadas a Realtime
  (`supabase/bitacora_realtime.sql`, lo ejecutó el PO). Una entrada que se está escribiendo no se toca (se aplica al
  dejar de escribir); con cambios sin guardar aquí, queda lo de aquí y aparece "cambió en otro equipo mientras
  escribías: quedó tu versión". Notas nuevas, borradas o con fecha cambiada rearman el curso sin moverse de lugar.
  `sw-movil.js` v5 suma la pieza.
- **Prueba (servidor local; notas de prueba creadas y borradas "desde otro equipo"):** con el SQL ejecutado, un cambio
  de nota hecho afuera apareció solo en Cursos del PC ("LLEGO SOLO") y en el celular ("LLEGO AL CELULAR"); una nota
  nueva apareció sola y al borrarlas desaparecieron solas. Reglas probadas: sin escribir se aplica al tiro; escribiendo
  espera y se aplica al dejar de escribir; con cambios sin guardar queda lo de aquí + aviso. Planificador carga sin
  errores. **Siguiente:** que el PO lo pruebe en uso (PC + celular a la vez); luego Fase 2 (Libro).
- **Fase 2 — Libro (aprobada por el PO, 2026-10-13, "dale con la fase 2"):** al instante entre equipos: los toques de
  Evaluar (celular) y las notas en el detalle de la evaluación del Libro (Resultados incluido); Pasar lista (el Libro y
  Evaluar del celular toman los ausentes al tiro); las marcas de participación y de entregas. Misma regla (no se pisa lo
  que se está escribiendo; lo pendiente de subir manda). Tablas `libro_evaluacion_notas`, `libro_asistencia`,
  `libro_participacion_detalle`, `libro_entrega_detalle` a Realtime (`supabase/libro_realtime.sql`, lo ejecuta el PO).
- **Implementación Fase 2 (2026-10-13):** `LIBRO/index.html` escucha `libro_evaluacion_notas` (evaluación abierta:
  notas y toques, Resultados incluido), `libro_asistencia` (la lista de la clase con que se abrió el Libro),
  `libro_participacion_detalle` y `libro_entrega_detalle` (la actividad abierta; lo pendiente de subir de este equipo
  manda) y repinta junto, nunca mientras se escribe; al volver a la pantalla se pone al día. `MOVIL/evaluar.html`
  escucha la lista de la clase y las notas de la evaluación abierta (lo de este celular sin subir manda; no repinta en
  medio de un toque). `sw-movil.js` v6. PO ejecutó `libro_realtime.sql`.
- **Prueba (servidor local, datos reales cambiados "desde otro equipo" y devueltos a su valor exacto):** Libro de
  Quinto, participación "HUI": marcar a Ofelia apareció sola como participó y al devolverla, sola sin marcar; Libro de
  Segundo, evaluación por toques "prueba": 3 toques a Petronila aparecieron solos en Resultados ("Corresponde 6,7") y
  volvieron a 0; Pasar lista de esa clase: quitar una ausente se reflejó al tiro (6 → 5) y al reponer la lista original
  volvió a 6. Entregas y Evaluar del celular: mismo mecanismo, sin prueba en vivo (falta clase en curso / entrega
  abierta); quedan para la prueba en uso.
- **Fase 3 (aprobada por el PO, 2026-10-13, "dale con la fase 3"):** **Plan**: el texto de las diapositivas
  (`presentaciones`) al instante en el Planificador de otro equipo y en una Pizarra abierta en otro equipo; los
  **Materiales** del curso (`materiales_contexto`). **Biblioteca**: canciones, recursos, ⭐ Personal y sesiones del
  Entrenador (`repertorio_canciones`, `repertorio_assets`, `repertorio_cancion_contextos`,
  `repertorio_sesiones_entrenamiento`), sin tocar el Entrenador ni una ficha abiertos (se aplica al cerrarlos).
  **Dashboard**: su calendario sale del horario (no cambia en el día a día) y sus pendientes y citas ya eran al
  instante; solo se pone al día al volver a la pantalla. SQL `supabase/fase3_realtime.sql` (lo ejecuta el PO).
- **Implementación Fase 3 (2026-10-13):** Planificador: texto de las diapositivas al instante (no se pisa lo que
  se escribe; con cambios sin guardar queda lo de aquí + aviso) y Materiales del curso (no se tocan con su ventana de
  edición abierta; también al borrarse); al volver, se pone al día y redibuja el calendario (marca de hoy). Pizarra:
  toma el texto nuevo de su clase sin moverse de la diapositiva (`textoAlDia`). Biblioteca: canciones, recursos,
  ⭐ Personal y sesiones del Entrenador se recargan solos (espera si hay Entrenador, ficha o ventana abierta, o si se
  escribe; no repinta si lo que llega es igual a lo que se ve). PO ejecutó `fase3_realtime.sql`.
- **Prueba (servidor local, datos reales cambiados "desde otro equipo" y devueltos):** Biblioteca: el artista de "El
  Corralero" cambió solo en pantalla y volvió; Pizarra de Primero (mié 14/10): una diapositiva agregada afuera apareció
  sola sin moverla de la que mostraba; Planificador de esa clase: al devolver el texto original afuera, el texto y la
  vista previa se ajustaron solos (2 → 1 diapositiva); Materiales de Primero: uno agregado afuera apareció solo y al
  borrarlo volvió a "Sin materiales." **Con esto la deuda BE queda cubierta en toda la app; falta la prueba en uso.**
- **Pedido del PO (2026-10-12) — curso al agregar en Hoy:** en Hoy (Dashboard y celular) "＋ Agregar pendiente" abre
  una fila de íconos de los cursos ("¿De qué curso?"); el pendiente va a la próxima clase de ese curso, marcado para
  hoy (General: sin clase). Tocar el ícono de curso de un pendiente de Hoy abre la misma fila ("Mover a:") y lo cambia
  de curso (con sus subpendientes). Opción `elegirCurso` de `Pendientes.lista`. Probado en servidor local (PC: crear en
  Quinto → mié 13/10, mover a Sexto; celular: crear en Segundo → jue 15/10; borrados al final).
- **Arreglo (2026-10-12, reportado por el PO en el celular):** mantener presionado abría la edición del texto en vez de
  arrastrar (el dedo caía sobre el cuadro de texto y el teléfono lo trataba como selección). Ahora, en listas táctiles,
  el texto sin editar no recibe el dedo (`.pd-tactil .pd-txt[readonly] { pointer-events: none }`): lo recibe la fila;
  toque corto = editar, mantener = arrastrar. Simulado en servidor local (el dedo cae en la fila; arrastre → subpendiente
  sin abrir edición; toque corto → edita). Falta confirmarlo en el celular real.

### BF. Bitácora del celular — cursos como botones, guardado automático, sin señal
*Origen: PO (2026-10-12): en la Bitácora del celular hay que elegir fecha y curso (mucho trabajo); ¿se guarda sola?
(No: había que apretar "GUARDAR BITÁCORA").*
- **DECISIÓN del PO (2026-10-12):** (1) al elegir la fecha, los cursos de ese día aparecen como botones (ícono +
  nombre); un toque abre su bitácora; si hay clase en curso, entra directo a ese curso. (2) Guardado automático
  mientras se escribe ("Guardando… / Guardado ✓"), sin botón Guardar. (3) Sin señal, lo escrito queda en el celular y
  se sube al volver la señal.
- **Implementación (2026-10-12):** `MEMORIA/index.html` rehecho: las fechas y los cursos salen del **horario** (copia en
  el celular, `profe_bitacora_horario`; ya no lun–jue fijo, regla F3.1); cursos del día = botones (el de la clase en
  curso dice "● en clase" y se abre solo al entrar); guardado automático 1,2 s después de escribir, al cambiar de
  curso/fecha y al salir; cola en el celular (`profe_bitacora_cola`) + copia de lo último visto (`profe_bitacora_copias`);
  lo que está en la cola manda sobre lo que trae internet. Misma tabla `memorias` (texto) que el Planificador y Cursos.
- **Prueba (servidor local, tamaño celular):** fechas = días con horario (hoy primero); hoy muestra Orientación, Tercero
  (● en clase: había una clase real en curso), Cuarto, Cuerdas, y entró sola a Tercero; escribir → "Sin guardar…" →
  "Guardado ✓" y quedó en la base; sin señal (simulada) en Cuarto → "⏳ sin señal · guardado en el celular" y al volver
  la señal se subió solo. Las dos bitácoras de prueba (Tercero y Cuarto de hoy, que estaban vacías) se borraron.
- **BUG causado por BD y corregido (2026-10-12, reportado por el PO):** la función nueva `ctxCorto` de
  `supabase/contextos.js` (71b484c) tenía el mismo nombre que una constante propia de la Biblioteca
  (`REPERTORIO/index.html`), y el choque detenía toda la Biblioteca/Entrenador (p. ej. "Sesión" desde el Plan se
  quedaba a medio camino). Renombrada a **`ctxMinimo`**. Verificado: `?practicar=<sesión de Tercero>` abre la sesión
  con sus canciones. **Lección:** antes de agregar un nombre global a una pieza compartida, buscarlo en todo el repo.

### BG. Biblioteca — ordenar los recursos de una canción; desplegable del Entrenador ordenado
*Origen: PO (2026-10-12), con "Figuras rítmicas en 6/8" (10 ritmos en desorden en el Entrenador).*
- **Pedido del PO:** ordenar los recursos arrastrándolos en la ficha de la Biblioteca y que el Entrenador los muestre en
  ese orden; el botón del desplegable del Entrenador debe ser fijo, con el título del recurso aparte, y el menú sin
  ítems de dos líneas.
- **Implementación (2026-10-12):** sin cambios en Supabase (la columna `repertorio_assets.orden` ya existía, todo en
  0). `ordenAssets()` (REPERTORIO): `orden` > 0 manda; los sin ordenar van después por tipo/instrumento/dificultad.
  Ficha: cada recurso (no tablaturas, que siguen agrupadas) se arrastra (⋮⋮); al soltar se guarda `orden` 1..n.
  Entrenador: botón fijo "📑 Recursos ▾", el recurso abierto al lado (una línea, con "…" si no cabe), menú con su
  propio ancho (hasta 560 px), cada recurso en una línea.
- **Prueba:** "Figuras rítmicas en 6/8" ordenada arrastrando según la numeración del PO (Negra con punto → … →
  Combinado 3), guardado en la base; el Entrenador la muestra en ese orden, todos los ítems de una línea.
- **Ampliación (2026-10-12, pedido del PO con "Iniciación del Taller de Cuerdas"):** las **tablaturas** también se
  ordenan arrastrando en la ficha (⋮⋮, dentro de su instrumento; se guardan con `orden` desde 1001 para quedar después
  de los demás recursos). El **Lector** las muestra en ese orden en sus cuatro listas (catálogo, panel de repertorio,
  asignación y alumno): `cmpTabOrden` = instrumento → orden manual → dificultad, y sus consultas traen `orden`. Se
  subió solo ese cambio del Lector (los cambios del Loop siguen aparte). Prueba: mover "La vaca Lola" al primer lugar →
  guardado y el panel del Lector la muestra primera; después se dejó esa canción como estaba (sin orden manual).

### BH. Biblioteca — barra en una sola línea
*Origen: PO (2026-10-13): rehacer la barra de la Biblioteca en una sola línea, sin el título "Biblioteca", con la
búsqueda más corta y los cursos con su nombre corto.*
- **Implementación:** en la vista Biblioteca la cabecera oscura se oculta y la barra de filtros lleva todo en una
  línea: búsqueda (más corta) · Todo / Canciones / Materiales · Todos + cursos con su **ícono** (nombre mínimo; nombre
  completo al pasar el mouse) · Practicar · estilos · orden · cuenta · Lecciones · + Canción. `ubicarControles()` mueve
  búsqueda, cuenta, Lecciones y + Canción a la barra en la Biblioteca y de vuelta a la cabecera en Entrenador y
  Lecciones (donde todo sigue como antes). Si la ventana es angosta, la barra se desplaza de lado (no se parte).
- **Prueba (1900 px):** una línea de 48 px sin desbordar; ir a Entrenador y a Lecciones y volver deja cada control en
  su lugar; sin errores.
- **Ajuste del PO (2026-10-13):** la cuenta de canciones va como texto del campo de búsqueda ("Buscar en 119
  canciones…"; se corrigió "canciónes" también en la lista de una sesión). Se quitó el botón **Lecciones**:
  **CONGELADO — futura evaluación: dar de baja o seguir desarrollando** (la función queda intacta; anotado en
  CLAUDE.md §5).
- **Ajuste del PO (2026-10-13):** Todo / Canciones / Materiales es **un solo botón** que va pasando con cada clic (azul
  cuando filtra); sin separador y selectores más angostos. Medido: con "Practicar" visible cabe en una línea a 1900 px
  (sobran ~500 px) y a 1400 px (justo).
- **Ajuste del PO (2026-10-13) — REGLA: ninguna interacción en una barra puede hacer bailar sus elementos.** Botón de
  categoría con ancho fijo; "Practicar" con su espacio siempre reservado (entre ⭐ y estilos; se oculta sin
  desaparecer); selectores, cursos y + Canción sin encoger. Medido: posición y ancho de todos los controles idénticos
  tras cambiar categoría (3 veces), elegir curso (aparece Practicar), Personal, Todos y un estilo.

### BI. Libros — sección central con el Libro de clases de cada instancia
*Origen: PO (2026-10-13): nueva sección central "Libros" para entrar al Libro de clases de cualquier instancia; pestaña
permanente del Workspace.*
- **DECISIÓN del PO (2026-10-13):** se ve **como Cursos** (columna con las instancias a la izquierda; el Libro de la
  elegida a la derecha, en la misma pestaña; recuerda la última). Instancias: **todas menos General** (1°–8°, talleres,
  Recreo, Orientación, Enlaces). Clase sobre la que se abre: **la de hoy; si no hay, la última que ocurrió**. El botón
  📒 Libro del Plan **lleva a la pestaña Libros** con ese curso y la clase del Plan (no abre más pestañas de Libro).
  Pestaña fija: Dashboard · Biblioteca · Cursos · **Libros**.
- **Implementación (2026-10-13):** `LIBROS/index.html` (estilo Cursos) carga las instancias (sin General) y el año
  activo (`libro_anios`); al elegir, busca la clase (hoy o la última; si nunca hubo, la próxima) y muestra
  `LIBRO/index.html?sesion=&ctx=&anio=` en un marco; recuerda la última instancia. Reenvía entre el Libro y el Workspace
  los mensajes de título de ventana (imprimir). Workspace: pestaña fija `libros`; `ws-abrir` con `ir` a una pestaña ya
  abierta le manda `ws-ir` sin recargarla. Planificador: el 📒 abre Libros con `ir: { ctx, sesion }`.
- **Prueba (servidor local):** 4 pestañas fijas (Dashboard · Biblioteca · Cursos · Libros); 14 instancias; Tercero →
  su Libro sobre la clase del lun 12/10; el 📒 del Plan (simulado desde una pestaña) llevó a Libros con Cuarto y su
  clase, sin abrir pestañas nuevas; Orientación abre con los alumnos de Octavo.
- **Ajuste del PO (2026-10-13):** en el Libro de los cursos, **Asistencia** pasa a ser un botón grande del panel, el
  primero (antes de + Evaluación); los siete caben en una fila. En los talleres (sin panel) sigue arriba. En Libros se
  quitó el detalle "clase del …" bajo el curso: la lista es siempre igual.

### BJ. Workspace — accesos directos al correo y al OneDrive institucional
*Origen: pedido del PO (2026-10-13): dos accesos directos en la barra del Workspace, a la derecha del todo, al correo
institucional y al drive institucional (cuenta Microsoft 365 / Outlook del SLEP).*
- **Decisión del PO:** dos botones al extremo derecho de la barra: ✉️ Correo (Outlook) y 📁 Drive (OneDrive), que abren
  una pestaña nueva del navegador. Los avisos de versión nueva y de clase en curso quedan a su izquierda (barra estable,
  regla 8b: los accesos nunca se mueven).
- **Implementación (2026-10-13):** `PC/workspace.html`: grupo `#ws-derecha` (margen automático) con el aviso de
  versión, el de clase en curso y los dos enlaces (`outlook.office.com/mail/`, `sleplosparquesgobcl-my.sharepoint.com/favorites`; ajustado por el PO). La
  dirección de correo **no** va en el enlace (el repo y la página son públicos): abren la cuenta Microsoft con sesión
  iniciada en el navegador.

### BK. Citas a apoderados (pendientes, paso 3)
*Origen: anotación del PO en la tarjeta Notion "Pendientes: Dashboard ↔ sesiones de clase" (paso 3): una lista especial
de recordatorios para apoderados — llamar para gestionar la reunión, anotar cuándo quedé de atenderlo y, al final,
acuerdos y acciones —, que se pueda crear desde el Dashboard, el Plan y Cursos.*
- **Auditoría (2026-10-13):** hoy no existe ningún dato de apoderados (ni nombre ni teléfono). Los estudiantes están en
  `libro_estudiantes`; su curso en `libro_matriculas` (año activo) o `libro_pertenencias_taller`; las jefaturas toman
  la población de su curso por `libro_contexto_poblacion`. Hace falta una tabla nueva.
- **DECISIÓN del PO (2026-10-13):**
  1. Tres etapas: **Por citar** (motivo) → **Citado** (fecha y hora; ese día aparece en ☀ Hoy) → **Atendido**
     (acuerdos). Si el apoderado no llega, vuelve a Por citar.
  2. La cita va ligada a un **estudiante elegido de la lista del curso** (permite ver su historial de citas).
  3. **No** se guarda el teléfono ni datos del apoderado.
  4. De los acuerdos **se pueden** generar pendientes del curso (botón), **no automático**.
  5. Se ven y se crean desde el Dashboard (todas), el Plan y Cursos (las del curso).
- **Supabase (`supabase/apoderado_citas.sql`, lo ejecuta el PO):** tabla `apoderado_citas` (contexto, estudiante,
  motivo, estado `por_citar|citado|atendido`, `cita_en`, acuerdos, `atendido_en`), RLS `acceso_total`, Realtime.
- **PO ejecutó `apoderado_citas.sql` (2026-10-13).**
- **Implementación (2026-10-13):** pieza compartida `comun/apoderados.js` (`Apoderados`) + `comun/apoderados.css`.
  Dashboard: pestaña **👪 Apoderados** (junto a ☀ Hoy / Todos, con la cuenta de citas abiertas) y cuadro "👪 Citas de
  hoy" arriba de la vista Hoy. Plan: sección **👪 APODERADOS** bajo Pendientes (citas del curso). Cursos: cuadro
  **👪 Apoderados** bajo Pendientes (no en General). Nueva cita: curso (íconos; cursos, talleres y jefaturas, estas con
  la lista de su curso) → buscar estudiante → motivo. Por citar: 📅 Citar (fecha y hora). Citado: cambiar fecha,
  "No vino" (vuelve a Por citar), "✓ Atendido"; si la fecha pasó sin atender, en rojo. Atendido: acuerdos y "Acción
  → Pendiente" (crea "Apoderado de <nombre>: <acción>" en la próxima clase del curso). Atendidas: plegadas, se ven 30
  días. Al instante entre pestañas y equipos.
- **Prueba (servidor local, datos de prueba borrados al final):** cita creada en Tercero desde el Dashboard → Citar
  hoy 11:00 (aparece en "Citas de hoy") → Atendido → acuerdos guardados → acción convertida en pendiente para la clase
  del 19/10; la cita se ve en Cursos (Tercero) y en el Plan de Tercero del 19/10 con su pendiente. Corregido: la lista
  no se repintaba si se agregaba con el cursor aún en el motivo.
- **Ajuste del PO (2026-10-13): citar o llamar.** En Por citar, dos acciones: **📅 Citar** (en persona) y **📞 Llamar**;
  ambas con fecha y hora, mismo camino. En llamadas, "No vino" se llama "No contestó". Columna `modalidad`
  (`cita|llamada`, `supabase/apoderado_citas_modalidad.sql`, lo ejecuta el PO).
  PO ejecutó el SQL (2026-10-13). Prueba en Cursos (Tercero, cita de prueba borrada): 📞 Llamar → "📞 mié 14/10 ·
  15:00" con "No contestó" → vuelve a Por citar → 📅 Citar → "No vino". La sección "Citados" pasa a "Agendados" y el
  cuadro del Dashboard a "Llamadas y citas de hoy".

### BL. Pizarra — la fecha arriba, para copiarla en el cuaderno
*Origen: pedido del PO (2026-10-13): los cursos pequeños tienen la costumbre de anotar la fecha en el cuaderno; mostrarla
en la Pizarra, en letra ligada y/o imprenta, activable desde el Planificador con la clase en curso.*
- **DECISIÓN del PO (2026-10-13):**
  1. Formatos: **Lunes 13/10/26** o **Lunes 13 - 10 - 26**.
  2. Letra: **ligada** (Playwrite CL, modelo de letra escolar chileno), **imprenta** (Andika, a y g de niño) o
     **ambas**, una bajo la otra (ligada arriba).
  3. En el extremo superior de la Pizarra, a la **izquierda o a la derecha**. **Le hace espacio** a la diapositiva
     (franja propia, nunca tapa texto).
  4. Se maneja desde el Planificador con la clase en curso y **se recuerda por curso** (la próxima clase del curso
     parte igual).
- **Implementación (2026-10-13):** fuentes guardadas en la app (`comun/fuentes/`, sin internet). Pieza compartida
  `comun/fecha-pizarra.js` (`FechaPizarra`): opciones por curso en el equipo (`localStorage`, como las recurrentes:
  Planificador y Pizarra van en el mismo computador). Planificador: botón 📅 en la barra (con la clase en curso) con
  mostrar/ocultar, formato, letra y lado. Pizarra: franja arriba con la fecha de la clase; la diapositiva se reajusta.
- **Prueba (servidor local):** Pizarra de Primero (mié 14/10): ambas letras a la izquierda ("Miércoles 14/10/26" ligada
  y bajo ella imprenta) y ligada a la derecha con guiones ("Miércoles 14 - 10 - 26"); la diapositiva se achica y no
  queda tapada. Menú 📅 del Planificador: mostrar/ocultar, formato con el ejemplo de la fecha de la clase, letra
  (muestra cada fuente), lado; elegir una opción la muestra y se recuerda para el curso. Letra agrandada para leerse
  desde el fondo de la sala (ligada 8,5 % del alto; con ambas, 7 % y 6,5 %).
- **Ajuste del PO (2026-10-13):** (1) las dos letras con **las mismas dimensiones, justo entremedio** (a igual tamaño
  la ligada salía bastante más grande): se mide el texto en ambas fuentes y cada una se escala al ancho promedio (con
  una sola letra, el mismo tamaño que tendría junto a la otra). (2) La fecha pasa a ser una **recurrente**: sin botón
  📅 propio; "📅 Fecha" va en el menú 🔔 (con Quitar), con formato, letra y lado debajo; el 🔔 queda encendido si la
  fecha está a la vista. Prueba: ambas a la derecha, 555 px de ancho cada línea (ligada 6,2 % y imprenta 7,5 % del alto).
- **Ajuste del PO (2026-10-13): menú limpio.** El menú 🔔 solo lista las recurrentes (🤫 Silencio y atención, 📅 Fecha
  — esta dice "Visible" cuando se ve —). "📅 Fecha ‹" abre **su propio menú** al lado, con un **interruptor
  Visible / Oculta** y debajo formato, letra y lado; cambiar opciones ya no la muestra sola (solo el interruptor).

### BM. Celular — la Bitácora pasa a ser Cursos (estilo Notion, versión celular)
*Origen: pedido del PO (2026-10-13): que la Bitácora del celular sea en realidad la página Cursos, con su estilo
Notion, en versión para el celular.*
- **Auditoría (2026-10-13):** la Bitácora del celular (`MEMORIA/index.html`, BF) es texto plano: día → curso → clase,
  guardado automático y funciona sin señal (cola + copia en el celular). Cursos (`CURSOS/index.html`, BA) usa el editor
  por bloques (`comun/editor-bloques.js`), que hoy no tiene soporte táctil (arrastrar y ⋮⋮ solo con mouse) y no
  funciona sin señal.
- **DECISIÓN del PO (2026-10-13):**
  1. Navegación **curso → su página**: íconos de cursos arriba; la página del curso muestra su histórico (clases +
     notas, la más reciente arriba). En clase, entra directo al curso en curso, en la clase de hoy.
  2. Editor: **escribir + formato por toque** (títulos, listas, casillas, colores) con barra de formato sobre el
     teclado; mover/convertir bloques con **toque largo → menú**; sin arrastrar.
  3. Extras: **＋ Nota** (notas del curso con fecha). Sin cuadros de pendientes ni apoderados en el celular.
  4. **Reemplaza** a la Bitácora actual (✍🏼 abre la nueva); la vieja se retira cuando el PO la valide en uso. Se
     mantiene el funcionamiento **sin señal**.
- **Implementación (2026-10-13):** `MOVIL/cursos.html` (página nueva del celular, estilo Notion claro): cursos como
  chips arriba (● verde = en clase); la página del curso con su histórico (clases hasta hoy + notas, lo más nuevo
  arriba; si el curso tiene clase hoy o está en clase, aparece su clase de hoy aunque aún no exista) y ＋ Nota (título,
  fecha, ⋯ Eliminar). En clase entra directo al curso en curso. **Sin señal:** todo cambio pasa por una cola en el
  celular (`profe_cel_cursos_cola`; notas nuevas con su id creado en el celular) y se sube al volver la señal; cada
  curso abierto queda copiado (`profe_cel_cursos_copia`); lo pendiente de la Bitácora anterior (`profe_bitacora_cola`)
  también se sube. `comun/editor-bloques.js` gana la opción **`tactil`**: sin ＋/⋮⋮, barra de formato sobre el teclado
  (Aa tipo · • · ☑ · B I U · 3 colores · ⋯ menú del bloque con Subir/Bajar), toque largo = menú del bloque, Enter y
  Borrar del teclado del celular (llegan como "beforeinput"), "/" abre los tipos. El PC no cambia. Los botones ✍🏼
  BITÁCORA del celular abren la página nueva; `sw-movil.js` (v4) la suma junto al editor. `MEMORIA/` queda sin
  enlaces hasta que el PO valide (después se retira).
- **Prueba (servidor local, tamaño celular; nota de prueba borrada):** Tercero con 23 entradas; ＋ Nota con título y
  texto → "Guardado ✓" en la base; sin señal simulada → "⏳ sin señal · guardado en el celular" (cola) y al volver la
  señal se subió; barra táctil sobre el teclado (cabe en 375 px), "•" convierte en viñetas, Enter del teclado del
  celular crea el siguiente ítem, ⋯ muestra Subir/Bajar/Duplicar/Eliminar; eliminar la nota la borra de la base. En el
  PC el editor sigue igual (＋/⋮⋮ visibles, Enter parte el bloque). Falta probar en el celular real (teclado, toque largo).
- **Ajuste del PO (2026-10-13): menú lateral.** En vez de la fila de cursos, un **menú lateral** estilo Notion (como la
  columna de cursos del Workspace) con todos los contextos **sin tener que desplazarse**, que se abre/cierra con ☰
  arriba; arriba del menú, **🏠 Inicio** (vuelve a la página principal del celular). Tocar un curso cierra el menú y
  abre su página; el encabezado muestra el curso abierto.
  Prueba: ☰ abre el menú con 🏠 Inicio, General y los 14 cursos/talleres/jefaturas; caben sin desplazarse en 375×812 y
  en 360×640 (cada fila ajusta su alto a la pantalla, entre 30 y 44 px); tocar Quinto cierra el menú y abre su página
  ("5️⃣ Quinto" en el encabezado). Sin curso elegido, el menú se abre solo.

### BN. Planificador — las notas de Cursos junto a la clase anterior
*Origen: pedido del PO (2026-10-14): las notas que se escriben en Cursos también deben verse en el Planificador, donde
se muestran las clases anteriores.*
- **Auditoría (2026-10-14):** el panel izquierdo del Plan (`pintarRegistro`, `PORTAL/index.html`) muestra de la clase
  anterior (y de las anteriores con ← →) su bitácora (`memorias`), datos de la clase, Revisión, Repertorio, Plan y
  Materiales. Las notas de Cursos viven en `bitacora_paginas` (`contexto_id`, `fecha`, `titulo`, `contenido`) y hoy
  solo se ven en Cursos. Sin cambios en Supabase (la tabla ya está en tiempo real, BE).
- **DECISIÓN del PO (2026-10-14):**
  1. Se ven las notas **del tramo**: fecha desde esa clase (incluida) hasta la clase siguiente (excluida); en la clase
     anterior inmediata, hasta la clase que se planifica (incluida).
  2. Solo las del curso (**no** las de General).
  3. **Solo lectura**; un clic abre la nota en Cursos.
  4. **Bajo la bitácora** de esa clase, cada una con su fecha y su título.
- **Implementación (2026-10-14):** `PORTAL/index.html`: `notasDelTramo` + sección "📝 NOTAS DEL CURSO (n)" bajo la
  bitácora de la clase anterior (solo si hay notas; título, fecha corta y texto con `EditorBloques.html`); clic →
  `abrirNotaCursos` abre la pestaña fija Cursos con `ir: { ctx, nota }` (suelto: pestaña de navegador); al instante
  con `TiempoReal` sobre `bitacora_paginas`. `CURSOS/index.html`: `irA(ctx, nota)` atiende `ws-ir` y `?ctx=&nota=`
  (abre el curso y salta a la nota). Sin cambios en Supabase.
- **Prueba (servidor local):** Plan de Quinto del mar 20/10: la clase anterior (13/10) muestra "R' Equipo de Aula ·
  mar 13 oct" bajo su bitácora; con ← (clase del 06/10) no aparece. `CURSOS/?ctx=QUINTO&nota=…` abre Quinto con la
  nota marcada y a la vista. Falta probar el clic dentro del Workspace (mismo mecanismo que Libros, BI).

### BO. Planificador — columna izquierda con pestañas: Plan de la clase (cards), Curso, Pendientes, Apoderados
*Origen: pedido del PO (2026-10-14): en la columna izquierda del Plan, donde hoy está "Clase anterior", un menú de
pestañas; cada una muestra su información en el mismo espacio.*
- **Auditoría (2026-10-15):** la columna izquierda muestra, bajo la barra ← Clase anterior →, el registro de la clase
  anterior (`pintarRegistro`: bitácora, notas BN, datos de la clase, Revisión/Repertorio/Plan/Materiales antiguos), y
  debajo Pendientes y Apoderados de la clase (`cargarPendientesSesion`); Materiales anclado al fondo. El plan antiguo
  (`plan_sesion_items`, una fila por ítem) ya no se edita desde la vista única.
- **DECISIÓN del PO (2026-10-15):**
  1. Pestañas: **📋 Plan** (abre primero) · **🎓 Curso** · **Pendientes** · **👪 Apoderados**. Materiales sigue abajo.
  2. **Plan de la clase** = algo nuevo: el plan de ESTA clase, estilo Notion en **cards**; cada card con título y
     texto (párrafos, viñetas, numerado). Tabla nueva (aprobada). Pasos siguientes: (2) cada card con sus
     diapositivas de la presentación al lado (diseño a conversar), (3) multimedia en las cards.
  3. **Curso** = la página del curso como en Cursos (clases y notas), **solo lectura con botón para editar**; parte
     mostrando la clase anterior. Las flechas ← → desaparecen (se recorre con la rueda).
  4. "Datos de la clase" y Revisión/Repertorio/Plan antiguos **fuera** (no se borran datos); el PO irá sumando lo que
     necesite.
- **Implementación paso 1 (2026-10-15):** `PORTAL/index.html`: barra de pestañas `#plan-tabs` (ancho de "Apoderados"
  fijo: 👪 + n° de citas, nombre en el `title`, regla 8b) y 4 paneles en la columna izquierda. **Plan:** tabla nueva
  `plan_cards` (`supabase/plan_cards.sql`, ejecutado por el PO; `sesion_id`, `orden`, `titulo`, `contenido`; en
  Realtime): cards con título + `EditorBloques`, ＋ Card, ⋯ Subir / Bajar / Eliminar, guardado automático, al instante
  entre equipos sin pisar lo que se escribe. **Curso:** clases anteriores a esta (bitácora de `memorias`) + notas hasta
  su fecha (`bitacora_paginas`), lo más nuevo arriba, como en Cursos; ✏️ Editar convierte la entrada en editor ahí
  mismo y ✓ Listo guarda. **Pendientes / Apoderados:** las mismas listas de antes. Retirados del Plan: registro de la
  clase anterior (`pintarRegistro`, historial ← →, notas BN —ahora en la pestaña Curso—, Datos de la clase y
  Revisión/Repertorio/Plan antiguos). El editor del plan antiguo (`plan_sesion_items`) ya estaba sin uso; sigue en el
  código, a retirar en una limpieza aparte.
- **Prueba (servidor local, 1366×768, Quinto 20/10):** abre en 📋 Plan; ＋ Card ×2, título y viñetas guardados en la base;
  texto escrito a mano guardado ("Guardado ✓"); ↑ Subir cambia el orden en pantalla y en la base; Eliminar borra (cards
  de prueba borradas). Card creada desde "otro equipo" aparece sola y desaparece al borrarla allá. 🎓 Curso: nota del
  13/10 arriba, luego la clase del 13/10 y las anteriores; ✏️ abre el editor y ✓ Listo vuelve a lectura. Pendientes y
  Apoderados se ven en sus pestañas.
- **Ajuste del PO (2026-10-15):** la pestaña "🎓 Curso" del Plan se llama **🕘 Historial** (cabe sin cortarse a 1366 px).

### BP. Plan — las cards se llaman "Actividades" y cada una puede tener un objetivo ("O:")
*Origen: pedido del PO (2026-10-15).*
- **DECISIÓN del PO (2026-10-15):** (1) las cards del Plan se llaman **Actividades** en todo lo visible; (2) cada
  actividad puede tener un **objetivo**: un párrafo que empieza con **"O:"** se reconoce como el objetivo y se destaca.
- **Implementación (2026-10-15):** `comun/editor-bloques.js` gana la opción **`objetivo`** (en `crear` y en `html`):
  un párrafo cuyo texto empieza con "O:" lleva la clase `eb-objetivo`, también mientras se escribe; estilo en
  `comun/editor-bloques.css` (fondo verde claro, borde izquierdo verde, letra seminegrita). Sin la opción, el editor
  sigue igual (Cursos, Bitácora). El texto se guarda tal cual ("O: …"), sin cambios en la base. Planificador: "＋
  Actividad", "Título de la actividad", "Eliminar actividad", ayuda inicial que explica el "O:".
- **Prueba (servidor local, 1366×768):** actividad "Calentamiento" escrita con el teclado: "O: Reconocer el pulso con el
  cuerpo" queda destacado y la viñeta siguiente no; al recargar se mantiene; en una segunda actividad el destaque
  aparece al ir escribiendo "O:". Guardado en la base como texto. Actividades de prueba borradas.

### BQ. Editor por bloques — listas juntas (viñetas, numerados y casillas)
*Origen: pedido del PO (2026-10-15): las viñetas y los ítems numerados se veían separados por un espacio grande, como
párrafos sueltos.*
- **DECISIÓN del PO (2026-10-15):** en todo el sistema, viñetas seguidas, numerados seguidos y **casillas** seguidas van
  con el interlineado normal de una lista; la separación de siempre queda solo entre la lista y lo que viene antes o
  después (y entre listas de distinto tipo).
- **Implementación (2026-10-15):** solo `comun/editor-bloques.css` (aplica a Cursos PC y celular, Bitácora del
  Planificador, Actividades del Plan e Historial): en listas, sin margen entre bloques, relleno de 1 px y alto mínimo
  de una línea; 5 px de separación al entrar o salir de un grupo de un mismo tipo; casilla centrada en la línea.
  Lectura igual de compacta. El celular toma la versión nueva solo (pide primero a internet).
- **Prueba (servidor local, 1366×768):** Actividad con texto, 3 viñetas, 3 numerados, 2 casillas y párrafo: cada ítem
  de lista mide 22 px y van pegados (antes 32 px por ítem en el editor); entre grupos, 5 px; párrafos sin cambio.
  Historial de Enlaces (lista de 10 nombres) y Cursos de Enlaces (26 px por ítem a 16 px de letra) se ven como lista
  continua. Actividad de prueba borrada.

### BR. Plan — arrastrar para ordenar actividades y los párrafos de cada actividad
*Origen: pedido del PO (2026-10-15).*
- **DECISIÓN del PO (2026-10-15):** las actividades se ordenan entre sí arrastrando, y los párrafos (bloques) dentro de
  cada actividad también.
- **Implementación (2026-10-15):** `PORTAL/index.html`: asa ⋮⋮ a la izquierda del título de cada actividad (aparece al
  pasar el mouse; `data-eb-no-marco` para que no active el recuadro de selección del editor) con arrastre propio
  (línea azul de destino) → `moverPlanCard(desde, antes)`, que también usan ⋯ Subir / Bajar, y guarda el orden. Los
  párrafos usan el ⋮⋮ que el editor ya tenía: en la actividad el texto se corre 14 px para que el ⋮⋮ quede dentro de
  la tarjeta y se oculta el ＋ (Enter ya crea el bloque siguiente).
- **Prueba (servidor local, 1366×768, arrastre real con el mouse):** "tercer párrafo" arrastrado sobre "primer párrafo"
  → orden nuevo en pantalla y en la base; actividad TRES arrastrada sobre UNO → TRES, UNO, DOS en pantalla y en la base;
  ⋯ Subir sigue funcionando; sin recuadro de selección pegado tras arrastrar. Actividades de prueba borradas.

### BS. Plan — cada actividad con sus diapositivas (deuda BO, paso 2)
*Origen: paso 2 de BO (PO, 2026-10-15): cada actividad del Plan con sus diapositivas de la presentación al lado.*
- **DECISIÓN del PO (2026-10-18):** (1) las diapositivas se agrupan **bajo cada actividad**: la columna Presentación
  se divide en **un cuadro por actividad** (con su título arriba), más un cuadro **Inicio** fijo arriba para el saludo
  y lo que no es de ninguna actividad; (2) al cambiar el orden de las actividades, **sus diapositivas se mueven con
  ellas**; (3) una actividad nueva parte **sin diapositivas**; (4) las presentaciones ya escritas quedan completas en
  **Inicio**; (5) en clase, se **destaca la actividad en curso** según la diapositiva de la Pizarra; (6) tocar una
  actividad **salta a su primera diapositiva**: la Pizarra con la clase en curso, la vista previa sin clase.
- **Auditoría (2026-10-18):** la presentación es un solo texto (`presentaciones.contenido`, diapositivas separadas por
  `---`) que usan el editor (`#pres-area`), la vista previa (posiciones de texto, arrastrar, duplicar, borrar,
  deshacer), Insertar, el tiempo real y la Pizarra (`parsearSlides`, índice de diapositiva compartido con
  `Proyeccion` y `profe_pizarra_slide`).
- **Diseño técnico (sin cambios en Supabase):** el texto completo sigue siendo la única verdad. Cada actividad con
  diapositivas se marca dentro del texto con una diapositiva-marca `@actividad:<id de plan_cards>` antes de las suyas;
  lo anterior a la primera marca es Inicio. Planificador y Pizarra **no cuentan ni muestran** las marcas (mismo
  índice de diapositiva en ambos). Los cuadros editan cada tramo y rearman el texto en el orden de las actividades.
- **Implementación (2026-10-18):** `PORTAL/index.html`: `#pres-area` queda oculto como texto completo; la columna
  Presentación muestra `#pres-secc` con un cuadro por tramo (Inicio, cada actividad en el orden del Plan y, si
  quedara una marca sin actividad, "Diapositivas sin actividad", para no perder nada); cada cuadro crece con su texto y
  su encabezado (título + n° de diapositivas) salta a sus diapositivas. Escribir en un cuadro rearma el texto
  (`presTextoDe`) y sigue el camino de siempre (guardado, vista previa, Pizarra al día, tiempo real). Vista previa:
  rótulo por actividad y cada diapositiva sabe de cuál es; clic en una diapositiva selecciona su texto en su cuadro;
  arrastrar, duplicar, borrar y deshacer conservan las marcas. Insertar (imagen, metalófono, YouTube) escribe en el
  último cuadro usado. Actividades: botón ▶ (solo si tiene diapositivas, espacio reservado) → `irActividad`; mover
  una actividad rearma y guarda la presentación; eliminarla avisa y borra también sus diapositivas. En clase, la
  diapositiva de la Pizarra destaca su actividad (card, cuadro y rótulo, en ámbar). `PIZARRA/index.html`:
  `parsearSlides` ignora las marcas. Sin cambios en Supabase.
- **Prueba (servidor local, 1366×768, Quinto 27/10):** dos actividades creadas y escritas con el teclado; sus
  diapositivas quedan en el texto guardado tras su marca, con rótulos Inicio / Calentamiento / Canto en la vista previa;
  ↓ Bajar Calentamiento → cuadros y texto guardado en el orden nuevo; al recargar, cada cuadro con lo suyo; ▶ de
  Calentamiento marca "# Pulso" en la vista previa; clic en "Coro" de la vista previa selecciona su texto en el cuadro
  Canto; con la Pizarra simulada en "# Pulso", Calentamiento se destaca en card, cuadro y rótulo; eliminar Canto pide
  "¿… y sus 2 diapositivas?" y las saca del texto; la Pizarra abre con 3 diapositivas (sin marcas) en el mismo orden.
  Datos de prueba borrados (presentación de Quinto 27/10 vuelta a la diapositiva inicial). Falta: prueba con la
  Pizarra real en el proyector.
- **Ajuste del PO (2026-10-18):** no toda actividad tiene diapositivas. En la Presentación, una actividad sin
  diapositivas es una **línea delgada** (borde punteado) con su título y "＋ Diapositivas"; al tocarla se abre su cuadro
  para escribir y, si se deja sin escribir, vuelve a ser línea. Su ▶ en el Plan sigue oculto. Prueba (local,
  1366×768): dos actividades nuevas = dos líneas; abrir Canto y escribir "# Cantamos" → cuadro con 1 diapositiva y ▶;
  abrir Conversación y salir sin escribir → vuelve a línea. Datos de prueba borrados.

### BT. Plan — actividades vinculadas a canciones del repertorio del curso
*Origen: pedido del PO (2026-10-18): algunas actividades deben quedar vinculadas a canciones del repertorio del curso.*
- **DECISIÓN del PO (2026-10-18):** (1) una actividad puede tener **varias** canciones, en orden; (2) se eligen
  primero del **repertorio del curso** (su sesión del Entrenador, deuda AU), con buscador en **toda la Biblioteca**:
  una canción que el curso no tiene **se suma a su repertorio**; (3) tocar una canción **abre el Entrenador del curso
  en esa canción** (en clase se proyecta desde ahí con 📽️ Pizarra, como hoy); (4) se ven como fichas en la actividad
  del Plan. Columna nueva aprobada.
- **Auditoría (2026-10-18):** el repertorio del curso = `repertorio_sesiones_entrenamiento.canciones` con
  `contexto_id` (el Planificador ya conoce su id, `entrenamientoDefaultId`; botón de repertorio del curso abre
  `REPERTORIO/?practicar=<id>` en la pestaña `sesion:<contexto>`). `practicarSesion` siempre parte en la primera
  canción; el Workspace ya sabe pedir a una pestaña abierta que vaya a un lugar (`ws-abrir` con `ir` → `ws-ir`).
  La Biblioteca suma una canción a un curso con `cursoAsignar` (lee la lista al día; crea la sesión si falta).
- **Supabase:** `plan_cards.canciones` (jsonb, `supabase/plan_cards_canciones.sql`) — la corre el PO.
- **Implementación (2026-10-18):** `PORTAL/index.html`: botón 🎵 en la cabecera de cada actividad → selector
  (repertorio del curso en su orden; al escribir, también el resto de la Biblioteca, máx. 30, "se suma al curso";
  Enter elige la primera); fichas 🎵 bajo el título (✕ quita de la actividad, no del curso); `sumarAlCurso` lee la
  lista al día y crea la sesión del curso si no existe (como `cursoAsignar` de la Biblioteca); guardado aparte del
  texto (`plan_cards.canciones`), con aviso si falta la columna. Tocar una ficha abre la pestaña del repertorio del
  curso (`sesion:<contexto>`) con `?practicar=<sesión>&cancion=<id>` o, si ya está abierta, le pide ir ahí (`ir`);
  si el curso ya no tiene la canción, la abre sola. `REPERTORIO/index.html`: `practicarSesion(id, cancionId)` parte en
  esa canción; `?practicar&cancion` en la dirección; atiende `ws-ir` { practicar, cancion } (lee la lista al día).
- **Prueba (servidor local, 1366×768, Quinto 27/10; PO corrió el SQL):** selector muestra las 3 canciones de Quinto;
  "amor" muestra "Mi Buen Amor" bajo Biblioteca; El Crack (del curso) y Mi Buen Amor (de la Biblioteca) quedan como
  fichas y en la base, y Mi Buen Amor se sumó a la sesión de Quinto (3 → 4); al recargar siguen; ✕ quita y guarda.
  Entrenador con `?practicar=<Quinto>&cancion=<El Crack>` abre en "El Crack · 2/3"; `ws-ir` a la 3ª canción salta a
  "Si Antes Te Hubiera Conocido · 3/3". Datos de prueba revertidos (repertorio de Quinto con sus 3 canciones,
  actividad borrada). Falta: probar el clic dentro del Workspace.
- **Ajuste del PO (2026-10-18):** el 🎵 sale de la cabecera de la actividad y pasa al menú ⋯ ("🎵 Vincular canción").
  Corregido: los rótulos de la vista previa decían "Diapositivas sin actividad" si la presentación se pintaba antes
  de que llegaran las actividades (ahora se ponen al día al pintar el Plan).

### BU. Plan — la letra de una canción de la actividad en la Vista previa y en la Pizarra
*Origen: pedido del PO (2026-10-18).*
- **DECISIÓN del PO (2026-10-18):** en la columna Presentación, el cuadro de una actividad con canciones tiene **un
  botón por canción**; al tocarlo, la columna Vista previa muestra un **Entrenador mínimo** (sin cancionero, con
  play/pausa y la barra de siempre) con una **✕** para volver a la vista previa, y **con la clase en curso** la
  Pizarra muestra solo la letra; **sin clase**, solo la Vista previa (la Pizarra no se toca).
- **Auditoría (2026-10-18):** ya existe el espejo del Entrenador en la Pizarra (botón "📽️ Pizarra", deuda del
  2026-10-06): el Entrenador emite su estado (`profe-espejo-entrenador`) y la Pizarra superpone
  `REPERTORIO/?espejo=1` (solo la letra, en silencio); al soltarlo vuelve a su diapositiva.
- **Implementación (2026-10-18):** `REPERTORIO/index.html`: modo **`?mini=1`** (solo el Entrenador; sin ←, ☰,
  cancionero, navegación de sesión ni Pedir); con `&pizarra=1` y la clase en curso enciende el espejo al abrir; ← /
  Esc avisan al Planificador (`ent-mini-cerrar`); al cerrarse la página (`pagehide`) el espejo se apaga solo (sirve
  también para la pestaña del Entrenador). `PORTAL/index.html`: botones 🎵 por canción en el encabezado del cuadro;
  `#prev-mini` (encabezado + ✕ + iframe) sobre la Vista previa; `abrirMini` usa la sesión del curso si la canción
  está en ella (`practicar` + `cancion`) y pide la Pizarra solo si la clase en curso es esta; ✕, cambiar de clase o
  ←/Esc lo cierran. Sin cambios en Supabase.
- **Deuda anotada por el PO (Notion, Pendiente):** en el Entrenador, esconder toda la letra e ir mostrando versos o
  estrofas con el mecanismo de marcado que ya existe.
- **Prueba (servidor local, Quinto 27/10):** ⋯ muestra "🎵 Vincular canción" y abre el selector; El Crack vinculada →
  botón "🎵 El Crack" en el cuadro de la actividad (línea delgada sin diapositivas); al tocarlo, la Vista previa
  muestra el Entrenador de El Crack (sesión del curso) sin ←, ☰ ni cancionero, con ⏪ ▶ ⏩ abajo; en una columna
  angosta (266 px) la barra baja de fila sin salirse; ✕ lo cierra (iframe en blanco) y ← / Esc del Entrenador
  también. Sin clase no se toca la Pizarra. Datos de prueba borrados. **Falta:** probar con la clase en curso que la
  letra aparece en la Pizarra y que al cerrar vuelve a su diapositiva (usa el espejo ya probado del Entrenador).
- **Ajuste del PO (2026-10-18):** el Entrenador mínimo ocupa **las columnas Presentación y Vista previa** (no solo la
  Vista previa), para tener espacio. `#prev-mini` pasa a ser hijo de `.s-split` y su borde izquierdo sigue al de la
  Presentación (también al arrastrar el ancho del Plan). En el Entrenador mínimo se ocultan el nombre y el artista
  del encabezado (ya están en la franja del Planificador). Prueba (local, 1366×768): ocupa de x=369 (inicio de la
  Presentación) a 1366, barra en una fila, ⏪ ▶ ⏩ abajo; ✕ cierra.
- **Ajuste del PO (2026-10-18):** fuera la franja morada sobre el Entrenador mínimo; la **✕ va en la barra del
  Entrenador, a la derecha de "Scroll"** (`#ent-btn-mini-x`, solo con `?mini=1`; llama a `cerrarEntrenador`, que avisa
  al Planificador). Vuelven el nombre y el artista a la izquierda de la barra (ya hay espacio). Prueba (local,
  1366×768): barra con El Crack · Los Miserables a la izquierda y ✕ tras Scroll; la ✕ cierra el Entrenador mínimo.
- **Ajuste del PO (2026-10-18):** en el cuadro de la actividad, los botones de las canciones van **en su propia fila,
  bajo el título** (el título ya no se corta por ellos). Prueba (local): actividad 'Repertorio: "El puma chileno y el
  león africano"' con 3 canciones → título entero en la primera fila y Aló, Aló · El Crack · Si Antes Te Hubiera
  Conocido debajo. Actividad de prueba borrada.
- **Ajuste del PO (2026-10-18):** una actividad **con canciones vinculadas** se ve como cuadro activo en la
  Presentación aunque no tenga diapositivas (no como línea delgada). "＋ Diapositivas" ya no se parte en dos líneas
  (ancho mínimo y sin corte). Prueba (local): actividad con 3 canciones → cuadro activo con título, canciones y
  espacio para escribir; actividad sin canciones ni diapositivas → línea con "＋ Diapositivas" en una línea.
  Actividades de prueba borradas.
- **Corrección del PO (2026-10-18):** lo pedido era solo que el **título** se vea activo, no que aparezca el cuadro de
  texto. Una actividad con canciones y sin diapositivas sigue siendo línea (sin cuadro de texto, se abre al tocar "＋
  Diapositivas"), pero con fondo blanco, borde continuo y título en negrita sin cursiva; "＋ Diapositivas" siempre en
  una línea. Prueba (local): así se ve con 3 canciones; sin canciones, línea punteada como antes. Datos de prueba
  borrados.
- **Ajuste del PO (2026-10-18):** con la clase en curso, la **actividad en curso** (la de la diapositiva que muestra la
  Pizarra) se pinta **amarilla** en la pestaña Plan y **sube al comienzo de la columna** (desplazándola, sin cambiar el
  orden); su identidad es solo el color. Sube solo cuando cambia la actividad en curso, y no si se está escribiendo en
  el Plan; mientras hay una, la columna deja espacio abajo para que también la última pueda quedar arriba. Prueba
  (local, Pizarra simulada): 4 actividades, diapositiva de la 4ª → amarilla y a 8 px del borde superior; diapositiva de
  Inicio → ninguna destacada y sin espacio extra. Datos de prueba borrados.
- **Ajuste del PO (2026-10-18):** con la clase en curso, abrir la letra de una canción de una actividad (Entrenador
  mínimo) la deja como **actividad en curso** (amarilla y arriba en el Plan), aunque la diapositiva de la Pizarra sea
  de otra; al cerrar el Entrenador mínimo, vuelve a mandar la diapositiva. Prueba (local, clase simulada): canción de
  la Actividad 3 → Actividad 3 amarilla; al cerrar, ninguna. Datos de prueba borrados.
- **Ajuste del PO (2026-10-18):** el Entrenador mínimo **nunca** muestra el cancionero en la Pizarra (su lista estaba
  oculta solo en la pantalla del profe; el espejo la seguía enviando). `espejoCancioneroDatos` no envía nada con
  `?mini=1`. Prueba (local): Entrenador mínimo de Quinto en El Crack, lista "abierta" por dentro → el estado enviado a
  la Pizarra va sin cancionero.
- **Ajustes del PO (2026-10-18):**
  1. **Desplazar la letra en la Pizarra** (deuda del Entrenador, vale para todo espejo): el Entrenador del profe
     reenviaba su posición cada 300 ms y deshacía lo hecho en la Pizarra. Ahora, mientras se usa la rueda / toque /
     teclado en la Pizarra (y 0,9 s después), la copia no obedece y cada 150 ms le avisa al Entrenador del profe dónde
     quedó (`scroll-pizarra`), que la sigue. Prueba (local, dos pestañas = profe + Pizarra): rueda y desplazamiento en
     la Pizarra → queda en su lugar (1500 px) y el profe pasa al mismo verso (n° 34).
  2. **Cerrar la letra de una actividad sin diapositivas** (en clase): la Pizarra queda **en blanco** (orden
     `blanco` de `Proyeccion`; no vuelve a la diapositiva anterior) y la actividad **sigue destacada** (la Pizarra
     publica `idx: -1, act`); ▶ va a la primera diapositiva de lo que viene después de esa actividad, ◀ a la anterior;
     el texto al día no la saca del blanco. Prueba (local): A1 (1 diapo), A2 (canción, sin diapos), A3 (2 diapos) →
     al cerrar la canción de A2 se ordena blanco con siguiente = 2 y A2 sigue amarilla; en la Pizarra queda en blanco,
     ▶ muestra "Tres", ◀ desde blanco muestra "Uno".
  3. **Al terminar la clase** se apaga la actividad en curso (solo hay actividad en curso con la clase de esa sesión
     en curso; el Planificador repinta al cambiar la clase). Prueba (local): sin clase, ninguna card ni cuadro
     destacado. Datos de prueba borrados.
- **Ajuste del PO (2026-10-18):** al terminar la clase se apaga también el **marco dorado** de la diapositiva en la
  Pizarra en la vista previa (el marco y la actividad en curso solo existen con la clase de esa sesión en curso).
  El PO informó que la Pizarra en blanco "no funciona": probado de nuevo de punta a punta con dos ventanas reales
  (Planificador + Pizarra, ✕ del Entrenador mínimo) → la Pizarra queda en blanco (siguiente = 2) y la actividad sigue
  destacada. Sospecha: la Pizarra abierta tenía la versión anterior (GitHub Pages guarda copias hasta 10 min); a
  confirmar por el PO cerrando y reabriendo la Pizarra.
- **Ajuste del PO (2026-10-18):** el PO confirmó que la Pizarra en blanco sí funciona (probaba con una actividad con
  diapositivas). Nuevo caso: al cerrar la letra de una actividad **con** diapositivas, la Pizarra volvía a la
  diapositiva donde estaba (de la actividad anterior); ahora va a **la última diapositiva que mostró de esa
  actividad** o, si no mostró ninguna, a **su primera**. El Planificador recuerda la última diapositiva mostrada de
  cada actividad (`ultDiapoAct`). Prueba (local, dos ventanas): A2 con "Dos a" (2) y "Dos b" (3); Pizarra en Dos b,
  abrir y cerrar la canción de A2 → vuelve a 3; Pizarra en "Uno" sin haber mostrado A2 → vuelve a 2, A2 destacada.
  Datos de prueba borrados.
- **Ajuste del PO (2026-10-18):** al cerrar la letra de una actividad **sin** diapositivas ya no se va a una
  diapositiva en blanco: **la letra se queda a la vista en la Pizarra** hasta que se elija otra diapositiva o
  canción (la actividad sigue destacada; ▶ / ◀ siguen igual que con el blanco). Al cerrar, el Entrenador mínimo se
  congela (`espejoCongelado`: no envía el estado "cerrado"); el Planificador le pide `espejoDejarEnPizarra()` (deja de
  emitir sin soltar la copia) y ordena `blanco` con `letra: true`; la Pizarra marca la copia como dejada y la suelta al
  dibujar una diapositiva o al recibir otra canción. Si no se estaba proyectando, queda el blanco. Con diapositivas,
  se suelta como antes. Prueba (local, dos ventanas): A2 (canción, sin diapos) proyectada y cerrada → la Pizarra sigue
  mostrando El Crack, A2 destacada; ▶ → "Tres" y la letra se va; A3 (con diapo) proyectada y cerrada → la letra se va
  y queda "Tres". Datos de prueba borrados.
- **Ajuste del PO (2026-10-18):** también con una actividad **con** diapositivas, al cerrar la letra la Pizarra
  **espera** (la letra queda a la vista) a que el profe elija qué mostrar; ▶ va a la diapositiva de esa actividad (la
  última que mostró o su primera), ◀ a la anterior. Prueba (local, dos ventanas): A2 con "Dos" → cerrar su canción
  proyectada deja la letra; ▶ muestra "Dos" y la letra se va. Datos de prueba borrados.

### BV. Entrenador — esconder toda la letra e ir mostrando versos o estrofas
*Origen: deuda anotada por el PO (2026-10-18; Notion, Pendiente), pedida el mismo día.*
- **DECISIÓN del PO:** poder esconder toda la letra de una canción e ir mostrando los versos o estrofas que se
  necesiten, con el mecanismo que ya existe.
- **Auditoría:** el botón "Letra" escondía toda la letra con una marca general que se imponía a todo (Alt+clic no
  podía mostrar un verso); Alt+clic (verso) y Alt+doble clic (estrofa) ya esconden/muestran versos uno a uno
  (`entrenadorLineasOcultas`, se guarda por canción y llega a la Pizarra).
- **Implementación (2026-10-18):** `REPERTORIO/index.html`: "Letra" esconde cada verso con texto (en vez de la marca
  general), así Alt+clic / Alt+doble clic los van mostrando; si hay versos escondidos, "Letra" muestra todo. El botón
  queda marcado mientras haya versos escondidos (`entPintarBtnLetra`). Ayuda del botón y atajos (⌨) al día.
- **Prueba (local, El Crack, 59 versos):** Letra → 59 escondidos y botón marcado; Alt+clic en un verso → se ve (58);
  Alt+doble clic en otro → se ve su estrofa (54); Letra → todo visible y botón sin marcar.
- **Ajuste del PO (2026-10-18):** en el Entrenador desde el Planificador (`?mini=1`), un verso escondido **se deja
  leer al pasar el mouse** (sin desenfoque, medio transparente) solo en la pantalla del profe; la Pizarra no cambia y
  Alt+clic lo muestra de verdad. Prueba (local): con toda la letra escondida, el verso bajo el mouse se lee.

### BW. Planificador en clase — vista para conducir la clase (diseño)
*Origen: pedido del PO (2026-10-18): idear cómo se ve todo el Planificador (Plan + Presentación + Vista previa) con
la clase en curso.*
- **DECISIÓN del PO (2026-10-18):**
  1. **Prioridades en clase:** conducir la clase, luego registrar bitácora, luego editar diapositivas.
  2. **Columna izquierda:** las actividades como **cards grandes** (títulos); al escoger una, **reemplaza la lista**
     y se muestra toda su información con **letra mucho más grande** (con "← Actividades" para volver). Escoger una
     la deja **en curso** (amarilla); **la Pizarra espera** hasta que se toque una diapositiva o canción.
  3. **Presentación + Vista previa** forman un solo espacio: las **diapositivas, canciones u otros recursos** de la
     actividad escogida, **un poco más grandes** que hoy; siempre a mano las **canciones de la actividad**.
  4. **Editar en clase:** ✏️ en cada diapositiva (edita su texto ahí) y ＋ para agregar una nueva a la actividad.
  5. **Bitácora por actividad:** en la actividad, un botón como el de ✍🏼 con la ayuda "Registrar bitácora de esta
     actividad", que no abre toda la bitácora. La bitácora de la clase es **un solo texto**: lo escrito en ✍🏼
     (lo general de la clase) más lo escrito para cada actividad, con su título; desde ✍🏼 se edita todo junto.
  6. **Por partes:** (1) vista de clase; (2) bitácora por actividad.
- **PROPUESTA (Claude, por defecto mientras el PO no diga otra cosa):** Inicio aparece como una card más, primera;
  las pestañas Historial / Pendientes / Apoderados siguen arriba; fuera de clase todo queda como hoy.
- **Implementación parte 1 (2026-10-18):** `PORTAL/index.html`. Con la clase de esta sesión en curso
  (`claseAqui()`), la pestaña 📋 Plan muestra `#pane-clase` en vez del editor: **lista** de cards grandes (Inicio si
  tiene diapositivas + cada actividad, con n° de diapositivas y canciones) o **detalle** de la escogida (título 1,6 rem,
  texto por bloques en lectura a 20 px, "← Actividades"). Sobre Presentación + Vista previa, `#clase-panel` (se ubica
  como el Entrenador mínimo, que queda encima): botones grandes de canciones (abren el Entrenador mínimo) y las
  diapositivas de la actividad en una grilla de ≥ 380 px, con el tema del curso y el marco dorado de la que está en la
  Pizarra; clic = esa diapositiva en la Pizarra; ✏️ = editar su texto ahí (Listo / Cancelar; reemplaza solo ese tramo
  del texto); ＋ Diapositiva = una nueva al final de la actividad. Escoger una actividad la deja en curso (`actManual`,
  manda mientras la Pizarra no cambie de diapositiva) sin mover la Pizarra; si la Pizarra pasa a una diapositiva de
  otra actividad, el detalle cambia a esa. Al terminar la clase vuelve el Plan de siempre. Sin cambios en Supabase.
- **Prueba (local, clase simulada, 3 actividades):** lista con Inicio (1 diapositiva), Acción y reacción (1),
  Repertorio (2 · 2 canciones), Juego: ASMR; escoger Repertorio → detalle en grande y amarillo (también su card del
  Plan), canciones El Crack y Aló, Aló, diapositivas de 476 px; ✏️ cambió "Verso y estrofa" y ＋ agregó "Nueva en clase"
  (ambas guardadas en la base); clic en una diapositiva ordena `ir` a la Pizarra (idx 3); Pizarra en una diapositiva de
  "Acción y reacción" → el detalle pasa a esa; terminar la clase → vuelve el Plan normal sin destacados. Datos de
  prueba borrados. Falta: parte 2 (bitácora por actividad) y prueba en clase real.
- **Implementación parte 2 (2026-10-18) — bitácora por actividad:** `PORTAL/index.html`. En el detalle de una
  actividad (vista de clase), botón ✍🏼 junto al título con la ayuda "Registrar bitácora de esta actividad": abre bajo
  la actividad un recuadro con un editor por bloques solo para su apartado (no abre toda la bitácora), con guardado
  automático y "Listo". La bitácora sigue siendo **un solo texto** (`memorias.contenido`): el apartado de cada
  actividad empieza con `## <título de la actividad>` y llega hasta el siguiente título (`#` o `##`); al guardar se
  lee el texto al día y se reemplaza o agrega solo ese apartado (si queda vacío, se quita). Si la ventana ✍🏼 está
  abierta, se pone al día. Mientras se escribe, la columna no se repinta; al cambiar de actividad, volver a la lista o
  terminar la clase se guarda y se cierra. Sin cambios en Supabase. Nota: si se cambia el título de la actividad
  después, su apartado viejo queda con el título anterior y se empieza uno nuevo.
- **Prueba (local, clase simulada, bitácora de Quinto 27/10 vacía al empezar):** nota escrita con el teclado en
  "Acción y reacción" → `## Acción y reacción` + nota; texto general agregado aparte; nota en "Juego: ASMR" → su
  apartado al final; volver a "Acción y reacción" carga solo su nota y agregar una viñeta la deja en su apartado:
  "Clase tranquila en general. / ## Acción y reacción / … / - Probar de nuevo el jueves / ## Juego: ASMR / Les encantó,
  repetir." Bitácora de prueba y actividades borradas.
- **Ajustes del PO (2026-10-18):** (1) el ✍🏼 de la actividad sale de la card y va en la línea de "← Actividades",
  pegado a la derecha; (2) los apartados de actividades en la bitácora van con **título 3** (`### <título>`; se
  siguen reconociendo los `##` escritos antes y se pasan a `###` al guardar); (3) diapositivas **3 o 4 por fila**, a
  elección con "Por fila 3 | 4" (se recuerda en el equipo); (4) más aire después del objetivo "O:" (10 px; 4 px entre
  dos objetivos seguidos) en todo el editor por bloques; (5) **un párrafo seguido de una lista es su título**: la
  lista va pegada a él, y **Mayús+Enter** en un párrafo empieza la línea siguiente como viñeta; (6) casillas del
  detalle de la actividad con espacio para el texto. `comun/editor-bloques.js` (Mayús+Enter) y `.css` (espacios).
  Prueba (local): escrito con el teclado "O: reforzar la letra" ↵ "CON LETRA RENDERIZADA:" Mayús+↵ "Pregunta uno" ↵
  "Pregunta dos" → objetivo, párrafo a 10 px, viñetas a 1 px y 0 px; texto guardado igual que siempre. En clase: ✍🏼
  en la barra de "← Actividades"; 3 por fila → 3 arriba y la 4ª abajo; 4 por fila → 4 arriba; nota guardada como
  "### Repertorio". Datos de prueba borrados.
- **Ajuste del PO (2026-10-18):** en la vista de clase, las canciones de la actividad dejan de ser chips y se ven
  **como diapositivas moradas** (repertorio) al comienzo de la grilla: 16:9, 🎵 grande, nombre y artista; tocarlas
  abre su letra (Entrenador mínimo) como antes. Prueba (local): 3 canciones como tarjetas moradas antes de "Verso y
  estrofa" y de ＋ Diapositiva. Datos de prueba borrados.
- **Corrección (2026-10-18):** el PO informó que la lista seguía separada de su título. La lista ya no tenía margen,
  pero el párrafo que la titula seguía con el alto y el relleno de un párrafo normal (30 px). Ahora un párrafo
  seguido de una lista mide como una línea de lista (sin margen abajo, relleno de 1 px; `:has`). Prueba (local, con
  el texto real de la actividad del PO): título → 1ª viñeta 28 px y entre viñetas 26 px (en lectura 23 / 21 px).
- **Corrección del PO (2026-10-18), editor por bloques en todo el sistema:** Mayús+Enter **no** crea una viñeta: es
  un **salto de línea dentro del mismo párrafo** (sin el espacio entre párrafos); Enter sigue creando un bloque nuevo
  con su espacio. Se deshizo la regla "párrafo seguido de lista = pegado" (vuelve el espaciado de siempre) y se
  mantiene el aire extra tras "O:". Formato: el salto se guarda dentro de la línea del bloque como `<br>` (el texto
  sigue siendo una línea por bloque; el celular lo lee igual); al convertir un bloque en pendiente, los saltos pasan a
  espacios. Además, **← al comienzo de un bloque va al final del anterior** y **→ al final va al comienzo del
  siguiente**. `comun/editor-bloques.js` y `.css`. Prueba (local, teclado real): "CON LETRA:" Mayús+↵ "Pregunta uno"
  Mayús+↵ "Pregunta dos" ↵ "Otro parrafo", Inicio, ← y "!" → guardado "CON LETRA:<br>Pregunta uno<br>Pregunta dos!\nOtro
  parrafo"; al recargar, un párrafo de 3 líneas y otro aparte.
- **Ajuste del PO (2026-10-18):** una línea hecha con Mayús+Enter que empieza con "- ", "1. " o "[] " **es una
  lista** (viñeta, numerada o casilla) **pegada al párrafo** que la titula. Al escribir la marca, el párrafo se parte
  ahí; Enter sigue la lista como siempre. Formato: el párrafo título termina en `<br>` en su línea
  (`CON LETRA:<br>` + `\n- …`), lo que pega la lista que sigue (clase `eb-pegar`); los textos ya escritos así se
  convierten al abrirlos. Prueba (local): la actividad real del PO ("CON LETRA DE LA CANCIÓN RENDERIZADA:<br>-  Pregunta…")
  se ve como título + 4 viñetas pegadas; "PASOS:" Mayús+↵ "1. Primero" ↵ "Segundo" → "PASOS:<br>\n1. Primero\n2.
  Segundo" (también con el texto entrando de una vez). Actividad de prueba borrada.
- **Ajuste del PO (2026-10-18):** la actividad en curso **ya no se colorea** en la columna del Plan (ni en la card del
  Plan ni en la vista de clase); sí se mantiene el **marco dorado** de la diapositiva que está en la Pizarra. La
  actividad en curso sigue funcionando por dentro (sube al comienzo, cambia el detalle en clase). Prueba (local, clase
  simulada): detalle y card en blanco; la diapositiva en la Pizarra con su marco dorado. Datos de prueba borrados.

### BX. Plan — melodías de metalófono y ritmos en las actividades
*Origen: pedido del PO (2026-10-19): además de canciones (letra + audio), poder vincular a una actividad melodías
de metalófono y ritmos.*
- **Auditoría:** los ritmos (`tipo='ritmo'`) y las melodías de metalófono (`tipo='metalofono'`) son recursos
  (`repertorio_assets`) de una canción de la Biblioteca (hoy 10 ritmos y 16 metalófonos, casi todos en borrador). El
  Entrenador ya los muestra y los lleva a la Pizarra (espejo del ritmo y del metalófono). Falta: elegirlos en la
  actividad y abrir el Entrenador directo en ese recurso.
- **DECISIÓN del PO (2026-10-19):** aprobado: selector con pestañas 🎵 Canción · 🎹 Metalófono · 🥁 Ritmo; cada
  recurso con su nombre de cortesía; primero los del curso, al escribir toda la Biblioteca (sin filtrar por estado);
  tocarlo abre el Entrenador mínimo en ese recurso (en clase, también en la Pizarra); su canción se suma al repertorio
  del curso, como con las canciones. Sin cambios en Supabase.
- **Implementación (2026-10-19):** `PORTAL/index.html`: "🎵 Vincular canción, metalófono o ritmo" (menú ⋯ de la
  actividad) abre el selector con pestañas 🎵 Canción · 🎹 Metalófono · 🥁 Ritmo (ancho fijo, regla 8b). El vínculo
  se guarda en la misma lista `plan_cards.canciones` como `{ cancion_id, asset_id }` (sin `asset_id` = canción, como
  antes). Fichas del Plan, botones del cuadro de la Presentación y tarjetas moradas de la vista de clase muestran
  🎹 / 🥁 + "Canción · Descripción" (nombre de cortesía); la vista de clase cuenta "1 metalófono · 1 ritmo".
  `REPERTORIO/index.html`: `?asset=<id>` (y `asset` en `ws-ir`) parte el Entrenador en ese recurso; un metalófono se
  abre directo en el Metalófono. Sin cambios en Supabase.
- **Prueba (local, Quinto 27/10):** pestaña Metalófono → "Del curso" con Aló, Aló y 5 de El Crack; "crack" filtra;
  vinculado "El Crack · Parte 1, en C" (queda inhabilitado en el selector); Ritmo → "El curso aún no tiene ritmos";
  ritmo "Figuras rítmicas en 6/8 · Negra con punto" agregado. Desde la Presentación: el ritmo abre el Entrenador
  mínimo con su partitura; el metalófono abre el Metalófono con esa melodía. Vista de clase: tarjetas 🎹 y 🥁 con su
  descripción. Actividad de prueba borrada. Falta: prueba en clase real (Pizarra) y dentro del Workspace.
- **Commit:** `7d3a51e` (subido).

### BY. Entrenador — ritmos a dos voces (y silencios)
*Origen: pedido del PO (2026-10-19): poder armar ritmos a dos voces en el Entrenador.*
- **Auditoría:** el motor (`ritmo.js` + `ritmo-render.js`, **protegidos**, §10) tiene una sola voz y no tiene
  silencios; el reproductor ya estaba preparado para varias voces (`opts.voces`, timbre por voz). Consumidores: solo
  `REPERTORIO/index.html` (editor de ritmo, vista del Entrenador y espejo en la Pizarra).
- **DECISIÓN del PO (2026-10-19):** (1) dos líneas, una sobre otra, con las barras alineadas; (2) la voz 1 sigue con
  palmas (o piano) y la voz 2 suena con un **golpe grave**; (3) se agregan **silencios** (en una y dos voces);
  (4) **autoriza modificar el motor de ritmo**, solo para esto; los ritmos de una voz quedan iguales.
- **Formato (PROPUESTA de Claude, aplicada):** silencio = la misma letra en mayúscula (`N` silencio de negra,
  `C.` de corchea con puntillo; también dentro de tresillos). La segunda voz va después de una línea `voz: 2`, con
  la misma cantidad de compases. Sin cambios en Supabase (el ritmo sigue siendo texto en `repertorio_assets.contenido`).
- **Implementación (2026-10-19):** `ritmo.js`: silencios (letra mayúscula → evento con `rest: true`; la base de un
  tresillo no puede ser silencio), clave `voz: 2` y `obj.voces` (`measures` sigue siendo la voz 1; los eventos de la
  voz 2 siguen la numeración), error `VOZ2_COMPASES` si las voces no tienen los mismos compases, `serializeMeasure`
  público; 16 pruebas nuevas (`node ritmo.js`: 107 OK). `ritmo-render.js`: Partitura con una línea por voz formateadas
  juntas (lo simultáneo queda alineado) e íconos 👏 / 🥁; Infantil con dos filas (🥁 en la voz 2, silencio = punto
  gris); los silencios no suenan ni destellan; timbre nuevo `grave` (golpe tipo tambor) para la voz 2.
  `REPERTORIO/index.html`: editor de ritmo con "Voces 1 | 2" (cada compás con su línea 👏 y su línea 🥁, validación por
  voz, ayuda con silencios), vista previa más alta con dos voces; espejo de la Pizarra con los golpes de ambas voces;
  `ritmo.js?v=by1` para que ningún equipo use una copia vieja del motor.
- **Prueba (local):** los 12 ritmos guardados se leen y se vuelven a escribir idénticos (1 voz). Editor: 2 voces,
  2 compases ("nNnN / bb" + "ccNnN / N.cn.c") → Partitura alineada con 👏 y 🥁 y Infantil con 10 golpes y 5 silencios;
  Play / Stop sin errores. Entrenador con ese ritmo (sin guardarlo): dos líneas, Play, Partitura ↔ Infantil sin
  errores. No se guardó nada. Falta: escucharlo (el sonido del golpe grave) y la Pizarra en clase.
- **Commit:** `8eee199` (subido).
- **Corrección (2026-10-19, informada por el PO):** un ritmo nuevo de la Biblioteca no aparecía en el selector del Plan:
  el Planificador leía la Biblioteca una sola vez. Ahora `PORTAL/index.html` escucha `repertorio_canciones` y
  `repertorio_assets` al instante (`TiempoReal`, ya activos por `fase3_realtime.sql`), vuelve a leerla al abrir el
  selector y al volver a la página, y repinta fichas, cuadros de la Presentación, vista de clase y el selector
  abierto. Prueba (local): con el selector abierto en Ritmo, un ritmo de prueba creado en la base apareció solo en
  ~4 s y al borrarlo desapareció solo; datos de prueba borrados.

### BZ. Plan — actividad "Tiempo libre" con cuenta regresiva en la Pizarra
*Origen: pedido del PO (2026-10-19).*
- **DECISIÓN del PO (2026-10-19):** una actividad cuyo título es "Tiempo libre" es de un tipo especial: en el Plan se
  anota cuánto dura; en clase, un botón en la actividad la comienza, **pidiendo confirmar o cambiar los minutos**.
  La Pizarra muestra una diapositiva recurrente con "TIEMPO LIBRE" y la **cuenta regresiva** (por ahora sin
  imágenes; más adelante el PO agregará imágenes por edad). Al llegar a cero, sin sonido, pasa a 🤫 **Silencio y
  atención**, que **se quita sola cuando el profe proyecta** otra diapositiva o canción (también con su botón o Esc).
- **PROPUESTA (Claude, por defecto):** se reconoce el título sin importar mayúsculas ni tildes; conserva su texto
  (notas) y puede tener diapositivas como cualquier actividad; 10 minutos si no se anotan (el PO lo cambió a 5, ver ajuste); mientras corre, "+1 min"
  y "Terminar" (pasa a Silencio y atención); no cuenta como tiempo perdido (ese sigue siendo manual).
- **Supabase:** columna `plan_cards.minutos` (`supabase/plan_cards_minutos.sql`, la corre el PO).
- **Implementación (2026-10-19):** `comun/recurrentes.js`: recurrente `libre` (fuera del menú 🔔, sin imagen) con
  `{ fin, min }`; la capa de la Pizarra muestra "TIEMPO LIBRE" y la cuenta regresiva (m:ss) en el lugar de la imagen;
  cualquier ventana abierta revisa el fin y pasa a `silencio` con `trasLibre`; `sumarLibre`, `terminarLibre`,
  `alProyectar` (quita solo ese Silencio). `PIZARRA/index.html`: `irA` (cualquier diapositiva: teclado o
  Planificador) y el espejo del Entrenador ("on") llaman `alProyectar`. `PORTAL/index.html`: actividad titulada
  "Tiempo libre" → fila "⏱ [10] min" en su card (`plan_cards.minutos`); en la vista de clase, su detalle tiene
  "⏱ Comenzar tiempo libre" → "¿Cuántos minutos?" (editable) → Comenzar; mientras corre, reloj + "+1 min" +
  "Terminar"; después, aviso de Silencio y atención con "Quitar". Mismo aviso que el 🔔 si la Pizarra no acusa recibo.
- **Prueba (local, clase simulada solo en la pestaña, Quinto 27/10):** título "Tiempo Libre" → fila de minutos;
  Comenzar → confirmación con 10 → cambiado a 2 → la Pizarra mostró "TIEMPO LIBRE 1:52"; +1 min sumó 60 s; Terminar →
  Pizarra con Silencio y atención; ir a otra diapositiva en la Pizarra → se quitó sola; un Silencio puesto con 🔔 no
  se quita al proyectar; vencimiento natural (1,5 s) → Silencio. Sin la columna `minutos` avisa "¿Falta correr
  supabase/plan_cards_minutos.sql?" y el Tiempo libre igual funciona con los minutos confirmados. Datos borrados.
  Nota: si la Pizarra se abre recién, la vista de clase sigue a su diapositiva (comportamiento de BW).
- **Commit:** `da80e76` (subido). El PO corrió `supabase/plan_cards_minutos.sql` (2026-10-19; verificado: los minutos se guardan y se leen). Falta: prueba en clase real.
- **Ajustes del PO (2026-10-19):** (1) la actividad Tiempo libre **no muestra cuadro de texto** por defecto; ⋯ →
  "✏️ Agregar texto" lo muestra (si ya tiene texto, se ve siempre); (2) en la columna Presentación su título se ve
  **activo** y muestra los minutos ("⏱ 5 min"); (3) **5 minutos** por defecto; (4) la **Vista previa** muestra una
  diapositiva "TIEMPO LIBRE 5:00" en el lugar de la actividad (solo para el profe: no cuenta ni va como diapositiva a
  la Pizarra); (5) en clase, el panel de la actividad muestra esa diapositiva con el mensaje para el profe
  **"Recuerda hacer el trabajo ejecutivo: firmar libro, llenar leccionario…"** (tocarla pide confirmar los minutos);
  (6) en la Pizarra, letrero y reloj más grandes (letrero 11 % del ancho, reloj 36 %: el reloj siempre manda).
  `PORTAL/index.html` (`libreSinTexto`, `previewLibres`, `libreDiapoHTML`, `LIBRE_NOTA`) y `comun/recurrentes.js`.
- **Prueba (local, Quinto 27/10):** "Canto" + "Tiempo libre": card sin cuadro de texto con "⏱ 5 min"; Presentación con
  "⏱ 5 min" y título activo; Vista previa con su diapositiva bajo el rótulo "Tiempo libre"; ⋯ muestra "✏️ Agregar
  texto" y lo abre; cambiar a 10 → Presentación "⏱ 10 min", Vista previa "10:00", guardado ✓. Clase simulada: panel
  con la diapositiva y el mensaje; tocarla → "¿Cuántos minutos?"; Comenzar → Pizarra con letrero y reloj grandes;
  "10:01" mide 732 px en un bloque de 818 px (cabe). Datos borrados.

### CA. Diapositivas — línea forzada a una sola línea (`1L`) y lista numerada
*Origen: pedido del PO (2026-10-19), para el texto de la columna Presentación.*
- **DECISIÓN del PO (2026-10-19):** prefijo **`1L `** al comienzo de la línea (como `IZ `, combinable: `IZ 1L …`)
  fuerza que ese texto se muestre en **una sola línea**; si no cabe a lo ancho, **solo esa línea** achica su letra (el
  resto de la diapositiva queda igual). Además, **lista numerada** con `1. `, `2. `… (empieza en el número escrito).
- **Alcance:** el mismo formato en el Planificador (Vista previa y vista de clase) y en la Pizarra; ayuda de markdown
  (?) al día. Sin cambios en Supabase.
- **Implementación (2026-10-19):** `PORTAL/index.html` y `PIZARRA/index.html` (`renderizarSlideHtml` de cada uno):
  prefijos `IZ` y `1L` en cualquier orden; `1L` envuelve el texto en `<span class="una-linea">` (en bloque en línea,
  sin cortes, lo que sobra se oculta) y, tras el ajuste de letra de la diapositiva (`autoFitSlide` / `autoFit`),
  `ajustarUnaLinea` le baja la letra solo a ese texto hasta que quepa. Líneas `N. texto` → `<ol>` (con `start` si no
  parte en 1); las listas abiertas se cierran al cambiar de tipo. Estilos de `ol` (número en negrita, color de
  viñeta) y ayuda (?) al día. Nota: una línea antigua que empezaba con "2. " ahora se ve como lista numerada.
- **Prueba (local, sin guardar):** diapositiva de prueba con título, línea `1L` larga, párrafo largo, 3 numerados y
  una viñeta. Vista previa: la línea `1L` en una línea a 19 px mientras el párrafo queda a 22 px (dos líneas); lista
  1-2-3 y la viñeta aparte. Pizarra (1280×720): igual, la línea `1L` en una sola línea y más chica que el resto.
- **Commit:** `b391460` (subido). Falta: uso en clase.

### CB. Diapositivas — línea horizontal `'---`
*Origen: pedido del PO (2026-10-19).* **DECISIÓN del PO:** una línea con `'---` (con la comilla, para no confundirla con
`---`, que separa diapositivas) dibuja una línea horizontal dentro de la diapositiva.
- **Implementación (2026-10-19):** `renderizarSlideHtml` de `PORTAL/index.html` y `PIZARRA/index.html` → `<hr class="slide-hr">`
  (90 % del ancho, color del texto, suave); el separador de diapositivas sigue siendo solo `\n---\n`. Ayuda (?) al día.
- **Prueba (local, sin guardar):** "# Ritmo / Escuchamos el pulso / '--- / 1. Palmas / 2. Pies" → línea de 458 px en
  una diapositiva de 523 px, sin partir la diapositiva; la Pizarra genera `<h1>Ritmo</h1><hr class="slide-hr"><p>Texto</p>`.

### CC. Diapositivas — la línea en blanco deja espacio
*Origen: pedido del PO (2026-10-19): "que se respete el Enter".* **DECISIÓN del PO:** **siempre**, cada línea en blanco
dentro de una diapositiva deja un espacio del alto de una línea de texto (las diapositivas que ya tenían líneas en
blanco quedan con más aire).
- **Implementación (2026-10-19):** `renderizarSlideHtml` de `PORTAL/index.html` y `PIZARRA/index.html`: línea vacía →
  `<div class="slide-esp">` (1,3 em, cierra la lista abierta); las diapositivas llegan sin blancos al comienzo ni al
  final. Ayuda (?) al día.
- **Prueba (local, sin guardar):** "# Ritmo / (blanco) / Escuchamos / (blanco) / - uno" → 2 espacios; distancia
  título-párrafo 56 px contra 16 px sin la línea en blanco. Pizarra: `<h1>…</h1><div class="slide-esp"></div><p>…`.

### CD. Lector — atajo a las asignaciones del estudiante con sesión iniciada
*Origen: pedido del PO (2026-10-19).* Cuando un estudiante tiene su sesión iniciada en el Lector y el profe abre ahí
mismo la administración (Ctrl+Shift+A o `?admin=1`), quiere modificar **las asignaciones de ese estudiante** (tabs y
secciones: `alumno_tabs` / `alumno_tab_secciones`) sin buscarlo en la lista.
- **Auditoría (2026-10-19):** el estudiante se identifica con `alumnoActual` (`loginAlumno`, desde la lista del panel;
  los particulares `?p=` entran en modo público, sin administración, así que no aplica). La administración es el
  panel de alumnos (`abrirPanelAlumnos`, gateado por `cap.admin`), que ya muestra arriba "Alumno activo" con su nombre
  y "Cerrar sesión". Hoy, para editar sus asignaciones, hay que bajar por la lista de alumnos (agrupada por curso) y
  tocar su 📋, que abre la sub-vista de asignación (`abrirModoAsignacion(id)`: catálogo con paleta, buscador,
  instrumentos, ✓ Asignados y columna "Asignado"). Al cerrar el panel, el repertorio del estudiante se vuelve a leer
  al abrirlo, así que los cambios se ven sin más.
- **DECISIÓN del PO (2026-10-19):** con un estudiante con sesión iniciada, abrir la administración entra **directo a sus
  asignaciones** ("← Lista" vuelve a la administración normal); además, botón **📋 Asignaciones** junto a su nombre en
  "Alumno activo" para volver a ellas.
- **Alcance:** solo `tabs/index.html`; sin cambios en Supabase.
- **Implementación (2026-10-19):** `prepararModoAsignacion(id)` (deja la sub-vista elegida con los filtros limpios, sin
  dibujar) sale de `abrirModoAsignacion`; `abrirPanelAlumnos` la llama si hay `alumnoActual`; botón 📋 Asignaciones en
  la barra "Alumno activo" → `abrirModoAsignacion(alumnoActual.id)`.
- **Prueba (local, sin guardar):** `?admin=1` sin estudiante → lista normal (16 filas); sesión iniciada de un estudiante
  y Ctrl+Shift+A → abre su sub-vista de asignación (su nombre, buscador y catálogo); "← Lista" → barra "Alumno activo"
  con "📋 Asignaciones" y "Cerrar sesión"; el botón vuelve a sus asignaciones. Sin asignaciones modificadas.
- **Commit:** `0948a82` (subido). Falta: uso real con un estudiante.

### CE. Lector — afinador sencillo
*Origen: pedido del PO (2026-10-19): "agrega un afinador sencillo para lector tabs; dependiendo del instrumento en que
esté la partitura, abro el afinador, muestra las cuerdas del instrumento, y si toco una cuerda empieza a sonar ella
indefinidamente hasta que cambio de cuerda o salgo del afinador".*
- **Auditoría (2026-10-19):** el Lector reconoce el instrumento de la partitura con `detectarInstrumento` (datos del
  MusicXML: sonido / nombre del instrumento / 4 líneas) → `currentInstrument` = guitarra, ukelele o bajo (los tres en
  uso; el letrero de la izquierda lo muestra). La afinación es la **estándar fija** (`TUNING`; no se leen afinaciones
  especiales del archivo). Hay **capo** por partitura (`capoFret`, guitarra y ukelele). El sonido ya existe: el de
  cada instrumento (`guitarSF`, soundfont precargado; reemplazo Karplus-Strong si no cargó) por `masterBus`.
- **DECISIÓN del PO (2026-10-19):** botón **🎚️ Afinar** en la barra de controles (profe y estudiantes) que abre el
  afinador con las cuerdas del instrumento de la partitura; nombres **solo Do-Re-Mi** (número de cuerda + nota);
  sonido = la **cuerda del instrumento pulsada de nuevo** cada ~1,5 s mientras esté elegida; **con capo**, cada cuerda
  suena subida según el traste del capo. Criterio de Claude (sin pregunta): al abrir se pausa la reproducción; tocar
  la misma cuerda la apaga; teclas 1–6 eligen cuerda y Esc / ✕ / clic fuera cierran (y callan).
- **Alcance:** solo `tabs/index.html`; sin cambios en Supabase.
- **Implementación (2026-10-19):** botón `#btnAfinar` en la barra (oculto sin reservar otro lugar mientras no hay
  partitura, se muestra con el letrero del instrumento); ventana `#modalAfinador` con una fila por cuerda (número,
  nota en Do-Re-Mi y una línea más gruesa en las graves); `afiTocar` pulsa la cuerda con `guitarSF` (o el sonido de
  reemplazo) cada 1,6 s; `afiCallar` corta el sonido al cambiar o cerrar. El teclado queda solo para el afinador
  mientras está abierto.
- **Prueba (local):** partitura de guitarra con capo 2 → "Con capo en el traste 2", notas Fa♯ Do♯ La Mi Si Fa♯; la
  cuerda 6 suena repetida; tecla 2 cambia a la cuerda 2, otra vez 2 la calla; Esc cierra y corta el sonido. Sin capo:
  Mi Si Sol Re La Mi.
- **Commit:** `d09a53d` (subido). Falta: uso en clase.

### CF. Entrenador — una tablatura abre el Lector
*Origen: pedido del PO (2026-10-19): el Taller de Cuerdas es una instancia como todas, pero su repertorio debería abrir
el Lector de tablaturas; "algo raro pasa".*
- **Auditoría (2026-10-19):** la sesión del curso "Cuerdas 2026" tiene una canción ("Iniciación del Taller de Cuerdas")
  con 18 tablaturas de ukelele. Desde el Plan (🎵) o la Biblioteca se abre en el Entrenador, que lista las tablaturas
  como recursos; al cargar una, `entCargarAsset` cae en el caso genérico "archivo en Storage" y pone el `.mxl`
  (zip) dentro de un cuadro: el navegador lo **descarga** o deja la pantalla en blanco. Solo la ficha de la Biblioteca
  (doble clic) abre el Lector, y en una pestaña suelta del navegador. Nada en el código trata distinto a Cuerdas: el
  problema es de **toda** tablatura en el Entrenador.
- **DECISIÓN del PO (2026-10-19):** una tablatura en el Entrenador abre el **Lector en esa partitura**, en una
  **pestaña del Workspace**.
- **Alcance:** solo `REPERTORIO/index.html`; sin cambios en Supabase ni en el Lector (ya acepta `?storage=&nombre=&seccion=`).
- **Criterio de Claude:** el Entrenador muestra en su lugar un cuadro con el nombre de la tablatura, botón
  **🎸 Abrir en el Lector** y un botón por cada parte (sección); al elegirla en el desplegable de recursos se abre sola
  (al abrir la canción no, para no abrir pestañas sin pedirlas). Dentro del Workspace = pestaña propia por partitura
  (clave `lector:<id>`, se enfoca si ya está); fuera del Workspace o dentro del Entrenador mínimo del Plan = pestaña del
  navegador.
- **Implementación (2026-10-19):** en `entCargarAsset`, rama nueva para `tipo === 'tab'` → `entRenderTab` (cuadro 🎸 con
  nombre de cortesía, botón al Lector y botones por parte) y, si la eligió el profe, `entAbrirTabEnLector`, que pide al
  Workspace `ws-abrir` con `../tabs/index.html?storage=&nombre=[&seccion=]` (fuera del Workspace, `window.open`).
- **Prueba (local, Workspace):** Entrenador en "Cuerdas 2026" → cuadro de la tablatura (ya no descarga el `.mxl`);
  "Abrir en el Lector" abre la pestaña 🎸 con la partitura de ukelele cargada; elegir otra en el desplegable abre su
  pestaña sola; botón de una parte abre el Lector con `&seccion=`. Sin errores en la consola.
- **Commit:** `88b54f3` (subido). Falta: uso en el taller.

### CG. Modo Clase — "Traer la clase aquí" (misma clase en curso en otro equipo)
*Origen: bug reportado por el PO (2026-10-19): con la clase de Tercero en curso (comenzada en otro equipo), el
Planificador de este equipo mostraba "▶ Comenzar clase" en esa misma clase.*
- **Auditoría (2026-10-19):** `renderClase` (`PORTAL/index.html`) solo muestra "⏹ Terminar clase" si la clase en curso
  es de **este** computador (`ClaseVivo.enCurso().aqui`); la misma clase comenzada en otro equipo cae en el caso "otra
  clase" y dice "Comenzar clase". Apretarlo ("Terminarla y comenzar esta") deja **dos equipos con la misma clase en
  curso**: `leerRemota` solo suelta la clase local si la de internet es de **otra** sesión. `clase_en_curso` no guarda
  qué equipo la tiene.
- **DECISIÓN del PO (2026-10-19):** en la misma clase, este equipo dice **"En curso en otro equipo"** con un botón
  **"Traer la clase aquí"**: la clase pasa a este equipo con la **misma hora de inicio** y el otro la **suelta sin
  duplicar tiempos**.
- **Alcance:** `comun/clase-vivo.js` y `PORTAL/index.html`; sin cambios en Supabase.
- **Criterio de Claude:** cada equipo recuerda la hora (`updated_at`) de su última publicación de la fila; si la fila
  de la misma clase cambia a una hora que no es la suya, otro equipo la trajo → la suelta (sin registrar tiempos) y
  cierra su Pizarra. Traer abre la Pizarra aquí (como Comenzar) y no pide clave (no se pierde nada). El **tiempo
  perdido** anotado en el otro equipo no viaja (la fila no tiene dónde llevarlo sin cambiar Supabase).
- **Implementación (2026-10-19):** `ClaseVivo.traer()` copia la clase de internet como clase de este equipo (mismo
  `inicio`) y la publica; `publicar` guarda en `profe_clase_publicada_en` la hora de la fila propia; `leerRemota`, con
  la misma sesión y una fila más nueva que la propia, suelta la clase local (sin `clase_tiempos`) y ordena cerrar la
  Pizarra. Clases comenzadas antes de esta versión toman como propia la fila que ven. En el Planificador, `renderClase`
  muestra "En curso en otro equipo" + "⇄ Traer la clase aquí" (`traerClase`: abre la Pizarra y trae).
- **Prueba:** simulación de dos equipos con base falsa (Node): B ve la clase de A, la trae (mismo inicio), A la suelta
  y cierra su Pizarra sin registro, B sigue con ella y al terminar deja **un** registro con el inicio original y la
  fila de internet vacía. Planificador local con la clase real de Tercero en otro equipo: muestra "En curso en otro
  equipo" y el botón (sin apretarlo, para no mover la clase real). Sin errores nuevos en la consola.
- **Commit:** `6fede0a` (subido). Falta: probarlo con dos equipos reales.

### CH. Cajón peruano — animación que toca un MIDI (grave y agudo)
*Origen: pedido del PO (2026-10-19): "una animación de alguien tocando cajón peruano, y que yo pueda pasarle MIDIs y
que renderice los ritmos, básicamente dos notas: grave, agudo". Es el primer paso del **Cajón-instrumento** del
roadmap (§9, evolución del Entrenador de ritmos).*
- **Necesidad:** mostrar en clase (proyector) cómo suena y cómo se toca un ritmo de cajón, con los golpes graves y
  agudos a la vista, a la velocidad que el curso necesite.
- **Auditoría (2026-10-19):**
  - **Motor de ritmo** (`ritmo.js` + `ritmo-render.js`, raíz, **protegidos**): lee el texto de ritmo propio (no MIDI);
    ya tiene un golpe grave sintetizado (`programarGrave`, deuda BY) y un reloj único con `AudioContext`. No se
    modifica: se **copia la idea** del sonido y del reloj en el módulo nuevo.
  - **Metalófono**: lee MIDI con `@tonejs/midi` + Tone.js desde unpkg (no funciona sin internet) y valida con un lector
    propio de bytes. Para el cajón basta un lector propio pequeño (notas, tiempos, tempo): funciona sin internet.
  - **Biblioteca**: tipos de recurso fijos (`TIPOS_ASSET`: letra, audio, tab, metalofono, flauta, cifrado, ritmo); los
    MIDI del metalófono van al bucket `repertorio-assets`. Un tipo nuevo "cajón" toca la Biblioteca, el Entrenador,
    el Plan (🎹/🥁) y posiblemente una regla de la base: **se deja para un paso 2**.
  - **Nombre de carpeta:** `CAJON/` ya existe (generador de planificación) → el módulo nuevo no puede llamarse así.
- **PROPUESTA de Claude (paso 1):**
  - **Dónde vive:** módulo propio `CAJON-PERUANO/index.html` (un archivo), con pestaña 🪘 en el Workspace. Carga un
    MIDI desde el equipo (botón o arrastrar) o por `?midi=<url>&nombre=`. Paso 2 (aparte): recurso "Cajón" en la
    Biblioteca y en el Plan.
  - **Grave / agudo en el MIDI:** por altura de nota. Regla por defecto: si son notas de batería estándar (bombo 35/36 →
    grave; caja, tom, etc. → agudo); si no, la nota **más baja** del archivo = grave y las demás = agudo. Al cargar se
    listan las notas encontradas (cuántos golpes cada una) con un interruptor Grave/Agudo por nota; el ajuste se
    recuerda por archivo en el equipo.
  - **Animación:** SVG dibujado en el mismo archivo (sin librerías): una figura sentada sobre el cajón; **grave** = la
    mano golpea el centro de la cara (el cajón vibra, onda grande, color cálido); **agudo** = golpe en el borde de
    arriba (destello chico, color frío). Las manos se alternan en golpes seguidos. Abajo, una cinta con los golpes que
    vienen (fila grave / fila agudo) y la línea del "ahora".
  - **Sonido:** sintetizado (sin archivos): grave = golpe sordo tipo bombo; agudo = chasquido de madera ("slap"). La
    intensidad del MIDI cambia el volumen y el tamaño del golpe.
  - **Sincronía y tempo:** un solo reloj (`AudioContext`), sonido programado por adelantado y animación leyendo ese
    reloj (el mismo principio del motor de ritmo). Tempo = BPM del MIDI con − / + de 5 (y cambio en vivo sin
    perder el lugar); ▶ / ⏸ (pausa sigue desde donde quedó), ⏮ al inicio, 🔁 repetir.
  - **Pasos siguientes (DECISIÓN del PO, 2026-10-19):** en uno de los pasos, estos ritmos de cajón se **publican para
    los estudiantes**, que entran a ellos con un **código QR** (como el link del Metalófono alumno, `m/?a=&n=`). Orden
    propuesto: paso 2 = recurso "Cajón" en la Biblioteca y el Plan; paso 3 = versión estudiante + link permanente + QR.
- **DECISIÓN del PO (2026-10-19):** aprueba el paso 1 tal como está propuesto.
- **Implementación (2026-10-19):** `CAJON-PERUANO/index.html` (nuevo, un archivo): lector de MIDI propio (formatos 0 y 1,
  estado continuo, mapa de tempo, compás), regla grave/agudo (`mapaAutomatico`: batería estándar → bombo y toms de piso
  graves; si no, la nota más baja) con panel 🎚️ Notas por altura (`profe_cajon_mapa:<nombre>` en `localStorage`) y
  "Volver a la regla automática"; figura en SVG con brazos articulados (hombro → codo → mano), manos que se alternan en
  golpes seguidos (< 0,5 s) y una en cada mano en golpes simultáneos; efectos (onda naranja + cajón que vibra en el
  grave, destello celeste en el agudo, luces AGUDO / GRAVE); cinta con compases y tiempos. Sonido sintetizado; reloj
  único `AudioContext` con programación anticipada (120 ms); la animación descuenta la latencia de salida. Tempo − / +
  de 5 (30–300) en vivo sin perder el lugar, ▶ / ⏸ (Espacio), ⏮ (Inicio), 🔁 repetir (encendido), pantalla completa,
  arrastrar un MIDI, botón Ejemplo (MIDI armado en memoria) y `?midi=<url>&nombre=`. `PC/workspace.html`: app 🪘 Cajón
  en el menú ＋.
- **Prueba (local, puerto 8971):** MIDI de prueba hecho por Claude (formato 1, pista de tempo aparte, 90 BPM, 3/4, notas
  Do3/Do4 sin batería): 19 golpes, Do3 grave y Do4 agudo por la regla; los 19 sonidos de cada vuelta caen exactos
  (corcheas a 0,333 s) y la vuelta empalma; a 100 BPM pasan a 0,3 s; la pausa queda quieta y sigue desde el mismo punto;
  sin repetir se detiene al final y vuelve al inicio; Notas: pasar Do4 a grave da 19 graves, se guarda y "Volver a la
  regla" deja 9. Ejemplo (batería): bombo grave, caja aguda, 100 BPM. Archivo que no es MIDI: aviso "Ese archivo no es
  un MIDI.". Dentro del Workspace abre como pestaña 🪘 Cajón. Sin errores en la consola. Falta: escucharlo y verlo en el
  proyector (en el panel de pruebas la animación iba a pocos cuadros por segundo, el sonido no).
- **Commit:** `6f044da` (subido). Tarjeta en Notion: "Cajón peruano: animación que toca un MIDI" (Probar en clase).
  - **Alcance:** solo el archivo nuevo + la pestaña en `PC/workspace.html`. Sin cambios en Supabase, ni en el motor de
    ritmo, ni en los MIDI reales.

### CI. Planificación mensual para la UTP — integrar el generador `CAJON/` a Profe Apps
*Origen: pedido del PO (2026-10-20): "hay un planificador que está en una carpeta que se llama 'cajon'; quiero que
presentes una idea de cómo integrarlo de la mejor manera posible a profe-apps, considerando un flujo lógico". Se apoya
en la DECISIÓN 3c (CAJÓN entra a V1 como motor de planificación con formatos por escuela, partiendo por plantillas
predefinidas; el editor de plantillas por escuela es futuro, §8–§9). No confundir con `CAJON-PERUANO/` (deuda CH).*
- **Necesidad:** entregar cada mes a la UTP la planificación de cada curso en `.docx` sin escribir de cero lo que ya
  quedó registrado en Profe Apps (clases, actividades, objetivos, canciones, evaluaciones).
- **Auditoría (2026-10-20):**
  - **Qué es hoy:** `CAJON/generador-planificacion.html` (un archivo, 1.334 líneas; además 5 imágenes sueltas de
    bugs de otros módulos que no usa). **Nadie lo enlaza** (no está en el Workspace ni en ningún módulo). No usa
    Supabase ni `localStorage`: todo es a mano y se pierde al cerrar.
  - **Flujo actual (2 pasos):** (1) elegir curso (chips 1°–8° fijos, sin talleres), año y uno o varios meses, escribir
    un **relato** de lo trabajado y copiar un *prompt* para **NotebookLM** (con un formato fijo de etiquetas: EJE,
    OAT, 2 OA basales y 2 complementarios con número y texto, ACTITUD, META, DESEMPEÑOS, EVIDENCIAS, TIEMPO, RECURSOS,
    EVALUACIÓN); (2) pegar la respuesta de NotebookLM: la página la lee por etiquetas (con tolerancia a variantes y un
    restaurador de tildes), llena campos **ocultos** y muestra un informe de lo encontrado/faltante; "Generar" descarga
    el `.docx`. Los campos no se pueden revisar ni corregir en pantalla antes de descargar.
  - **El `.docx`:** librería `docx@7.8.2` desde jsdelivr (**sin internet no genera**). Carta apaisada, letra Aptos,
    cabecera con 2 logos (en base64 dentro del archivo) y "ESCUELA N°325 'SANTA JUANA DE LESTONNAC'"; hoja 1 =
    "PLANIFICACIÓN <año>" + tabla (Asignatura, Curso, Eje, **Docente fijo "Patricio Lastra"**, Mes, OAT, OA, Actitud);
    hoja 2 = tabla azul de 6 columnas (Meta/Núcleo · Desempeños/Escenario · Evidencias · Tiempo · Recursos ·
    Evaluación/Instrumento). Nombre del archivo: `CUARTO - ABRIL.docx`. Es **la plantilla de una escuela**, cableada.
  - **Qué ya existe en el ecosistema y podría tomar solo:**
    - **Curso:** `contextos` + `supabase/contextos.js` (ícono y nombre visible) y el protocolo `?ctx=` (hoy el generador
      repite la lista de cursos a mano).
    - **Clases del mes:** `sesiones` (contexto + fecha) — las fechas reales de cada clase.
    - **Actividades y objetivos:** `plan_cards` de cada sesión (título + texto; el párrafo "O:" es el objetivo de la
      actividad), con canciones/melodías/ritmos vinculados (`plan_cards.canciones`) y minutos del Tiempo libre.
    - **Lo que pasó de verdad:** la bitácora de cada clase (`memorias.contenido`, con apartados por actividad) y las
      notas de Cursos (`bitacora_paginas`).
    - **Evaluaciones del mes:** `libro_evaluaciones` (nombre, fecha y **OA original**) — alimentan "Evaluación /
      Instrumento" y dan OA ya escritos por el profe.
    - **Recursos:** materiales del curso (`materiales_contexto`) y los instrumentos de las canciones vinculadas.
    - **Lo que NO existe:** catálogo de OA/OAT/ejes del currículum de Música, ni "escuela" o "docente" como dato
      (DECISIÓN #10 los vuelve datos en V1). Eso hoy lo pone NotebookLM o el profe.
- **PROPUESTA de Claude (sin decisión del PO):**
  - **Flujo lógico para el profe:** Cursos (o el Plan) → **📄 Planificación del mes** → se abre una pestaña del
    Workspace con el curso y el mes ya puestos → la página arma sola el **resumen del mes** (clases con fecha,
    actividades con su objetivo "O:", canciones y recursos, evaluaciones con su OA, y lo esencial de la bitácora) →
    el profe lo revisa y agrega lo que quiera → copia el *prompt* para NotebookLM → pega la respuesta → **revisa y
    corrige los campos en pantalla** → descarga el `.docx` para la UTP.
  - **Paso 1 (acotado, útil ya; sin cambios en Supabase, solo lectura):**
    1. Mover el generador a una carpeta con nombre propio (`PLANIFICACION/index.html`; nadie lo enlaza, así que no
       rompe nada) y sumarlo al Workspace como pestaña **📄 Planificación** (menú ＋).
    2. Curso desde `contextos` (los cursos 1°–8°, con `?ctx=`) y mes(es) como hoy.
    3. Botón **"Traer lo del mes"**: llena el relato con el resumen del mes leído de Supabase (sesiones, `plan_cards`,
       canciones, `libro_evaluaciones`, bitácora), editable antes de copiar el *prompt*.
    4. Mostrar los campos que hoy están ocultos para revisarlos y corregirlos antes de generar.
    5. Botón "📄 Planificación del mes" en la página del curso en Cursos (abre la pestaña con ese curso).
  - **Paso 2:** guardar cada planificación generada (curso + mes) para reabrirla, corregirla y volver a descargarla
    sin pasar de nuevo por NotebookLM (requiere una tabla nueva → autorización de Supabase). Guardar la librería
    `docx` en `comun/` para que genere sin internet.
  - **Paso 3 (DECISIÓN 3c):** sacar lo cableado (escuela, logos, docente, orden de tablas) a una **plantilla**
    predefinida; la de la Escuela N°325 sería la primera. El editor de plantillas por escuela sigue siendo futuro.
  - **Alternativas:**
    - **A — solo trasladarlo** (pestaña del Workspace, sin leer datos): rápido, pero sigue pidiendo todo a mano.
    - **B — paso 1 propuesto** (pestaña + "Traer lo del mes" + campos visibles): **recomendada**; aprovecha lo que ya
      se registra y no toca Supabase.
    - **C — sin NotebookLM:** Profe Apps arma el `.docx` directo desde los datos más un catálogo propio de OA de
      Música por nivel. Más autónomo, pero exige cargar el currículum y redactar metas/evidencias a mano: después.
- **Comentarios del PO en Notion (2026-10-20) y ajuste de la propuesta:**
  1. *"Mis objetivos no son siempre los OA del currículum; habría que traducirlos a OA, parte del trabajo de la IA."*
     → Los objetivos "O:" van al resumen como **material**, y el pedido a la IA dice explícitamente que los traduzca a
     los OA del currículum del nivel.
  2. *"Las evaluaciones del Libro: no sé si sea necesario incluirlas."* → Fuera del paso 1 (se podrán sumar después
     como casilla opcional).
  3. *"Me gustaría integrar una IA (NotebookLM razona sobre un conjunto acotado de documentos: el currículum
     nacional), por API y gratis."* → **HECHO (búsqueda 2026-10-20):** NotebookLM no tiene una API pública anunciada
     por Google. **PROPUESTA:** usar la **API de Gemini en su plan gratis** (la misma familia que ya usaba SRP) y
     guardar en Profe Apps los **documentos del currículum de Música por nivel** (los mismos que el PO le da a
     NotebookLM); cada pedido envía solo el documento del nivel del curso + el resumen del mes, con la instrucción de
     responder solo con esos documentos. Efecto parecido a NotebookLM, costo cero. Cuidados: (a) en el plan gratis
     Google puede usar lo enviado para mejorar sus productos → **no enviar nombres de estudiantes** (el resumen se
     muestra y se revisa antes de enviar); (b) la llave de la API la pega el profe una vez en su equipo, **nunca en el
     repo** (es público); (c) límites diarios bajos, pero sobran para ~15 planificaciones al mes; (d) sin internet no
     hay IA (se mantiene copiar/pegar como respaldo).
  - **Pasos ajustados:** **Paso 1** = pestaña 📄 Planificación + "Traer lo del mes" (clases, actividades con su "O:",
    canciones/recursos, bitácora; sin evaluaciones) + campos visibles + copiar/pegar a NotebookLM como hoy.
    **Paso 2** = botón **✨ Generar con IA** (Gemini gratis + currículum guardado) que llena los campos solo.
    **Paso 3** = guardar las planificaciones (tabla nueva, con autorización). **Paso 4** = plantilla por escuela (3c).
    Para el paso 2 el PO debe entregar los documentos del currículum que usa en NotebookLM.
- **DECISIÓN del PO (2026-10-20):** aprueba el **paso 1 ajustado**; los documentos del currículum para el paso 2 los
  entrega después.
- **Implementación (2026-10-20):** `CAJON/generador-planificacion.html` → **`PLANIFICACION/index.html`** (`git mv`; las
  imágenes sueltas de `CAJON/` quedan donde están). En la página: título "📄 Planificación del mes"; curso por `?ctx=`
  (1°–8°, mapa `CURSO_CTX`) o por `ws-ir` { ctx } si la pestaña ya está abierta; mes y año actuales al abrir; botón
  **📥 Traer lo del mes** (solo lectura: `contextos` → `sesiones` del curso en los meses marcados con `memorias` y
  `plan_cards` embebidas → nombres de `repertorio_canciones` / `repertorio_assets` con `nombreAsset`), que arma el
  relato por clase (fecha, actividad, "Objetivo:" por cada párrafo "O:", resto del texto, canciones y recursos,
  bitácora en una línea; formato por bloques pasado a texto simple), pide confirmar si ya había relato y avisa
  "Revisa que no queden nombres de estudiantes antes de copiar"; el *prompt* pide traducir los objetivos del profe a
  OA del currículum del nivel; los campos del `.docx` quedan **visibles** ("Revisa y corrige antes de descargar").
  Sin evaluaciones del Libro. `PC/workspace.html`: app 📄 Planificación en el menú ＋. `CURSOS/index.html`: botón
  "📄 Planificación del mes" en la barra (espacio reservado; visible solo en 1°–8° y dentro del Workspace) que abre o
  enfoca la pestaña en ese curso.
- **Prueba (local, puerto 8971):** Cuarto, octubre 2026: "Traer lo del mes" arma 3 clases (dos solo con bitácora y una
  con la actividad "Montaje: Anacleto", sus 3 objetivos, el texto y sus canciones/recursos con nombre de cortesía).
  **Se confirmó que la bitácora trae nombres de estudiantes**: el aviso es necesario (y lo será más en el paso 2).
  Pegar una respuesta llena los campos visibles y el informe marca lo que falta. En el Workspace: el botón de Cursos
  abre la pestaña en Quinto; con la pestaña abierta, desde Octavo la cambia a Octavo sin abrir otra; en General el
  botón no se ve; el menú ＋ muestra 📄 Planificación. Sin errores en la consola. No se probó la descarga del `.docx`
  (código sin cambios).
- **Commit:** `7d46110` (subido). Tarjeta en Notion: "Planificación del mes para la UTP — deuda CI" (Probar en clase).
  - **Alcance:** solo lectura de Supabase; sin tablas nuevas. Paso 2 (✨ Generar con IA) espera los documentos del
    currículum del PO.
- **Currículum para el paso 2 (2026-10-20, pedido del PO):** en vez de esperar sus documentos, el PO pidió buscar los
  oficiales y extraer ejes, OA, OAT y actitudes por curso. Quedan en **`PLANIFICACION/curriculo/`**: `musica-1.txt` …
  `musica-8.txt` (ejes, OA numerados por eje y actitudes del nivel) y `oat-1a6.txt` / `oat-7a8.txt` (OAT por dimensión,
  comunes a todas las asignaturas de cada ciclo; los de 7°–8° no vienen numerados en el original y se numeraron por
  orden). Fuentes (curriculumnacional.cl): Programas de Estudio de Música 1° a 8° (`articles-20704/20705/20708/20709/
  20710/20711/20712/34941_programa.pdf`), Bases Curriculares 1° a 6° (`articles-22394_bases.pdf`) y 7° a 2° medio
  (`articles-37136_bases.pdf`). Los OA de 7° y 8° se tomaron de las **Bases** (el programa de 7° trae en su anexo los
  OA de 8° y se mezclaban); el reparto por eje se confirmó por la posición de los títulos en la página. Texto literal
  salvo dos erratas del original corregidas ("tocan" → "tocar" en 4° OA 4; "Gofré" → "Grofé" en 3° OA 3) y la
  descripción de los ejes, que es un resumen propio. No se guardaron los PDF.
- **DECISIÓN del PO (2026-10-20) — paso 2:** botón **"✨ Generar"** (sin "con IA", con las estrellas) que usa **Gemini en
  su plan gratis** y el currículum guardado.
- **Implementación paso 2 (2026-10-20):** `PLANIFICACION/index.html`: bajo el relato, **✨ Generar** (principal) junto a
  "Copiar prompt para NotebookLM" (queda de respaldo) y 🔑 para cambiar la llave. Al generar: (1) **oculta nombres de
  estudiantes**: toda palabra del relato que sea nombre, apellido o nombre social de algún estudiante del Libro
  (`libro_estudiantes`, ≥ 3 letras, sin tildes) pasa a `[estudiante]`; si no se puede leer la lista, **no se envía
  nada**; (2) lee `curriculo/musica-<nivel>.txt` y el OAT del ciclo; (3) arma el mismo pedido de NotebookLM
  (`armarPrompt`, ahora compartido) precedido de la instrucción de usar solo esos documentos y copiar números y textos
  tal cual (2 OA basales, 2 complementarios, OAT física y sociocultural, una actitud); (4) llama a Gemini
  (`gemini-2.5-flash` → `-flash-lite` → `flash-latest` → `2.0-flash`; pasa al siguiente si uno no está o no tiene cuota),
  con la llave en la cabecera, nunca en la dirección; (5) deja la respuesta en el cuadro de pegado y llena los campos
  con la misma lectura que NotebookLM (`procesarRespuesta`, antes dentro del evento de pegar). La llave queda solo en el
  equipo (`localStorage.gemini_api_key`, la misma clave que usaban SRP y ANALIZADOR); se pide con un cuadro la primera
  vez. Mensajes claros para llave mala, sin cuota, sin conexión y currículum no disponible (en `file://` no se lee).
- **Prueba (local, puerto 8971, Gemini simulado: no hay llave en este equipo):** Cuarto, octubre: el texto enviado no
  lleva "Quintina" ni "Rivadeneira" (5 nombres ocultos, Rosaura incluida), sí lleva el currículum de 4° y los OAT; el primer
  modelo respondió "sin cuota" y pasó al segundo; la respuesta llenó los campos (OA 4, actitud, desempeños) y el aviso
  dijo cuántos nombres se ocultaron. Llave mala, sin cuota y sin relato dan su aviso. Botones en una fila, sin
  desplazamiento lateral. **Falta: probarlo con la llave real del PO.** Ojo: como se tapa todo apellido del Libro,
  palabras comunes que también son apellidos (Paz, Reyes, Campos, Ríos, Victoria…) pueden salir como `[estudiante]`.
- **Commit paso 2:** `0078958` (subido). Currículum: `0cc4b41`.
- **Validación del PO (2026-10-20):** probó ✨ Generar con su llave real: funciona.
- **DECISIÓN del PO (2026-10-20) — ajuste del paso 2:** (1) **vista previa de lo que se envía**: al apretar ✨ Generar
  se muestra el relato con lo tapado resaltado; un clic destapa lo que no era nombre o tapa lo que se escapó; las
  palabras corregidas se recuerdan en el equipo; se envía solo al confirmar. (2) El filtro usa **solo los estudiantes
  del curso** que se planifica.
- **Implementación del ajuste (2026-10-20):** `PLANIFICACION/index.html`. `nombresDelCurso` reemplaza a
  `ocultarNombres`: lee la matrícula del curso (`libro_matriculas` del año elegido —o el activo si ese año no existe—,
  activos y retirados) y solo esos `libro_estudiantes`; si algo falla, no se envía nada. `vistaPrevia` abre un cuadro
  con el relato y lo tapado en oscuro; un clic en cualquier palabra la tapa o la destapa en todo el texto; "✨ Enviar"
  manda el texto con `[estudiante]` y guarda las correcciones en el equipo (`profe_plani_no_tapar` /
  `profe_plani_tapar`: lo destapado nunca se vuelve a tapar y lo tapado a mano se tapa siempre); "Cancelar" no envía
  nada. Si el curso no tiene lista en el Libro, la vista previa lo avisa para revisar a mano.
- **Prueba (local, Gemini simulado):** Cuarto, octubre: 52 palabras-nombre del curso (Octavo tiene otras 30, sin
  "Quintina"); la vista previa tapó 5; destapar "Rosaura" y tapar "Anacleto" cambió todas sus apariciones, lo enviado
  llevó Rosaura y no llevó Anacleto ni Quintina, y ambas correcciones quedaron guardadas. Con "Santelices" en el relato ya no
  se tapa (nadie de Cuarto se llama así). Cancelar: Gemini no se llama y el aviso dice "No se envió nada".
- **Commit del ajuste:** `04c2866` (subido).
- **DECISIÓN del PO (2026-10-20) — paso 3:** aprueba la tabla nueva **`planificaciones`** (una por curso + año + meses,
  con el relato y los campos del `.docx`; `supabase/planificaciones.sql`) **guardando también el relato**. Se guarda
  sola (al generar, al pegar y al corregir), se abre sola al elegir curso y mes ("Guardada el …" + "Empezar de nuevo")
  y un menú 📂 Guardadas lista las del curso.
- **Implementación paso 3 (2026-10-20):** `supabase/planificaciones.sql` (aditiva e idempotente; **la corrió el PO** el
  mismo día). `PLANIFICACION/index.html`: fila bajo los meses con **📂 Guardadas** (las del curso, por año y meses),
  el estado ("Sin guardar todavía." / "✓ Guardada 20/10" / "Guardada el 20/10") y **Empezar de nuevo** (espacio
  reservado; pide confirmar, borra la fila y deja la página en blanco). Guarda solo (`upsert` por
  `contexto_id, anio, meses`) 1,5 s después de corregir el relato o un campo, y al instante tras "Traer lo del mes",
  pegar la respuesta o ✨ Generar; no guarda una página vacía. Al cambiar curso, año o meses guarda lo pendiente,
  deja la página en blanco y abre lo guardado de la nueva combinación. Guarda también al salir de la pestaña y al
  cerrarla en el Workspace (`guardarAlCerrar` en la app 📄 y en el botón de Cursos). Sin la tabla o sin conexión, la
  página sigue igual y lo avisa.
- **Prueba (local, año ficticio 2099, Quinto):** sin la tabla avisaba "falta crear la tabla"; con la tabla: escribir
  relato y eje → "✓ Guardada 20/10" y la fila en Supabase; 📂 Guardadas (1) "Octubre 2099"; noviembre abre en blanco;
  elegir "Octubre 2099" en el menú vuelve a abrirla; al recargar la página se abre sola; Empezar de nuevo la borra
  (0 filas en 2099) y deja la página en blanco. Datos de prueba borrados.
- **Commit paso 3:** `a84021e` (subido). Falta: uso real. Sigue (cuando el PO decida): paso 4, plantilla por escuela.
- **DECISIÓN del PO (2026-10-20) — elegir qué va al Word:** (1) todos los cuadros de texto crecen hasta mostrar todo su
  contenido (ni más chicos ni más grandes); (2) cada OAT, OA basal, OA complementario y actitud lleva una **casilla**:
  Gemini propone más opciones (3 basales, 3 complementarios, 2 OAT por dimensión, 2 actitudes) y **todas parten
  desmarcadas**: el profe elige; (3) en la tabla de planificación las 6 columnas van siempre, pero cada párrafo es un
  **ítem numerado con casilla** y al desmarcar se **renumera** (también en el Word); (4) Recursos, uno por línea;
  (5) un grupo sin nada marcado sale en el Word con su título y "—". Lo elegido queda guardado con la planificación.
- **Implementación (2026-10-20):** `PLANIFICACION/index.html`. Los campos fijos se reemplazan por un **modelo**
  (`P = { v: 2, eje, g: { grupo: [{ txt, num?, on }] } }`, grupos `oat_fisica`, `oat_socio`, `basal`, `comp`, `actitud`,
  `meta`, `desempenos`, `evidencias`, `tiempo`, `recursos`, `evaluacion`) que se pinta como ítems: casilla, número de
  OA (basales y complementarios), número de ítem (tabla: solo los marcados y con texto, de corrido), cuadro de texto,
  ✕ quitar y "＋ agregar / ＋ ítem". Objetivos y actitudes parten **desmarcados**; ítems de la tabla, marcados.
  Todos los cuadros (`textarea.auto`, también el eje, el relato y el cuadro de pegado) se ajustan a su contenido al
  pintar, al escribir y al cambiar el ancho. El pedido (`FORMATO_FIJO`) pide `OAT_FISICA_1/2`, `OAT_SOCIO_1/2`,
  `OA_BASAL_1..3`, `OA_COMP_1..3`, `ACTITUD_1/2` y Meta/Recursos con un ítem por línea; la lectura (`parsearTexto` →
  `modeloDesdeBloques`) acepta también el formato anterior (una etiqueta sin número; recursos separados por comas).
  Word: "Etiqueta: texto" por cada objetivo marcado y "Etiqueta: —" si no hay ninguno (OA: "—"); tabla con
  "1. …", "2. …" de lo marcado y "—" en una columna vacía. Se guarda `P` en `planificaciones.campos` (las guardadas
  antes se convierten al abrirlas). Sin cambios en Supabase.
- **Prueba (local, año 2099, Cuarto; respuesta de ejemplo):** 2 + 2 OAT, 3 + 3 OA y 2 actitudes, todos desmarcados;
  desempeños y recursos numerados 1–3; ningún cuadro con texto escondido. Marcando OAT física 2, OA basal 4 y 6 y la
  actitud 2, y desmarcando el desempeño 2 y todos los recursos: el Word dice "OAT Dimensión Física: 2. …",
  "OAT Dimensión Sociocultural: —", "OA Basal 4: …", "OA Basal 6: …", complementarios "—", la actitud elegida,
  desempeños "1. Revisan…", "2. Montaje grupal" y Recursos "—". Al recargar, las casillas siguen como quedaron.
  Datos de prueba borrados.
- **Commit:** `431f407` (subido). Falta: uso real.
- **Validación del PO (2026-10-20):** generó la primera planificación real: "está bien".
- **DECISIÓN del PO (2026-10-20) — viñetas y apartado Planificaciones:** (1) la tabla de planificación usa **viñetas**
  en vez de números (en pantalla y en el Word), salvo **Tiempo**, que va con el texto solo; (2) apartado
  **📚 Planificaciones** dentro de la misma pestaña, con selector "📚 Planificaciones | ✏️ Editar", y es la **primera
  pantalla**: una tabla con los cursos 1° a 8° como filas y marzo a diciembre como columnas, **solo del año en
  curso**; en cada cruce, **Visualizar** (solo lo marcado, en formato simple, con "✏️ Editar") y **Descargar** (el
  Word institucional); una planificación de varios meses aparece en cada uno de sus meses con el aviso "Abr–May";
  una celda vacía lleva "＋ Crear", que abre el editor en ese curso y mes. Desde el botón de Cursos (trae el curso)
  se abre directo el editor. **Deuda (PO):** un archivo con las planificaciones de años anteriores.
- **Implementación (2026-10-20):** `PLANIFICACION/index.html`. Viñetas "•" en la tabla (pantalla y Word) y Tiempo sin
  marca. Encabezado con "📚 Planificaciones | ✏️ Editar" (`mostrarVista`); sin `?ctx` abre la tabla, con `?ctx` o
  `ws-ir` (botón de Cursos) el editor. La tabla (`cargarPlanis` / `pintarPlanis`) lee `planificaciones` del año en
  curso: filas 1° a 8°, columnas Mar–Dic (el mes actual resaltado); en cada cruce 👁 / ⬇ por cada planificación que
  incluye ese mes (si se cruzan dos, se ven las dos; las de varios meses llevan "Abr–May"); sin planificación, "＋"
  (abre el editor en ese curso y mes del año en curso). **Visualizar** (`verPlani`): ventana con solo lo marcado
  (eje, OAT, OA con su número, actitud, tabla con viñetas, Tiempo sin marca) y botones ✏️ Editar / ⬇ Descargar.
  **Descargar** usa el mismo Word institucional (`generarDoc(null, { modelo, curso, mes, anio })`), sin pasar por
  el editor. **Corrección:** si se cambiaba de curso o mes antes de 1,5 s, lo último escrito no se guardaba
  (`guardarAhora` comparaba con la clave nueva); ahora guarda bajo la clave que estaba en pantalla (`claveVistaObj`).
- **Prueba (local):** la tabla mostró las dos planificaciones reales de Cuarto que el PO estaba armando (octubre, y
  octubre + noviembre: en octubre se ven las dos, en noviembre "Oct–Nov"); Visualizar y Descargar (solo lectura)
  dieron "Cuarto básico · Octubre 2026", `CUARTO - OCTUBRE.docx`, Tiempo "90 minutos por sesión." sin marca y
  Recursos "• PowerPoint"…; una fila simulada de abril–mayo (sin guardar) se vio en las dos celdas con "Abr–May";
  "＋" de Quinto noviembre abrió el editor en Quinto, Noviembre 2026 sin guardar nada. Corrección: escribir y
  cambiar de mes al tiro dejó lo escrito guardado en el mes anterior (año 2099, borrado).
- **Commit:** `ffb024e` (subido). Falta: uso real. Deudas: archivo de años anteriores; plantilla por escuela.
- **Corrección (PO, 2026-10-20):** al pasar de 📚 Planificaciones a ✏️ Editar aparecía la barra de desplazamiento y
  todo se corría (regla 8b). `html { scrollbar-gutter: stable; }` reserva siempre su espacio; verificado: el
  selector queda en el mismo lugar en ambas vistas.
- **DECISIÓN del PO (2026-10-20):** el botón del editor **solo guarda**; el Word se descarga desde 📚 Planificaciones.
  Hecho: "Generar planificación .docx" → **"💾 Guardar planificación"** (`guardarDesdeBoton`: guarda al instante y
  dice "✓ Guardada. Descárgala desde 📚 Planificaciones."; avisa si no hay curso/mes o nada que guardar); la columna
  pasa a "Revisa y guarda la planificación". Probado (año 2099, borrado): guarda y no descarga nada.
- **Ajuste (PO, 2026-10-21):** el texto largo que devuelve Gemini **no se muestra**; en "Revisa y guarda la planificación"
  queda solo el informe (✓ Formato correcto…). El cuadro para pegar desde NotebookLM sigue como respaldo, plegado en
  "📋 Pegar desde NotebookLM (respaldo)" (`<details id="pasteWrap">`; al abrirlo toma el alto de su texto). Probado
  (local, Cuarto): plegado al abrir la página, el cuadro no se ve y el informe aparece igual al procesar una respuesta.
  Commit `138e47f` (subido).
- **Ajuste (PO, 2026-10-21):** al guardar con "💾 Guardar planificación", la página **vuelve a 📚 Planificaciones** y la
  recién guardada se destaca unos segundos (brillo verde y "✓ Nueva" encima de su celda, sin correr la tabla; se
  desvanece solo). `recienGuardada` = { curso, año, meses } se marca en `pintarPlanis` una sola vez y la tabla se
  desplaza hasta ella. Probado (local): guardar una de prueba en 8° diciembre volvió a la tabla con "✓ Nueva" en esa
  celda; la prueba se borró.
  Commit `b85475e` (subido).
- **Ajuste (PO, 2026-10-21): ejes solo con su nombre y a elección.** Los ejes de Música son 3 e iguales de 1° a 8°
  (Escuchar y apreciar · Interpretar y crear · Reflexionar y contextualizar). El cuadro Eje pasa de texto libre a **3
  casillas** con solo el nombre; lo marcado se guarda como antes (`campos.eje`, nombres separados por "; "), así el Word y
  Visualizar no cambian. A Gemini se le pide solo el nombre de el o los ejes, sin definiciones; si igual las manda (o en
  planificaciones guardadas con definiciones), `ejesDe` deja solo los nombres reconocidos (sin reconocer ninguno, deja el
  texto tal cual). Probado (local, sin guardar): un eje con definición quedó en su nombre; marcar/desmarcar cambia el
  eje; las planificaciones guardadas de Cuarto no se tocaron.
  Commit `022e8e6` (subido).
- **Ajuste (PO, 2026-10-21): el año no se elige.** Se planifica siempre para el año en ejercicio: el campo Año queda solo
  para mirar (`readonly`, sin borde, no recibe foco); lo pone la página (año en curso) y solo cambia al abrir una
  planificación guardada de otro año desde 📂 Guardadas.
  Commit `6c74a8b` (subido).
- **Ajuste (PO, 2026-10-21): planificaciones de varios meses en una sola celda.** En 📚 Planificaciones, una
  planificación de meses seguidos (p. ej. Oct–Nov) se muestra **una sola vez**, en una celda combinada a lo ancho de sus
  meses (con su rango y un fondo suave), para que no parezcan dos documentos. Si en alguno de esos meses el curso tiene
  otra planificación, se mantiene la vista por mes (no se pueden superponer). Probado (local, datos reales): 4° Oct–Nov,
  5° y 8° Sep–Oct quedan en una celda de 2 meses; las demás filas siguen con una celda por mes.
  Commit `a9a2117` (subido).
- **Ajuste (PO, 2026-10-21): nunca dos planificaciones del mismo curso en un mismo mes.** Causa: cada combinación de
  meses es una planificación distinta y se guarda sola; si se escribe con Octubre marcado y luego se agrega Noviembre,
  quedan "Octubre" y "Octubre y Noviembre". (Al revisar, hoy no hay ninguna repetida.) **DECISIÓN del PO** (aprueba los
  4 cambios propuestos): (1) **regla:** cada mes de un curso pertenece a una sola planificación en el año; (2) cambiar
  los meses de una planificación abierta **le cambia los meses a esa misma** (no crea otra); (3) si los meses elegidos
  ya están en otra planificación, **aviso** "Octubre ya está en la planificación Oct–Nov de 4°" con **Abrir esa**, y no
  se guarda nada mientras tanto; (4) **🗑 Eliminar** en la ventana de Visualizar.
  - **Implementación:** `plId` = la planificación en pantalla; se guarda por su id (antes, por curso + año + meses).
    `alCambiarClave({ mover })`: solo el cambio de meses marcados "mueve" (el curso, el año, 📂 Guardadas, la tabla y
    "Abrir esa" abren). Antes de abrir o mover se leen las planificaciones del curso en el año (`planisDelCurso`): si los
    meses chocan con otra, `bloqueo` + aviso "Mayo ya está en otra planificación de Primero básico (Mayo). Ábrela o
    cambia los meses." con **Abrir esa** (espacio reservado bajo 📂 Guardadas, regla 8b); `guardarAhora` y el botón 💾 no
    guardan mientras haya bloqueo. "Empezar de nuevo" borra por id. Visualizar suma **🗑 Eliminar** (confirma, borra por
    id y redibuja la tabla).
  - **Prueba (local, 1° marzo–mayo 2026, borradas al final):** escribir en Marzo la guardó; marcar Abril dejó **una sola**
    "3,4" (la misma, sin duplicar); con otra de Mayo creada aparte, marcar Mayo mostró el aviso y no cambió nada en la
    base ("3,4" y "5" intactas); "Abrir esa" abrió la de Mayo y quitó el aviso; 🗑 Eliminar desde Visualizar borró las
    dos (0 restantes) y cerró la ventana.
  - **Commit:** `4c207c5` (subido).
- **Ajuste (PO, 2026-10-21): nombre e ícono.** La pestaña del Workspace se llama **"Planificaciones"** y usa el ícono
  **🗓️** (elegido por el PO entre 🗓️ / 🗂️ / 📋 / 📑), el mismo del botón de la página (antes 📚, que es el de la
  Biblioteca) y del botón "🗓️ Planificación del mes" de Cursos.

### CJ. Bitácora — Cuaderno de música del curso (1° a 8°)
*Origen: pedido del PO (2026-10-21): "un registro de lo que se escribe en el cuaderno (físico) de la clase de música,
para cada curso, de 1ro a 8vo; mostrar un cuaderno que tenga tapas de color rosado, de manera vertical, y que se pueda
navegar por él; ahí consta la fecha, lo escrito, las imágenes coloreadas que se hayan trabajado".*
- **Necesidad:** que los niños vean qué trabajo tienen (o deberían tener) en su cuaderno; registro del profe y para la
  UTP; revisar cuadernos. Es parte de la bitácora: se anota también *después* de la clase lo que se hizo en el cuaderno.
- **Auditoría (2026-10-21):**
  - **Cursos** (`CURSOS/index.html`): histórico del curso en una página; barra superior con 📄 Planificación del mes
    (solo 1°–8°, espacio reservado). Ahí cabe un botón 📔 Cuaderno con la misma regla.
  - **Planificador** (`PORTAL/index.html`): barra de la sesión con ✍🏼 Bitácora (`abrirMemoria`, ventana `#mem-modal`).
    El cuaderno se abre desde la barra y desde la ventana de la bitácora.
  - **Editor por bloques** (`comun/editor-bloques.js`): no maneja imágenes; sirve para los textos de la hoja (mismo
    formato y 3 colores). Las imágenes van como piezas aparte de la hoja.
  - **Letras**: `comun/fuentes/` ya tiene ligada (Playwrite CL) e imprenta (Andika), sin internet (deuda BL).
  - **Supabase:** no hay tabla ni lugar para imágenes de este tipo; los buckets existentes son de la Biblioteca y de
    los audios de la bitácora → tabla y bucket nuevos (aditivo).
- **DECISIÓN del PO (2026-10-21), paso 1:**
  - Un **cuaderno rosado por curso (1° a 8°) y por año**; tapa con curso, año y "Música". Los de años anteriores quedan.
  - **Hojas libres** con fecha (no atadas a una clase): si nace del Plan o de la bitácora de una clase, parte con la
    fecha de esa clase y se puede cambiar; se ordenan por fecha.
  - Cada hoja: **texto** (letra ligada o imprenta, a elección, recordada por curso) e **imágenes** coloreadas, entre el
    texto (chica, mediana, grande) o a hoja completa. **Tipo de hoja** con interruptor: lisa / líneas / cuadros (sin
    pentagrama). Cada hoja tiene **su orientación** (vertical u horizontal), como el cuaderno real escrito girado.
  - **Cuatro formas de verlo:** (1) cerrado y vertical; (2) abierto y vertical, las dos páginas; (3) abierto y vertical,
    una página; (4) abierto y horizontal, una página. La hoja se ve como en el cuaderno físico: una horizontal en las
    formas 1–3 se ve de lado y en la 4 derecha (y al revés). Aviso "↻ Girar para leer" que cambia de forma.
  - **Mostrar/ocultar espirales.** **Pasar la hoja** lo más real posible: arrastrar la esquina (la hoja sigue al
    dedo/mouse y vuelve si se suelta a medias), clic en el borde, ← →, deslizar; sonido suave de papel (apagable);
    índice por fecha que salta pasando las hojas rápido.
  - **Zoom en la forma 3:** rueda, pellizco o + / −, siempre con la hoja centrada; con zoom se puede arrastrar para mirar
    un rincón y vuelve sola al centro al soltar; doble clic o ⟲ = tamaño normal; el zoom se mantiene al pasar de hoja.
  - **Dónde:** se arma en el **Plan** y en la **bitácora** de la clase; en **Cursos** se ve (solo lectura, con ✏️ por
    hoja). Paso 2: la Pizarra (📔 con la clase en curso, hojeando todo el cuaderno). Paso 3: celular, si se quiere.
- **Implementación (2026-10-21):** pieza compartida **`comun/cuaderno.js`** (`Cuaderno.abrir({ sb, contextoId, ctxNombre,
  anio, fecha, sesionId, crear })`) + `comun/cuaderno.css`; tabla `cuaderno_hojas` y bucket público `cuaderno-imagenes`
  en **`supabase/cuaderno.sql`** (aditivo; lo corre el PO). La hoja se dibuja a tamaño fijo (860 × 1120) y el libro se
  escala a la pantalla; forma 4 = el mismo libro girado 90°, así una hoja horizontal (`orientacion = 'h'`, contenido
  girado −90°) se lee derecha ahí y de lado en las formas 1–3. Pasar la hoja: hoja que gira en 3D sobre el espiral con
  sombra; al arrastrar, el punto tomado sigue al dedo/mouse (ángulo por coseno), y al soltar se completa si pasó la
  mitad o se lanzó rápido; clic en el borde, ← → (forma 4 también ↑ ↓), ◀ ▶ y deslizar. Sonido de papel sintetizado
  (🔈/🔇). Índice 📅 por fecha que pasa hasta 6 hojas rápido y llega. Zoom en la forma 3 (rueda, pellizco, + / −, ⟲,
  doble clic), arrastre que vuelve al centro. Lo escrito que no cabe achica la hoja. Contenido de la hoja = piezas en
  orden: textos (editor por bloques, mismas marcas) e imágenes (achicadas a 1600 px en webp al subir; chica, mediana,
  grande u hoja completa; también se pegan con Ctrl + V). Editor de la hoja: fecha (del año del cuaderno),
  Vertical/Horizontal, piezas con ▲ ▼ ✕, vista previa al lado, guardado solo, 🗑 Eliminar hoja (borra también sus
  imágenes). Preferencias en el equipo: forma, espirales, sonido, zoom; papel (lisa/líneas/cuadros) y letra
  (ligada/imprenta) por curso. Al instante entre equipos (Realtime de `cuaderno_hojas`). **Planificador:** 📔 en la
  barra de la sesión y "📔 Cuaderno" en la ventana ✍🏼 (solo 1°–8°, espacio reservado): abre en la hoja de esa clase
  (o la última), con ＋ Hoja / ＋ Nueva hoja con la fecha de la clase. **Cursos:** "📔 Cuaderno" en la barra (1°–8°),
  sin crear hojas, con ✏️ Editar hoja.
- **Prueba (local, puerto 8972, con hojas de prueba en memoria; la tabla aún no existe):** las 4 formas (tapa rosada con
  "Música · Cuarto básico · 2026"; dos páginas con interior de tapa a la izquierda; una página; horizontal con espiral
  arriba y la hoja horizontal derecha), "↻ Girar para leer" pasa de 3 a 4; arrastrar la esquina gira la hoja a −74° y al
  soltar pasada la mitad queda en el pliego siguiente; zoom con rueda a 197 % y se mantiene al saltar con el índice;
  editor: cambiar a Horizontal gira la vista previa y guarda; letra ligada en la hoja. En el Planificador, 📔 visible en
  Cuarto y el cuaderno avisa "¿se ejecutó cuaderno.sql?" mientras falte la tabla. Falta: correr el SQL, subir imágenes
  reales y probar con el dedo en pantalla táctil.
- **Commit:** `6f0f5bf` (subido). El PO corrió `supabase/cuaderno.sql` (2026-10-21).
- **Prueba con datos reales (2026-10-21, Cuarto, año 2099):** ＋ Hoja creó la fila con la fecha sugerida; texto e imagen
  (PNG achicado a webp) guardados solos; al reabrir, la hoja se leyó de Supabase con la imagen desde el bucket público;
  🗑 Eliminar hoja borró la fila y su imagen (0 filas, 0 archivos). Falta: uso real y pantalla táctil.
- **Paso 2 — el cuaderno en la Pizarra (PO aprueba seguir, 2026-10-21; diseño ya decidido en el paso 1: botón 📔 con la
  clase en curso, la Pizarra muestra el cuaderno y se hojea entero desde el Planificador; al soltarlo vuelve a su
  diapositiva).**
  - **Auditoría:** la Pizarra ya recibe copias por `BroadcastChannel` + `localStorage` (Libro: `profe-espejo-libro`,
    capa z 8600; Entrenador: `profe-espejo-entrenador`, capa z 8500; recurrentes z 9000; tiempo perdido z 9999) y llama
    `Recurrentes.alProyectar()` al mostrar algo nuevo. La Pizarra tiene `sb` y `TiempoReal`: puede leer las hojas ella
    misma (no hace falta mandar el contenido por el canal). `ClaseVivo.get().sesionId` dice si la clase en curso aquí
    es la de la sesión abierta.
  - **Diseño:** en el cuaderno abierto desde el Plan, botón **📽️ Pizarra** (solo con esa clase en curso en este
    equipo, espacio reservado). Encendido: canal `profe-espejo-cuaderno` con el estado (curso, año, forma, hoja,
    espirales, papel, letra, zoom) y un aviso por cada hoja que se pasa, para que la Pizarra la pase con la misma
    animación. La Pizarra abre el mismo cuaderno (`Cuaderno.espejoEnPizarra`) a pantalla completa, sin barras ni
    gestos, encima de la diapositiva (z 8400: debajo del Libro, el Entrenador, las recurrentes y el tiempo perdido).
    Se apaga con el mismo botón o al cerrar el cuaderno; una Pizarra abierta después lo retoma.
  - **Implementación (2026-10-21):** `comun/cuaderno.js`: botón 📽️ Pizarra (visible si `ClaseVivo.get().sesionId` es la
    sesión del cuaderno), `proyectar` / `emitirEstado` (deduplicado, también en `localStorage` `profe_espejo_cuaderno`)
    / `emitirPasar` (botones, teclas, clic en el borde, arrastre completado y la tapa); se apaga al cerrar el cuaderno,
    al salir de la página y al terminar la clase. `Cuaderno.espejoEnPizarra(() => sb, sesionId)`: abre el cuaderno con
    `espejo: true` (clase `.cdn.espejo`: sin barra ni pie, sin gestos ni teclas, sin sonido, sin guardar preferencias;
    al final una hoja en blanco en vez de "＋ Nueva hoja" para contar las hojas igual que el Plan), pasa la hoja con la
    misma animación al recibir "pasar" y se pone al día con el estado (si llega en plena animación, al terminarla).
    `PIZARRA/index.html` carga `editor-bloques` y `cuaderno` y llama `espejoEnPizarra`. Corrección: si la ventana no se
    dibuja (minimizada o detrás) la animación igual termina (respaldo con `setTimeout`); antes la hoja quedaba trabada.
  - **Prueba (local, dos pestañas, hojas del año 2099 en Cuarto, borradas al final; clase en curso simulada en la
    página):** 📽️ Pizarra visible y encendido; la Pizarra abrió el cuaderno encima (z 8400) sin barras; ▶ en el Plan
    pasó al pliego de las hojas 2–3 en ambos; forma 3 + zoom 120 % llegó a la Pizarra; forma 4 llegó girada; cerrar el
    cuaderno quitó el de la Pizarra y borró el aviso guardado. Falta: probar con el proyector y la clase real.
  - **Commit:** `a81690c` (subido).
- **Ajuste (PO, 2026-10-21): páginas en blanco y franja de la página de al lado.**
  - **DECISIÓN del PO:** botón **"＋ Página en blanco"** (deja una hoja sin fecha ni contenido justo después de la que se
    está mirando, como saltarse una página); en las formas 3 y 4 se ve **una franja de la página de al lado** para que
    los niños no pierdan la referencia.
  - **Implementación:** la página en blanco es una hoja con la pieza `{ t: 'blanco' }` (sin cambio en Supabase): misma
    fecha que la hoja en foco, creada después, así queda justo detrás; no muestra la fecha; el pie dice "en blanco" y el
    índice "Página en blanco"; el editor tiene la casilla "Sin fecha" (se puede escribir en ella o volver a ponerle
    fecha). Franja: en las formas 3 y 4 se dibuja la página anterior (antes de la primera, el interior de la tapa)
    recortada a 130 de ancho junto al espiral, un poco más apagada; el conjunto queda centrado (`translateX(65)` dentro
    del libro, también en la forma 4, donde la franja queda arriba) y los clics se calculan con ese corrimiento.
  - **Prueba (local, Cuarto, año 2099, borrado al final):** "＋ Página en blanco" desde la hoja 1 dejó la hoja 2 "en
    blanco" sin fecha; la franja muestra el borde de la hoja anterior (con su fecha cortada) a la izquierda del espiral en
    la forma 3 y arriba en la forma 4; la hoja principal cabe entera en pantalla.
  - **Commit:** `ae27235` (subido).
- **Ajuste (PO, 2026-10-21): títulos centrados.** DECISIÓN del PO: en el cuaderno, todo lo marcado como Título (H1, H2,
  H3) queda centrado solo (sin botón Centrar: el editor compartido no cambia). Solo CSS en `comun/cuaderno.css` (en la
  hoja y al escribirlo en el editor de la hoja). Probado: "# Las figuras rítmicas" y "## La corchea" centrados, el
  párrafo a la izquierda.

### CK. Evaluación de cierre de cada planificación (rúbrica en el Libro)
*Origen: pedido del PO (2026-10-21): "toda planificación debería cerrar con una evaluación, para lo cual está contemplada
una rúbrica; ese proceso debe poder seguirse por dentro de la app: cada plani tiene una rúbrica asignada y esa rúbrica
está dentro de una evaluación dentro del libro de clases del curso en cuestión".*
- **Necesidad:** que cada planificación mensual (deuda CI) termine en una evaluación real del curso, con su rúbrica, y
  poder ver desde la planificación si ya se evaluó (y cuánto falta).
- **Auditoría (2026-10-21):**
  - **Libro** (`LIBRO/index.html`): evaluaciones por curso y año (`libro_evaluaciones`: nombre, fecha, OA original,
    estado abierto/cerrado; `sesion_creacion_id` obligatorio = la clase con que se abrió el Libro). Rúbricas: plantillas
    globales (`libro_instrumento_plantillas` + `_items`, 4 niveles) que se **copian** a la evaluación
    (`libro_eval_instrumentos` + `_items`, `origen_plantilla_id`) y se asocian al OA (`libro_evaluaciones.instrumento_id`);
    la nota sale de la rúbrica. Crear una evaluación materializa la lista del curso (snapshot + reconciliación al abrir).
  - **Libros** (`LIBROS/index.html`): pestaña fija que abre el Libro de un curso sobre su clase de hoy o la última;
    recibe `ws-ir { ctx, sesion }`.
  - **Planificación** (`PLANIFICACION/index.html`): la "Evaluación" es solo texto de la tabla (Gemini); no hay vínculo.
- **DECISIÓN del PO (2026-10-21):** aprueba el diseño; **paso 1**: (1) cada planificación tiene una **Evaluación de
  cierre** (cuadro en el editor: sin evaluación / abierta con avance / cerrada) y **una sola**; (2) se crea desde la
  planificación con nombre, fecha (última clase del último mes), OA (de los marcados) y rúbrica (una plantilla), y se
  termina de crear **en el Libro** (pestaña Libros con el formulario lleno), para que la lista de estudiantes y las notas
  sigan en un solo lugar; (3) la evaluación muestra "🗓️ Planificación Oct–Nov" con enlace de vuelta; (4) la tabla de
  🗓️ Planificaciones muestra el estado por celda (📝 sin evaluación —en rojo si el período ya pasó— · ⏳ abierta x/y ·
  ✅ cerrada). Pasos siguientes: 2 = ✨ Gemini propone la rúbrica; 3 = la rúbrica como anexo del Word.
- **Diseño técnico:** columna `libro_evaluaciones.planificacion_id` (→ `planificaciones`, `on delete set null`, única
  cuando no es nula) en `supabase/planificacion_evaluacion.sql` (aditivo; lo corre el PO). La planificación deja un
  pedido en el equipo (`localStorage` `profe_libro_nueva_eval`: curso, nombre, fecha, OA, plantilla, planificación) y
  abre Libros en el curso; el Libro, al ver el pedido de su curso, abre "Nueva evaluación" lleno con un aviso; al crear,
  guarda `planificacion_id`, copia la plantilla como instrumento y la asocia al OA.
- **Implementación (2026-10-21):**
  - `PLANIFICACION/index.html`: cuadro **Evaluación de cierre** al final del editor (`pintarCierre`): sin guardar →
    "Guarda la planificación…"; falta el SQL → aviso; sin evaluación → "📝 …" + **＋ Crear evaluación de cierre**
    (`formCierre`: nombre "Evaluación de cierre · <meses>", fecha = última clase del curso en el último mes
    (`fechaCierreSugerida`), OA entre los marcados (o todos si no hay marcados), rúbrica entre las plantillas del Libro
    o "sin rúbrica por ahora") → **Continuar en el Libro →** deja el pedido (`profe_libro_nueva_eval`) y abre Libros en
    el curso; con evaluación → "⏳ nombre · fecha · x de y evaluados" o "✅ … cerrada" + **📒 Abrir en el Libro** (pedido
    `profe_libro_abrir_eval` → el Libro abre esa evaluación). Se pone al día al volver a la pestaña y cuando el Libro
    avisa (`profe_cierre_cambio`). Tabla 🗓️ Planificaciones: bajo los botones de cada planificación, "📝 sin evaluación"
    (en rojo si su último mes ya pasó) · "⏳ x/y" · "✅ evaluada" (sin el SQL, la tabla sigue sin estados). `ws-ir` con
    `meses` abre esa planificación (enlace desde el Libro).
  - `LIBRO/index.html`: con un pedido de su curso y año (< 30 min), abre "Nueva evaluación" lleno, con el cuadro
    destacado y el aviso "🗓️ Evaluación de cierre de la planificación … · rúbrica … (se carga al crear)" + "No, gracias";
    al crear: `planificacion_id` (avisa si ya tenía otra o si falta el SQL), copia la plantilla como instrumento
    (`copiarPlantillaAEval`, la misma pieza que usa "Cargar plantilla") y la asocia al OA. Detalle: botón
    "🗓️ Planificación Oct–Nov" que abre la planificación; lista: "· 🗓️ cierre de planificación".
- **Prueba parcial (local, sin el SQL aún):** la planificación de Cuarto (septiembre) muestra "Falta correr
  supabase/planificacion_evaluacion.sql"; la tabla carga igual (14 planificaciones, sin estados); el Libro de Cuarto con un
  pedido de prueba abrió "Nueva evaluación" con nombre, fecha, OA y el aviso (no se creó nada; pedido borrado); sin
  errores en la consola. Falta: el PO corre el SQL; prueba completa (crear, ligar, rúbrica, estados).
- **Commit:** `f73b852` (subido). El PO corrió `supabase/planificacion_evaluacion.sql` (2026-10-21).
- **Prueba completa (local, datos reales; planificación de prueba de 1° marzo 2026 y su evaluación, borradas al final):**
  el cuadro mostró "📝 … todavía no tiene evaluación de cierre"; ＋ Crear propuso "Evaluación de cierre · Marzo", fecha
  31/3 (1° no tiene clases en marzo: último día del mes), el OA marcado y la plantilla "Rúbrica para canto y ritmo";
  Continuar dejó el pedido; el Libro de Primero abrió "Nueva evaluación" lleno con el aviso; Crear evaluación la ligó
  (`planificacion_id`), copió la rúbrica (4 criterios, `origen_plantilla_id` = la plantilla), la asoció al OA
  (`instrumento_id`) y materializó 23 estudiantes; el detalle muestra "🗓️ Planificación Mar"; el pedido se borró. De
  vuelta: el cuadro dice "⏳ … · 31/3 · 0 de 23 evaluados" y la tabla "⏳ 0/23" en 1° marzo (las demás "📝 sin
  evaluación", en rojo las de septiembre, ya pasado); 📒 Abrir en el Libro abrió esa evaluación. Al borrar la evaluación
  se fueron su rúbrica copiada y sus notas (0 restantes). Falta: uso real (y que el PO vea el aviso rojo de las de
  septiembre).
- **Paso 2 — ✨ Gemini propone la rúbrica (PO aprueba seguir, 2026-10-21; diseño ya aprobado):**
  - **Diseño:** en "＋ Crear evaluación de cierre", junto a Rúbrica, botón **✨ Proponer con Gemini**. Se le envía lo
    de la planificación (curso, meses, ejes, OA marcados, meta, desempeños y evidencias), pasando por la misma vista
    previa que tapa nombres de estudiantes; pide 3–4 criterios con sus 4 niveles (Por lograr · Medianamente logrado ·
    Logrado · Logrado con distinción) en un formato fijo (`NOMBRE:` / `CRITERIO:` / `N1:`…`N4:`). La propuesta se revisa
    en pantalla (nombre, criterios y niveles editables, quitar o agregar criterios) y **💾 Guardar como plantilla y
    usarla** la crea en las plantillas del Libro (`libro_instrumento_plantillas` + `_items`, tipo rúbrica) y la deja
    elegida para la evaluación. Sin cambios en Supabase.
  - **Implementación (2026-10-21):** `PLANIFICACION/index.html`: `proponerRubrica` (llave de Gemini del equipo, nombres
    del curso, `vistaPrevia` para tapar, `llamarGemini`), `textoParaRubrica` (sin el relato), `parsearRubrica` (tolera
    `**`), `pintarRubProp` (tabla editable: criterio + 4 niveles, ✕ quitar, ＋ Criterio, Descartar, 💾 Guardar como
    plantilla y usarla → inserta plantilla + ítems en orden; si fallan los ítems, borra la plantilla).
  - **Prueba (local, respuesta de Gemini simulada —no hay llave en el navegador de pruebas—; planificación de 1° marzo y
    plantilla de prueba, borradas al final):** apareció la vista previa de lo que se envía (con el OA marcado, sin el
    relato); la propuesta llegó con 2 criterios y su nombre (con `**` en la respuesta); se agregó un 3.º y se guardó: la
    plantilla quedó con 3 criterios en orden y sus 4 niveles, elegida en "Rúbrica" con el aviso ✓. Falta: probarlo con
    Gemini de verdad (llave del PO).
  - **Incidente (PO, 2026-10-21): se perdió una rúbrica de Primero a medio armar** (propuesta de Gemini en "Crear
    evaluación de cierre"). Revisado: no quedó nada guardado (ni plantilla ni evaluación). **Causa:** el cuadro de cierre se
    redibujaba cada vez que la pestaña recuperaba el foco (volver desde otra pestaña o ventana, o un clic dentro de la
    página del Workspace), y eso borraba el formulario abierto con la propuesta. No se pudo intentar rescatarla de la
    pestaña del PO (la extensión de Chrome no estaba conectada). **Corrección:** `refrescarCierre()` no redibuja si el
    formulario está abierto o hay una rúbrica en revisión; la rúbrica se guarda como **borrador en el equipo** con cada
    cambio (`profe_rubrica_borrador:<planificación>`) y al volver a abrir la planificación el formulario se abre solo
    con "Se recuperó la rúbrica que estabas armando"; se borra al guardarla o al descartarla (Descartar ahora pide
    confirmar). Probado (local, planificación de prueba borrada): con la propuesta abierta y un criterio editado, el
    foco de la ventana ya no la borra; tras **recargar la página** volvió la propuesta con el texto editado.
    Commit `bb1d893` (subido).
  - **Ajuste (PO, 2026-10-21): celdas de 🗓️ Planificaciones más productivas.** Cada planificación lleva **dos botones**:
    **📄 la planificación** (menú 👁 Ver · ⬇ Descargar) y **📋 su rúbrica de cierre**: si no existe, punteado con "＋"
    (en rojo si el período ya pasó) y al tocarlo abre la planificación con "Crear evaluación de cierre" ya abierto (si
    la evaluación existe sin rúbrica, la abre en el Libro); si existe, el mismo menú 👁 Ver (ventana con la tabla
    criterios × niveles) · ⬇ Descargar (Word aparte); verde si la evaluación está cerrada; el avance va en la ayuda del
    botón. Se quitó la línea "📝 sin evaluación" y las filas son más bajas: la página **no muestra barra de
    desplazamiento** en la pantalla del Workspace. `leerRubricaDe` = lectura común de la rúbrica (Ver y Descargar).
  - **Prueba (local, datos reales sin tocarlos; pantalla de 1900 × 870):** la tabla cabe sin desplazar (alto del
    documento = alto de la ventana); 14 planificaciones con 📄 y 📋＋ (6 en rojo, las de septiembre); 📄 → menú Ver /
    Descargar → Ver abre la planificación; 📋＋ de 1° septiembre abrió el editor con el formulario de cierre lleno
    ("Evaluación de cierre · Septiembre"), sin guardar nada; con una rúbrica simulada, 📋 → Ver / Descargar → Ver
    mostró la tabla en la ventana.
    Commit `4e7e927` (subido).
  - **Ajuste (PO): la tabla quedó muy chica → que llene la pantalla disponible.** Con `body.en-planis` la vista usa todo
    el ancho; `altoPlanis()` le da todo el alto bajo el encabezado (al mostrarla y al cambiar el tamaño de la ventana) y
    las filas se reparten ese alto; letra y botones crecen con la pantalla (`clamp` según el alto). La vista ✏️ Editar
    no cambia. Probado (local): en 1900 × 870, filas de 79 y botones de 18 px, sin desplazamiento (alto del documento =
    alto de la ventana); en 1366 × 640 también cabe sin desplazar.
  - **Ajuste (PO):** sin el título "Planificaciones 2026" (el año ya está en la página) ni la raya bajo 8°, y ese
    espacio va a la tabla; **el ancho vuelve a ser el de antes** (1120): solo se aprovecha el alto.
- **Paso 3 — la rúbrica en Word (DECISIÓN del PO, 2026-10-21): en un Word aparte, con su propio botón** (no como anexo
  del Word de la planificación). Contenido: la misma cabecera institucional, "RÚBRICA DE EVALUACIÓN <año>", curso,
  período, evaluación, fecha y OA; tabla de criterios × 4 niveles (o ítem / Sí / No si es lista de cotejo), en hoja
  horizontal. Se toma de la evaluación de cierre del Libro (la copia de la evaluación, con lo que se haya ajustado allí).
  Botón **⬇ Rúbrica** en el cuadro Evaluación de cierre y en la ventana 👁 Visualizar de la tabla (solo si hay
  evaluación con instrumento). Archivo: `<CURSO> - <MES> - RUBRICA.docx`.
  - **Implementación (2026-10-21):** `descargarRubrica(pl, aviso)` en `PLANIFICACION/index.html` (lee la evaluación por
    `planificacion_id`, su instrumento —el asociado al OA o, si no, el primero— y sus ítems; arma el Word con `docx`); la
    cabecera institucional pasó a una función común `cabeceraDoc()` que usan los dos Word. Botones: "⬇ Rúbrica" en el
    cuadro de cierre (con aviso debajo) y en 👁 Visualizar (visible solo si la planificación tiene evaluación de cierre).
  - **Prueba (local; planificación de 1° marzo + evaluación con rúbrica de 2 criterios, insertadas y borradas al final):**
    "⬇ Rúbrica" descargó `PRIMERO - MARZO - RUBRICA.docx`; su contenido (leído del archivo): título, asignatura, curso,
    período, evaluación, fecha 31/03/2026, OA, instrumento y la tabla Criterio × 4 niveles con sus textos. El Word de la
    planificación sigue saliendo igual, con la cabecera de la escuela. En Visualizar el botón aparece solo con evaluación.
- **Ajuste (PO, 2026-10-21): en las vistas de una página, el cuaderno se comporta como el real.** Las páginas van de a dos
  (izquierda = atrás de una hoja, derecha = adelante de la siguiente). **DECISIÓN del PO:** entre las dos páginas del
  mismo par el cuaderno **se desliza** (pasa el espiral, no gira nada); entre pares **se da vuelta la hoja** (y la vista
  acompaña a la hoja hasta la página que corresponde); la **franja** muestra siempre la **otra página del par**, al otro
  lado del espiral. En la vista 4 (horizontal, espiral arriba) lo mismo pero hacia arriba/abajo: la izquierda queda
  arriba del espiral y la derecha abajo; la hoja gira como un calendario de pared.
  - **Diseño técnico:** en las vistas 3 y 4 se dibuja el par completo (como en la vista 2) dentro de una "ventana" que
    recorta lo que no se ve (la página enfocada + la franja de la otra junto al espiral, con margen arriba/abajo para la
    hoja que gira); deslizar = mover el par dentro de la ventana; dar vuelta = la misma hoja de la vista 2 mientras el par
    se mueve hasta la página nueva. La forma 4 gira la ventana completa. Arrastrar: dentro del par, el cuaderno sigue al
    dedo y al soltar queda en la página más cercana; entre pares, la hoja sigue al dedo como ahora.
  - **Implementación (2026-10-21):** `comun/cuaderno.js`: nueva capa `.cdn-ventana` (lleva la escala, el giro de la forma
    4, el zoom y el arrastre del zoom; en las formas 3 y 4 recorta solo de lado a lado con `clip-path`, así la hoja que gira
    no se corta arriba/abajo); `.cdn-libro` dibuja siempre el par en las formas abiertas y se corre con `translateX(−desp)`
    (`despDe`: izquierda = 0, derecha = PW − franja). `pasar`: en 3/4, hacia la otra página del par → `deslizar` (sin
    sonido de papel) y entre pares → la misma hoja de la forma 2 mientras `ponerDesp` acompaña el giro. Arrastre:
    `desliza` (el par sigue al dedo; al soltar, a la página más cercana o a la otra si se lanzó) u `hoja`. Clics: bordes de
    la página en foco; la franja lleva a su página. La otra página del par se apaga un poco (`.cdn-slot.otra`). Se quitó
    la franja anterior (siempre a la izquierda, con la hoja anterior). La Pizarra sigue igual (recibe "pasar" y hace lo
    mismo).
  - **Prueba (local, 4 hojas de prueba en memoria):** forma 3 desde la hoja 1 (derecha del primer par): ▶ dio vuelta la
    hoja y quedó la hoja 2 a la izquierda; ▶ se deslizó (sin hoja girando) a la hoja 3 a la derecha; ◀ se deslizó a la 2;
    ◀ dio vuelta a la 1. Medidas: la página en foco entra entera en la ventana y de la otra se ven solo los 130 de la
    franja, al lado que corresponde. Forma 4: la izquierda queda arriba del espiral y la derecha abajo, con la franja
    arriba; arrastrar hacia abajo desde la primera no hace nada (antes está la tapa), hacia arriba da vuelta la hoja y el
    siguiente arrastre se desliza. Forma 2 y abrir la tapa siguen igual. (Sin captura de pantalla: el panel no dibujaba.)
- **Ajuste (PO, 2026-10-21): vista 5 y barra en una línea.** **Vista 5** = el cuaderno horizontal con **las dos
  páginas** (la vista 2 girada: espiral al medio en horizontal, la página izquierda arriba y la derecha abajo; la hoja
  gira hacia arriba/abajo). Orden de los botones: 1, 2, 3, 5, 4. "↻ Girar para leer" alterna 2↔5 y 3↔4. **La barra del
  cuaderno cabe en una sola línea** (antes "＋ Página en blanco" y ✕ bajaban a una segunda línea): botones más compactos
  ("✏️ Editar", "＋ En blanco", ➰ solo con su ícono) y sin saltos de línea.
  - **Implementación:** `dosPag()` (2 y 5) y `girado()` (4 y 5) reemplazan las comparaciones con 2 y 4; la 5 es la 2 con
    la ventana girada 90°; ícono propio (dos páginas apiladas); girar alterna 2↔5 y 3↔4. Barra: `flex-wrap: nowrap`, menos
    espacio entre botones, título que se acorta si falta lugar (y desplazamiento lateral como respaldo en pantallas angostas).
  - **Prueba (local, pantalla de 1920, hojas de prueba):** botones en orden 1, 2, 3, 5, 4; la barra quedó en una línea
    (alto 49, ✕ dentro); en la 5, la página izquierda arriba y la derecha abajo; ◀ dio vuelta la hoja al par anterior;
    con foco en una hoja horizontal en la 2, "↻ Girar para leer" pasó a la 5.
  - **Commit:** `d63dc4f` (subido).
- **Ajuste (PO, 2026-10-21): rayado que se cortaba y cuadros más grandes.** En la vista 5 el rayado del PO se cortaba
  pasada la mitad de la hoja (las líneas verticales están bien, así queda el cuaderno real al girarlo). El rayado era un
  degradado repetido largo, que el navegador puede dejar de dibujar en parte al girar y escalar la hoja; pasa a ser un
  **mosaico simple** de 44 de alto (una línea por mosaico) con la franja de arriba tapada, que se dibuja igual en
  cualquier vista. **Cuadros** (DECISIÓN del PO): del mismo alto y ancho que el renglón de las líneas, **44 × 44**
  (antes 22), alineados con el texto. Probado (local): en la vista 5 las líneas cubren toda la hoja; en la 3, con
  cuadros, cada renglón de texto queda dentro de una fila de cuadros. No se pudo reproducir el corte en el navegador de
  pruebas; **el PO confirmó en su pantalla que ya no se corta** (2026-10-21). Commit `88d844a` (subido).
- **Ajuste (PO, 2026-10-21): dos márgenes rojos** en "Líneas" y "Cuadros" (antes solo uno a la izquierda en Líneas y
  ninguno en Cuadros): a 100 del borde izquierdo y a 70 del derecho (`--cdn-margenes`, la misma capa en ambos papeles);
  el texto queda entre los dos (caja de contenido de 712 a 666 de ancho). Probado (local): en Líneas se ven los dos y el
  texto largo baja de renglón antes del margen derecho; en Cuadros la hoja lleva las dos líneas rojas.
  - **Corrección (PO):** en Cuadros cada línea roja debe **reemplazar justo una línea celeste**, y las dos rojas, delgadas y
    del **mismo grosor** (la izquierda se veía más delgada que la derecha), en todas las vistas y papeles. Los márgenes
    pasan a posiciones fijas sobre la cuadrícula de 44: **86–88 y 790–792** (2 de grosor, igual que las celestes), en
    Líneas y en Cuadros; el texto va de 100 a 778.
    Probado (local, Cuadros con zoom 400 %): la línea roja izquierda ocupa justo el lugar de una celeste y tiene su mismo
    grosor; la derecha cae en 790–792, también sobre la cuadrícula.
- **Ajuste (PO, 2026-10-21): líneas nítidas en la vista 4 y zoom libre en las vistas de una página.**
  - En la vista 4 las líneas rojas se veían gruesas (la hoja girada se dibujaba borrosa: el navegador la trata como capa
    3D aunque no haya ninguna hoja girando). La profundidad 3D se activa **solo mientras una hoja gira**; quieto, el
    cuaderno se dibuja plano y nítido.
  - **Zoom** (DECISIÓN del PO, cambia la del paso 1 "arrastre que vuelve al centro"): en las vistas de una página
    (**3 y 4**) se puede acercar y **recorrer toda la hoja** arrastrando, sin salirse de sus bordes, y se queda donde se
    deja (ya no vuelve al centro). El recorrido se guarda en unidades de la hoja, así la Pizarra muestra el mismo lugar.
  - **Implementación:** `.cdn-libro.en3d` (perspectiva y 3D) solo mientras gira una hoja (al pasar y al abrir la tapa);
    zoom con `unaPagina()` (rueda, pellizco, + / −, ⟲, doble clic, teclas) en 3 y 4; `limitarPan()` acota el recorrido a
    los bordes de la hoja (12 de aire) y no vuelve al centro al soltar; `panX/panY` en unidades de la hoja y enviados a la
    Pizarra con el estado.
  - **Prueba (local):** vista 4 con Líneas, quieta: la hoja se ve nítida (sin capa 3D) y las rojas, delgadas como las
    celestes; zoom 248 % con la rueda en la vista 4; arrastrar muy lejos hacia un lado deja la hoja justo en su esquina
    (12 de aire) y al otro lado, en la esquina opuesta; en la vista 3, lo mismo hacia abajo; el zoom se mantiene.
- **Ajuste (PO, 2026-10-21): doble clic en una página de las vistas de dos páginas** (2 y 5) pasa a ver esa página sola
  (2 → 3, 5 → 4). Para que el doble clic no pase la hoja, en esas vistas el clic simple en el borde espera un instante
  (240 ms) por si es doble.
  Probado (local, 3 hojas de prueba): doble clic en la izquierda de la vista 2 → vista 3 en la hoja 2; en la derecha →
  vista 3 en la hoja 3; en la 5, arriba → vista 4 en la hoja 2 y abajo → vista 4 en la hoja 3; los dos clics previos al
  doble clic (cerca del borde) no pasaron la hoja.
- **Ajuste (PO, 2026-10-21): índice como página aparte.** El menú del índice no se veía bien (quedaba recortado dentro
  de la barra, que ahora es de una sola línea). **DECISIÓN del PO:** 📅 Índice abre una **página** sobre el cuaderno,
  **separada por meses**; cada hoja en una fila: **día y número** ("Miércoles 21"), **resumen del texto** e
  **indicación de imágenes** si las hay; se cierra con **✕** (o Esc); tocar una fila lleva a esa hoja. **Las páginas en
  blanco no se listan.**
  - **Implementación:** `.cdn-idx` (capa bajo la barra) con `abrirIndice` / `cerrarIndice`; meses en orden; fila =
    "Miércoles 21" + `resumenHoja` (líneas del texto sin marcas, unidas con " · ", hasta ~170 letras) + "🖼 n imágenes";
    la hoja en foco destacada; se omiten las hojas sin fecha (páginas en blanco). Se quitó el menú desplegable anterior.
  - **Prueba (local, 4 hojas de prueba: texto con título y viñetas, solo 2 imágenes, una en blanco, texto + imagen):**
    "septiembre" con "Miércoles 30 · Las cualidades del sonido · Altura: agudo y grave · Intensidad: fuerte y suave";
    "octubre" con "Miércoles 7 · Sin texto · 🖼 2 imágenes" y "Miércoles 21 · Cantamos Cuncuna amarilla completa ·
    🖼 1 imagen"; la página en blanco no aparece; tocar el 21 cerró el índice y llevó a esa hoja; al reabrir, esa fila
    destacada; ✕ lo cierra.

- **Ajuste (PO, 2026-10-22): una rúbrica de una evaluación se puede guardar como plantilla** (Libro). En la tarjeta de
  instrumentos de la evaluación, cada instrumento lleva **💾 Guardar como plantilla** (también con la evaluación cerrada):
  pide el nombre (propone el del instrumento), avisa si ya hay una plantilla con ese nombre y guarda una **copia** en
  Plantillas (tipo, criterios en orden y sus 4 niveles); lo que se cambie después en una no toca a la otra.
  `instrAPlantilla` en `LIBRO/index.html`. Probado (local, instrumento de prueba en memoria, plantilla borrada al final):
  quedó la plantilla tipo rúbrica con sus 2 criterios en orden y sus niveles.

- **Ajuste (PO, 2026-10-22): editores de rúbrica más amplios y con cuadros de texto grandes** (Libro: editor de la
  plantilla y ventana "Instrumento" de la evaluación). Criterio y niveles pasan de líneas sueltas a **cuadros de texto
  que crecen con lo escrito** (letra 14–15, se lee todo); los 4 niveles van uno al lado del otro con más ancho. La ventana
  del instrumento llega a 1400 de ancho (antes 660) y la página de Plantillas a 1400 (antes 1000). Probado (local, 1600
  de ancho): plantilla con cuadros de nivel de 305 de ancho que muestran todo su texto; ventana del instrumento de 1334.

### CL. Plan — el Historial al lado del Plan
*Origen: pedido del PO (2026-10-21): "el botón historial muestra el historial en el mismo espacio donde se renderiza el
plan; quiero poder ver el historial en el espacio de la presentación, porque para planificar me sirve mucho tener a la
vista el historial, pero no puedo ver las dos cosas al mismo tiempo".*
- **Necesidad:** planificar la clase mirando qué se hizo en las anteriores (Plan e Historial a la vez).
- **Auditoría:** el Historial (deuda BO) es la pestaña 🕘 de la columna izquierda (`#pane-curso`, `cargarCurso`, ✏️ por
  entrada) y reemplaza al Plan. Las columnas Presentación + Vista previa ya se tapan con capas propias (Entrenador
  mínimo `#prev-mini`, vista de clase `#clase-panel`) que siguen al ancho de la columna del Plan (`miniUbicar`).
- **DECISIÓN del PO (2026-10-21):** el Historial se abre **sobre Presentación + Vista previa** (el Plan sigue a la
  izquierda); **🕘 Historial lo abre y lo cierra** (o ✕) sin cambiar la columna izquierda; se puede abrir también **con
  la clase en curso** (tapa un momento el panel de la clase); **✏️ por entrada** como hoy. **Queda en revisión** si este
  uso es cómodo.
- **Implementación (2026-10-22):** `PORTAL/index.html`: `#pane-curso` sale de la columna izquierda a la capa
  **`#hist-lado`** (encabezado "🕘 Historial del curso" + ✕, cuerpo con su propio desplazamiento, letra un poco mayor),
  ubicada como el Entrenador mínimo (`miniUbicar`, sigue el ancho de la columna del Plan) y encima de él y del panel de
  clase (z 25). `planTab('curso')` abre/cierra (`abrirHistorial` / `cerrarHistorial`) sin tocar la pestaña activa de
  la izquierda; el botón 🕘 se marca mientras está abierto. Al abrir otra clase con el Historial abierto, se arma el
  del curso nuevo. ✏️ por entrada igual que antes.
- **Prueba (local, Cuarto, clase del 12/10, sin editar nada):** 🕘 abrió el Historial a la derecha (22 entradas),
  justo desde donde empieza la Presentación hasta el borde, con el 📋 Plan visible a la izquierda; cambiar a Pendientes
  dejó el Historial abierto; 🕘 de nuevo lo cerró y ✕ también. **PENDIENTE (PO):** revisar en uso si es cómodo.

### CM. Cursos — vista ☀ Hoy (las bitácoras del día en una página)
*Origen: pedido del PO (2026-10-22): "en Cursos necesito una vista que me permita ver las bitácoras del día, una vista
Hoy; se muestran, como si fueran una página, las bitácoras de los contextos".*
- **Necesidad:** al terminar (o durante) el día, escribir y revisar la bitácora de todas las clases del día en un solo
  lugar, sin entrar curso por curso.
- **Auditoría:** Cursos (`CURSOS/index.html`, deuda BA) arma la página de **un** curso (clases = `memorias` por sesión +
  notas). El horario del día sale de `horario` (`dia_semana` 0–3 = lun–jue, `orden`, `hora_inicio`); una clase tiene
  bitácora solo si existe su `sesion` (la crea el Planificador al abrirla: `contexto_id` + `fecha`, única).
- **DECISIÓN del PO (2026-10-22):** fila **☀ Hoy** arriba de la lista de cursos; abre una página con **todas las clases
  del día** (todos los cursos, talleres y jefaturas del horario de ese día, en orden), cada una con su bitácora
  **editable como en Cursos** (la misma bitácora del curso y del Plan); **◀ ▶** para ir a otros días; **nada más**
  (sin notas ni pendientes).
- **Diseño técnico:** las clases del día = el horario de ese día de la semana + las sesiones de esa fecha que no estén
  en el horario; si la clase aún no tiene sesión, la bitácora se ve vacía y la sesión se crea **al escribir** (igual que
  el Planificador). Mismo guardado, tiempo real y "bloque → pendiente" (a la clase siguiente de ese curso).
- **Implementación (2026-10-22):** `CURSOS/index.html`: fila **☀ Hoy** sobre General; `abrirHoy(fecha)` (horario del
  día ordenado por hora y orden + sesiones extra de esa fecha, sin General), `pintarHoy` (una sección por clase con
  "ícono + curso", **Abrir curso →** y su editor por bloques), barra con ◀ Hoy ▶ (`moverDia`), `asegurarSesion` (crea la
  sesión al primer guardado si la clase aún no la tiene), tiempo real de `memorias` también en ☀ Hoy, y se recuerda
  ☀ Hoy como última vista. Sin cambios en Supabase.
- **Prueba (local, datos reales, sin escribir nada):** ☀ Hoy (jueves 22/10) mostró Segundo, Séptimo, Kids Castigadas,
  Octavo y Castigadas en el orden del horario; ◀ → miércoles 21 con Primero y su bitácora; ◀ ◀ → lunes 19 con
  Orientación, Tercero, Cuarto y Taller de Cuerdas; "Abrir curso →" de Cuarto abrió su página en la clase del 19.
  Falta: escribir en una clase sin sesión (se crea al guardar) en uso real.
- **Ajuste (PO, 2026-10-22):** en ☀ Hoy la segunda columna no se esconde: muestra **las clases del día** ("☀ Jue 22 oct"
  arriba; punto azul = con bitácora) y al tocar una la página salta a ella; al recorrer la página se marca la clase que
  se está viendo. "＋ Nota" se oculta en ☀ Hoy (vuelve al abrir un curso). `pintarEntradasHoy`. Probado (local, jueves
  22): Segundo, Séptimo, Kids Castigadas (sin bitácora), Octavo y Castigadas; tocar Octavo llevó a su bitácora y la
  marcó; al abrir Cuarto volvió la lista por meses y "＋ Nota".

### CN. Cursos — listas de pendientes siempre plegadas
*Origen: deuda anotada por el PO (2026-10-21, Notion "Cursos: listas de pendientes siempre plegadas"); el PO pide hacerla
(2026-10-22). Solo Cursos: el Historial del Plan no muestra pendientes.*
- **Decisión del PO:** en la página de un curso, el cuadro **☑ Pendientes** del curso y los pendientes de **cada
  clase** aparecen **plegados** al abrir; se despliegan tocando su título (con la cantidad a la vista).
- **Implementación (2026-10-22):** `CURSOS/index.html`: los cuadros llevan `plegable plegado` (▸ que gira al abrir); el
  de cada clase muestra "· n" pendientes activos; un clic en el título alterna; al volver a abrir el curso parten
  plegados otra vez. Probado (local, Cuarto): "▸ ☑ Pendientes · 2" plegado, 4 clases con pendientes plegadas
  ("· 2" en la primera); clic abre y vuelve a cerrar.

### CO. 🐞 Mejoras de la app — anotar bugs e ideas al vuelo desde cualquier pendiente
*Origen: pedido del PO (2026-10-22): "un nuevo tipo de pendientes que me permita ir registrando aquí mismo las
iteraciones importantes, los bugs que necesito arreglar". No es para gestionar el desarrollo en la app: es para anotar
en contexto las ideas que aparecen en la marcha.*
- **DECISIÓN del PO (2026-10-22):** en **cualquier pendiente**, si el texto empieza con **`/bug`** o **`/mejora`**, deja
  de ser pendiente y va a la lista **🐞 Mejoras de la app** (botón corto: "🐞 Mejoras"); esa lista es una **página en
  Cursos, al final del menú, separada por una línea**. Cada anotación guarda **de dónde salió** (curso y clase) como
  etiqueta; **una sola lista** con marca 🐞 bug / ✨ mejora y filtro; **sin estados** (no se gestiona aquí). **Flujo:**
  Claude la lee al comenzar cada sesión, las pasa al Backlog de Notion y, **con aprobación previa del PO**, las borra.
- **Diseño técnico:** misma tabla `pendientes` con `categoria = 'mejora_app'` (texto libre, sin cambio en Supabase) y el
  texto con su marca 🐞 / ✨ adelante; conserva `contexto_id` y `sesion_id` de donde se escribió. Las listas de pendientes
  solo muestran `tarea_proxima`, así que la anotación sale de ellas sola. Funciona también en el celular (misma pieza,
  con la cola sin señal).
- **Implementación (2026-10-22):** `comun/pendientes.js`: `comoMejora` (texto que empieza con `/bug` o `/mejora`, sin
  confundir con "/bugs…") → al **crear** se anota directo como `mejora_app` y al **editar** un pendiente existente sale
  de las listas y se convierte (sin padre ni ☀ Hoy); aviso "Anotado en 🐞 Mejoras de la app."; en el tiempo real, un
  pendiente que cambia de categoría se quita de las listas de otros equipos. `CURSOS/index.html`: fila **🐞 Mejoras**
  al final del menú, tras una línea; página con ayuda, filtros Todas / 🐞 Bugs / ✨ Mejoras (con su cantidad), un cuadro
  para anotar directo (sin comando queda ✨) y cada anotación con su origen ("4️⃣ Cuarto · Lun 19 oct"), la fecha en que
  se anotó y 🗑. Sin cambios en Supabase.
- **Prueba (local, datos reales; anotaciones de prueba borradas al final):** crear "/bug …" en un pendiente de Cuarto
  (clase del 19/10) lo anotó como "🐞 …" sin pasar por la lista; editar un pendiente nuevo a "/mejora …" lo sacó de la
  lista y lo dejó "✨ …"; ambos aparecen en 🐞 Mejoras con "4️⃣ Cuarto · Lun 19 oct"; el filtro 🐞 dejó solo el bug;
  anotar directo dejó "✨ …"; 🗑 lo borró.
- **Regla de trabajo (DECISIÓN del PO):** al comenzar cada sesión, Claude lee 🐞 Mejoras, las pasa al Backlog de Notion
  y **pide aprobación** antes de borrarlas de la app.

### CP. Editor por bloques — un solo menú (formato + acciones del bloque)
*Origen: 🐞 Mejoras de la app (PO, 2026-10-22): "hay dos menús que aparecen, que deberían ser uno solo: uno de bold,
itálica y colores, y el otro con convertir, color, duplicar, eliminar. NECESITAMOS UN SOLO MENÚ". Notion: tarjeta
"Cursos: un solo menú (formato + acciones del bloque)".*
- **Auditoría:** `comun/editor-bloques.js` tiene dos flotantes: la barra `#eb-formato` (B I U + 3 colores, al seleccionar
  texto) y el menú `#eb-menu` del bloque (⋮⋮ / clic derecho: Convertir en, 🎨 Color, Convertir en pendiente, Duplicar,
  Eliminar). La pieza es compartida: el cambio se ve en Cursos, la Bitácora del Planificador, las Actividades del Plan y el
  Cuaderno. El celular (`tactil`) usa su propia barra sobre el teclado y no cambia.
- **DECISIÓN del PO (2026-10-24):** un menú único con la fila **B I U · A A A** arriba. Al seleccionar texto aparece
  **solo esa fila** con un **⋯** que despliega el resto; con ⋮⋮ o clic derecho se abre **completo**. Los 3 colores
  reemplazan a "🎨 Color": con texto seleccionado pintan ese texto, sin selección pintan el bloque entero.
- **Implementación (2026-10-24):** `comun/editor-bloques.js`: `abrirMenu` acepta `formato: { ids, txt, rango }` y dibuja la
  fila B I U · A A A arriba del menú; con `rango` (texto seleccionado al abrir con clic derecho o con el **⋯** nuevo de la
  barra chica) actúa sobre ese texto y el menú queda abierto; sin él, B/I/U van al bloque entero (`formatoBloques`: si el
  primero ya lo tiene, se quita en todos) y los colores pintan los bloques (`colorear`). Fuera "🎨 Color" del menú del
  bloque y del de varios bloques. Con el menú abierto la barra chica no aparece; con texto seleccionado, Supr no borra el
  bloque. `editor-bloques.css`: estilos de `.eb-m-fmt`. El celular no cambia.
- **Prueba (local, página de prueba sin datos reales):** seleccionar texto → barra chica con ⋯; ⋯ abre el menú completo
  (Convertir en, Convertir en pendiente, Duplicar, Eliminar) y azul + negrita quedaron solo en lo seleccionado
  (`Primera {3:**línea**} de prueba`); ⋮⋮ sin selección: naranjo + negrita al bloque entero (`{2:**Segunda línea**}`);
  2 bloques seleccionados: cursiva a los dos y otra vez la quita en los dos.

### CQ. Cursos — 4ª columna "Pendientes" (ocultable), alineada con las clases
*Origen: 🐞 Mejoras de la app (PO, 2026-10-22): un botón "Pendientes" en Cursos que muestra una cuarta columna a la
derecha con los pendientes que se derivan de cada sesión a la siguiente, alineados con las sesiones; sacar el plegable
"Pendientes" de cada sesión, que dificulta la lectura; parte desactivado. Notion: tarjeta "Cursos: 4ª columna
Pendientes ocultable, alineada con las clases".*
- **Auditoría:** `CURSOS/index.html` muestra arriba el cuadro "☑ Pendientes" del curso (plegado, deuda CN) y, en cada
  clase, "☑ Pendientes de esta clase" (los que tienen `sesion_id` de esa clase). Los pendientes ya traen la fecha de su
  clase (`Pendientes`), así que se pueden alinear por fecha, sin consultas nuevas. ☀ Hoy hoy no muestra pendientes.
- **DECISIÓN del PO (2026-10-24):** (1) al lado de cada clase van **los que deja para la siguiente**: los pendientes de
  las clases que vienen después de esa y hasta la próxima que aparece en la página (al lado de la última clase, todo lo
  que está para más adelante, aunque esa clase todavía no ocurra); (2) la columna **también en ☀ Hoy**; (3) el cuadro
  "☑ Pendientes" de arriba **se va a la columna**; también se quitan los plegables de cada clase. Botón en la barra,
  parte **desactivado**.
- **Implementación (2026-10-24):** `CURSOS/index.html`: botón **☑ Pendientes** en la barra (espacio reservado, visible en
  un curso y en ☀ Hoy; resaltado mientras está activo; parte apagado y no se recuerda). Activo, cada entrada pasa a dos
  partes (bitácora | columna de 320 px con línea a la izquierda). En un curso, cada pendiente va al lado de la **última
  clase anterior a la suya** (por la fecha de su clase): la más nueva tiene todo lo que viene y el ＋ (a la clase siguiente
  a ella); las demás, sin ＋. Lo que no tiene una clase anterior en la página va arriba, en "Pendientes sin una clase
  anterior" (solo si hay); en General (solo notas) ese cuadro es la lista completa con ＋. En ☀ Hoy, al lado de cada clase
  del día, los pendientes de sus clases siguientes, con ＋. Fuera el cuadro "☑ Pendientes" de arriba y los plegables de
  cada clase (con eso queda sin uso el plegado de la deuda CN). En la columna angosta, la fecha de la clase y las semanas
  van bajo el texto. El celular no cambia.
- **Prueba (local, datos reales, solo mirando):** Cuarto: apagado no se ve nada; al activar, Lun 19/10 tiene los 2 del
  lun 26/10 y el ＋, Lun 12/10 el del 19/10, Lun 28/9 los 5 del 5/10, y las clases sin pendientes quedan en blanco
  alineadas; ☀ Hoy del 19/10: Orientación 3, Tercero 1, Cuarto 2, Cuerdas 9; General: 61 en el cuadro de arriba con ＋;
  apagar lo oculta todo; sin errores.

- **Arreglo (2026-10-24, reportado por el PO):** al escribir "/bug …" o "/mejora …" en un pendiente, el guardado
  automático (600 ms sin escribir) lo pasaba a 🐞 Mejoras a mitad de escribir, cortado. Ahora `guardarTexto` no lo
  convierte en el guardado automático: pasa recién con Enter o al salir del cuadro (o al cerrar, `guardarTodo`).
  Probado: escribiendo con pausas de 1,2 s el pendiente siguió en la lista; al salir quedó "🐞 prueba … borrar" completo
  (borrado después).

### CR. Pizarra con el Entrenador encima — flechas, letra que se detiene y dos Entrenadores
*Origen: bitácoras revisadas con el PO (2026-10-24; Notion: tarjetas "Pizarra: flechas ↑ ↓ no mueven la letra y ← →
sacan de la canción", "Pizarra: con audio sonando, al salir de la pantalla la letra deja de avanzar" y "Dos sesiones del
Entrenador en la Pizarra: la última pisa a la anterior"). PO: "deberían pisarse nomás".*
- **Auditoría:** (1) en la Pizarra, las flechas iban a las diapositivas de abajo (invisibles) y, con una letra "dejada",
  ← → la soltaban; dentro de la copia, ↑/↓ cambiaban el verso solo un instante, porque el Entrenador del profe la
  devolvía a su verso cada 300 ms; además, en 15 canciones hay versos sin tiempo dentro de una letra sincronizada, y ↓
  sobre ellos saltaba de vuelta al anterior (también en el Entrenador del profe). (2) La copia en modo Scroll copia el
  desplazamiento del Entrenador del profe; si ese queda oculto (escribiendo la bitácora), deja de moverse y la Pizarra
  también. (3) Dos Entrenadores proyectando mandan su estado a la vez y la Pizarra salta entre ambos.
- **Arreglo:** (1) en la Pizarra con el Entrenador encima, ↑/↓ mueven el verso en el Entrenador del profe (o en la
  copia si ya no proyecta) y ← → no hacen nada; los versos sin tiempo se eligen sin mover el audio y el aviso de tiempo
  siguiente no los cambia. (2) Sonando una letra sincronizada, la copia centra sola su verso activo; detenida, sigue
  copiando la vista del profe. (3) El último Entrenador que proyecta manda; el anterior deja de proyectar solo.
- **Implementación (2026-10-24):** `REPERTORIO/index.html`: versos con `sinTiempo` (los de una letra sincronizada que
  no encontraron su tiempo); ↑/↓ y el clic los eligen sin mover el audio, y `entLineaManualHasta` evita que el aviso de
  tiempo siguiente cambie el verso elegido con el audio detenido. Copia (`?espejo=1`): las flechas van a `espejoTecla`
  (↑/↓ → mensaje `tecla` al Entrenador del profe si está proyectando, o el verso local si la letra quedó "dejada"; ← →
  nada); sonando una letra sincronizada, la copia centra sola su verso (`espejoSigueSola`) y solo detenida copia el
  desplazamiento del profe; el profe con la pestaña oculta no manda desplazamiento. Profe: atiende `tecla` y, si otro
  Entrenador manda `on`, deja de proyectar. `PIZARRA/index.html`: con el Entrenador encima, las flechas se pasan a la
  copia (`espejoEntrenador.tecla`) y no mueven las diapositivas.
- **Prueba (local, clase simulada solo en el navegador, sin tocar Supabase):** El Guatón Loyola: un verso sin tiempo se
  recorre con ↓ ↓ ↑ (7, 8, 7) sin volver atrás; en la copia, ↓ llevó al profe del verso 3 al 4 y → no cambió de
  canción; un segundo Entrenador proyectando el verso 12 tomó la Pizarra y el primero se apagó solo; con el profe en
  otra pestaña y la canción sonando, la copia pidió centrar cada verso (14, 15, 17… 20). No probado: la Pizarra real en
  el proyector (requiere clase en curso).

### CS. Entrenador — versos pintados guardados en la sesión y modo 📖 Lectura
*Origen: bitácora 22/10 Séptimo ("pinté algunos coros, eso debería ser función del sistema y que persista por sesión") y
PO 2026-10-24 (modo "solo lectura": ↑ ↓ por los versos, sin play con espacio ni ← →, para leer la letra sin audio).
Notion: "Entrenador: modo solo lectura (versos con ↑ ↓, sin audio)". PO: "dale con esto".*
- **Auditoría:** los versos pintados (Shift+clic, estrofa con Ctrl+Shift+clic) se guardan solo en este equipo y por
  canción suelta (`entrenador_config_<id>`); al practicar una **sesión** (repertorio del curso) cada canción parte sin
  pintar. La sesión ya guarda por canción la velocidad, el tono y los loops dentro de `canciones` (JSON), con guardado
  diferido (`entPersistirConfigSesion`): ahí cabe también lo pintado, **sin cambio en Supabase**. Teclado: ↑ ↓ mueven el
  verso y el audio, ← → cambian de canción en la sesión, espacio y K reproducen, J / L saltan 5 s.
- **Diseño:** (1) en una sesión, lo pintado se guarda en la canción de la sesión (`coloreadas`) y vuelve al abrirla, en
  este equipo y en los demás; fuera de sesión sigue como antes. (2) Botón **📖 Lectura** junto a "Letra" (se recuerda en
  este equipo hasta apagarlo): ↑ ↓ cambian de verso sin mover el audio; espacio, K, J, L, ← y → no hacen nada; al
  activarlo se pausa el audio. El botón ▶ en pantalla sigue funcionando (es un clic deliberado).
- **Implementación (2026-10-24):** `REPERTORIO/index.html`: `entGuardarColoreadosSesion` (al pintar, despintar, pintar
  estrofa o limpiar) guarda con `entPersistirConfigSesion`, que ahora escribe también `coloreadas` en la canción de la
  sesión; al abrir una canción de la sesión se cargan. Botón `#ent-btn-lectura` (estilo de los botones del header,
  naranjo activo), `entLectura` en `localStorage` (`profe_ent_lectura`); con él, el teclado solo recorre versos
  (`entNavVerso(dir, true)`, sin mover el audio) e ignora espacio, K, J, L, ← y →; ↑ ↓ desde la Pizarra respetan el modo.
- **Prueba (local, sesión real Cuarto 2026, deshecho al final):** pintar el primer verso de El Dinosaurio Anacleto lo
  guardó en la sesión (`coloreadas: [0]` en Supabase) y al recargar volvió pintado; despintarlo dejó `coloreadas: []`.
  📖 Lectura: ↓ ↓ llevó al verso 2 con el audio en 0:00; espacio, K, → y L no reprodujeron ni cambiaron de canción.
- **Ajuste (2026-10-24, PO):** también se guardan en la sesión los **versos y estrofas escondidos** (`ocultas`): Alt+clic,
  Alt+doble clic y el botón "Letra" guardan con `entGuardarMarcasSesion` (antes `entGuardarColoreadosSesion`) y al abrir
  la canción de la sesión vuelven escondidos. El botón "Letra" ahora queda marcado al abrir una canción con versos
  escondidos (dos líneas antiguas lo apagaban siempre). Probado con Cuarto 2026: escondida la primera estrofa de
  Anacleto, al recargar volvió escondida con "Letra" marcado; mostrada otra vez (`ocultas: []`).
- **Ajuste (2026-10-24, PO, primera aplicación de la regla 11):** el verso escondido que se deja leer tenue al pasar el
  mouse (antes solo en el Entrenador mínimo del Plan) ahora vale en **todos** los Entrenadores del profe
  (`body:not(.espejo) .ent-lyric-line.oculta:hover`); la copia de la Pizarra no cambia. Lugares revisados (ver
  `LUGARES_DE_USO.md`): Biblioteca, sesión del curso, canción del Plan, mínimo y tecla T → sí; copia en la Pizarra → no, a
  propósito (lo ven los estudiantes). Pendiente de decisión del PO: Alt+clic dentro de la copia de la Pizarra.
- **Ajuste (2026-10-24, PO: "que funcione"):** Alt+clic y Alt+doble clic dentro de la copia de la Pizarra se le pasan al
  Entrenador del profe (mensaje `alt`, igual que las flechas), que esconde o muestra y la copia lo sigue; si el profe ya
  no proyecta (letra dejada), se hace en la copia. `entAltLinea` reúne la lógica del verso / estrofa. Probado con dos
  pestañas (clase simulada en el navegador): Alt+clic en la copia escondió el verso 2 y siguió escondido; otro Alt+clic
  lo mostró.

### CT. 🔴 Puntero en la Pizarra — mostrar a qué parte me refiero
*Origen: PO 2026-10-24: "en el mini entrenador del planer estoy haciendo referencia a cierta parte de la canción y ocupo
el mouse para mostrar eso, pensando en que el mouse se ve en la pizarra y claramente no se ve… no tiene que ser un
mouse… habría que pensar en qué otras partes del ecosistema necesitaríamos una funcionalidad tal". Notion: "Puntero en
la Pizarra: mostrar a qué parte me refiero".*
- **Auditoría:** todo lo que se proyecta desde la pantalla del profe (LUGARES_DE_USO.md): letra del Entrenador (completo,
  mínimo; copia `?espejo=1`), diapositivas (Vista previa y vista de clase del Plan → Pizarra), Cuaderno, Libro
  proyectado, Pasar lista, Metalófono / ritmos del Entrenador. Las pantallas miden distinto: la posición se manda
  relativa a lo señalado (verso + posición dentro del verso; diapositiva + posición proporcional).
- **DECISIÓN del PO (2026-10-24):** se enciende con un **botón 🔴 Puntero** (solo con la clase en curso); en la Pizarra
  se ve un **punto láser rojo** con estela corta, que se desvanece al dejar de mover el mouse; se parte por la **letra**
  (Entrenador completo y mínimo) y las **diapositivas** (Vista previa y vista de clase); después Cuaderno, Libro, Pasar
  lista y Metalófono.
- **Diseño técnico:** pieza nueva `comun/puntero.js` (`Puntero`): estado encendido compartido entre pestañas del equipo
  (`localStorage` + evento `storage`), emisor (posición relativa, máx. una vez por cuadro) y receptor que dibuja el punto
  (canal `profe-puntero`, misma computadora, sin internet). Emisores: Entrenador del profe (solo mientras proyecta) y
  Plan (solo sobre la diapositiva marcada "en Pizarra"). Receptores: copia del Entrenador (letra) y Pizarra
  (diapositiva, solo si no hay Entrenador encima).
- **Implementación (2026-10-24):** `comun/puntero.js` (nombre `Puntero` revisado en todo el repo: libre). Entrenador
  (`REPERTORIO/`): botón `#ent-btn-puntero` "🔴 Puntero" junto a 📽️ Pizarra, con espacio reservado y visible solo
  mientras se proyecta; el emisor manda verso (`orig`) + posición relativa dentro del verso (entre versos, el más
  cercano); la copia (`?espejo=1`) dibuja el punto. Plan (`PORTAL/`): botón 🔴 al lado de 🔔 (con la clase en curso),
  emisor sobre la diapositiva marcada `en-pizarra` en la Vista previa y en la vista de clase. Pizarra: dibuja el punto si
  el aviso es de su diapositiva actual y no hay Entrenador encima. Encendido compartido entre pestañas del equipo.
  Los avisos salen a lo más cada 25 ms (con intervalo y no por cuadro de animación, para que no se detengan con la
  ventana tapada).
- **Prueba (local, clase simulada solo en el navegador; Pizarra y Plan de una clase pasada solo mirando):** letra: el
  mouse en el verso 3 al 25 % dejó el punto en la copia en (331, 266), con el verso en (332, 267), y se desvaneció a los
  1,5 s; diapositiva: un aviso de la diapositiva 0 al (50 %, 25 %) quedó en (512, 212) de la Pizarra (esperado 512, 213);
  un aviso de otra diapositiva no lo mostró; Plan: el mouse sobre la diapositiva "en Pizarra" mandó `diapo 0 0.30 0.60`
  y al apagar avisó "fuera". No probado: proyector real.
- **Lugares de uso (regla 11):** Entrenador completo, mínimo del Plan, canción del Plan y sesión → sí (mismo archivo);
  copia de la Pizarra → receptor; Pizarra con la tecla T → no tiene botón visible sin proyectar (se elimina); Cuaderno,
  Libro, Pasar lista y Metalófono → fase 2 (decisión del PO).

### CU. "La bitácora cambió en otro equipo mientras escribías" con un solo computador
*Origen: bitácora 15/10 Segundo ("aparece mucho y no sé si tengo otra sesión abierta… es molesto") y PO 2026-10-24.
Notion: "\"La bitácora cambió mientras escribías\" aparece con un solo computador".*
- **Auditoría:** al guardar, cada página anota la hora del guardado para reconocer su propio aviso al instante (eco) que
  vuelve de Supabase; pero anota **solo el último**. Con internet lento, el eco de un guardado anterior llega cuando ya
  se guardó otra vez y se sigue escribiendo: no coincide con la hora anotada, el texto difiere y se avisa "cambió en
  otro equipo". Supabase no cambia la hora (se revisó: conserva la de la app). Mismo método en: bitácora ✍🏼 y por
  actividad del Plan, actividades del Plan, Cursos y Cuaderno; las **diapositivas** del Plan no reconocen su eco en
  absoluto (cualquier eco tardío mientras se escribe avisa "las diapositivas cambiaron…"). El celular (Cursos) ya lo
  hace bien: recuerda todos sus guardados recientes.
- **Arreglo (regla 11, todos los lugares):** pieza `TiempoReal.propios()` en `comun/tiempo-real.js` que recuerda los
  últimos 30 guardados (por hora o por texto); cada lugar anota cada guardado y descarta como propio el eco de
  cualquiera de ellos. Diapositivas: por el texto enviado.
- **Implementación (2026-10-24):** `TiempoReal.propios()` (últimos 30; por fecha-hora, que compara igual aunque venga
  escrita distinto, o por texto). Usado en: Plan — bitácora ✍🏼 y por actividad (`memPropios`), actividades
  (`planPropios`), diapositivas (`presPropios`, por el texto enviado); Cursos (`curPropios`); Cuaderno (`propiosCdn`).
  El celular ya tenía su propio conjunto (`enviados`), sin cambios.
- **Prueba (local, Cursos de Cuarto, sin guardar nada):** con dos guardados anotados, el eco tardío del primero (texto
  distinto, entrada con cambios sin guardar) no avisó; un cambio con otra hora sí avisó "cambió en otro equipo".
  `propios` reconoce la misma hora escrita de otra forma y olvida la más vieja al pasar el máximo.
- **Lugares de uso (regla 11):** los seis lugares que muestran el aviso o reciben ecos (Plan ×3, Cursos PC, celular,
  Cuaderno) quedan con el mismo método.
- **Arreglo (2026-10-24, reportado por el PO en clase: "no aparece, estoy en el entrenador mínimo"):** el botón 🔴 del
  Entrenador solo se mostraba mientras ese Entrenador proyectaba, y la decisión del PO era "solo con la clase en
  curso" (como en el Plan). Ahora se ve con la clase en curso, igual que 📽️ Pizarra; el punto se dibuja mientras ese
  Entrenador proyecta (el título del botón lo explica). Probado: sin clase, oculto; con clase y sin proyectar, visible.
- **Arreglo (2026-10-24, reportado por el PO: "sobre diapos sí se ve; sobre entrenador no"):** la copia de la Pizarra
  esconde todo lo que cuelga directo del `body` salvo la letra (`body.espejo > *:not(...) { display: none }`), y el punto
  se agregaba ahí: quedaba dibujado pero invisible. La prueba anterior miraba solo su opacidad y posición, no si se veía.
  Ahora `puntero.js` cuelga el punto y la estela del `<html>`, fuera del `body` (vale para cualquier página). Además, en
  la letra el punto se ubica por la **letra (carácter)** bajo el mouse (`punteroLetraEn` / `punteroRectLetra`): en la
  Pizarra la letra es más grande y la proporción del verso no caía sobre la misma palabra. Probado: la "g" de "guatón"
  está en (580, 325) en la copia y el punto cayó en (579, 325), visible (captura).
- **Validación del PO (2026-10-24):** en la Pizarra real el punto se ve sobre la letra (Entrenador mínimo) y sobre las
  diapositivas. Queda la fase 2.
- **Fase 2 — auditoría (2026-10-24):** Pasar lista (mismo tablero en el Plan y en la Pizarra, tarjeta por estudiante
  `data-id`), Cuaderno (mismo cuaderno, misma hoja, zoom y desplazamiento), Metalófono del Entrenador (misma copia de las
  placas `data-midi`) y Participación del Libro (mismo tablero, tarjeta `data-eid`): en los cuatro se puede ubicar el
  punto sobre lo mismo. Evaluaciones y Entregas del Libro proyectan una lámina distinta a la pantalla del profe: quedan
  fuera. El Metalófono suelto (pestaña) no se proyecta: no aplica.
- **Decisión del PO (2026-10-24):** **un solo botón 🔴, el de la barra del Plan**, para todos los casos (letra,
  diapositivas, Pasar lista, Cuaderno, Metalófono, Participación); se quita el botón 🔴 Puntero del Entrenador. Pasar
  lista y el Cuaderno tapan la barra y la Participación está en la pestaña 📒 Libros: se enciende antes y puede quedar
  encendido toda la clase (el punto solo aparece al mover el mouse sobre lo proyectado).
- **Implementación fase 2 (2026-10-24):** `Puntero` admite varios receptores por página (el primero que ubica el aviso lo
  dibuja) y suma `relativo` / `enElemento`. Emisores: Pasar lista (`asistencia.js`, tarjeta `data-id`), Cuaderno
  (`cuaderno.js`, página a la vista: por id de hoja o por orden, solo proyectando), Metalófono del Entrenador (placa
  `data-midi` dentro de su marco, solo proyectando) y Participación del Libro (`ppro-tile` `data-eid`, solo proyectando
  a la Pizarra; el Libro carga ahora `puntero.js`). Receptores en la Pizarra (Pasar lista, Participación, Cuaderno) y en
  la copia del Entrenador (Metalófono). Fuera el botón "🔴 Puntero" del Entrenador.
- **Prueba fase 2 (local, sin clase):** avisos enviados a mano a la Pizarra de prueba: Pasar lista (tarjeta 8 al 25 %):
  punto en (433, 320,5), esperado (433, 321); Participación (tarjeta 6 al centro): (837, 317,5), esperado (837, 318);
  Cuaderno de Primero (hoja con dibujo, 50 % · 30 %): (756,6, 256,6), esperado (757, 257); Metalófono de la copia
  (placa 94): (542,9, 225,4), esperado (543, 225). Visible en captura en los cuatro. Entrenador sin el botón y Libro sin
  errores al cargar. Hallazgo: en `asistencia.js` y `libro-proyeccion.js` el nombre `CSS` es su hoja de estilos (se usa
  `window.CSS.escape`). No probado: el emisor con el mouse real y el proyector.

### CV. Plan — el recurso de una actividad se abre como en la Presentación
*Origen: 🐞 Mejoras (Segundo, clase del 22/10/26), PO 2026-10-24. Notion: "Recurso de una actividad: abrirlo como en
Presentación, no en pestaña nueva".*
- **Auditoría:** el chip de una canción o recurso en la card de la actividad (columna Plan) llama `abrirCancionCurso`,
  que abre el Entrenador del curso en una pestaña del Workspace; el mismo chip en el cuadro de la actividad de la
  Presentación llama `abrirMini` (Entrenador mínimo sobre Presentación + Vista previa y, con la clase en curso, la letra
  en la Pizarra). La vista de clase ya usaba `abrirMini`.
- **Decisión del PO (2026-10-24):** que el chip del Plan haga lo mismo que el de la Presentación.
- **Implementación:** el clic del chip en la card llama `abrirMini(cancion, actividad, asset)`.
- **Lugares de uso (regla 11):** chip en la card del Plan, chip del cuadro de la Presentación y panel de la vista de
  clase: los tres abren ahora el Entrenador mínimo. `abrirCancionCurso` quedó sin uso y se retiró (regla 10).

### CW. Pizarra — reloj de tiempo perdido visible pero detenido
*Origen: PO 2026-10-24. Notion: "Pizarra: reloj de clase visible pero detenido".*
- **Auditoría:** el 🎮 de la barra del Plan (y Ctrl + Shift + Espacio) echa a correr o detiene el tiempo perdido
  (`ClaseVivo.togglePerdido`). La Pizarra lo muestra en grande, parpadeando, solo mientras corre (`#clase-perdido`); al
  detenerlo desaparece. No hay forma de dejarlo a la vista quieto.
- **Decisión del PO (2026-10-24):** el 🎮 abre un menú que reúne todo: echar a correr / detener y mostrarlo u ocultarlo
  en la Pizarra.
- **Implementación:** `ClaseVivo` guarda `perdidoVisible` en el estado de la clase (`verPerdido(on)`). La Pizarra lo
  muestra si corre (parpadea, como hoy) o si está visible (quieto, sin parpadear, en rojo). Menú del 🎮 en el Plan:
  ▶ Echar a correr / ⏸ Detener y el interruptor 👁 En la Pizarra (Visible / Oculto); mientras corre, se ve siempre.
  El atajo Ctrl + Shift + Espacio sigue igual.
- **Lugares de uso (regla 11):** el 🎮 solo existe en la barra del Plan; el contador solo en la Pizarra.

### CX. Cancionero en la Pizarra — 🎲 al azar y revisar que se vean todas las canciones
*Origen: bitácora 08/10 Séptimo ("se pelean por la siguiente canción") y PO 2026-10-24. Notion: "Cancionero en la
Pizarra: botón 🎲 al azar + revisar que se vean todas las canciones".*
- **Auditoría:** con la lista de la sesión (☰) abierta en el Entrenador del curso, la Pizarra muestra las canciones como
  tarjetas (`espejoCancionero`). Prueba con la sesión más larga (Séptimo, 15 canciones) a 1024 × 768: se ven las 15,
  ninguna cortada. El Entrenador mínimo del Plan no tiene cancionero.
- **Decisión del PO (2026-10-24):** 🎲 sortea y abre: en la Pizarra las tarjetas se iluminan una tras otra unos 3 s
  (como el 🎲 de Participación), se detiene en una y el Entrenador la deja lista para tocar. No repite las canciones ya
  sorteadas en esta clase (salvo que ya hayan salido todas).
- **Lugares de uso (regla 11):** el 🎲 va en la lista de la sesión del Entrenador (Biblioteca y pestaña de la sesión
  del curso); la animación, en la copia de la Pizarra. El Entrenador mínimo no tiene lista (no aplica).
- **Prueba CW (local, sin publicar clase):** Pizarra con el tiempo detenido y "visible": se ve 01:23 quieto, sin
  parpadear; oculto: desaparece; corriendo: parpadea como antes. Menú del 🎮 en el Plan: se ve completo bajo el
  contador; ▶/⏸ y el interruptor cambian sin cerrarlo.
- **Implementación CX:** botón "🎲 Al azar" en la cabecera de la lista de la sesión (`entSortear`): elige entre las que
  no han salido hoy en esa sesión (`localStorage profe_sorteo_<sesión>_<fecha>`; si salieron todas, parte de nuevo; nunca
  la que está puesta), recorre todas en desorden frenando 3 s, abre la elegida y 2 s después cierra la lista (la Pizarra
  pasa a la letra). El estado del sorteo viaja en el espejo (`sorteo`) y la Pizarra lo anima con su propio reloj.
- **Prueba CX (local):** Séptimo: recorrió 13 canciones, cayó en la elegida (late), la abrió, cerró la lista y el
  segundo sorteo no repitió. Copia de la Pizarra con 15 tarjetas: recorrido en amarillo y la elegida latiendo, visible.

### CY. Libro — nombre sin apellido cuando el repetido se retiró · "OA:" como objetivo
*Origen: bitácora 08/10 Séptimo (dos Ludmila, una se retiró) y PO 2026-10-24. Notion: "Libro: nombre con apellido
aunque ya quede un solo estudiante con ese nombre" y "Objetivo: \"OA:\" funciona igual que \"O:\"".*
- **Auditoría:** el Libro contaba los nombres repetidos con toda la matrícula del año, retirados incluidos
  (`cargarNombresRepes`). Pasar lista, Evaluar del celular y el tablero de Participación (abierta) ya contaban solo a los
  activos. El objetivo se reconocía solo con "O:" (`EditorBloques`, opción `objetivo`; "📥 Traer lo del mes" de
  Planificaciones).
- **Decisión del PO (2026-10-24):** si hay dos nombres iguales se muestran con apellido; si uno se retira de la escuela,
  la otra se muestra sin apellido. "OA:" funciona igual que "O:".
- **Implementación:** `cargarNombresRepes` cuenta solo la matrícula activa (talleres: pertenencias, sin cambio).
  `esObjetivo` acepta "O:" u "OA:"; en Planificaciones, "OA:" llega al relato como "Objetivo de aprendizaje (OA)". Texto
  de ayuda del Plan actualizado.
- **Lugares de uso (regla 11):** nombres → Libro (todas sus vistas usan `nombresRepes`); Pasar lista, Evaluar y
  Participación ya seguían la regla. Objetivo → actividades del Plan (editar y vista de clase, misma pieza) y
  Planificaciones.
- **Prueba:** Séptimo: antes salían con apellido "Ludmila" y "Jacinta"; ahora solo "Jacinta" (dos activas). Editor:
  "OA: …" y "O: …" destacados, "OAX: …" no.

### CZ. Pizarra — revisar el resaltado de versos y estrofas proyectado
*Origen: bitácora 15/10 Segundo ("resaltado de versos y estrofas parece que no funciona bien con proyección en
Pizarra"). Notion: "Pizarra: revisar resaltado de versos y estrofas en proyección". El PO no recordaba el detalle;
acordado (2026-10-24): reproducir, arreglar solo lo que falle.*
- **Prueba (local, sin clase: el Entrenador de Segundo emitiendo a mano a una copia `?espejo=1`, sin guardar nada):**
  verso pintado (Shift + clic), estrofa (Ctrl + Shift + clic), verso activo pintado (rojo), Diapositiva, sonando 12 s
  con la copia siguiendo sola, cambio de canción, borrar todo (Shift + doble clic): la copia muestra siempre los mismos
  versos pintados y el mismo verso activo (comparado verso a verso y en captura). Desde el 15/10 cambiaron esta parte CR
  y CS; el pintado no se pudo hacer fallar.
- **Hallazgo y arreglo:** al volver de Diapositiva a Scroll, la lista de la sesión (☰) se abría sola aunque estuviera
  cerrada; proyectando, la Pizarra pasaba de la letra al cancionero (tarjetas) sin pedirlo. Ahora se reabre solo si
  estaba abierta al pasar a Diapositiva (`entSetViewMode`). Probado: abierta → ida y vuelta → abierta; cerrada → ida y
  vuelta → cerrada.
- **Lugares de uso (regla 11):** el cambio es del Entrenador (Biblioteca y pestaña de la sesión del curso); el mínimo
  del Plan no tiene lista; la copia de la Pizarra no está en modo sesión.

### DA. Entrenador — volumen en la barra y desde el celular
*Origen: bitácora 13/10 Sexto y PO 2026-10-24. Notion: "Entrenador: barra de volumen y control de volumen desde el
celular".*
- **Auditoría:** el Entrenador no tiene control de volumen. Suenan tres cosas: la canción (elemento de audio, o el
  tono cambiado por `entPitchCtx`), los ritmos (`ritmo-render.js`, sus buses salen directo a los parlantes) y el
  Metalófono del Entrenador (su marco, con Tone.js). La copia de la Pizarra siempre va muda. El celular y el PC son
  equipos distintos: solo se pueden hablar por internet (Supabase); ya existe un canal así (Pizarra remota,
  `pizarra:<sesión>`), sin tablas.
- **Decisión del PO (2026-10-24):** el volumen aplica a **todo** lo que suena en el Entrenador, **incluidos los
  ritmos** (autoriza tocar el motor de ritmo protegido, solo para esto); en el celular, **🔊 Volumen en el inicio con la
  clase en curso**.
- **Diseño:** pieza `comun/volumen.js` (`Volumen`): nivel 0–100 y silencio, recordado en el equipo (`localStorage`,
  todas las pestañas al tiempo); con la clase en curso escucha y avisa por un canal de Supabase sin tablas
  (`profe-volumen`), así el celular lo cambia y ve el nivel del PC. Entrenador: barra 🔊 (ancho fijo) junto a la
  velocidad; aplica el nivel a la canción, a los ritmos y al Metalófono. Motor de ritmo: un solo nodo de volumen a la
  salida (`RITMO_UI.volumen(v)`), sin tocar tiempos ni sonidos. Celular: botón 🔊 VOLUMEN con − / + / 🔇 y la barra.
- **Lugares de uso (regla 11):** Entrenador de la Biblioteca, de la sesión del curso y mínimo del Plan (mismo archivo,
  mismo nivel); copia de la Pizarra: sigue muda.
- **Implementación (2026-10-24):** `comun/volumen.js`; Entrenador: barra 🔊 (118 px fijos) junto a la velocidad,
  `entAplicarVolumen` (audio, `entPitchSalida` para el tono cambiado, `RITMO_UI.volumen`, `Tone.Destination` del
  Metalófono); `ritmo-render.js`: `salidaGeneral` + `volumen(v)` (los buses pasan por un nodo más; tiempos y sonidos
  iguales), cargado como `?v=da1`; celular: tarjeta 🔊 VOLUMEN en "En clase" (`MOVIL/index.html`), `volumen.js` en la
  lista sin señal (`sw-movil.js`, copia v7). Mientras se toca en el celular, las respuestas atrasadas del PC no pisan lo
  tocado (1,5 s) y luego se pide el nivel real.
- **Prueba (local; la clase solo simulada en la memoria de la pestaña del PC, sin publicarla):** canción 60/30/silencio
  → volumen del audio 0,6 / 0,3 / 0; ritmo: un solo nodo a los parlantes, 0,40 → 0,80 al cambiar sonando; Metalófono:
  50 % = −6 dB, silencio = mudo; celular ↔ PC: el celular mostró "PC: 100 %", tres "−" rápidos → PC 70 % (audio 0,7),
  🔇 → "en silencio", de nuevo → 70 %. Captura del celular y de la barra. No probado: dos equipos reales y el proyector.

### DB. Entrenador — canción sin audio: fuera todo lo de audio
*Origen: PO 2026-10-24 ("le doy a play y cambia a pausa, pero nada más… algo debería pasar").*
- **Auditoría:** 35 canciones de la Biblioteca tienen letra y no tienen audio (Melodía ni Karaoke). En ellas el ▶ solo
  cambia a ⏸ (`entrenadorTogglePlay` llama `play()` sobre un audio vacío). El modo 📖 Lectura no cambia el reproductor:
  lo deja a la vista y ▶ reproduce.
- **Decisión del PO (2026-10-24):** sin audio, con la letra abierta, desaparece todo lo que tiene que ver con el audio,
  sin que la barra se mueva: barra de avance, tiempo, ⏪ ▶ ⏩, velocidad, Pitch, 🎤 Melodía/Karaoke, Sync, 🔊 y ⟳ loops.
  Quedan Letra, Lectura, Editar, 🔎, Scroll/Diapositiva, 📽️ Pizarra y la lista. Espacio no hace nada; ↑ ↓ pasan de
  verso como en Lectura; ← → siguen cambiando de canción. Ritmos y Metalófono de la canción conservan su ▶.
- **Implementación:** clase `sin-audio` en el Entrenador (`entPintarSinAudio`, al abrir una canción y al cargar cada
  recurso): lo de audio queda invisible con su espacio reservado (regla 8b); el panel de loops se cierra.
- **Lugares de uso (regla 11):** Entrenador de la Biblioteca, de la sesión del curso, mínimo del Plan (mismo archivo).
- **Prueba (local, sesión de Segundo, sin guardar nada):** La vicuñita (sin audio): reproductor de abajo oculto, Pitch,
  velocidad y 🔊 ocultos con su espacio; ↓ pasó al verso 1; Espacio no hizo nada. La Señora Interesante (con audio): todo
  a la vista y en las mismas posiciones (los botones de arriba no se movieron un píxel entre una y otra). Captura.
- **Ajuste del PO (2026-10-24, "está bien y es deseable, pero feo"):** el reproductor de abajo **desaparece** (la letra
  ocupa ese espacio) y lo de audio de la barra de arriba queda **deshabilitado** (atenuado, sin responder, en su lugar).
  Probado: la letra llega al borde inferior (720 de 720); Pitch, velocidad, 🔊 y Sync al 35 %. Captura.

### DC. Entrenador — reproductor en una sola franja
*Origen: PO 2026-10-24 ("revisa cómo se ven los controles de audio en el entrenador, son feísimos: ¿por qué?").*
- **Auditoría (captura):** (1) ⏪ ⏩ son emojis: Windows los dibuja como cuadros azules con brillo, sin los colores del
  Entrenador; (2) dos franjas (barra de avance + tiempo solo en otra línea, y debajo, tras una raya, los botones): ~95 px
  para poco; (3) la barra de avance es una línea de 6 px sin punto; (4) estilos mezclados (círculo naranjo, cuadros
  azules, el 🔊 emoji y la barra del navegador del volumen de DA).
- **Decisión del PO (2026-10-24):** una sola franja con ⏪ ▶ ⏩ dibujados en el estilo del Entrenador, tiempo, barra de
  avance con punto para arrastrar, duración y el volumen al final (se baja de la barra de arriba).
- **Implementación:** `#ent-controles` = una fila: botones con íconos SVG (`entIcono`), ▶/⏸/■ por `entPintarPlay`,
  tiempo actual y duración a los lados de la barra (`entPintarTiempo`), punto que sigue al avance y se arrastra
  (`entrenadorSeek` con puntero), volumen con ícono dibujado y barra propia (relleno naranjo). Tema claro y oscuro. Sin
  audio (DB) la franja sigue desapareciendo.
- **Lugares de uso (regla 11):** Entrenador de la Biblioteca, de la sesión del curso y mínimo del Plan (mismo archivo);
  la copia de la Pizarra no muestra el reproductor.
- **Prueba (local, La Señora Interesante, sin guardar nada):** franja de 57 px (antes ~95) con ⏪ ▶ ⏩ dibujados,
  "0:02" · barra con punto · "2:28" · volumen; ▶ → ⏸ al reproducir y de vuelta; el punto sigue el avance; volumen al
  40 % pinta su barra hasta la mitad; tema claro (captura) y oscuro (colores revisados). Sin audio la franja no aparece.
- **Ajuste del PO (2026-10-24, "no sirven, sácalos"):** fuera ⏪ ⏩ (saltaban 10 s). Siguen J / L (5 s) y ↑ ↓ por verso.
- **Ajuste del PO (2026-10-24, "me arrepentí; devuélvelos"):** vuelven dos botones con otra función: ⏮ al comienzo de
  la canción (audio a 0, sin verso activo, letra arriba) y ⏭ al primer verso de la estrofa siguiente a la del verso
  activo (`entIrAlComienzo`, `entSiguienteEstrofa`). Probado (La Señora Interesante): ⏭ → verso 0 (0,1 s), ⏭ → verso 5,
  estrofa 2 (17,6 s); ⏮ → 0,0 s sin verso activo.

### DD. ✉️ Mensajes — qué decirle a quién (/mensaje en cualquier pendiente)
*Origen: bitácora 22/10 Séptimo ("iterar mensajes a profes") y PO 2026-10-24. Notion: "Mensajes pendientes para
personas específicas".*
- **Auditoría:** los pendientes (`comun/pendientes.js`) ya reconocen comandos al comienzo: `/bug` y `/mejora` sacan
  el texto de la lista y lo anotan en 🐞 Mejoras (categoría `mejora_app`), recién al terminar de escribir (Enter o
  salir). El cuadro del pendiente es de varias líneas; hoy Enter termina.
- **Decisión del PO (2026-10-24):** `/mensaje` en cualquier pendiente: primero el destinatario, Enter, el mensaje y
  Enter final. Se ven en el **Dashboard** (pestaña ✉️, junto a Hoy / Todos / Apoderados) y en el **celular sin clase**.
- **Diseño:** sin cambios en Supabase: misma tabla `pendientes`, categoría `mensaje`, texto = "destinatario⏎mensaje"
  (conserva el curso y la clase donde se escribió). Pieza `comun/mensajes.js` (`Mensajes`) + `comun/mensajes.css`:
  lista agrupada por persona, ✓ Dado (queda en gris y se deja de ver a las 2 semanas, como los pendientes), ✕ borrar,
  al instante entre equipos (Realtime de `pendientes`, ya activo). En el pendiente, con `/mensaje` el primer Enter baja
  de línea y el segundo lo envía; si queda sin mensaje, sigue como pendiente (no se pierde).
- **Lugares de uso (regla 11):** todo cuadro de pendientes (Dashboard, Plan, Bitácora, Cursos, celular) por la pieza
  compartida; la lista en Dashboard y celular (sin clase).
- **Implementación (2026-10-24):** `pendientes.js`: `partesMensaje` / `comoOtra` (una sola salida para /bug, /mejora y
  /mensaje, al crear y al cambiar); con `/mensaje` y sin mensaje aún, Enter baja de línea. `comun/mensajes.js` +
  `mensajes.css`: lista por persona (pendientes primero, con su número), curso y fecha de origen al margen, ✓ Dado / ↺,
  ✕ borrar, copia en el equipo para verla sin señal, al instante por Realtime. Dashboard: pestaña ✉️ con el número por
  dar. Celular (sin clase): tercera pestaña ✉️; `sw-movil.js` copia v8 con las dos piezas nuevas.
- **Prueba (local; un mensaje de prueba en Supabase, borrado al final):** en Generales del Dashboard, "/mensaje Prueba
  Claude" + Enter bajó de línea; mensaje + Enter (y salir) → aviso "Anotado en ✉️ Mensajes para Prueba Claude.", salió
  de los pendientes y apareció en ✉️ agrupado ("Prueba Claude 1", 💼 · 24/10); ✓ lo dejó tachado y el número en 0; ↺ lo
  devolvió; ✕ lo borró (Supabase sin rastro). Celular: pestaña ✉️ sin errores. Captura del Dashboard.

### DE. Comandos /pdte, /msj, /bug y /mejora en el editor de bloques; /msj con dos puntos
*Origen: PO 2026-10-24 (tras DD). Notion: "Comandos /pdte, /msj, /bug, /mejora en el editor de bloques".*
- **Auditoría:** el editor de bloques (`comun/editor-bloques.js`) ya convierte un bloque en pendiente desde ⋮⋮ / clic
  derecho (opción `alPendiente`, el texto queda), solo en la bitácora ✍🏼 del Plan y en Cursos (curso y ☀ Hoy). No la
  tienen: actividades del Plan, bitácora por actividad (vista de clase), Historial del Plan y Cursos del celular. "/" en
  un bloque vacío abre el menú de tipos y se come la barra (no se puede escribir "/pdte"). `Pendientes.crear` devuelve
  `null` cuando el texto es /bug, /mejora o /mensaje (las páginas lo leen como error).
- **Decisiones del PO (2026-10-24):** `/msj` = `/mensaje`; sintaxis única en todas partes: `/msj destinatario: mensaje`
  (una línea). En los cuadros de pendientes el comando sigue sacando el texto de la lista; en el editor de bloques el
  texto **se queda** marcado (☑ / ✉️ / 🐞 / ✨) y genera el pendiente / mensaje / mejora. Comando nuevo `/pdte`.
- **Diseño:** `pendientes.js`: `partesMensaje` con "destinatario: mensaje" (acepta `/msj` y `/mensaje`); sin el Enter
  que bajaba de línea; `crear` devuelve `{ otra, aviso }` para lo que no es pendiente; `Pendientes.desdeTexto(texto,
  { cid, sesionId, despuesDe | desde })` = crear desde un texto del editor con la regla de destino de siempre (el
  pendiente va a la clase siguiente; mensaje / mejora quedan con el curso y la clase de origen) y devuelve el aviso.
  Editor: Enter en un bloque que empieza con un comando completo lo envía y deja el bloque marcado; "/" en un bloque
  vacío escribe la barra y abre el menú (con "Anotar: ☑ Pendiente · ✉️ Mensaje · 🐞 Bug · ✨ Mejora", que escribe el
  comando); seguir escribiendo cierra el menú.
- **Lugares de uso (regla 11):** los 8 editores: bitácora ✍🏼 del Plan, actividades del Plan, bitácora por actividad,
  Historial del Plan, Cursos (curso y ☀ Hoy), Cursos del celular. El Historial del Plan y Cursos siguen la regla de
  Cursos (clase → siguiente; nota → desde su fecha).
- **Implementación (2026-10-24):** `pendientes.js`: `partesMensaje` con dos puntos (`/msj` y `/mensaje`; sin dos puntos,
  un salto de línea separa), sin el Enter que bajaba de línea, `crear` devuelve `{ otra, aviso }` y `desdeTexto`.
  `editor-bloques.js`: `comandoDe` + Enter (envía, deja el bloque marcado al confirmar; si falla, el comando queda
  escrito), "/" escrita + menú con sección "Anotar" (títulos de sección en `abrirMenu`), elegir un tipo borra la "/".
  Conectado en los 8 editores (CURSOS ×2 con `desdeTexto`; PORTAL: bitácora ✍🏼, actividades, bitácora por actividad e
  Historial con `planPendienteDesde`; MOVIL/cursos.html carga `pendientes.js` con cola sin señal).
- **Prueba (local):** editor en un cuadro aparte con envío simulado: "/pdte Revisar flautas" ⏎ → "☑ Revisar flautas";
  "/msj UTP: traer la planificación" ⏎ → "✉️ UTP: …"; "/bug …" ⏎ → "🐞 …"; "/msj sin dos puntos" ⏎ → no se envía (queda
  igual); "/" → menú con "Anotar"; Pendiente → escribe "/pdte "; Título 1 → la "/" se borra (captura del menú). Envío
  real: `/msj Prueba Claude: …` → ✉️ Mensajes; un pendiente de Segundo desde el 22/10 → clase del jue 29/10; ambos
  borrados. Cursos y Cursos del celular cargan sin errores. No probado: escribir con el teclado real del celular.

### DF. Celular — 👪 citas a apoderados
*Origen: PO 2026-10-24 ("hemos desarrollado algunas cosas… deberían poder reflejarse también en la PWA móvil"; de las
opciones propuestas eligió solo las citas a apoderados).*
- **Auditoría:** el celular ya tenía ✉️ (sin clase), 🔊 (en clase) y los comandos en pendientes y Cursos. Las citas a
  apoderados (`comun/apoderados.js`, BK) solo estaban en el PC (Dashboard, Plan, Cursos). La pieza funciona con toques;
  sus estilos son claros (el celular es oscuro). Sin señal no guarda (avisa), como en el PC.
- **Decisión del PO (2026-10-24):** llevar las citas a apoderados al celular.
- **Implementación:** inicio del celular sin clase: pestaña 👪 (todas, con su número) y "👪 Llamadas y citas de hoy"
  arriba de ☀ Hoy (abre en Hoy si hay); estilos oscuros y botones más grandes para el dedo (solo en el celular, sin
  tocar la pieza); `sw-movil.js` copia v9 con `apoderados.js` / `.css`.
- **Lugares de uso (regla 11):** `apoderados.js` gana un lugar (celular); LUGARES_DE_USO actualizado.
- **Prueba (local, tamaño celular; una cita de prueba creada y borrada):** sin citas, la pestaña 👪 muestra "Sin citas
  pendientes" y ＋ Cita; con una llamada para hoy, el celular abrió en ☀ Hoy con "👪 Llamadas y citas de hoy" arriba
  (No contestó / ✓ Atendido) y la pestaña 👪 con 1. Captura. Observado (ya existía, no se tocó): en "De días anteriores"
  el texto largo queda en una columna angosta.
- **Arreglo (PO 2026-10-24):** en "De días anteriores" del celular el texto quedaba en ~90 px (en la misma fila iban el
  curso y Aceptar / Rechazar). Ahora los botones van en una segunda línea a la derecha y el texto usa todo el ancho
  (solo en esa lista del celular, `#sug`). Captura.

### DG. Entrenador en el celular (docente) y para alumnos (enlace / QR por canción)
*Origen: PO 2026-10-24 ("muy importante para implementar pronto: el entrenador versión móvil").*
- **Auditoría:** el Entrenador (`REPERTORIO/index.html?practicar=…`) en un celular (375 px) no sirve: la barra de
  arriba se sale de la pantalla, la lista de la sesión ocupa una columna fija y la letra queda chica. El Metalófono ya
  tiene un "modo alumno" en el mismo archivo (sin Supabase, enlace corto `m/?a=&n=`). Las canciones y sus recursos se
  leen con la llave pública (como la Biblioteca); los recursos tienen estado editorial (publicado / borrador…).
- **Decisión del PO (2026-10-24):** dos usos: (B) el docente en su celular y (C) los alumnos por enlace o QR, **solo
  por canción**. Orden: **primero el docente, luego los alumnos**.
- **Etapa 1 (docente), diseño:** el mismo Entrenador con un **modo celular** (`?movil=1`, mismo archivo: una mejora
  llega a ambos, regla 11). Entrada: 🎵 ENTRENADOR en el inicio del celular (en clase abre el curso en curso). Pantalla
  de cursos → canciones del curso (su sesión) en lista grande → letra grande con su audio: arriba ← volver, nombre,
  📖 Lectura, Letra y ☀/🌙; abajo la franja (⏮ ▶ ⏭, avance, Melodía / Karaoke); tocar un verso va ahí; deslizar ← →
  cambia de canción. Sin edición (Editar, Sync, loops, Pitch, Pizarra, puntero quedan en el PC). Sin señal: más adelante.
- **Etapa 2 (alumnos):** la misma vista sin PIN ni datos del curso, solo una canción y solo con recursos publicados;
  "Compartir" (enlace + QR) en la canción.
- **Avance etapa 1 (2026-10-24, sin cerrar):** modo `?movil=1` en el Entrenador (pantalla de cursos → canciones,
  Entrenador sin herramientas de edición, deslizar ← → cambia de canción) y 🎵 ENTRENADOR en el inicio del celular (en
  clase con `&ctx=` del curso en curso). Probado solo el recorrido: 12 cursos → 2 canciones → Entrenador abierto con la
  lista lateral oculta. **Falta:** revisar cómo se ve la letra y la barra en el teléfono (capturas), probar deslizar y
  el audio en un celular real; luego la etapa 2 (alumnos).
- **Prueba del PO en su celular (2026-10-25) y arreglos:** (1) la flecha atrás del teléfono sacaba al inicio del
  celular: ahora cada pantalla deja un paso en el historial (cursos → canciones → canción); atrás y la ← de la pantalla
  vuelven un paso. (2) Ícono del curso repetido (ctxDisplay ya lo trae): fuera el extra. (3) **Los audios no sonaban**:
  el inicio del celular guardaba en el equipo el volumen que le informaba el PC (p. ej. en silencio) y el Entrenador del
  mismo celular lo tomaba como propio. Ahora el control del celular no lo guarda y el Entrenador en el celular suena a
  todo volumen (se maneja con los botones del teléfono). Probado con el volumen guardado "en silencio": audio a 1, sin
  silenciar; atrás: canción → lista de Segundo → cursos; ← de pantalla igual. Captura del Entrenador en el teléfono.

### DH. Celular — sin clave, menú ☰ con la Biblioteca, "Cargar versión nueva"; Biblioteca con Cursos / Otras sesiones
*Origen: PO 2026-10-25, tras probar DG en su celular ("todo funciona, ahora algunos detalles").*
- **Decisiones del PO:** (1) **sin clave en el celular** (lo usa solo el PO; en el PC sigue); (2) en las sesiones del
  Entrenador del celular, un selector **Cursos / Otras sesiones**; (3) sin clase, la página principal son los
  pendientes y se agrega un **menú** cuyo primer ítem es el Entrenador, que en el celular se llama **"Biblioteca"**
  (para estudiar las canciones de las sesiones; no para subir canciones, tablaturas ni MIDI; más adelante quizá letras
  y administrar las canciones de las sesiones); (4) **"Cargar versión nueva"** como el "Recargar" del PC.
- **Implementación:** `MOVIL/index.html` sin la pantalla de clave (también `cursos.html` y `evaluar.html` dejan de
  pedirla); ☰ en el encabezado con 📚 Biblioteca · ✍🏼 Bitácora · 🔄 Cargar versión nueva (punto naranjo si hay);
  aviso "🔄 Hay una versión nueva — Cargar" arriba (revisa `version.json` al abrir, al volver y cada 5 min; cargar pide
  al servidor las páginas y piezas del celular y la Biblioteca, renueva el modo sin señal y recarga); sin clase sale la
  fila Bitácora / Entrenador (todo está en el menú); en clase el botón se llama 📚 BIBLIOTECA. Biblioteca del celular
  (`REPERTORIO/?movil=1`): título 📚 Biblioteca, pestañas Cursos (la sesión de cada curso) / Otras sesiones (las demás
  con canciones); la lista es por sesión.
- **Prueba (local, tamaño celular):** sin la sesión guardada, el inicio abre directo (sin clave); con una versión vieja
  anotada aparece "🔄 Hay una versión nueva — Cargar" y el punto en el menú; "Cargar versión nueva" recargó y el aviso
  se fue. Menú: 📚 Biblioteca · ✍🏼 Bitácora · 🔄 Cargar versión nueva. Biblioteca: 12 cursos / Otras sesiones (Cuecas
  2026 13, Mine 2, Pancho Caraballo 4, Salsas 3); Cuecas → 13 canciones; atrás vuelve a la pestaña Otras. Capturas.
- **Ajustes del PO (2026-10-25):** (1) menú **abajo a la izquierda**: botón ☰ redondo fijo y la lista encima de él (el
  encabezado queda solo con la fecha). (2) "No se ven las dos pestañas" de la Biblioteca: el celular abría una copia
  anterior de la Biblioteca guardada por el navegador; ahora la Biblioteca (menú y botón en clase) se abre con la
  versión en la dirección (`&v=`), así siempre llega la última. (3) **Con Pitch no sonaba**: con el tono cambiado el
  sonido sale por otro camino (`entPitchSalida`) que seguía usando el volumen guardado en el celular (en silencio);
  ahora todo el Entrenador del celular usa `entNivelVolumen()` = 1, y ▶ reanuda ese camino en el mismo toque.
- **Confirmado por el PO (2026-10-25):** Pitch y pestañas funcionan en su celular. **Ajustes:** letra de **tamaño fijo**
  en el celular (24 px, `ENT_MOVIL_FS`; el verso largo se parte en dos líneas) en vez de achicarla para que quepa el
  verso más largo; el nombre y artista ya no se repiten (queda la portada de la letra, sale el de la barra); sin
  📖 Lectura en el celular (botón fuera y apagada aunque haya quedado encendida). Probado con "Si Antes Te Hubiera
  Conocido" (Séptimo): letra a 24 px, versos partidos, barra solo con ←, tema y Letra. Captura.
- **Arreglo (PO 2026-10-25, captura del Dashboard):** "Anotado en ✉️ Mensajes para …" salía en rojo bajo **todas** las
  listas de la página (una por curso). Ahora sale solo en la lista donde se escribió y en verde (es confirmación, no
  error); desde el editor de bloques no se repite (la página ya muestra su aviso). Probado: un /msj en el 4° grupo del
  Dashboard → un solo aviso, verde, en ese grupo; mensaje de prueba borrado.

### DI. Pendientes menos ruidosos · encabezado fijo · clic con la rueda en una clase
*Origen: PO 2026-10-25 (captura de los pendientes del Dashboard: "muy ruidosa visualmente") y del encabezado y calendario.*
- **Auditoría:** cada fila repetía la fecha de la clase (casi siempre la misma en el grupo) y la marca naranja
  "(N sem)"; los que llevan 3 semanas o más se pintaban con fondo naranjo y sumaban una fila "Lleva N semanas · Sigue ·
  Archivar". El encabezado "Pendientes / Hoy / Todos / Apoderados / ✉️" se iba al bajar. El clic en una clase del
  calendario siempre lleva a su Plan; no hay "abrir sin ir".
- **Decisión del PO (2026-10-25):** aplicar la propuesta: fecha una vez en el título del grupo (en la fila solo si es
  distinta); marca de semanas solo desde 3, como ⏳ gris; los de 3 semanas o más juntos al final, en un cuadro plegado
  con Sigue / Archivar. Además: el encabezado de Pendientes siempre a la vista; clic con la rueda en una clase = abrir
  su Plan en una pestaña sin ir a ella.
- **Implementación:** `pendientes.js`: cuadro plegado "⏳ Llevan 3 semanas o más · N" (`pd-viejos`), opción
  `fechaEnGrupo(fecha)` (la lista avisa la fecha común), marca ⏳ desde 3 semanas, Sigue / Archivar solo dentro del
  cuadro, sin fondo naranjo. Dashboard: fecha en el título de cada grupo, encabezado fijo (`position: sticky`), clic con
  la rueda (o Ctrl + clic) → `ws-abrir` con `fondo`; el Workspace abre la pestaña sin activarla.
- **Lugares de uso (regla 11):** la lista es la misma en Dashboard, Plan, Cursos y celular: en todas, ⏳ y el cuadro de
  los de 3 semanas o más; la fecha en el título solo donde la página tiene título de grupo (Dashboard); en las demás,
  la fecha sigue en la fila como antes.
- **Prueba (local):** Dashboard, vista Todos: 11 grupos con la fecha en el título ("· lun 26/10", "· jue 29/10"…; los
  Generales sin fecha), 0 fechas y 0 marcas de semana en las filas; Taller de Cuerdas con "⏳ Llevan 3 semanas o más ·
  2" plegado al final. Encabezado: tras bajar 600 px sigue arriba del panel. Workspace: clic con la rueda en
  "Orientación" de la semana en curso → pestaña "Plan" nueva (5 pestañas) y la activa sigue siendo el Dashboard.

### DJ. Pendientes — menú con clic derecho (PC)
*Origen: PO 2026-10-25 (captura de los íconos ☀ ↳ ✕ al pasar el mouse).*
- **Decisión del PO (2026-10-25):** al pasar el mouse queda **solo el ☀**; con **clic derecho** sobre un pendiente, un
  menú: ↳ Agregar subpendiente · ⤴ Volver a principal (en un subpendiente) · ✉️ Convertir en mensaje… · 📋 Crear
  actividad en el Plan · ✨ Convertir en mejora de la app · 🗑 Eliminar. Al convertir o crear la actividad, **el
  pendiente siempre sale de la lista**. Por ahora solo el PC (el celular se verá después).
- **Implementación:** `pendientes.js`: `abrirMenu` (clic derecho en la fila, listas no táctiles ni de sugerencias);
  mensaje: el menú pregunta "¿A quién?" y lo envía como `/msj a quién: texto`; mejora: `/mejora texto`; actividad:
  `plan_cards` al final del Plan de la clase del pendiente, con su texto como título, y el pendiente se borra; las
  conversiones se desactivan si el pendiente tiene subpendientes activos o no tiene texto (la actividad, también si no
  tiene clase). `pendientes.css`: ↳ y ✕ ocultos en el PC; estilos del menú.
- **Lugares de uso (regla 11):** todas las listas del PC (Dashboard, Plan, Cursos, bitácora); el celular sin cambios.
- **Prueba (local; 2 pendientes de prueba en Segundo, borrados al final con lo que generaron):** al pasar el mouse solo
  ☀; clic derecho → ↳ Agregar subpendiente · ✉️ Convertir en mensaje… · 📋 Crear actividad en el Plan · ✨ Convertir en
  mejora de la app · 🗑 Eliminar. "Convertir en mensaje…" preguntó "¿A quién?" → quedó en ✉️ Mensajes ("Prueba
  Claude") y salió de la lista; "Crear actividad" → actividad al final del Plan del jue 29/10 con el texto como título,
  aviso verde, y el pendiente salió. (Arreglado en la prueba: el menú se cerraba antes de preguntar a quién.)
- **Ajustes visuales (PO 2026-10-25):** "Completados" con menos jerarquía: "3 completados" en minúscula, letra normal,
  gris claro y alineado con el texto de los pendientes (sin el recuadro negro al tocarlo; igual el cuadro ⏳); la línea
  divisoria pasa a separar un curso del siguiente (ya no está entre el título y sus pendientes); "no hay pendientes"
  más tenue. Revisado: título sin línea, línea arriba de cada curso desde el segundo, "8 completados".
- **Más ajustes (PO 2026-10-25):** "N completados" sin negrita, en cursiva y solo al pasar el mouse; en el Dashboard va
  en el título del curso, a la derecha (opción `compEnTitulo` + `lista.completados()`), así un curso sin pendientes
  queda con el mismo aire arriba y abajo (la lista no ocupa espacio si no hay nada a la vista); el ＋ también solo al
  pasar el mouse; "Sexto - no hay pendientes" con el mismo espacio a ambos lados del guion (la fecha vacía ya no suma
  espacio). Medido: 11 px arriba / 10 px abajo en Sexto; 6 px entre el nombre y el guion; "2 completados ▸" abre y
  cierra sus 2.
- **Ajuste (PO 2026-10-25):** al pasar el mouse sobre un pendiente ya no aparece el cuadro del texto ni el puntero de
  escribir; se edita al hacer clic (ahí sí se marca el cuadro azul). Vale para todas las listas.
- **Ajuste (PO 2026-10-25):** el clic derecho sobre un pendiente ya no entra a escribir: solo abre el menú (DJ).

### DK. Editor de Melodías — ritmo con Espacio, notas por grado (1–7)
*Origen: PO 2026-10-25 ("un editor de melodías, sencillo, eficaz y rápido").*
- **Necesidad:** escribir rápido la melodía de una canción del repertorio, pensando en grados de la escala (do re mi
  = 1° 2° 3°) y no en nombres con sostenidos; que quede en la Biblioteca junto a la canción.
- **Decisión del PO (2026-10-25):**
  - Instrumento **general** por ahora (piano, guitarra, ukelele, bajo, metalófono, melódica); el registro de cada
    instrumento se trabaja después.
  - **Ritmo primero:** se eligen tempo, compás y la **figura más corta** (cada vez); metrónomo con precuenta; se
    tapea con **Espacio** (mantener = nota larga); se cuantiza y se revisa.
  - **Tonalidad:** cualquier tónica, **mayor o menor**; 1° = tónica.
  - **Notas:** se recorren los golpes y se asigna el grado con las **teclas 1 a 7**; ↑↓ octava; una tecla sube/baja
    medio tono solo esa nota.
  - **Vista:** bloques (largo = duración, alto = nota, con do re mi o 1° 2° 3°, a elección) **y** pentagrama abajo.
  - **Ritmo:** figuras simples (redonda, blanca, negra, corchea, semicorchea y silencios; 2/4, 3/4, 4/4).
  - **Se abre** desde la ficha de la canción ("＋ Melodía"), en una **pestaña del Workspace no fija**.
  - **Se guarda** como recurso **nuevo "Melodía"** de esa canción.
  - **Para más adelante (anotado):** tapear sobre el audio de la canción de la Biblioteca; registros por instrumento;
    que Entrenador, Plan y enlace de alumnos abran "Melodía".
- **Auditoría (2026-10-25):** los recursos viven en `repertorio_assets` (`tipo` es texto libre, sin restricción; la
  definición de un ritmo ya se guarda como texto en `contenido`), los archivos en el bucket `repertorio-assets`
  (`storage_path`); `TIPOS_ASSET` / `TIPO_ORD` de `REPERTORIO/index.html` dan ícono y orden. El Metalófono abre un MIDI
  por dirección (`abrirMetalofono`). VexFlow ya está guardado en `vendor/vexflow.js` (sin internet). El Workspace abre
  pestañas cerrables con `ws-abrir` (`guardarAlCerrar` para el aviso de guardado). **No hace falta cambiar Supabase.**
- **Diseño (aprobado por el PO 2026-10-25):**
  - Página nueva `MELODIA/index.html` (`?cancion=<id>` para crear, `?asset=<id>` para editar). Tres pasos en la misma
    pantalla: **① Ritmo** → **② Tonalidad** → **③ Notas**; se puede volver a ① sin perder las notas ya puestas.
  - ① Barra: tempo, compás, figura más corta, ● Grabar (precuenta de 1 compás). Al soltar, cuantiza; los huecos
    quedan como silencios. Corrección: elegir un compás y volver a tapear **solo ese compás**; escuchar el ritmo.
  - ③ Cursor en un golpe: 1–7 pone el grado y avanza; 0 = silencio; ↑↓ octava; + / − medio tono; ← → mover; Espacio
    escucha desde el cursor. Sonido sintetizado propio (sin bibliotecas nuevas).
  - Guardado: `repertorio_assets` con `tipo = 'melodia'`, `contenido` = la melodía en texto (compás, tempo, tónica,
    modo y cada nota como grado + octava + alteración + duración, así se puede transponer) y `tonalidad`; además un
    **MIDI** generado en `repertorio-assets/melodia/<id>.mid` (`storage_path`) para que el Metalófono lo abra desde
    el primer día.
  - Biblioteca: tipo "Melodía" en `TIPOS_ASSET`; en la ficha, "＋ Melodía" y en cada melodía ✏️ Editar, 🎹 Abrir en
    Metalófono y ⬇ MIDI.
- **Lugares de uso (regla 11):** ficha de la canción de la Biblioteca (PC, dentro y fuera del Workspace). Entrenador,
  Plan, celular y enlace de alumnos: **fuera de esta etapa** (decisión del PO).
- **Implementación (2026-10-25):** `MELODIA/index.html` (página nueva). Al tapear, un golpe corto dura hasta el
  siguiente y solo queda un silencio si se suelta y se espera ¾ de pulso o más (si no, todo tap corto quedaba como
  corchea + silencio); se compensa el retardo de los parlantes. Al poner un grado se elige la **octava más cercana a la
  nota anterior** (↑↓ corrige). Borrador en el equipo mientras no se guarda (se recupera al volver a abrir si nadie lo
  cambió). Pentagrama: clave de sol, armadura, figuras simples con ligaduras alineadas al pulso; la nota del cursor en
  naranjo. **MIDI:** el Metalófono solo acepta sus placas (MIDI 81–105, La5–La7), así que el MIDI se sube o baja de
  octava hasta caber (la melodía guardada no cambia) y, si igual no cabe, se avisa al guardar. Biblioteca: `TIPOS_ASSET`
  / `TIPO_ORD` + botón ♬ Melodía en "+ Agregar asset", `abrirEditorMelodia` (pestaña `melodia:<id>` con
  `guardarAlCerrar`), en la ficha 🎹 / ⬇ / ✏️ (el MIDI con marca `?v=` para no abrir una copia vieja); Entrenador:
  esconde las melodías de su desplegable; `comun/nombre-asset.js`: tipo "Melodía".
- **Prueba (local; un recurso de prueba en "Estrellita", borrado al final con su MIDI):** grabación con taps simulados
  a 120 → negras, blanca y silencio en su lugar; regrabar el compás 2 con 4 golpes conservó sus 4 notas; teclas 1–7,
  ← →, + y ↑↓ en Re mayor → re re la la si si la♯ sol, con pentagrama y ligadura entre compases; guardar → fila
  `melodia` + MIDI `MThd` en `melodia/<id>.mid`, la dirección pasa a `?asset=`; la ficha muestra ♬ Melodía con 🎹 ⬇ ✏️
  🗑; cambiar a Sol mayor y guardar → el Metalófono la abrió sin aviso de rango y a 100 de tempo; en el Workspace se
  abrió como pestaña cerrable y al cerrarla con un cambio sin guardar (tempo 104) se guardó solo. El borrador se
  recuperó al recargar. **No probado:** el sonido real (en la prueba no se escucha) ni el tapeo con una persona.
- **Ajuste (PO 2026-10-25):** botón **Limpiar** en la barra (con confirmación): borra ritmo y notas y vuelve a ①; lo
  guardado en la Biblioteca no cambia hasta Guardar. **Para más adelante (PO):** "Ajustar retraso" (8 clics tapeados
  para medir el retraso del parlante, recordado por equipo); con Bluetooth el tapeo llega 0,15–0,3 s tarde y el navegador
  no lo informa bien. Por ahora el PO usa parlante con cable.
- **Corregir el ritmo (PO 2026-10-25):** los silencios se arman **arrastrando el final de la nota** (borde derecho del
  bloque), siempre saltando a la figura más corta; el bloque entero se arrastra para moverlo; nunca se pisan dos notas.
  Teclas (pasos ① y ③): Shift+← → acortar/alargar · Alt+← → mover · D dividir en dos · U unir con la siguiente · Supr
  borrar. El tapeo sigue igual (un tap corto dura hasta el siguiente). Prueba: teclas → 0:4 acortada a 0:2 (silencio),
  movida a 2:2, tope contra la nota siguiente, dividir 4:4 → 4:2 + 6:2, unir y borrar; mouse (pestaña local) → borde de
  la 1ª nota arrastrado: 0:2 y silencio de corchea en el pentagrama; 2ª nota arrastrada hasta pegarse (2:4).
- **Bug (PO 2026-10-25):** Detener no paraba el sonido (las notas ya estaban programadas) y al volver a escuchar sonaban
  dos veces. Ahora cada escucha suena por su propia salida y Detener la corta de una vez. Medido: nivel 0,099 sonando →
  0 al detener y nada en el segundo siguiente.
- **Cambiar la nota arrastrando (PO 2026-10-25):** arrastrar un bloque **arriba/abajo** lo cambia de nota (fila de la
  escala, sin alteración; suena al cambiar); a los lados sigue moviéndolo en el tiempo (el primer movimiento decide);
  llevarlo a la fila "ritmo" lo deja sin nota y subir uno sin nota le da la de esa fila. Prueba: do → sol, "?" → la,
  mi♯ → re (sin ♯) y re → fila ritmo ("?"); pentagrama al día.
- **Escuchar desde el compás elegido (PO 2026-10-25):** ▶ Escuchar / Espacio parte en el compás elegido (clic en el
  compás o en una nota; ← → y poner un grado lo siguen); sin compás elegido, desde el comienzo. Vale en ① y ③.
  Prueba: clic en el compás 2 → parte en el tick 16; flecha a una nota del compás 1 → 0; sin elegir → 0.
- **Escuchar en la barra de arriba (PO 2026-10-25):** un solo botón ▶ Escuchar, entre ③ Notas y Limpiar, verde y más
  grande (ancho fijo; ■ Detener en ámbar mientras suena); se quitó de los paneles de ① y ③. La barra completa necesita
  ~1030 px de ancho.
- **Ajustes (PO 2026-10-25):** la nota que suena se pinta **naranja** (antes solo se aclaraba); en ① **½× / 2×** pasan
  todo el ritmo a la mitad / al doble (la figura más corta acompaña; no deja nada más corto que una semicorchea); en ③
  **Octava ↓ / Octava ↑** mueven toda la melodía (sin salir del rango). Prueba: 4 negras → ½× corcheas → ½×
  semicorcheas → ½× avisa; 2× 2× → negras; octava ↑ hasta el tope avisa; nota sonando rgb(249, 115, 22).
- **Pentagrama en una línea, alineado con los bloques (PO 2026-10-25):** una sola fila horizontal; cada compás mide lo
  mismo que arriba y cada figura cae en la posición de su tiempo (se corrige la que reparte VexFlow); clave, armadura y
  compás quedan fijos a la izquierda, del mismo ancho que la columna de nombres de filas (se ajusta a la armadura); se
  desplaza junto con los bloques (y con la rueda sobre el pentagrama). Los bloques ganan el alto sobrante. Medido:
  barras de compás en las mismas x (101 / 341 / 581) y cada cabeza de nota a +2 px del inicio de su bloque; desplazamiento
  igual en ambos. No revisado con captura (el panel estaba oculto).
- **Tonalidad y canción (PO 2026-10-25):** la tonalidad ya se guardaba (en la melodía y en `tonalidad`); ahora la ficha
  de la Biblioteca la muestra en cada melodía ("Estrofa · Re mayor"). Botón **🎵 Canción** en la barra del editor, solo
  si la canción tiene audio (espacio reservado si no): abre la canción en el Entrenador (`REPERTORIO/?cancion=`) en una
  pestaña cerrable del Workspace (o ventana nueva). Prueba: Estrellita (sin audio) → oculto; Invincible (con audio) →
  visible; clic → pestaña "Estrellita ¿Dónde Estás?" con el Entrenador.

### DL. Piano para estudiantes (estilo Synthesia) + instrumentos y digitaciones en el Editor de Melodías
*Origen: PO 2026-10-25 ("el piano synthesia-like, este sí que es de frentón para compartir con estudiantes").*
- **Necesidad:** que el estudiante practique una melodía en casa viendo las notas caer sobre un teclado, con la
  digitación puesta por el profe y pudiendo ir subiendo la velocidad.
- **Decisión del PO (2026-10-25):**
  - En el editor se dice **para qué instrumentos es la melodía** (piano, metalófono, etc.) y **en cada instrumento por
    separado** se definen sus digitaciones.
  - El estudiante **solo mira**: las notas caen y suenan; toca a la par en su instrumento real.
  - Velocidad **como el Metalófono**: − / + a mano y 🔁 +5 por vuelta (con precuenta entre vueltas) hasta un tope.
  - Llega por **enlace / QR**, como el Metalófono del alumno (sin clave, sin base de datos).
- **Auditoría (2026-10-25):** el modo alumno del Metalófono se abre con `m/?a=<id>&n=<nombre>` y solo baja un archivo
  público del bucket; el botón 🔗 Compartir de la ficha usa `navigator.share` o copia el enlace y solo aparece en lo
  **publicado**. La melodía (DK) guarda sus notas en `repertorio_assets.contenido`, que un estudiante sin base de datos
  no puede leer → hace falta un archivo público de la melodía. 🔁 +5 del Metalófono: botón encendido/apagado + tope,
  recordados en el equipo; al detener vuelve a la velocidad inicial. No hace falta cambiar Supabase.
- **Diseño (aprobado por el PO 2026-10-25):**
  - **Editor — paso ④ Digitación:** arriba, los instrumentos de la melodía (Piano · Melódica · Metalófono · Guitarra ·
    Ukelele · Bajo; se marcan los que correspondan) y una pestaña por instrumento marcado. En la pestaña, se recorren las
    notas y se pone el dedo con **1–5** (0 = sin dedo); se ve el número sobre cada bloque y en el pentagrama. Cada
    instrumento guarda su propia digitación (en la misma melodía, nota a nota, así sobrevive a correcciones del ritmo).
  - **Archivo público:** al guardar, además del MIDI, `repertorio-assets/melodia/<id>.json` (notas ya en alturas reales,
    tempo, compás, tonalidad, digitaciones y nombre).
  - **Piano (`PIANO/index.html`, página nueva):** teclado del rango de la melodía (octavas completas, mínimo 2); las notas
    caen como barras con su dedo adentro (y do re mi, opcional) y la tecla se ilumina al sonar; sonido de piano
    sintetizado; precuenta de 1 compás; tempo con − / + y 🔁 +5 hasta un tope; celular horizontal y PC. Usa la digitación
    de Piano (si no hay, la de Melódica; si no, sin números).
  - **Compartir:** en la ficha, cada melodía con Piano o Melódica marcado tiene 🎹 (abre el piano) y, si está publicada,
    🔗 Compartir → enlace corto `p/?a=<id>&n=<nombre>` (como `m/`).
  - **Etapas:** ① instrumentos y digitación en el editor + archivo público · ② el piano · ③ compartir.
- **Lugares de uso (regla 11):** Editor de Melodías (paso ④), ficha de la Biblioteca (🎹 y 🔗), piano del estudiante
  (enlace). Entrenador, Plan y Pizarra: fuera de esta etapa.
- **Implementación (2026-10-25):** Editor: paso **④ Digitación** ("Para": instrumentos marcados; "Digitación de":
  una pestaña por instrumento; 1–5 pone el dedo y avanza a la nota siguiente, 0 / Retroceso lo quita; el dedo se ve en
  el bloque y sobre la nota del pentagrama); en la melodía: `inst` y cada nota con `dig` ({ piano: 3, … }; dividir lo
  conserva); `repertorio_assets.instrumento` = los instrumentos; al guardar sube también `melodia/<id>.json` (alturas
  reales, nombres, dedos, tempo, compás, tonalidad). **`PIANO/index.html`** (página nueva, sin base de datos, lee ese
  archivo): teclado de octavas completas (mín. 2) del rango de la melodía, notas que caen (dos compases a la vista; en
  pantallas bajas menos, ≥ 45 px por pulso) con el dedo en un círculo (se achica para caber), la que suena y su tecla en
  naranja con el dedo encima, "do" marcado en cada do, do re mi opcional, precuenta grande, sonido de piano sintetizado,
  − / + y 🔁 +5 con tope (se recuerdan en el equipo; al detener vuelve a la velocidad inicial; las vueltas se revisan
  con un reloj propio, no con el dibujo), ⛶ pantalla completa, aviso "Gira el celular" en vertical. Usa la digitación de
  Piano (si no hay, la de Melódica). **`p/index.html`**: enlace corto que redirige al piano. Biblioteca: en cada melodía
  con Piano o Melódica, 🎹 (pestaña cerrable del Workspace) y, si está publicada, 🔗 Compartir (`p/?a=&n=`); el
  Metalófono de la melodía pasa a 🎼 y solo aparece si está marcado Metalófono (o si no tiene instrumentos); al borrar
  una melodía (o su canción) se borra también su archivo público.
- **Prueba (local; una melodía de prueba en "Estrellita", borrada al final con su MIDI y su archivo):** sin instrumento
  avisa "Primero marca para qué instrumento es"; Piano + Metalófono con dedos distintos por instrumento → el archivo
  trae ambos; el piano abrió por `p/` con el nombre, 24 teclas (do4–si5), dedos de Piano, tecla y nota en naranja al
  sonar; 🔁 +5 a 200 con tope 210 → 200 → 205 → 210 y queda en 210; Detener vuelve a 200; sin 🔁 termina solo; celular
  horizontal 740×360: dedos visibles. Ficha: 🎹 🎼 ⬇ ✏️ 🗑 ("PRUEBA CLAUDE · Do mayor"); publicada → 🔗 Compartir copia
  `https://patolastra.github.io/profe-apps/p/?a=…&n=…`. **No probado:** un celular real, el sonido real, iPhone. Las
  melodías guardadas antes de esto no tienen archivo público: se crea al guardarlas de nuevo.
- **Melodía al centro (PO 2026-10-25, captura de "COQUETA — Mambo"):** el teclado ya no parte en el do de abajo y se
  alarga hacia arriba (la melodía quedaba a la izquierda): se cuenta en teclas blancas, una de aire a cada lado y se
  completa alternando izquierda/derecha hasta 14 blancas (dos octavas). Medido en Coqueta (do5–sol♯5): 216 px a la
  izquierda y 254 a la derecha en 756 px (la diferencia es menos de una tecla).
- **Compases que aparecen mientras se tapea (PO 2026-10-26):** al grabar se veían solo los dos primeros compases y lo
  tapeado después quedaba fuera de vista. Ahora los compases nuevos se agregan a medida que avanza la grabación (siempre
  uno por delante) y la vista los sigue. Prueba (simulada, 10 s a 240): de 2 a 11 compases (1…11), los 3 golpes a la
  vista y la vista corrida al final. No probado tapeando a mano (el panel estaba oculto).
- **En el menú + del Workspace (PO 2026-10-26):** ♬ **Editor de Melodías** y 🎹 **Piano** en el catálogo del Workspace.
  Abiertos sin dirección, cada uno muestra su lista: el editor, las canciones con buscador (primero las que tienen
  melodías), con ✏️ por melodía y ＋ Nueva melodía; el piano, las melodías (primero las marcadas para Piano o Melódica).
  Solo esa lista del piano usa la base de datos; el enlace del estudiante (`?a=`) sigue sin tocarla. Prueba: menú con
  ambos; elegir "COQUETA — Mambo" en el piano lo abrió; ✏️ en el editor abrió la melodía (38 bloques).

### DM. Ritmos: apartado con ⏱ Metrónomo (sube de a 5) y 🪘 Cajón
*Origen: PO 2026-10-26 ("una app metrónomo… ir subiendo de 5 en 5 bpm cada cierta cantidad de compases; dentro de
todo un apartado de ritmos, con la app de ritmos de cajón").*
- **Necesidad:** practicar con el curso (o en casa) un ritmo que acelera de a poco, sin estar cambiando el tempo a mano.
- **Decisión del PO (2026-10-26):**
  - **Apartado Ritmos:** una pestaña del Workspace con pestañas propias arriba — ⏱ Metrónomo · 🪘 Cajón — y espacio
    para sumar más; reemplaza a "🪘 Cajón" en el menú +.
  - **Metrónomo:** cifra de compás, bpm mínimo, bpm máximo, sube **+5** cada N compases.
  - Al llegar al máximo: **se queda o se detiene**, a elección del usuario.
  - Ajustes: **acento en el 1** (apagable), **subdivisión** (corcheas o tresillos suaves), **precuenta** (1 compás).
  - Vista **grande para proyectar**: bpm actual gigante, los tiempos como círculos que se encienden, "sube en N compases".
- **Auditoría (2026-10-26):** el Cajón (`CAJON-PERUANO/index.html`, deuda CH) es una página suelta; solo la abre el
  catálogo del Workspace (`cajon`), nadie más la enlaza → puede vivir dentro del apartado sin romper nada. No hay
  metrónomo propio en el ecosistema (los de Metalófono/Editor/Piano son internos). No hace falta Supabase.
- **Diseño (aprobado por el PO 2026-10-26):**
  - `RITMOS/index.html` (página nueva): barra de pestañas ⏱ Metrónomo · 🪘 Cajón (el Cajón se carga adentro, tal cual,
    al abrir su pestaña; la pestaña elegida se recuerda en el equipo). Workspace: "🥁 Ritmos" en lugar de "🪘 Cajón".
  - Metrónomo: controles arriba (compás 2/4 · 3/4 · 4/4 · 5/4 · 6/8; mínimo; máximo; "subir +5 cada [4] compases";
    al llegar al máximo: Quedarse / Detener; Acento en el 1; Subdivisión: no · corcheas · tresillos; Precuenta) y un
    ▶ / ■ grande; todo se recuerda en el equipo. Al centro: el bpm actual muy grande, los círculos del compás (el 1 de
    otro color), compás n° y "sube a 100 en 2 compases" (o "máximo"). Sonido sintetizado con reloj del audio (exacto);
    Espacio = ▶ / ■. Si mínimo = máximo, es un metrónomo fijo.
- **Lugares de uso (regla 11):** Workspace (menú +). Cajón: sin cambios por dentro.
- **Implementación (2026-10-26):** `RITMOS/index.html` (página nueva): pestañas ⏱ Metrónomo · 🪘 Cajón (el Cajón se
  carga adentro al abrir su pestaña y el metrónomo se detiene; la pestaña se recuerda). Metrónomo programado por
  adelantado con el reloj del audio (exacto); el tempo cambia solo al empezar un compás; la precuenta (1 compás al bpm
  mínimo) no cuenta para subir; 6/8 = 2 pulsos de negra con punto (la subdivisión son sus 3 corcheas); los ajustes se
  recuerdan en el equipo; Espacio = ▶ / ■. Workspace: "🥁 Ritmos" reemplaza a "🪘 Cajón" en el menú +.
- **Prueba (local):** con el reloj simulado, 100→110 de a 5 cada 2 compases con precuenta y "Se detiene": precuenta,
  100 100 105 105 110 110 y termina solo; "Se queda": sigue en 110; 6/8 a 60: 2 pulsos por compás. En vivo: círculos
  y "Compás 4 · sube a 85 en 1 compás"; la pestaña Cajón abre el Cajón y detiene el metrónomo. **No probado:** el
  sonido real y en el proyector.
- **Mano izquierda / derecha (PO 2026-10-26):** en el editor, la melodía de Piano se marca para **una** mano (todavía
  no a dos manos); la Melódica no elige mano. En el piano: aviso de qué mano es, colores por mano **como Synthesia**
  (derecha verde, izquierda azul; listos para cuando haya dos manos) y un botón ✋ en la esquina inferior derecha (como
  el Lector) con el diagrama de **la mano en uso**, dedos del 1 (pulgar) al 5 (meñique). La mano del Lector no sirve tal
  cual (es de guitarra: índice = 1, sin pulgar) → se dibuja una propia. Los dedos en las notas siguen solo con número.
- **Implementación (2026-10-26):** Editor: en ④, con la digitación de Piano, "Mano: Derecha / Izquierda" (espacio
  reservado, oculto para otros instrumentos); se guarda en la melodía (`mano`, solo si es izquierda) y en el archivo
  público (`mano`). Piano: aviso "✋ Mano derecha / izquierda" en la barra con el color de la mano; notas con colores de
  Synthesia (derecha verde, izquierda azul; cada nota puede traer su propia mano para cuando haya dos); botón ✋ justo
  sobre el teclado a la derecha → diagrama dibujado de la mano en uso, vista desde arriba, 1 pulgar … 5 meñique (la
  izquierda es el espejo). Las melodías ya guardadas quedan como mano derecha.
- **Prueba (local):** Coqueta → "✋ Mano derecha" en verde, notas verdes, diagrama derecho (pulgar a la izquierda);
  forzada a izquierda → aviso azul y diagrama espejo (pulgar a la derecha). Editor: "Mano" aparece solo con Piano,
  parte en Derecha, Izquierda queda guardada en la melodía y vuelve al recargarla.
- **Bug (PO 2026-10-26):** al cambiar la mano, el botón Guardar seguía apagado y decía "Guardado ✓" (el cambio sí
  quedaba en la melodía, pero la barra no se actualizaba). Arreglado. Prueba con Coqueta: cambiar la mano → "Sin
  guardar" y Guardar encendido; volver a la mano original → "Guardado ✓" (no se guardó nada).
- **Barra del metrónomo ordenada (PO 2026-10-26):** dos filas con título — **Tempo** (desde / hasta, sube +5 cada N
  compases, en el máximo) y **Sonido** (compás, subdivisión, acento en el 1 y precuenta) — separadas por líneas finas,
  y ▶ Tocar más grande a la derecha, centrado entre las dos. Revisado con captura a 1600 px.
- **Fijo o va subiendo (PO 2026-10-26):** en la fila Tempo, **Fijo / Va subiendo** (se recuerda). En Fijo solo queda
  el bpm; "hasta", "sube +5 cada" y "en el máximo" se ocultan guardando su lugar (barra estable) y el tempo no cambia.
  Prueba (reloj simulado): Fijo con 90 / 140 / cada 1 → siempre 90; aviso "Fijo a …"; al volver a Va subiendo
  reaparecen los controles.
- **Fijo compacto (PO 2026-10-26, captura):** en Fijo quedaba un hueco entre el número y "bpm" (lo oculto guardaba su
  lugar). Ahora en Fijo lo de "va subiendo" desaparece del todo: queda "[80] bpm" junto a Fijo / Va subiendo (va al
  final de la fila, así que nada más se mueve). Medido: el grupo pasa de 261 a 118 px y "bpm" queda pegado al número.

### DN. Libros — n° de participantes de cada instancia
*Origen: PO 2026-10-26 (captura de la columna de Libros: "Primero (24)", con su ícono).*
- **Decisión del PO:** en la columna de instancias de Libros, cada una con su número de participantes entre paréntesis.
- **Implementación:** `LIBROS/index.html` cuenta como arma la lista el Libro: curso = matrícula **activa** del año;
  instancia con población vinculada (Orientación, Enlaces → Octavo) = la matrícula de ese curso; taller = sus
  pertenencias. El número va en gris claro junto al nombre; se cuenta al abrir la pestaña (sin cambios en Supabase).
- **Prueba (local):** Primero (22) · Segundo (35) · Tercero (26) · Cuarto (25) · Quinto (34) · Sexto (36) · Séptimo (20)
  · Octavo (14) · Taller de Cuerdas (15) · Castigadas (5) · Kids Castigadas (7) · Recreo Entretenido (0) · Enlaces (14) ·
  Orientación (14).

### DO. Lector de tablaturas — interfaz mínima
*Origen: PO 2026-10-26 ("el lector tabs, quiero minimizar la interfaz").*
- **Decisión del PO:** profesor y estudiante; **barras que se esconden** mientras suena (también la de abajo y ✋) y
  **quitar botones:** "Abrir Tablatura ▼" pasa a un solo **Abrir** (fuera "Sube desde tu computador"), **Play y Pausa
  en un botón**, sin el reloj 0.00s, velocidad sin la barra deslizante (− 100% +). El loop IN/OUT se queda.
- **Antes de tocar el archivo:** los cambios sin guardar del Loop IN/OUT (en pausa) se apartaron con
  `git stash` ("Loop IN/OUT en pausa … apartado 2026-10-26") y se devolvieron después, sin mezclarlos con este commit.
- **Implementación (`tabs/index.html`):** Abrir → la biblioteca directo; ▶ PLAY / ⏸ PAUSA en un botón de ancho fijo
  (el de pausa queda oculto porque otras partes lo usan); reloj y barra de velocidad ocultos (el código los sigue
  actualizando). Interfaz mínima: a los 2 s de sonar sin mover el mouse ni tocar, la barra de arriba sube y
  desaparece y la de abajo y ✋ bajan y se esconden (también el puntero); vuelven al mover, tocar, usar la rueda o una
  tecla; en pausa, todo a la vista; no se esconden con Pistas, el panel de alumnos o la mano abiertos.
- **Lugares de uso (regla 11):** el Lector es un solo archivo: profesor (Workspace, Biblioteca, Entrenador) y estudiante.
- **Prueba (local, "Dedo 2, sexta cuerda"):** barra: Abrir · ▶ PLAY · ↺ · IN · OUT · ✕ loop · − + 100% · Pistas · Afinar;
  al tocar ▶ pasa a ⏸ PAUSA; sin mover el mouse, a los 2 s la barra de arriba queda en opacidad 0 y corrida hacia arriba
  y ✋ en 0; ⏸ pausa y todo vuelve; ▶ de nuevo reproduce. **No probado:** la vista del estudiante en un celular.
- **Una sola tira (PO 2026-10-26):** la barra queda en **una fila**: badge del instrumento (con canción y etiqueta ·
  dificultad en dos líneas) a la izquierda, los botones al centro y el badge del estudiante a la derecha; los costados
  se achican con puntos suspensivos y los botones nunca se mueven aunque esos badges aparezcan o desaparezcan.
  **▶ Play** se convierte, al sonar, en **⏸ Pausa + ↺ Inicio** en el mismo espacio (176 px); en pausa vuelve ▶ Play.
  En pantallas angostas (≤ 1000 px) la tira se compacta (botones más chicos, sin separadores ni datos de la canción).
  Prueba: 1366 px → alto 53 px, instrumento 16–239, botones 255–1112, estudiante 1128–1350; ▶ → ⏸ Pausa + ↺ Inicio sin
  mover IN (533 px); 1100 px y 740 px → una fila sin desborde (a 740 los badges quedan casi solo en ícono).
- **Solo símbolos (PO 2026-10-26):** ▶ · ⏸ · ↺ sin texto (con su nombre al pasar el mouse); el grupo baja de 176 a
  104 px (88 en pantallas angostas). Prueba: ▶ ocupa el grupo; al sonar, ⏸ y ↺ de 41 px cada uno (pantalla angosta).
- **Más aire (PO 2026-10-26):** la tira sube de 53 a 70 px de alto (más margen arriba/abajo y a los lados, botones un
  poco más grandes y separados). Sigue en una fila a 1366 px (botones 252–1114, con instrumento y estudiante a los lados).
- **Bug: mensaje inicial (PO 2026-10-26, captura con "Comienza leyendo… A TU RITMO"):** el mensaje del ejercicio llega
  un poco después de abrir la tablatura; si alcanzaban a dar Play, la tablatura seguía sonando detrás del mensaje.
  Ahora, al aparecer el mensaje, lo que suena se detiene y vuelve al inicio, y mientras el mensaje está a la vista Play
  no hace nada; con "Entendido ✓" todo sigue normal. Prueba: sonando → aparece el mensaje → detenido; Play con el mensaje
  → nada; tras cerrar → suena.
- **Sin nombre del estudiante, cifrado latino y nombres completos (PO 2026-10-26):** se quita de la barra el badge con
  el nombre del estudiante; la tira queda "instrumento + canción" (todo el espacio que sobra) · botones, así el nombre
  de la tablatura y su descripción ya no se cortan. **Cifrado latino siempre** (Do, Re, Mi…; también el bajo de los
  acordes con barra: Sol/Si) en la tablatura, la ventana de Acordes y el editor de cifrado del profe (lo guardado no
  cambia por dentro); se esconde el botón C→Do. Prueba (1366 px, "Impostor Syndrome · PRIMERA MITAD · Media"): nombre y
  descripción completos; Acordes: Sol, Mim, Lam, Re, La, Do, Mi, Sim, Dom; C→Do y nombre del estudiante ocultos.
- **Diagramas sobre la barra · Acordes pausa (PO 2026-10-26, captura):** los diagramas AHORA / PRÓXIMO tapaban la
  barra de avance: ahora se ubican sobre su borde superior (o al fondo si no hay barra), aunque la barra esté escondida
  en ese momento; siguen a la vista mientras suena. Abrir "🎸 Acordes" con la tablatura sonando la pausa. Prueba
  (1366 × 700, Impostor Syndrome): barra desde 640 px → diagramas terminan en 628 px (antes 688, encima de la barra);
  sonando → Acordes → en pausa.
- **Afinador con los tres instrumentos (PO 2026-10-26):** el afinador abre en el instrumento de la tablatura y arriba
  tiene 🎸 Guitarra · 🪕 Ukelele · 🎸 Bajo para cambiar ahí mismo (la cuerda que sonaba se calla); el capo de la
  tablatura solo cuenta si se afina ese mismo instrumento; las teclas 1–N siguen al instrumento elegido. Prueba (tab de
  guitarra): Mi Si Sol Re La Mi → Ukelele: La Mi Do Sol (teclas 1–4) → Bajo: Sol Re La Mi.
- **Diagramas sin tapar las cuerdas (PO 2026-10-26, captura):** con la ventana más baja, los diagramas quedaban encima
  del diapasón. Ahora van debajo del diapasón (hasta la barra de avance) si caben casi enteros; si no, en el hueco mayor
  (también puede ser arriba, bajo la barra de botones), achicándose hasta 50 % para no tapar cuerdas ni barras.
  Prueba (Impostor Syndrome, 1366 px de ancho): 768 px de alto → debajo (545–698, diapasón termina en 535, barra en
  708, 95 %); 640 px → arriba (80–193, diapasón empieza en 204, 71 %).
- **Diagramas siempre abajo (PO 2026-10-26):** nada de ponerlos sobre el diapasón: van siempre debajo; mientras la
  barra de avance se ve, se achican para caber (hasta 40 %), y cuando la interfaz mínima la esconde, crecen hasta su
  tamaño (con transición), y vuelven a achicarse al reaparecer la barra. Prueba (Impostor Syndrome, 1366 × 640;
  diapasón termina en 493, barra en 580): con barra → 42 % terminando en 570; barra escondida → 79 % terminando en 630.

---

### DP. Lector de tablaturas en el celular (estudiantes)
*Origen: PO 2026-10-26 ("seguimos con el lector de tabs: quiero ahora hacer una versión móvil").*
- **Necesidad:** que los estudiantes practiquen su tablatura desde el celular, con el audio y la partitura juntos.
- **Decisión del PO:** para **estudiantes** (solo leer, escuchar y practicar; sin edición ni paneles del profe);
  celular **horizontal** (en vertical pide girarlo); trae **audio + seguir la partitura** (▶/⏸, bola, barra de avance),
  **secciones y velocidad**, y **acordes / diagramas** (sin afinador). Se entra por el **enlace de particular de siempre**
  (`?p=`) y por un **enlace corto por tablatura** (como el del Metalófono).
- **Plan aprobado (PO 2026-10-26):** un solo Lector (`tabs/index.html`, regla §4.3) que se adapta solo al celular.
  Paso 1: modo celular horizontal con el enlace de particular, probado en Android. Paso 2: enlace corto
  `t/?a=<id>` + botón 🔗 en la Biblioteca, solo tablaturas **publicadas** (recomendación, a confirmar en el paso 2).
- **Antes de tocar el archivo:** los cambios sin guardar del Loop IN/OUT (en pausa) se apartaron con `git stash`
  ("Loop IN/OUT (pausa) - apartado para Lector movil", 2026-10-26); se devuelven al terminar, sin mezclarlos.
- **Lugares de uso (regla 11):** el Lector es un solo archivo: profesor (Workspace, Biblioteca, Entrenador) y estudiante
  (`?p=`). El modo celular solo se activa en pantallas táctiles chicas; el PC no cambia.
- **Paso 1 — implementación (`tabs/index.html`):** el Lector detecta un celular (pantalla táctil, lado corto ≤ 600 px)
  y se pone en modo celular (`html.movil`). El diapasón se dibuja en un lienzo de ~660 px de alto y se muestra
  achicado (`ESCALA_LIENZO`), un poco más arriba (24 % del alto) para dejar lugar a los diagramas de acordes debajo;
  los diagramas usan la misma escala para ubicarse. Barra: instrumento · Abrir · ▶ · − + % · 🎸 Acordes (sin loop,
  Pistas, Afinar ni C→Do); barra de avance y ✋ más compactas. En vertical, pantalla "🔄 Gira tu celular". Al primer
  toque pide pantalla completa y deja fijo el horizontal (si el celular lo permite). En PC no cambia nada.
- **Prueba (local, 740 × 360 táctil, enlace de Renato, "He Barrido el Sol · Estrofa"):** lienzo 1357 × 660 mostrado
  en 740 × 360 (escala 0,55); diapasón de 76 a 234 px; barra arriba hasta 52 px; barra de avance desde 308 px;
  sonando, los diagramas van bajo el diapasón (al 40 % con la barra visible, ~65 % con ella escondida). En vertical
  (375 × 812) se ve "Gira tu celular". PC (1024 × 768): sin escala ni cambios en la barra. **No probado:** un celular
  real (sonido, pantalla completa, giro fijo); se prueba en Android al publicar.
- **Prueba en Android (PO 2026-10-26, captura en Brave):** no pasaba a pantalla completa y los diagramas quedaban
  chicos y encima de las cuerdas (con la barra del navegador la pantalla útil queda en ~270 px de alto).
  **Arreglo:** la pantalla completa se pide al **soltar** el dedo (con toque, el navegador no la permite al apoyarlo)
  y se reintenta en cada toque hasta lograrla; en el celular los diagramas van **uno sobre otro a la izquierda de la
  bola** (la parte ya tocada), entre la barra de arriba y la de avance, lo más grandes que quepan; barra de arriba y
  de avance más bajas. Prueba (690 × 266, como el Android con la barra del navegador): diapasón 61–173 px; diagramas
  en 6–138 px de ancho (bola en 138): 52 % con las barras visibles, 77 % con ellas escondidas. **No probado:** la
  pantalla completa en el celular real.
- **Revertido (PO 2026-10-26, captura):** poner los diagramas a la izquierda de la bola, sobre el diapasón, **no lo
  pidió el PO** y contradice su decisión de DO ("siempre debajo, nunca sobre el diapasón"). Se quitó: en el celular
  rige la misma regla que en el PC. La **pantalla completa sí funciona** en Android (Brave). Prueba (740 × 333, como el
  Android en pantalla completa): diapasón termina en 217 px; diagramas 218–283 al 40 % con la barra de avance (desde
  293), y al 60 % hasta el fondo cuando la barra se esconde.
- **Botón 🎸 Acordes en blanco (PO 2026-10-26):** su texto era verde sobre verde; ahora es blanco (PC y celular, el
  botón es el mismo).
- **Nombre del acorde en bloques cortos (PO 2026-10-26, captura):** con varios rasgueos cortos seguidos del mismo
  acorde (p. ej. 4 de Re7), el nombre iba solo en el primer bloque y se achicaba hasta ser ilegible. Ahora usa el ancho
  de **todo el tramo** del acorde (hasta que cambia, sin pasar el fin de la sección ni del loop). PC y celular.
  Prueba ("He Barrido el Sol · Estrofa", 18,2 s): "Re7" del mismo tamaño que los demás sobre sus 4 bloques.
- **Rótulo de sección (ESTROFA) tapado en el celular (PO 2026-10-26):** su altura se calculaba con la barra de arriba
  en pixeles de pantalla, sin la escala del celular, y quedaba medio bajo la barra. Ahora se pasa a la escala del
  lienzo: queda entero entre la barra y el diapasón. En el PC no cambia.
- **Seguía sonando fuera de la pantalla (PO 2026-10-26, Android):** al apagar el celular, minimizar el navegador,
  abrir las apps recientes (botón ▢) o girarlo, la tablatura seguía sonando. Ahora, **solo en el celular**, se pausa
  (igual que ⏸) cuando la página deja de verse, pierde el foco o el celular queda en vertical. En el PC no: ahí el profe
  puede dejarla sonando en otra pestaña. Al girar: si el navegador dejó fijo el horizontal (pantalla completa) no pasa
  nada; si no, aparece "Gira tu celular". Prueba (740 × 333): sonando → pierde el foco → en pausa y quieta; sonando →
  333 × 740 (vertical) → en pausa y con "Gira tu celular". **No probado:** iPhone.
- **Probado en Android por el PO (2026-10-26): funciona** (pantalla completa, pausa al salir/girar, nombres, botón).
- **Deslizar para avanzar o retroceder (PO 2026-10-26):** en el celular y en pantallas táctiles (también notebooks con
  pantalla táctil), arrastrar el dedo a los lados sobre la tablatura la mueve con el dedo: a la izquierda avanza, a la
  derecha retrocede, sin salir de la sección. Si estaba sonando, se pausa mientras se arrastra y sigue al soltar. Solo
  con el dedo: el mouse sigue marcando IN / OUT. (← / → del teclado usan la misma pieza, `moverTablaA`.)
  Prueba (740 × 333, sección 3,13–20,13 s): desde 8 s, arrastre a la izquierda → 10,82 s; a la derecha → 5,18 s;
  sonando → en pausa durante el arrastre → sonando al soltar.
- **Ventana 🎸 Acordes que cabe entera (PO 2026-10-26, captura):** en el celular los diagramas desbordaban (la fila de
  arriba quedaba cortada). Ahora el tamaño se calcula: se prueba cada cantidad de columnas y se usa el tamaño más grande
  con el que caben todos (en el celular se achican; en pantallas grandes crecen hasta 2,2×); se recalcula al cambiar el
  tamaño de la ventana. Prueba: 740 × 333 → 7 acordes en 5 + 2, de 57 a 323 px, sin desborde; PC 756 × 630 → sin desborde.
- **▶ al final vuelve a empezar (PO 2026-10-26):** al llegar al final, ▶ no volvía a tocar (con audio, el audio quedaba
  en su último segundo; con sección, quedaba marcada como terminada). Ahora, si la tablatura está al final (terminó
  sola, el audio llegó a su fin o se llevó al final deslizando), ▶ y Espacio la tocan **desde el comienzo** (o desde el
  inicio de la sección, con su precuenta). Una pausa a mitad de canción sigue desde donde quedó. PC y celular.
  Prueba (Renato): sección terminada (20,13 s) → ▶ → suena desde 3,8 s; canción completa con el audio al final → ▶ →
  suena desde 2 s; pausa en 10,74 s → ▶ → sigue en 11,46 s.
- **Pistas y Afinar también en el celular (PO 2026-10-26):** se habían dejado fuera por el alcance inicial ("sin
  afinador"); el PO los quiere. Vuelven a la barra después de Acordes (el loop IN/OUT sigue fuera en el celular).
  El afinador se compacta en el celular (filas de cuerda más bajas, sin la ayuda de teclado) para que las 6 cuerdas
  quepan sin desplazarse. Prueba (690 × 320): barra en una fila sin desborde (Acordes 360–489, Pistas 495–586,
  Afinar 592–680; el instrumento queda solo con su ícono); Pistas abre su lista (Audio, Partitura, Metrónomo);
  Afinador 306 px de alto con todo adentro (antes 530 de contenido). En el PC no cambia.

- **Paso 2 — enlace corto por tablatura (PO 2026-10-27):** decisión del PO: solo tablaturas **publicadas**; ✈ en la
  tablatura completa **y en cada sección**. `t/index.html` (`t/?a=<id>[&s=<sección>]`) solo redirige al Lector;
  el Lector con `?a=` entra en modo público (como `?p=`), busca el recurso **publicado** y abre la tablatura (o solo
  esa sección); si no existe o no está publicado: "Este acceso no está disponible". En la Biblioteca, ✈ junto al ⬇ de
  cada tablatura publicada y al lado de cada sección (menú de `comun/compartir.js`: link, QR, guía QR; instrumento de
  la tablatura en la guía). Prueba (local, "Baby Shark · Guitarra", publicada, secciones intro / baby shark /
  modulación): ✈ en la tablatura y en sus 3 secciones; ninguno en un borrador; el link de "baby shark" →
  `t/?a=muuer8gdltcz&s=baby%20shark` → Lector en modo estudiante, versión celular (740 × 333), solo esa sección
  (205 notas); sin `&s=` abre la tablatura completa; el link de un borrador → "Este acceso no está disponible".
- **Cierre (2026-10-27):** pasos 1 y 2 hechos; el paso 1 lo validó el PO en Android. **Pendiente de uso real:** probar
  en iPhone y leer un QR de tablatura desde un celular. El Loop IN/OUT del Lector sigue apartado sin guardar (en pausa).

---

### DQ. Compartir desde la Biblioteca: menú ✈ (link, QR, guía QR) + 📁 Archivos del curso
*Origen: PO 2026-10-26 (captura del botón "🔗 Compartir"; Notion: "Compartir todos los recursos por enlace o QR + hoja
de QR imprimible", 2026-10-24).*
- **Necesidad:** el botón Compartir abre la ventana del sistema, que en otros computadores (los del colegio) no permite
  hacer un QR. El profe necesita sacar el link, un QR y una hoja de QR recortables para repartir en un curso, en
  cualquier equipo, y encontrar después las guías ya hechas.
- **Decisión del PO (2026-10-26):** el botón pasa a ser solo el ícono **✈ avioncito de papel**; abre un **menú propio**
  con **Copiar link · Generar QR · Generar guía QR**. La guía: se elige el **curso**, **copias sin nombre** (parte con el
  número de estudiantes del curso), **los datos de cada QR se eligen al crearla** (canción, instrumento, curso, fecha de
  evaluación) y se puede **escribir un mensaje**; **hoja carta siempre**, ~30 QR recortables legibles por hoja. La guía
  queda guardada en un apartado nuevo de **documentos de cada curso** (audios, videos, imágenes, documentos), con
  botón **Abrir** al crearla para imprimir al tiempo o buscarla después. Nombre: **📁 Archivos del curso** (recomendado
  por Claude, aprobado; "Materiales" ya es la lista del Plan). Se ve en la página de cada curso en **Cursos**.
  **Autorizado:** tabla y bucket nuevos en Supabase.
- **Plan aprobado (dos pasos):** Paso 1: menú ✈ (piezas compartidas, para que el Lector y otros recursos lo usen
  después), parte con los recursos que ya tienen link de estudiante: melodía de **metalófono** (`m/?a=`) y **piano**
  (`p/?a=`); las tablaturas se suman con su enlace corto (DP paso 2). Paso 2: 📁 Archivos del curso (tabla
  `curso_archivos` + bucket `curso-archivos`, `supabase/curso_archivos.sql`, lo corre el PO) y la guía se guarda ahí.
- **Lugares de uso (regla 11):** el menú ✈ va en la ficha de la canción de la Biblioteca (todas las vistas donde hoy
  está 🔗 Compartir); 📁 Archivos del curso, en Cursos (PC).
- **Implementación (paso 1 y paso 2 en el mismo desarrollo):**
  - `comun/compartir.js` + `.css` (`Compartir`): menú ✈ (avioncito de papel, solo ícono) con 🔗 Copiar link · ▦ Generar
    QR (grande, Copiar link / ⬇ Descargar imagen) · 🖨️ Generar guía QR (curso de una lista de cursos y talleres; copias =
    estudiantes del curso según el Libro, editable; datos marcables Canción / Instrumento / Curso / Fecha de evaluación;
    mensaje opcional de hasta 140 letras; recuerda lo último elegido en el equipo). PDF hoja carta 5 × 6 = 30 QR con
    líneas de corte; más copias → más hojas. Librerías desde cdnjs solo al usarlas: qrcode-generator 1.4.4 y jsPDF 2.5.1.
  - `comun/archivos-curso.js` + `.css` (`ArchivosCurso`): guardar / listar / borrar y la ventana 📁 Archivos del curso
    (año en curso; Abrir · ⬇ · 🗑 al pasar el mouse; ＋ Subir archivo). La guía se guarda sola ahí (origen `guia-qr`) y
    deja los botones **Abrir** y **⬇ Descargar**; si no se puede guardar, igual se abre/descarga y lo dice.
  - `supabase/curso_archivos.sql`: tabla `curso_archivos` + bucket público `curso-archivos` (aditivo; **lo corre el PO**).
  - Biblioteca (`REPERTORIO/index.html`): los dos "🔗 Compartir" (metalófono y piano) pasan a ✈; el de metalófono sigue
    revisando la cifra de compás antes de abrir el menú. Cursos (`CURSOS/index.html`): botón **📁 Archivos** en la barra
    de cada curso (todos, también talleres y General).
- **Prueba (local, "Aló, Aló — Intro completa", metalófono):** ✈ abre el menú con las 3 opciones; Generar QR → QR de
  636 px que un lector de QR lee como el link `m/?a=muvtzpj4huv2…`; guía para 5° (34 estudiantes según el Libro) con
  fecha 12/11/2026 y mensaje → PDF de 2 hojas carta; cada tarjeta: QR + "Aló, Aló — Intro completa / Metalófono /
  5° básico / Evaluación: 12/11/2026 / mensaje en cursiva"; el QR de la hoja (a 115 dpi) se lee bien. Sin la tabla aún:
  "No se pudo guardar en 📁 Archivos del curso (falta crearlo en Supabase); igual puedes abrirla o descargarla", y
  📁 Archivos en Cursos dice "Falta crear… (correr supabase/curso_archivos.sql)". **No probado:** guardar y listar de
  verdad (falta el SQL), imprimir en papel y leer con un celular.
- **PO corrió `supabase/curso_archivos.sql` (2026-10-27).** Prueba completa (local, "Aló, Aló — Intro completa" → 5°):
  la guía se guarda ("✓ Guardada en 📁 Archivos del curso · 5️⃣ Quinto", 34 QR · 2 hojas carta); su "Abrir" entrega el
  PDF (application/pdf, 41 KB) y "⬇" lo descarga con su nombre; aparece en Cursos → Quinto → 📁 Archivos (fecha y
  tamaño); ＋ Subir archivo y 🗑 Borrar funcionan (los archivos de prueba se borraron; queda solo la guía real del PO de
  8°). **Arreglo:** con nombres largos, la ruta guardada perdía la extensión (".pdf"); ahora se conserva siempre.
- **Tablaturas con ✈ (2026-10-27):** con el paso 2 del Lector móvil (DP), el menú ✈ llega también a las tablaturas
  publicadas y a cada una de sus secciones (`t/?a=`).
- **Cierre (2026-10-27):** pasos 1 y 2 hechos y probados con la tabla creada. **Pendiente de uso real:** imprimir una
  guía y leer sus QR con un celular.

---

### DR. Cursos sin el cuadro 👪 Apoderados
*Origen: PO 2026-10-27 (captura de la página de 4°: "quita esa sección de apoderados en las páginas de los cursos").*
- **Decisión del PO:** la página de cada curso en **Cursos** ya no muestra el cuadro 👪 Apoderados (de BK). Las citas
  siguen en el Dashboard (pestaña 👪 Apoderados), en el Plan (pestaña 👪 Apoderados) y en el celular: no cambia nada ahí.
- **Implementación (`CURSOS/index.html`):** se quitó el cuadro, su estilo y la pieza `comun/apoderados.js` de la página
  (ya no se usa en Cursos).
- **Lugares de uso (regla 11):** solo Cursos del PC (el celular y el Historial del Plan no lo mostraban).
- **Prueba (local, 4°):** la página abre con el título y sus 25 clases/notas, sin "Apoderados"; ☑ Pendientes sigue
  funcionando; sin errores.

---

### DS. Libro — ✨ Redactar OA con IA (Gemini)
*Origen: PO 2026-10-27 (captura de "Nueva evaluación": "aquí necesito poner una idea, mandarlo a la IA y que me dé una
idea formal de OA").*
- **Necesidad:** al crear una evaluación, el profe tiene la idea pero no la redacción formal del Objetivo de Aprendizaje.
- **Decisión del PO (2026-10-27):** botón junto al campo "OA original" que envía la idea a la IA y devuelve **dos
  opciones**: una **basada en un OA oficial** del curso (lo cita) y otra de **redacción libre**; se elige una y queda en
  el campo (editable). **Solo cursos** (1° a 8°; en talleres no aparece). Va en **Nueva evaluación** y **al editar el OA**.
- **Plan:** misma IA que la Planificación del mes (Gemini plan gratis, llave guardada solo en el equipo,
  `gemini_api_key`, modelos de respaldo) y el mismo currículum guardado (`PLANIFICACION/curriculo/musica-<n>.txt`).
  Se envía: la idea, el nombre de la evaluación y los OA del nivel (sin nombres de estudiantes).
- **Lugares de uso (regla 11):** Libro (Nueva evaluación y editar OA) — también dentro de 📒 Libros, que muestra el mismo
  Libro.
- **Implementación:** pieza `comun/redactar-oa.js` (`RedactarOA`): botón **✨ Redactar OA** bajo el campo (solo si el
  contexto es PRIMERO…OCTAVO; en talleres, jefaturas y General no aparece; en una evaluación cerrada tampoco). Toma la
  idea escrita en el campo, la envía a Gemini con el nombre de la evaluación y `PLANIFICACION/curriculo/musica-<n>.txt`,
  y muestra **dos tarjetas** — "Basado en el OA oficial" ("OA n: …") y "Redacción libre" — cada una con **Usar**;
  además ↻ Otras y ✕ Cerrar. Nada se escribe en el campo sin tocar Usar; al editar una evaluación recuerda «Guardar
  cabecera». Llave: la misma `gemini_api_key` del equipo (si falta, la pide; si no sirve, la borra y avisa). Libro
  (`LIBRO/index.html`): en Nueva evaluación y en la cabecera de una evaluación abierta.
- **Prueba (local, 5°, respuesta de Gemini simulada porque este equipo de pruebas no tiene la llave):** el botón
  aparece y el campo invita a escribir la idea; lo enviado incluye la idea, el nombre "Repertorio «Cantó el gallo con el
  diablo»", "5° básico" y el currículo de QUINTO BÁSICO; se ven las dos opciones; Usar (libre) deja ese texto en el campo
  y cierra el panel. No se creó ninguna evaluación. **No probado:** la respuesta real de Gemini (con la llave del PO) y
  la cabecera de una evaluación existente.
- **Bug (PO 2026-10-27, con su llave): "No se pudo redactar; prueba de nuevo".** Causa probable: los modelos 2.5 de
  Gemini "piensan" antes de responder y eso gasta la cuota de salida (estaba en 2048): la respuesta llegaba cortada y no
  se podía leer en ningún modelo. **Arreglo:** cuota 8192 (como la Planificación), sin pensar en los 2.5
  (`thinkingBudget: 0`), lectura tolerante (toma lo que está entre llaves aunque venga con texto o ``` alrededor) y, si
  igual falla, el mensaje dice el motivo entre paréntesis (modelo + "respuesta incompleta (MAX_TOKENS)", HTTP, etc.).
  Prueba con respuestas simuladas: cortada → "(gemini-2.0-flash: respuesta incompleta (MAX_TOKENS))"; con texto y ```
  alrededor → se leen las dos opciones. **Falta:** que el PO pruebe de nuevo con su llave.
- **Seguía fallando sin motivo entre paréntesis (PO 2026-10-27):** el navegador del PO seguía con la versión anterior de
  `redactar-oa.js`. Causa: el Libro vive **dentro** de la pestaña 📒 Libros y el "Recargar" del Workspace renovaba solo
  los archivos de cada pestaña, no los de una página dentro de otra. **Arreglo:** el Libro pide `redactar-oa.js?v=ds2`
  y el "Recargar" del Workspace (`PC/workspace.html`) recorre también las páginas dentro de otras (Libro en Libros,
  Cajón en Ritmos). Prueba (local): con 📒 Libros abierto en 5°, Recargar pidió al servidor 36 archivos, entre ellos
  `LIBRO/index.html` y `comun/redactar-oa.js?v=ds2`.
- **Validado por el PO (2026-10-27):** ✨ Redactar OA funciona con su llave de Gemini. Cierre: hecho y probado en uso;
  queda por ver en el uso diario si las dos redacciones sirven.

---

### DT. Libro — ✨ Proponer la rúbrica o lista de cotejo con IA
*Origen: PO 2026-10-27 (captura de la pestaña Instrumentos de una evaluación con su OA: "quiero también incluir a la IA
para el desarrollo de la rúbrica").*
- **Necesidad:** armar los criterios de una rúbrica (con sus 4 niveles) o los ítems de una lista de cotejo toma tiempo;
  el OA ya dice qué se evalúa.
- **Decisión del PO (2026-10-27):** botón **✨ Proponer con IA** en el editor del instrumento: la IA propone los
  criterios a partir del OA de la evaluación (+ una idea opcional y el currículo del nivel); **el profe elige 3, 4 o 5**
  criterios (parte en 4); **vista previa** y **"Agregar todos"** (se suman a los que ya tenga y se corrigen ahí). **Solo
  cursos** (1° a 8°). **También en las Plantillas** de instrumentos (ahí parte del nombre y una idea, sin OA).
- **Plan:** misma IA que ✨ Redactar OA (DS): Gemini plan gratis, llave del equipo, currículo del nivel; la pieza común
  `comun/redactar-oa.js` comparte la llamada.
- **Lugares de uso (regla 11):** Libro → evaluación → Instrumentos (crear/editar instrumento) y Plantillas de
  instrumentos; también dentro de 📒 Libros.
- **Implementación:** pieza `comun/rubrica-ia.js` (`RubricaIA`): bloque "✨ Proponer con IA" bajo "Agregar" en el editor
  del instrumento (si no está bloqueado por tener resultados) y en el de plantillas — selector 3 / 4 / 5 (parte en 4),
  idea opcional, Proponer → vista previa (rúbrica: cada criterio con sus 4 niveles; cotejo: ítems Sí/No) → **Agregar
  todos** (se insertan de una vez al final, con su orden), ↻ Otra propuesta, ✕ Descartar. Base: OA y nombre de la
  evaluación (en plantillas, su nombre) + currículo del nivel. `comun/redactar-oa.js` ahora comparte la llamada a
  Gemini (`RedactarOA.pedir`, `curriculo`, `mensajeError`). Libro: `agregarCriteriosIA` / `agregarPlItemsIA`;
  scripts pedidos con `?v=dt1`.
- **Prueba (local, 5°, respuesta de Gemini simulada):** en una plantilla de prueba de rúbrica, con 3 criterios y la idea
  "la intro de la cueca": lo enviado pide "exactamente 3" con el currículo de QUINTO BÁSICO, la idea y el nombre; la
  vista previa muestra los 3 criterios con sus 4 niveles; Agregar todos guardó los 3 (orden 0–2, niveles 1 a 4) y el
  editor quedó en "Criterios (3)". ✨ Redactar OA sigue funcionando. La plantilla de prueba se borró. **No probado:**
  la respuesta real de Gemini y el editor de un instrumento de una evaluación real (mismo bloque).
- **Validado por el PO (2026-10-27):** funciona con su llave (captura: 4 criterios para la intro de una cueca en
  metalófono).
- **Iterar con comentarios (PO 2026-10-27):** "seleccionar alguno de esos textos y dar una respuesta acotada a ese
  detalle… puedo pedir una sola mod o muchas; es el mismo mecanismo para darte respuestas a ti, Claude". Diseño:
  seleccionar un fragmento de la vista previa → 💬 Comentar (o 💬 de la casilla entera, o un comentario general) → los
  comentarios se juntan abajo (✕ para quitar) → **Enviar comentarios (n)** → Gemini devuelve la propuesta completa
  cambiando solo lo comentado; lo que cambió queda marcado; se puede volver a comentar cuantas veces se quiera.
- **Implementación (iterar):** en `comun/rubrica-ia.js`, cada nombre de criterio y cada nivel de la vista previa es una
  casilla comentable: al seleccionar un texto dentro de una casilla aparece **💬 Comentar** (abre una cajita con la
  cita; Ctrl+Enter agrega); 💬 al pasar el mouse comenta la casilla entera; **💬 Comentario general** para toda la
  propuesta. Los fragmentos comentados quedan resaltados y los comentarios se listan con ✕. **Enviar comentarios (n)**
  manda a Gemini la propuesta completa + los comentarios (dónde, fragmento y qué cambiar) con la orden de cambiar SOLO
  eso y dejar el resto igual; la versión nueva marca en verde las casillas que cambiaron y se puede volver a comentar.
  "Agregar todos" avisa si quedan comentarios sin enviar. Libro pide `rubrica-ia.js?v=dt2`.
- **Prueba (local, plantilla de prueba de rúbrica, respuestas simuladas):** al seleccionar "pocas notas correctas" en
  Criterio 1 · Por lograr aparece 💬 Comentar; la cajita muestra "Criterio 1 («Criterio 1»), nivel Por lograr (1)" y la
  cita; con un comentario + uno general el botón dice "Enviar comentarios (2)" y el fragmento queda resaltado; lo
  enviado incluye la propuesta, "Aplica SOLO lo que piden" y los dos comentarios con su lugar y fragmento; la respuesta
  marcó en verde solo la casilla que cambió ("Pulso estable") y la lista de comentarios quedó vacía. Plantilla de prueba
  borrada. **No probado:** con la respuesta real de Gemini.
- **Validado por el PO (2026-10-27):** comentar y corregir funciona. **Estado: pendiente de validación en uso real**
  (DS y DT; tarjeta en Notion "Probar en clase").

---

### DU. Medios del curso y de las canciones (audios, videos, fotos)
*Origen: PO 2026-10-27 ("quiero empezar a tener audios/videos vinculados a canciones y a cursos… en la biblioteca, para
una canción: versión oficial (melodía), karaoke, extractos (grabados por mí en clases) y otras versiones (en vivo
íntegras grabadas por estudiantes, trabajos finales)").*
- **Necesidad:** guardar lo que se graba en clase (audios, videos, fotos) ligado al curso y, cuando corresponde, a una
  canción, sin llenar el espacio gratis de Supabase (1 GB, 50 MB por archivo).
- **Decisión del PO (2026-10-27):** se sube **desde el celular dentro de la app** (fotos, audios, videos) y **desde el PC
  arrastrando**; **audios aquí, videos como enlace**: si un video no cabe, la app deja lo más cerca posible de subirlo a
  YouTube sin navegar (grabar en la app → "Subir a YouTube" abre la app de YouTube con el video listo → "No listado" →
  📋 Pegar enlace); un archivo se ve **en la canción y en el curso**; en clase queda **solo en el curso y la clase**
  (canción y tipo después, opcional); en la canción: **Melodía · Karaoke (1 c/u) · Extractos · Versiones (varios)**;
  en las Versiones se anotan **estudiantes** (opcional) y **nunca se comparten**; las **fotos** van al curso **y a la
  bitácora** de la clase. **Autorizado:** cambios en Supabase.
- **Nota técnica:** subir a YouTube de forma automática (API) no conviene: los videos subidos por apps no verificadas
  por Google quedan **privados** (no "no listados"); por eso se usa la app de YouTube del celular.
- **Plan aprobado (fases):** 1) base: 📁 Archivos del curso = medios del curso (`supabase/medios.sql`: canción, clase,
  fecha, uso extracto/versión, enlace, estudiantes) y editar esos datos; arrastrar en el PC. 2) celular: 📷 Subir (foto,
  audio, video con la cámara; en clase, ligado al curso y la fecha; video grande → YouTube). 3) Biblioteca: Extractos y
  Versiones en la ficha de la canción. 4) Fotos en la bitácora (Cursos y Plan). **Se parte por 1 y 2.**
- **Lugares de uso (regla 11):** 📁 Archivos (Cursos PC y la guía QR de la Biblioteca); celular (nuevo 📷 Subir).
- **Implementación fases 1 y 2:**
  - `supabase/medios.sql` (**lo corre el PO**): columnas `cancion_id`, `sesion_id`, `fecha`, `uso` (extracto|version),
    `url`, `estudiantes` en `curso_archivos`; `storage_path` deja de ser obligatorio (archivo o enlace).
  - `comun/archivos-curso.js` (+ `.css`, pedidos con `?v=du1`): guardar con canción/clase/fecha/uso, `guardarEnlace`
    (YouTube o Drive), `prepararImagen` (fotos achicadas a 1920 px JPEG), máximo 50 MB por archivo. Ventana: etiquetas
    🎵 canción · Extracto/Versión · 👥 n · 🔗 YouTube; ✏️ edita nombre, fecha, canción (lista de la Biblioteca), "En la
    canción, es…" (Extracto / Versión) y, en Versión, los estudiantes del curso (casillas; "no se comparte"); ＋ Enlace;
    **arrastrar archivos** a la ventana sube al curso. Sin `medios.sql` la lista sigue funcionando.
  - `MOVIL/subir.html` (nuevo, en el ☰ menú y en clase como "📷 SUBIR FOTO, AUDIO O VIDEO"; sumado a `sw-movil.js` v11
    y a "Cargar versión nueva"): 📷 Foto y 🎬 Video con la cámara, 🎤 Grabar audio aquí mismo (⏺/⏹ con tiempo), 🖼️
    Desde la galería. En clase va al curso, la clase y la fecha solos; sin clase se elige el curso (recuerda el último).
    Video > 50 MB: pasos a YouTube con **▶ Subir a YouTube** (abre la app con el video listo, en Android), "No listado",
    📋 Pegar (al volver se pega solo si el enlace está copiado) y Guardar enlace.
- **Prueba parcial (local, antes de correr `medios.sql`):** 📷 Subir abre con los 4 botones y la lista de cursos (16);
  un video simulado de 60 MB muestra los pasos a YouTube (en el PC de pruebas no hay "compartir archivo", así que salen
  las instrucciones a mano; en Android aparece el botón); 📁 Archivos de 8° muestra ＋ Enlace, ＋ Subir archivo, la
  zona para soltar y el formulario ✏️. **Falta:** correr `medios.sql` y probar guardar, ligar canción/estudiantes y
  enlaces; probar en el celular real (cámara, audio, YouTube).
- **PO corrió `supabase/medios.sql` (2026-10-27).** Prueba completa (local, 5°): desde 📷 Subir, una foto de prueba de
  23 MB quedó en 1,3 MB JPEG, un audio y un video de 60 MB por el camino de YouTube (enlace pegado) — los tres "✓", con
  fecha de hoy; en 📁 Archivos (PC) el audio quedó como **Versión** de "Aló, Aló" con 2 estudiantes (de los 34 de 5°) y
  el video como **Extracto** con 🔗 YouTube; arrastrar un archivo a la ventana la resalta y lo sube. Todo lo de prueba
  se borró (queda solo la guía real de 8°). **Arreglos:** la foto achicada se nombra .jpg (antes conservaba .png); las
  etiquetas (🎵 canción · tipo · 👥 · 🔗) van en una segunda línea para que se vean aunque el nombre sea largo
  (`?v=du2`). **Falta:** probar en el celular real (cámara, audio, botón Subir a YouTube) y las fases 3 y 4.
- **Fase 3 — Extractos y versiones en la ficha de la canción (2026-10-27):** en la Biblioteca (`REPERTORIO/index.html`),
  bajo "Assets", la sección **Extractos y versiones** lista los medios de los cursos ligados a la canción, agrupados en
  Extractos · Versiones (no se comparten) · Otros, con el ícono del curso, la fecha y 👥 n. ▶ los reproduce ahí mismo
  (audio, video o foto); 🔗 abre un enlace de YouTube/Drive; ✏️ abre 📁 Archivos de ese curso (canción, tipo,
  estudiantes) y al cerrarla la lista se pone al día. **+ Agregar extracto o versión** (o soltar un archivo en la
  sección): curso, Extracto/Versión y archivo o enlace; se guarda en el curso ligado a la canción con fecha de hoy.
  Prueba (local, "Aló, Aló"): sección vacía → se agregó un audio de prueba como Extracto de 5° y un enlace de YouTube
  como Versión → "Extractos (1)" y "Versiones · no se comparten (1)"; ▶ cargó el audio (2 s, sin error) y 🔗 apunta
  al enlace. Lo de prueba se borró. **Falta:** fase 4 (fotos en la bitácora) y uso real.
- **Fase 4 — fotos de la clase en su bitácora (2026-10-27):** pieza `comun/fotos-clase.js` (`FotosClase`): una foto
  de 📁 Archivos es de una clase si tiene su `sesion_id`, o si no tiene clase pero es del mismo curso y fecha; se
  muestran como miniaturas sobre el texto de la bitácora y al tocarlas se ven en grande (‹ › entre las de la clase,
  Esc o toque fuera cierra). Lugares: **Cursos PC** (página del curso y ☀ Hoy), **Plan** (✍🏼 Bitácora de la clase y
  🕘 Historial) y **Cursos del celular** (sumada a `sw-movil.js` v12 y a "Cargar versión nueva"). Sin fotos o sin
  señal, la bitácora se ve igual.
  Prueba (local, 5°, 3 fotos de prueba: A y B ligadas a la clase del 27/10, C sin clase con fecha 20/10): Cursos PC →
  A y B en "Martes 27", C en "Martes 20"; visor "A · 1 de 2" → › "B · 2 de 2", Esc cierra; Plan → 2 fotos en la ✍🏼
  Bitácora del 27 y 1 en el martes 20 del Historial; celular → igual. Fotos de prueba borradas (queda solo la guía
  real de 8°). **DU fases 1–4 hechas; falta probar en uso real (celular: cámara, audio, YouTube).**

---

### DV. Evaluar por toques — tap de tres dedos: un toque a todo el curso
*Origen: PO 2026-10-27 ("en la evaluación por tap desde el cel hay que agregar un nuevo gesto: tap de tres dedos,
eso implica que todo el curso tiene un punto menos").*
- **Decisión del PO:** el tap de tres dedos suma **un toque a cada estudiante en pantalla** (lo mismo que tocar a cada
  uno: descuenta lo que vale un toque en esa evaluación), no un punto entero de nota.
- **Implementación (`MOVIL/evaluar.html`):** se cuentan los dedos de cada gesto; si llegan a 3 (rápido, sin arrastrar),
  al levantarlos se suma un toque a todos los que están en pantalla (pendientes y presentes del grupo o curso elegido),
  y los toques individuales bajo esos dedos no cuentan. Aviso rojo "+1 toque a todo el curso (n)" y vibración larga;
  **↩ lo deshace para todos de una vez**. La ayuda del tablero lo menciona. Un gesto de 2 dedos no hace nada.
- **Lugares de uso (regla 11):** solo Evaluar del celular (el Libro del PC no tiene toques).
- **Prueba (local, tablero con 5 estudiantes ficticios, sin guardar):** 3 dedos sobre Ana, Beto y Caro → los 5 con 1
  toque (sin dobles) y aviso "(5)"; un toque a Dani → 2; ↩ → Dani vuelve a 1; ↩ → todos a 0. **Falta:** probar con
  tres dedos reales en el celular.

---

### DW. Extractos — a qué parte de la canción corresponden
*Origen: PO 2026-10-27 ("en el caso de los extractos, debe haber una posibilidad: anotar a qué parte de la estructura
de la canción corresponde ese extracto").*
- **Auditoría:** las canciones no tienen una estructura con nombres guardada: la letra son estrofas sin nombre
  (separadas por línea en blanco) y solo las tablaturas tienen secciones con nombre (`tab_sync.secciones`).
- **Decisión del PO (2026-10-27):** campo **"Parte de la canción"** en los extractos, elegible de una lista o escrito:
  secciones de las tablaturas de la canción, estrofas de la letra con su primer verso, y nombres comunes (Intro,
  Estrofa, Coro, Puente, Instrumental, Final). Se anota al agregar desde la ficha y con ✏️ en 📁 Archivos; en la ficha
  cada extracto muestra su parte y se ordenan según la canción. **Autorizado:** columna `parte` en Supabase
  (`supabase/medios_parte.sql`, lo corre el PO). Saltar a esa parte en el Entrenador queda para después.
- **Lugares de uso (regla 11):** 📁 Archivos (✏️) y la ficha de la canción (Extractos y versiones).
- **Implementación:** `ArchivosCurso.partesDeCancion(sb, cancionId)` arma las sugerencias en el orden de la canción
  (secciones de sus tablaturas → estrofas de la letra con su primer verso, sin el título → Intro/Estrofa/Coro/Puente/
  Instrumental/Final, sin repetir). Campo "Parte de la canción" (lista + texto libre) solo en Extractos: ✏️ de
  📁 Archivos (etiqueta "Extracto · <parte>") y "+ Agregar extracto o versión" de la ficha; en la ficha cada extracto
  muestra su parte en negrita y se ordenan según la canción (sin parte, al final). Pieza pedida con `?v=dw1`.
- **PO corrió `supabase/medios_parte.sql` (2026-10-27).** Prueba (local, "Aló, Aló", 5°): sugerencias = 5 estrofas
  + 6 comunes ("Baby Shark": intro, baby shark, modulación + comunes); se agregaron desde la ficha "tercera" (Estrofa 3)
  y luego "primera" (Estrofa 1) → guardadas con su parte y listadas Estrofa 1 antes que Estrofa 3; ✏️ en Archivos
  mostró la parte guardada y las 11 sugerencias, se cambió a "Coro" → etiqueta "Extracto · Coro" y la ficha se puso
  al día. Lo de prueba se borró. **Falta:** uso real.

---

### DX. Plan — vincular tablaturas (y sus secciones) a las actividades
*Origen: PO 2026-10-27 ("¿puedo linkear tabs a actividades de clases? necesito hacerlo").*
- **Auditoría:** una actividad del Plan vincula 🎵 canciones, 🎹 melodías de metalófono y 🥁 ritmos (`plan_cards.canciones`
  = `[{ cancion_id, asset_id? }]`, deudas BT y BX); las tablaturas no.
- **Implementación (`PORTAL/index.html`, sin cambios en Supabase):** pestaña **🎸 Tablatura** en el selector de la
  actividad, con cada tablatura del curso (o de la Biblioteca al buscar) y debajo **cada sección** ("▸ coro · solo esta
  sección"); el vínculo guarda `{ cancion_id, asset_id, seccion? }` en la misma lista. Se ve como "🎸 Canción ·
  Instrumento · Descripción · Dificultad · ▸ sección"; tocarlo (en la actividad, en la Presentación o en la vista de
  clase) abre el **Lector** en una pestaña del Workspace (key `lector:<id>[:sección]`, como desde el Entrenador, deuda
  CF), con la sección si la tiene. La vista de clase cuenta también "n tablaturas".
- **Lugares de uso (regla 11):** actividad del Plan (ficha), Presentación (botones por actividad) y vista de clase.
- **Prueba (local, Plan de 5° del 27/10, sin guardar vínculos):** el selector tiene 🎵 Canción · 🎹 Metalófono ·
  🥁 Ritmo · 🎸 Tablatura; al buscar "baby", "🎸 Baby Shark · Guitarra · Arreglo de cuerdas… · Media" y debajo
  "▸ intro / ▸ baby shark / ▸ modulación — solo esta sección" (y lo mismo para la de Bajo); un vínculo a la sección
  "baby shark" se ve "🎸 Baby Shark · Guitarra · … · ▸ baby shark" y abre
  `tabs/index.html?storage=tab/muuer8gdltcz.mxl&…&seccion=baby shark` (fuera del Workspace, en ventana nueva; dentro,
  pestaña del Lector). Sin errores. **Falta:** uso real (vincular de verdad y abrir desde el Workspace).

---

### DY. Plan — vínculos de la actividad: sin desborde, ✕ visible y ordenar arrastrando
*Origen: PO 2026-10-27 (capturas: vínculos 🎸 largos se salían de la actividad y no se veía la ✕; el selector se
desbordaba en "Tablatura"; "quisiera poder arrastrar aquí mismo, o también en la columna Presentación, para tener un
orden").*
- **Implementación (`PORTAL/index.html`):** el nombre del vínculo se recorta con "…" y la ✕ queda siempre a la vista;
  el selector pasa de 300 a 380 px (caben 🎵 Canción · 🎹 Metalófono · 🥁 Ritmo · 🎸 Tablatura); los vínculos se
  **ordenan arrastrando** en la actividad y en la columna Presentación (línea morada donde caerán), con la misma
  función (`ordenarArrastrando` + `moverVinculo`): el orden se guarda en `plan_cards.canciones` y se ve igual en la
  actividad, la Presentación y la vista de clase.
- **Lugares de uso (regla 11):** actividad, Presentación y vista de clase (esta última solo muestra el orden).
- **Prueba (local, Plan de 5°, 3 vínculos solo en memoria, sin guardar):** los 3 caben en la actividad con su ✕
  visible; arrastrar "Aló, Aló" del 3.º al 1.º lugar en la actividad → orden nuevo también en la Presentación;
  arrastrarlo de vuelta al final desde la Presentación → la actividad se actualiza; selector de 380 px con las 4
  pestañas enteras. **Falta:** uso real.

---

### DZ. Tablaturas de la actividad: en el panel del Plan y con copia en la Pizarra
*Origen: PO 2026-10-27 ("al abrir esos chips, que no se abran en pestaña nueva, sino como lo hacen las letras y las
melodías de metalófono, y con espejo en la Pizarra").*
- **Auditoría:** letras y metalófono se abren en el Entrenador mínimo sobre Presentación + Vista previa
  (`REPERTORIO/?mini=1`, deuda BU) y, en clase, la Pizarra muestra una copia (`?espejo=1`, canal
  `profe-espejo-entrenador`). El Lector no tiene modo panel ni copia.
- **Plan:** 1) el vínculo 🎸 abre el Lector en el mismo panel (`tabs/index.html?…&mini=1`, ✕ o Esc lo cierran);
  2) Lector **copia** (`?espejo=1`): sin botones ni audio, sigue el avance que le manda el Lector del panel (canal
  `profe-espejo-lector`, ~20 veces por segundo, con la tablatura, sección y tiempo); 3) la Pizarra muestra la copia
  encima mientras el panel está abierto con la clase en curso (como la letra) y la quita al cerrarlo.
- **Lugares de uso (regla 11):** vínculos 🎸 de la actividad, de la Presentación y de la vista de clase.
- **Implementación:** Lector (`tabs/index.html`): `?mini=1` (sin "Abrir", con ✕ y Esc que cierran el panel vía
  `ent-mini-cerrar`) y `?espejo=1` (sin barras, mano, avisos ni audio; en cada cuadro toma el tiempo del panel y entre
  mensajes avanza al ritmo medido). El panel con `&pizarra=1&sesion=` avisa `on` (tablatura, nombre, sección; también
  en `localStorage profe_espejo_lector` para una Pizarra que se abra después), manda su tiempo cada 50 ms y al salir
  avisa `off`. Plan (`PORTAL/index.html`): `abrirTabLector` abre el Lector en `#prev-mini` (con `&pizarra=1` solo con
  la clase de esa sesión en curso). Pizarra (`PIZARRA/index.html`): capa `#espejo-lector` (z 8600) al `on` de su sesión,
  quitada al `off`.
- **Prueba (local):** panel (`mini`) de "Baby Shark · baby shark" → 205 notas en la sección, "Abrir" oculto y ✕ visible;
  copia (`espejo`) sin barras, misma sección, recibe el tiempo (10,5); con mensajes "sonando" la copia queda a 1 ms del
  tiempo enviado y al pausar se fija en el tiempo exacto; Pizarra de 5° → crea la copia solo con el aviso de su sesión
  (no con otra) y la quita con `off`; Plan → el vínculo 🎸 abre el Lector en el panel en la sección y ✕ lo cierra.
  (En las pruebas el navegador estaba oculto y no corrían los cuadros de dibujo: el cálculo de la copia se probó
  directo.) **Falta:** probar en clase con la Pizarra real en el proyector.

---

### EA. Libro — pestaña Estudiantes de una evaluación, más limpia
*Origen: PO 2026-10-27 (captura de la evaluación de 5°: "tiene un montón de información muy visualmente ruidosa,
propón algo").*
- **Necesidad:** en clase y al revisar, ver de un vistazo quién tiene nota y cuál; hoy cada fila muestra el selector del
  objetivo (casi siempre el mismo OA), la etiqueta de estado, "0/3", tres botones y el comentario en un cuadro, todo a
  la vez.
- **Auditoría:** la fila la arma `notaCellHTML` + la tabla de Estudiantes en `LIBRO/index.html` (columnas Objetivo
  aplicado · Nota · Comentario). El estado ya se marca con el fondo verde de la fila. Sin cambios en Supabase.
- **Propuesta (aprobada por el PO 2026-10-27):**
  1. **Fila delgada:** nombre · nota grande · comentario en una línea.
  2. **Objetivo aplicado:** la columna se oculta si nadie tiene adecuación (el OA está en General); si alguien la tiene,
     se ve solo en su fila como etiqueta chica (el selector aparece al pasar el mouse o al hacer clic).
  3. **Estado:** solo una barra de color a la izquierda (verde evaluado · amarillo pendiente · gris no aplica), sin la
     etiqueta en cada fila; el filtro "Pendientes (n)" de arriba sigue igual.
  4. **Botones** Evaluar · No aplica · Reevaluar: ocultos, aparecen al pasar el mouse por la fila (interfaz silenciosa).
  5. **"0/3":** solo cuando una rúbrica está a medias.
  6. **Comentario:** una línea; al hacer clic se abre completo para escribir.
- **Lugares de uso (regla 11):** Libro directo y 📒 Libros (misma página dentro). No se proyecta (la pestaña
  Estudiantes no va a la Pizarra) y el celular Evaluar no la usa.
- **Nota de datos (2026-10-27, aprobado por el PO):** en 5° se ordenaron las evaluaciones de hoy: la de las notas
  ("hjk,l") recibió el nombre y OA de «Aló aló al metalófono»; las dos vacías se borraron; la rúbrica "Melodía en
  metalófono" quedó en Instrumentos **sin** asociarse a la cabecera, para que Estudiantes muestre las notas puestas a
  mano por toques (con la rúbrica asociada mostraba "—" y "Evaluar" habría reemplazado la nota). **Ojo:** al quitarla de la cabecera, Supabase **borró** el instrumento (algo del esquema real, no versionado, borra el instrumento que deja de estar asociado); se repuso el mismo día desde el respaldo (mismo id, 3 criterios con sus niveles), en Instrumentos y sin asociar. Para desasociar un instrumento en el futuro: revisar antes esa regla en Supabase.
- **Implementación (`LIBRO/index.html`):** la tabla lleva la clase `est-limpia`; fila con `filaEstClase` (verde `fila-ok`
  · amarillo `est-pend` · gris `est-na`, también al cambiar la nota: `pintarFilaEst`); la etiqueta de estado se oculta
  solo en esta tabla; columna Objetivo aplicado solo si hay adecuaciones (`verObj`), con el selector como texto chico
  (amarillo si es adecuación) que se enmarca al pasar el mouse; celda de nota en una línea: nota grande · "1ª nota" ·
  marca de grupo · botones (`nota-acc`, ocultos con `visibility` hasta pasar el mouse o tener el foco: la fila no se
  mueve); "n/m" solo con la rúbrica a medias; `reevalHTML` se separó en `notaAntHTML` + `reevalBtnHTML`; comentario
  en un `textarea` de una línea que crece al escribir (`estComAlto`). Sin cambios en Supabase.
- **Prueba (local, evaluación de 5°, sin guardar nada):** 34 filas de 46 px (antes ~140), columnas # · Estudiante ·
  Nota · Comentario; barras verde / amarilla; botones ocultos y visibles al pasar el mouse; comentario largo se abre
  completo al hacer clic sin barra de desplazamiento; con una adecuación ficticia en memoria aparece la columna
  Objetivo aplicado (en amarillo para ese estudiante) y la tabla cabe sin desplazarse a 1200 px. **Falta:** uso real.
- **Ajuste (PO 2026-10-27: "al hacer clic en un comentario el texto sube, es incómodo"; y un filtro al final de la
  barra):** el comentario abierto **flota hacia abajo** sobre las filas siguientes (clase `abierto`, posición absoluta
  en el mismo lugar): la fila no cambia de alto y el texto no se mueve. Botón **💬 Todos / Con comentario / Sin
  comentario** (ancho fijo, se recuerda en el equipo, `libro_est_com`) al final de la barra del buscador; se combina
  con la búsqueda y con Pendientes. Prueba (5°): 34 / 30 / 4 filas; comentario largo abierto → fila 46 px igual, texto
  en el mismo lugar, cuadro de 76 px hacia abajo; al salir vuelve a una línea.

---

### EB. 📚 Estudios — ensayos en Cursos con citas de Profe Apps
*Origen: PO 2026-10-27 ("quiero hacer estudios y poder citar muchas cosas de las que están en Profe Apps; ensayos
escritos en Cursos, un apartado más").*
- **Necesidad:** reflexionar por escrito sobre lo que pasa en clases (para sí mismo, para la UTP o un perfeccionamiento)
  apoyándose en lo ya registrado, sin copiar a mano.
- **Decisiones del PO (2026-10-27):** apartado **propio** en el menú de Cursos (no dentro de cada curso); se citan
  **bitácoras y notas** y el **Libro**; la cita se **copia** dentro del texto (no es un enlace); uso: solo para el PO,
  descargar Word/PDF y ayuda de IA.
- **Auditoría:** Cursos ya tiene apartados propios en su menú (☀ Hoy, 🐞 Mejoras) y el editor por bloques compartido
  (`comun/editor-bloques.js`), cuyo contenido es texto de una línea por bloque. Bitácoras en `memorias` (por sesión),
  notas en `bitacora_paginas`; Libro en `libro_evaluaciones` + `libro_evaluacion_notas` + `libro_eval_instrumentos`/
  `_items` + `libro_eval_resultados`. Falta una tabla para los estudios.
- **Plan (4 pasos):** 1) **📚 Estudios** en el menú de Cursos: lista (título, fecha) + ＋ Nuevo; cada estudio con título
  y el editor por bloques; tabla nueva `estudios` (`supabase/estudios.sql`). 2) **❝ Citar**: curso → Bitácoras y notas
  (la clase o nota entera o algunos bloques) o Libro (evaluación: nombre, OA, rúbrica y resumen de resultados —
  promedio, tramos, niveles por criterio—, **sin nombres de estudiantes**; comentarios uno por uno, también sin
  nombre); se inserta como bloque **Cita** con su origen ("— 5° · Bitácora del lunes 14/10/26"). 3) ⬇ Word / PDF.
  4) ✨ IA (Gemini) con vista previa que tapa nombres, iterable como la rúbrica. **Aprobados para empezar: 1 y 2.**
- **Pieza compartida tocada:** el editor por bloques gana el tipo **Cita** (línea "> "; se ve con borde a la
  izquierda) y `ed.insertar(texto)` (agrega bloques después del último bloque donde se escribió).
- **Lugares de uso (regla 11):** el tipo Cita queda disponible en todos los editores por bloques (bitácora del Plan,
  actividades, Historial, Cursos PC y celular) y se ve igual en las vistas de solo lectura; Estudios solo en Cursos (PC).
- **Implementación (pasos 1 y 2):** `CURSOS/estudios.js` + `CURSOS/estudios.css` (`Estudios`, con `Citar` adentro);
  Cursos (`CURSOS/index.html`): fila 📚 Estudios sobre 🐞 Mejoras, `modoEstudios`, guardado en la misma cadena
  (`guardarTodo`), se recuerda el último estudio. Columna 2 = ＋ Nuevo estudio y la lista (título, fecha); página =
  ❝ Citar · "Editado …" · 🗑 (al pasar el mouse) · título grande · editor. Guardado solo a los 0,8 s. Citar: curso
  (se recuerda) · 📓 Bitácoras y notas | 📒 Libro → lista → casillas por bloque / por parte → "❝ Citar (n)" inserta
  las líneas "> …" + "> *— origen*" después del último bloque donde se escribió. Libro: Evaluación y OA ·
  Rúbrica/Lista de cotejo (instrumento de la cabecera o el primero) con descripciones de niveles · Resumen (evaluados,
  promedio, tramos, niveles por criterio si hay resultados) · Comentarios (desmarcados, sin nombre; no se ofrece
  "PDTE"). Editor por bloques: tipo **Cita** (`> `), `ed.insertar(texto)`; celular: caché `profe-movil-v13`.
- **Prueba (local, tabla `estudios` simulada en memoria porque aún no existe; lecturas reales):** crear estudio,
  título "Cueca en 5°" guardado; Citar → 5° → bitácora del 20/10 con 3 de 4 bloques → cita con su origen; Libro →
  «Aló aló» → evaluación, OA, resumen (27 de 34, promedio 5,9, tramos 17/5/5/0) y 1 comentario sin nombre; otra
  evaluación con rúbrica → criterios con sus 4 niveles. **Falta:** correr `supabase/estudios.sql` y uso real.

---

### EC. Bitácora del celular — el mismo menú de Cursos (☀ Hoy, 📚 Estudios, 🐞 Mejoras)
*Origen: PO 2026-10-28 ("el menú Cursos debería poder verse tal cual en la bitácora del celular; no es necesario que
se vean los pendientes, los archivos o la planificación del mes, pero sí todo lo que está en el menú").*
- **Auditoría:** `MOVIL/cursos.html` es una página propia (no comparte código con `CURSOS/`): menú ☰ con 🏠 Inicio + cursos;
  todo lo escrito pasa por una cola en el celular (funciona sin señal) amarrada al curso abierto. ❝ Citar vive dentro
  de `CURSOS/estudios.js` y usa lo de esa página.
- **Plan aprobado (PO 2026-10-28):** 1) ❝ Citar pasa a pieza común **`comun/citar.js`** + `comun/citar.css` (PC y
  celular, regla 11); 2) celular ☀ **Hoy**: las bitácoras de todas las clases del día, editables y sin señal (cada
  entrada lleva su propio curso en la cola), con ◀ Hoy ▶; 3) 📚 **Estudios**: lista + título + editor táctil + ❝ Citar;
  guarda con señal (sin señal queda "sin subir" y se reintenta); 4) 🐞 **Mejoras**: lista con filtro, anotar y borrar.
  Sin pendientes, archivos ni planificación.
- **Lugares de uso (regla 11):** `citar.js` → Estudios del PC y del celular.
- **Implementación:** `comun/citar.js` + `citar.css` (`Citar.abrir({ sb, contextos, alCitar })`; en el celular a
  pantalla completa), `CURSOS/estudios.js` la usa (sin cambios para el PC). `MOVIL/cursos.html`: `vista` = curso · hoy ·
  estudios · mejoras; menú ☰ 🏠 Inicio · ☀ Hoy · cursos · 📚 Estudios · 🐞 Mejoras (19 filas sin desplazarse); cada
  entrada lleva su curso (`E.ctx`) en la cola, así ☀ Hoy escribe sin señal en varias clases; ◀ Hoy ▶ salta el fin de
  semana; se recuerda la última vista (salvo que haya clase en curso: entra a ese curso). Estudios: lista, ＋ Nuevo,
  título, editor táctil, ❝ Citar, ⋯ Borrar; guarda a 1,2 s con señal y reintenta. Mejoras: filtro, anotar, 🗑.
  `sw-movil.js` v14 con `citar.js`/`.css`.
- **Prueba (local, 375×812):** menú con las 19 filas visibles; ☀ Hoy del 28/10 (Primero, con su bitácora) y ◀ al
  27/10 (Enlaces, Sexto, Recreo, Quinto: 4 editores); 🐞 Mejoras (0 anotadas); 📚 Estudios con la tabla simulada:
  nuevo, título, ❝ Citar a pantalla completa → bitácora de 5° del 20/10 citada y guardada. PC: ❝ Citar del Libro con
  la pieza común → cita con la rúbrica. **Falta:** `supabase/estudios.sql` y uso real en el celular.

---

### ED. Celular — franjas del sistema (arriba y abajo) siempre del color de la página
*Origen: PO 2026-10-28 ("el borde superior y el inferior de la PWA son inconsistentes: a veces abajo se ve el fondo de
pantalla del celular, a veces la franja de arriba es blanca, a veces negra"). Decisión del PO: **color de la página**.*
- **Auditoría:** cada página pedía su color de franja (inicio, Evaluar, Subir: oscuro; Bitácora: blanco; Biblioteca del
  celular: ninguno → el del manifiesto) y solo Bitácora, Evaluar y Subir se dibujaban detrás de las franjas
  (`viewport-fit=cover`); en el inicio y la Biblioteca, abajo podía verse el fondo de pantalla.
- **Implementación:** todas las páginas del celular se dibujan detrás de las franjas (`viewport-fit=cover`; ya usaban
  los márgenes seguros) con `html` del color de la página y `theme-color` igual: inicio, Evaluar, Subir y Biblioteca
  (`?movil=1`, por código; el PC no cambia) oscuras `#0b1120`; Bitácora blanca.
- **Prueba:** solo en el navegador del computador (colores y fondos correctos, sin errores). **Falta:** verlo en Android.
- **Ajuste (captura del PO, 2026-10-28):** con el celular en modo oscuro, Chrome oscurece por su cuenta la Bitácora
  (blanca) y la franja de arriba quedaba blanca. Ahora la Bitácora pide franja blanca en modo claro y oscura (`#121212`)
  en modo oscuro, igual que como se ve la página.

---

### EE. ✉️ Mensajes — lista compacta, entregados plegados
*Origen: PO 2026-10-28 (captura del Dashboard: "visualmente ya se ve colapsado"); aprobado con el nombre "Entregados".*
- **Implementación (`comun/mensajes.js` + `.css`):** sin tarjetas; por persona, su nombre en una línea chica (con el
  número por dar) y sus mensajes por dar debajo; los entregados quedan abajo bajo **▸ ✓ Entregados (n)**, que se abre
  y se cierra al tocarlo (parte cerrado). Ayuda en letra más chica.
- **Lugares de uso (regla 11):** Dashboard (pestaña ✉️) e inicio del celular sin clase (misma pieza).
- **Prueba (local, Dashboard):** "DIRE · 1" con su mensaje arriba; ▸ ✓ Entregados (3) cerrado → al tocarlo, Castigadas,
  Casilda Sabrina y Úrsula Telleche tachados. **Falta:** verlo en el celular.
- **Ajuste (PO 2026-10-28): cuadro para anotar** arriba de la lista: "a quién: mensaje" + Enter (el /msj es opcional;
  sin ":" avisa cómo escribirlo y no borra lo escrito). Queda sin curso ni clase. El cuadro no se repinta con los
  cambios al instante (lo escrito no se pierde). Prueba (Dashboard): aviso sin ":"; "/msj Prueba Claude: …" → aparece
  como PRUEBA CLAUDE · 1 y el cuadro se vacía; borrado después.

---

### EF. 🪘 Cajón — programador de ritmos (cuadrícula tipo drum-machine) — APROBADA, paso 1 en curso
*Origen: PO 2026-10-28 ("una especie de drum-machine para programar los ritmos del Cajón: una cuadrícula con los tiempos
de la cifra de compás y dos filas, bombo y agudo"). El PO lo aprobará en otra sesión.*
- **Respuestas del PO:** división elegible al crear (corcheas · tresillos · semicorcheas); de 1 a 8 compases; se guarda
  en la Biblioteca; con metrónomo, la figura del cajón tocando lo programado y compartir con estudiantes (sin acentos).
- **Auditoría:** `CAJON-PERUANO/index.html` toca golpes grave/agudo leídos de un MIDI (`golpes`, sonido sintetizado,
  figura animada, un solo reloj). Los recursos de la Biblioteca tienen `tipo` libre (así entró `melodia`): no hace falta
  tocar Supabase.
- **Plan (3 pasos):** 1) cuadrícula bajo la figura: cifra de compás, división, compases 1–8; filas **Grave** (naranjo) y
  **Agudo** (celeste); clic pone/quita; ▶ en bucle con BPM; metrónomo; la figura toca lo programado y una luz recorre la
  casilla. 2) recurso nuevo **🪘 Cajón** de una canción (contenido JSON), abre desde la ficha y desde 🥁 Ritmos.
  3) ✈ Compartir (link, QR, guía QR) → cajón animado para estudiantes sin clave, solo publicados (archivo público como
  el Piano). **Recomendado: partir por el paso 1.**
- **Decisión del PO (2026-10-28):** aprobado; se parte por el **paso 1**.
- **Paso 1 hecho (2026-10-28):** botón **🎛️ Programar** en la barra del Cajón (`CAJON-PERUANO/index.html`). Bajo la
  figura (en lugar de la cinta) va la cuadrícula: cifra (2/4 · 3/4 · 4/4 · 5/4 · 6/8 · 7/8 · 12/8), división (corcheas ·
  tresillos —no en x/8— · semicorcheas) y 1–8 compases; filas **A** agudo (celeste, arriba) y **G** grave (naranjo);
  clic pone/quita, arrastrar marca varias, con la música detenida se escucha el golpe. ▶ toca en bucle con el BPM
  (negra) y ⏱ Metrónomo (acento en el 1; pulso = negra, negra con punto en 6/8 y 12/8, corchea en 7/8); la figura
  toca lo programado y una luz amarilla recorre la columna. Editar mientras suena no corta. Cambiar cifra, división o
  compases conserva los golpes que caben (se ajustan a la nueva división) y pide confirmar si se pierde alguno. El
  borrador se recuerda en el equipo (`profe_cajon_programa`) hasta el paso 2 (guardar en la Biblioteca). Volver a
  🎛️ (o cargar un MIDI) regresa al MIDI que había. Sin Supabase. Lugares: Cajón suelto y pestaña 🪘 de 🥁 Ritmos
  (mismo archivo). Prueba (navegador): marcar/arrastrar, tocar con luz, pasar a semicorcheas sonando, 6/8 desactiva
  tresillos y ajusta, salir y volver al Ejemplo; sin errores en consola. **Falta:** probarlo el PO con sonido.
- **Paso 2 hecho (2026-10-28):** el ritmo se guarda en la **Biblioteca** como recurso **🪘 Cajón** de una canción
  (`repertorio_assets`, `tipo = 'cajon'`, `contenido` = el ritmo en texto JSON `{ v, cifra, div, compases, bpm, metro,
  agudo, grave }`, `etiqueta` = nombre del ritmo; sin archivo en Storage; **sin cambios en Supabase**). En el Cajón,
  sobre la cuadrícula: canción · nombre del ritmo · **💾 Guardar** (si no hay canción, pide elegirla con buscador) ·
  **📂 Abrir** (los ritmos de cajón guardados, por canción) · **＋ Nuevo**. Dirección `?cancion=<id>` (nuevo para esa
  canción) y `?asset=<id>` (abrir uno). Lo no guardado queda en el equipo y se recupera al volver a abrir el mismo
  ritmo; al cerrar su pestaña del Workspace se guarda solo. **Biblioteca:** ＋ recurso → botón 🪘 Cajón y ✏️ en el
  recurso abren el Cajón en una pestaña cerrable del Workspace; el tipo suma su etiqueta en las tarjetas; el
  Entrenador no lo muestra (aún no lo abre). `comun/nombre-asset.js` conoce el tipo ("Canción · Cajón · Festejo").
  Desde 🥁 Ritmos se abre con 📂 Abrir. Lugares en `LUGARES_DE_USO.md` (Cajón). Prueba (navegador): canción por
  dirección, Guardar se activa al marcar, borrador, cuadros Abrir / Guardar con buscador, ficha y tarjeta de la
  Biblioteca con un recurso Cajón de mentira, sin errores. **No se probó guardar de verdad** (la prueba no puede
  escribir en la base real): **falta que el PO guarde un ritmo y lo vuelva a abrir.**
- **Paso 3 hecho (2026-10-28):** **versión para estudiantes** del Cajón: `CAJON-PERUANO/index.html?modo=alumno&a=<id>&n=<nombre>`,
  enlace corto **`c/?a=&n=`** (`c/index.html` solo redirige). Sin clave y **sin conectarse a la base de datos** (no carga
  Supabase): lee el archivo público `repertorio-assets/cajon/<id>.json` (el ritmo + canción y nombre). Muestra la figura
  tocando y la cuadrícula con la luz, **sin editar**: ⏮ ▶ 🔁, BPM − / +, ⏱ Metrónomo y pantalla completa; en el celular
  vertical pide girarlo; en horizontal la cuadrícula se compacta para caber. No guarda borrador en el equipo del estudiante.
  El archivo público se escribe al **💾 Guardar** en el Cajón y se rehace al compartir desde la Biblioteca (sirve para los
  ritmos guardados antes del paso 3); al borrar el recurso o la canción se borra también. **Biblioteca:** el recurso
  Cajón **publicado** muestra el ✈ (menú `comun/compartir.js`: Copiar link · QR · Guía QR, instrumento "Cajón").
  Prueba (navegador): enlace corto → versión estudiante sin Supabase; ritmo que no existe → aviso; con un ritmo de
  mentira: figura, cuadrícula sin editar y sin borrador, cabe en 780×360; ✈ solo en publicados. **No probado:** subir el
  archivo público ni abrir un enlace real en un celular (requiere guardar en la base real): **falta que lo pruebe el PO.**
- **Lugares:** Cajón suelto, 🥁 Ritmos, ficha de la Biblioteca y versión estudiante (`LUGARES_DE_USO.md`).

---

### EG. 🥁 Estilos rítmicos en la Biblioteca (Festejo, Landó, Cueca…) — APROBADA, paso 1 hecho
*Origen: PO 2026-10-28, tras cerrar EF ("algunos ritmos deberían ser assets en sí mismos, no solo vinculados a las
canciones: patrones que constituyen una identidad musical —estilos— y que se podrían vincular a distintas canciones").*
- **Decisiones del PO (2026-10-28):** (1) los estilos son un **tipo nuevo de la Biblioteca**, junto a Canción y Material,
  con ficha propia (sus ritmos de cajón y, si se quiere, audios/videos de ejemplo); (2) una canción tiene generalmente
  **un** estilo, pero puede mezclar **varios**; (3) la ficha de la canción muestra el ritmo de su estilo para abrirlo o
  compartirlo; **el BPM propio de esa canción se guarda en el vínculo** (propiedad del ritmo para esa canción); además la
  canción puede tener sus propios ritmos creados en el Cajón (ya existe, EF paso 2).
- **Auditoría:** las fichas de la Biblioteca son filas de `repertorio_canciones` con `categoria` `cancion` | `material`
  (texto); un estilo puede ser otra fila con `categoria = 'estilo'` y sus ritmos, recursos 🪘 Cajón normales (EF).
  El campo existente `estilo` de las canciones es el **género** que trae iTunes (Pop, Cueca, Infantil…, ~40 valores):
  **no** sirve para esto. Para el vínculo canción ↔ estilos con BPM hace falta **una columna nueva** en
  `repertorio_canciones` (lista JSON) → cambio en Supabase que corre el PO. `repertorio_canciones` ya está en Realtime.
- **Plan (aprobado por el PO 2026-10-28):** 1) **🥁 Estilo** como tipo de la Biblioteca (junto a Canción y Material) y
  el campo "Estilo / Género" pasa a llamarse **Género**; 2) **enlazar** canciones ↔ estilos en la ficha de la canción
  (varios por canción, BPM propio por ritmo en esa canción; la ficha del estilo muestra sus canciones) — requiere una
  columna nueva en `repertorio_canciones` (SQL que corre el PO); 3) el Cajón abre y comparte el ritmo del estilo con el
  BPM de la canción.
- **Paso 1 hecho (2026-10-28):** `REPERTORIO/index.html`: en Nueva/Editar, Tipo **🥁 Estilo** (`categoria = 'estilo'`,
  sin campo Artista, igual que Material); el filtro recorre Todo → Canciones → Materiales → **Estilos**; ficha y tarjeta
  sin carátula muestran 🥁. Sus ritmos son recursos 🪘 Cajón normales (EF). El campo y el filtro "Estilo" se ven como
  **Género** ("Todos los géneros"); el dato guardado (`estilo`) no cambia. Sin cambios en Supabase. Prueba (navegador,
  sin guardar): ciclo del filtro, Tipo Estilo oculta Artista, tarjeta 🥁 con un estilo de mentira, rótulos Género.
- **Ajuste (PO 2026-10-28):** al crear el estilo "Cueca" la Biblioteca le pegó la letra de una canción (al guardar una
  entrada nueva siempre buscaba letra en LRCLIB con su nombre). Ahora **solo las canciones** buscan letra (estilos y
  materiales no); en Tipo Estilo se oculta "Importar metadata" (iTunes); en la ficha de un estilo, ＋ recurso no ofrece
  📝 Letra. La letra ya pegada a la Cueca la borra el PO con 🗑 (la prueba no puede borrar datos). Lo que pide el PO
  ("debería tener canciones asociadas") es el **paso 2**, que espera su visto bueno.
- **Ajuste 2 (PO 2026-10-28):** un estilo no tiene año, género ni enlace: en Tipo Estilo el cuadro muestra solo
  **Nombre** y **País o región** (se guarda en `artista`: aparece bajo el nombre en la tarjeta y la ficha y entra en la
  búsqueda, sin columna nueva). Título "Nuevo estilo" / "Nuevo material" y ejemplo "Festejo". Prueba (navegador, sin
  guardar): campos visibles por tipo (canción / material / estilo), título y ejemplo.
- **Ajuste 3 (PO 2026-10-28): bandera** como carátula del estilo: al guardarlo, si "País o región" nombra un país
  (~60 en una lista: América, España, Portugal, África, Europa, Asia…; sin tildes ni mayúsculas, el primero que
  aparece), `artwork_url` = imagen de **flagcdn.com** (`w320/<código>.png`; Windows no dibuja los emojis de banderas,
  por eso imagen; necesita internet como las carátulas de iTunes). Una región sin país ("Andes") queda con 🥁 y si se
  quita el país se quita la bandera. Se ve entera (sin recortar) en la tarjeta y la ficha. Los estilos ya creados la
  toman al guardarlos de nuevo (✏️ → Guardar). Prueba (navegador, guardado simulado): Cueca + Chile → bandera en
  tarjeta y ficha; Perú, México, "perú / chile" (la primera), Andes (sin bandera). El PO vio "algo raro" en el botón
  Guardar del cuadro: la simulación guarda y cierra bien; **queda por precisar qué vio.**
- **Corrección (PO 2026-10-28): ✏️ Editar no guardaba nada** (ninguna canción, material ni estilo) y no avisaba: desde la
  deuda AU (2026-10-08) cada ficha lleva en la página la marca `personal` (⭐), que se enviaba a `repertorio_canciones`
  como si fuera columna → Supabase rechazaba el guardado y el error quedaba escondido (el cuadro no se cerraba). Ahora
  `sbUpsertCancion` no la envía y, si un guardado falla, se avisa "No se pudo guardar: …" y el cuadro queda abierto.
  Títulos "Editar estilo" / "Editar material"; en un estilo no se muestra la carátula (la pone su país). Prueba
  (navegador, envío interceptado): se envían solo columnas reales, bandera de Chile, cuadro cerrado con "Estilo
  actualizado"; con error simulado, aviso y cuadro abierto. **Falta:** que el PO edite la Cueca y vea la bandera.

---

### EH. 🪘 Cajón — elegir la mano de cada golpe (D / I) y regla fija grave/agudo — HECHA
*Origen: PO 2026-10-28 ("que para cada golpe pueda asignar una mano en específico; y/o dejar una mano fija para
bombo/agudo").*
- **Auditoría:** hoy las manos se reparten solas (`prepararGolpes`): golpes simultáneos = una en cada mano; seguidos
  (< 0,5 s) se alternan; con tiempo, la derecha. La figura ya sabe llevar cualquier mano a grave o agudo (`DESTINO`).
  El ritmo programado se guarda como JSON en `repertorio_assets.contenido` y en el archivo público del estudiante:
  sumar las manos ahí **no toca Supabase**.
- **Decisiones del PO (2026-10-28):** (1) **pincel de mano** sobre la cuadrícula: ✋ Auto · D · I; cada golpe nuevo
  queda con la mano del pincel; clic sobre un golpe con otra mano se la cambia; clic sobre uno con la misma mano lo quita;
  (2) **regla fija** para todo el ritmo, configurable: Automática · Grave D / Agudo I · Grave I / Agudo D. La mano
  elegida golpe a golpe manda sobre la regla.
- **Plan:** cada golpe muestra su mano (D / I; tenue si la eligió el Cajón); dos golpes juntos nunca quedan en la misma
  mano (el segundo pasa a la otra); se guarda con el ritmo (`mano`, `regla`) y lo ve el estudiante.
- **Hecho (2026-10-28):** `CAJON-PERUANO/index.html`. Sobre la cuadrícula: **Mano** ✋ Auto · D · I (pincel) y
  **Regla** Automática · Grave D · Agudo I · Grave I · Agudo D. Cada golpe muestra D / I (oscuro si la mano es elegida
  o de la regla; tenue si la reparte el Cajón). `prepararGolpes` respeta la mano elegida y, si dos golpes juntos piden
  la misma, el segundo pasa a la otra; sin mano elegida, el reparto de siempre (también para los MIDI). Las manos se
  conservan al cambiar división o cifra (se ajustan con su golpe); Limpiar las borra. En el JSON del ritmo van `mano`
  y `regla` solo si se usan (los ritmos ya guardados no cambian); el estudiante ve las letras pero no el pincel ni la
  regla. Sin Supabase. Prueba (navegador): reparto automático D/I; pincel I cambia la mano y un segundo clic quita;
  grave I + agudo junto → agudo D; regla Grave D · Agudo I; cambio a semicorcheas conserva la mano.

---

### EI. 🪘 Cajón — barra: Abrir patrón · Nuevo ritmo · Editar ritmo — HECHA
*Origen: PO 2026-10-28 ("borra el botón Ejemplo; Cargar MIDI no interesa, debería ser Abrir patrón y poder revisar un
patrón de todos los que hay; Programar muestra el último editado y no debería: Nuevo ritmo en blanco, y para editar un
botón de edición de ritmo").*
- **Hecho (2026-10-28):** `CAJON-PERUANO/index.html`. Barra: **📂 Abrir patrón** · **＋ Nuevo ritmo** ·
  **✏️ Editar ritmo** (con su espacio reservado; se ve solo con un patrón abierto para mirar).
  - **Abrir patrón:** lista de todos los ritmos de cajón guardados, por canción o estilo (estilos primero, con 🥁 y su
    país), buscador que también encuentra por nombre del ritmo. El patrón se abre **para mirar y tocar** (como el
    estudiante, más el metrónomo); ✏️ Editar ritmo muestra nombre, Guardar, mano, regla, cifra, división y compases.
  - **Nuevo ritmo:** siempre en blanco y editable (ya no reaparece el último editado al abrir el Cajón). Si hay
    cambios sin guardar, pregunta antes. Lo no guardado de un patrón ya guardado se recupera al reabrirlo.
  - La barra muestra "🪘 Canción — Nombre del ritmo" (o "Ritmo nuevo"). Abrir desde la Biblioteca (✏️) sigue abriendo
    para editar.
  - **Retirado:** Ejemplo, Cargar MIDI, arrastrar un MIDI y 🎚️ Notas (el panel grave/agudo por nota del MIDI). Queda
    solo `?midi=<url>` (sin uso actual) para no romper un enlace; regla 10: no se guarda código de respaldo.
  - Lugares: Cajón suelto, 🥁 Ritmos y pestaña abierta desde la Biblioteca (mismo archivo); el estudiante no cambia.
  - Prueba (navegador): barra nueva; al abrir, aviso y sin ritmo; Nuevo ritmo en blanco y editable; Abrir patrón
    lista Cueca (Chile) y Cumbia (Colombia) primero; abierto: no se edita, Guardar oculto, metrónomo visible;
    ✏️ Editar ritmo habilita todo; sin errores.

---

### EJ. 📁 Archivos del curso en el celular (revisar fotos, audios, videos y enlaces) — HECHA
*Origen: PO 2026-10-28 ("¿la PWA móvil me permite revisar los audios/videos/imágenes de los archivos de los cursos?" →
hoy no: solo sube con 📷 Subir y ve las fotos ligadas a una clase en su bitácora. "Sí, agrégalo").*
- **Auditoría:** `comun/archivos-curso.js` (`ArchivosCurso.abrir`) es la ventana del PC (Cursos y ficha de la canción):
  lista del año con Abrir (pestaña nueva), ✏️, ⬇ y 🗑 (este solo al pasar el mouse); pensada para pantalla ancha.
  `MOVIL/cursos.html` ya carga el JS (no el CSS) y `sw-movil.js` ya guarda el JS (no el CSS).
- **Plan:** botón **📁** en la página del curso del celular (junto a ＋ Nota) que abre la misma ventana; la ventana se
  adapta a pantalla chica (ocupa toda la pantalla, filas en dos líneas, 🗑 siempre visible en pantallas táctiles,
  formulario de ✏️ en una columna); **tocar el nombre** de una foto, audio o video lo muestra/reproduce **dentro de la
  lista** (mejora que también recibe el PC, regla 11); enlaces de YouTube / Drive siguen con Abrir. El CSS se suma al
  celular sin señal (`sw-movil.js`).
- **Hecho (2026-10-28):** `MOVIL/cursos.html` (botón 📁 junto a ＋ Nota; carga `archivos-curso.js` + `.css`),
  `comun/archivos-curso.js` (tocar el nombre de foto / audio / video abre su vista o reproductor bajo la fila; otro toque
  la cierra) y `.css` (pantalla completa bajo 640 px, filas en dos líneas, 🗑 visible en táctiles, formulario en una
  columna). `sw-movil.js` v15 y "🔄 Cargar versión nueva" suman el CSS; Cursos PC y Biblioteca piden `?v=ej1`.
  Lugares (regla 11): Cursos PC, Cursos celular y Extractos y versiones de la Biblioteca (misma ventana). Prueba
  (navegador, 375×812 y escritorio): Taller de Cuerdas → 📁 → dos audios con canción y extracto; tocar el nombre
  muestra el reproductor y el audio carga (0:40) y suena; en escritorio la ventana queda como antes, con el reproductor.

---

### EK. Biblioteca — el curso marcado en la ficha no se pintaba (se guardaba igual) — HECHA
*Origen: PO 2026-10-28 ("en Go Away marqué Cuerdas, aparece el aviso de agregada pero no se pinta el botón").*
- **Causa:** al llegar un aviso "al instante" (deuda BE) la Biblioteca recarga canciones y sesiones; si no había
  cambios visibles salía antes de reapuntar la ficha abierta (`songActiva`) a la copia nueva. Desde ahí la ficha
  pintaba con la copia vieja: marcar un curso se guardaba (y aparecía al recargar) pero el botón no cambiaba.
- **Corrección:** `bibRefrescar` reapunta siempre la ficha abierta antes de comparar. Prueba (navegador, guardado
  simulado): ficha de Go Away → refresco sin cambios → marcar Quinto → el botón queda pintado.
- **Anotado en Notion (Backlog, Pendiente, Media):** celular — cambiar pitch y velocidad en las canciones de las sesiones.

---

### EL. 🪘 Cajón — ver todos los ritmos del estilo y cambiar entre ellos — HECHA
*Origen: PO 2026-10-28 ("cuando abro en la app cajón algún ritmo (estilo) deberían verse todos los ritmos y poder
cambiar entre ellos sin salir de la app").*
- **Auditoría:** `CAJON-PERUANO/index.html` abre un solo recurso (`abrirRecurso`); para ver otro ritmo del mismo estilo
  hay que volver a 📂 Abrir patrón y buscarlo. Los ritmos de un estilo o canción son sus recursos `tipo = 'cajon'`
  (`repertorio_assets.cancion_id`). Sin cambios en Supabase.
- **Plan:** con un ritmo abierto, una fila arriba de la cuadrícula con **todos los ritmos de esa canción o estilo**
  (el abierto marcado); un clic cambia de ritmo (pregunta si hay cambios sin guardar) y, si estaba sonando, sigue
  sonando el nuevo. **＋ Otro** empieza un ritmo nuevo en el mismo estilo. El estudiante no cambia.
- **Hecho (2026-10-28):** `CAJON-PERUANO/index.html`: fila "♬ Estilo · 🪘 ritmo · 🪘 ritmo · ＋ Otro" arriba de la
  cuadrícula (el abierto en celeste; su nombre cambia al escribirlo). Cambiar conserva mirar / editar, sigue sonando si
  sonaba y actualiza `?asset=` si venía en la dirección. ＋ Otro solo se ve editando. La lista se pone al día al
  guardar. Lugares: Cajón suelto, 🥁 Ritmos y pestaña desde la Biblioteca (mismo archivo); el estudiante no la ve.
  Prueba (navegador): Cueca Principal sonando → clic en Básico → sigue sonando con "Cueca — Básico"; Cumbia por
  `?asset=` (editando) → Variación 1 queda editable y la dirección cambia; sin errores.

---

### EM. 🪘 Cajón — nuevo dibujo: solo el cajón y dos manos (sin la persona) — HECHA
*Origen: PO 2026-10-28 (imagen de referencia: mano izquierda azul, derecha roja, mangas amarillas, estilo caricatura
con borde negro). "No es necesario renderizar a la persona, solamente el cajón en primer plano y las manos.
Agudo: al borde del cajón y solo con los dedos. Grave: basta que la palma entre completa en el cajón; la derecha se
acerca al centro pero nunca queda al centro (centro derecha); la izquierda igual, a la izquierda".*
- **Plan:** `CAJON-PERUANO/index.html`, solo el dibujo (sonido, cuadrícula, cinta y manos D / I iguales). La tapa del
  cajón grande de frente; las manos entran desde arriba con su manga, vistas por el dorso, dedos hacia abajo y pulgar
  hacia el centro. Agudo: la palma queda sobre el borde de arriba y solo los dedos tocan la tapa (cerca de la
  esquina de su lado). Grave: la mano entera dentro de la tapa, a centro izquierda / centro derecha. Antes del golpe la
  mano sube y se agranda (más cerca) y su sombra en la tapa se aclara; al golpear, sombra marcada. Aplica igual en la
  versión del estudiante (mismo archivo).
- **Hecho (2026-10-28):** `CAJON-PERUANO/index.html`: fuera la persona y los brazos con codo; tapa grande de frente con
  su asiento arriba; manos de caricatura (borde negro, dedos con pliegues, puño amarillo y manga que se desvanece
  hacia arriba), armadas por código desde una sola mano (la derecha es su espejo). Sombra en la tapa que se marca al
  golpear. Efecto del agudo en la punta de los dedos; el del grave en la palma. El movimiento (cuándo sube, golpea y
  descansa cada mano) es el mismo de antes.
  Prueba (navegador): Cumbia Principal sonando, las dos manos alternan agudo (dedos sobre el borde, palma afuera) y
  grave (mano entera dentro, centro izquierda / derecha); poses fijas revisadas en captura; sin errores.
- **Ajuste (PO 2026-10-28, con captura):** la tapa sube hasta donde el agudo golpea (borde 175 → 161); las manos quedan
  donde estaban y el destello del agudo sale justo en el borde.
- **Ajuste 2 (PO 2026-10-28, con imagen):** todo golpe (agudo y grave) se marca con **tres rayitas de historieta**
  bajo la punta de los dedos, del color de la mano (fuera los círculos naranjos y la estrella celeste). Se perdían los
  golpes del comienzo de cada vuelta al repetir (al dar la vuelta se saltaban los ya pasados): ahora se dibujan todos
  (prueba: 41 dibujados de 40 esperados en 8 s de Cumbia). La sombra tiene la **forma de la mano** (con su puño), se
  separa y aclara al subir.

---

### EN. 🪘 Cajón — 🔢 Precuenta (y rayitas más abiertas) — HECHA
*Origen: PO 2026-10-28 ("necesitamos toggle para precuenta; además las tres rayitas más separadas entre sí").*
- **Hecho (2026-10-28):** `CAJON-PERUANO/index.html`. Botón **🔢 Precuenta** junto a ⏱ Metrónomo (también en mirar y
  en la versión del estudiante): al tocar desde el comienzo suena un compás de clics (acento en el 1) y el número del
  tiempo se ve grande, en amarillo, sobre el cajón; después empieza el ritmo. Al seguir desde una pausa o al dar la
  vuelta no cuenta. Es preferencia del equipo (parte encendida), no del ritmo. Las tres rayitas se abren más
  (≈ 57° entre cada una).
  Prueba (navegador): Cumbia 4/4 a 100 BPM → cuenta 1 2 3 4 y empieza; apagada empieza al tiro; rayitas en captura.

---

### EO. Celular — 📚 Biblioteca: buscador de canciones arriba de las sesiones — HECHA
*Origen: PO 2026-10-29 ("en la sección Biblioteca de la PWA móvil necesito un buscador de canciones, arriba de todas
las sesiones"). DECISIÓN del PO: busca en **toda la Biblioteca**, no solo en las sesiones.*
- **Auditoría:** `REPERTORIO/index.html?movil=1` (`movilPintar`): pestañas Cursos / Otras sesiones → canciones de la
  sesión → Entrenador. No había forma de buscar. Sin cambios en Supabase.
- **Plan / hecho:** cuadro "🔍 Buscar canción…" arriba de las pestañas; al escribir, la lista muestra las canciones de
  la Biblioteca (solo canciones, no estilos ni materiales) que calzan con el nombre o el artista, con los cursos o
  sesiones donde está. Tocar una la abre dentro de su sesión (primero la del curso; deslizar pasa a la siguiente de
  esa sesión) o, si no está en ninguna, sola. Atrás vuelve a la búsqueda tal como quedó; ✕ la borra.
- Lugares: solo la Biblioteca del celular (`?movil=1`); el PC no cambia. Prueba (navegador, 375×812): "go" → 8
  canciones con sus cursos (Go Away · Octavo, Taller de Cuerdas); Go Away se abre en la sesión de Octavo; Algoritmo
  otra vez (sin sesión) se abre sola; atrás vuelve a la búsqueda "go"; pestañas ocultas mientras se busca; sin errores.

---

### EP. Biblioteca — ordenar los recursos (ficha por instrumento, clase del recurso, pestañas del catálogo) — APROBADA (PO 2026-10-29), HECHA (entregas 1, 2 y 3)
*Origen: PO 2026-10-29 ("quiero ordenar un poco todo eso de los assets en la Biblioteca; está creciendo, pero tiende
a desordenarse"). Hoy: 125 fichas (102 canciones, 20 materiales, 3 estilos) y 318 recursos (100 letras, 90 audios,
92 tablaturas, 15 ritmos, 14 metalófono, 5 cajón, 2 melodías); 223 en borrador, 89 publicados.*
- **Decisiones del PO (preguntas 2026-10-29):** el desorden está en la **ficha de la canción** y en los **nombres** (no
  dicen qué son, se repiten, falta la dificultad, se ven mal fuera de la ficha). Agrupar **por instrumento**, con un
  grupo **🎵 Canción** arriba (audio, letra, extractos y versiones) y luego **cuerdas primero**: Guitarra · Ukelele ·
  Bajo · Metalófono · Piano · Cajón / Ritmo (solo los que tengan algo). En cada grupo, publicados arriba y borradores
  abajo, con un botón **Publicado / Borrador / Ambos**. **Clase** del recurso elegida de una lista: Armonía · Melodía ·
  Riff · Acompañamiento · Quintas, con la opción **Simplificado(a)** para cualquiera; el detalle libre sigue. Los
  recursos existentes los clasifica el PO a mano. Dificultad **opcional pero visible** ("sin dificultad").
  Catálogo en **pestañas**: 🎵 Canciones · 📚 Materiales · 🥁 Estilos. Campo nuevo en la base de datos **autorizado**.
- **Plan (3 entregas):**
  1. Catálogo en pestañas (el buscador busca en la pestaña elegida).
  2. Ficha por instrumento + botón Publicado / Borrador / Ambos (recordado en el equipo) + "sin dificultad".
  3. Clase: `supabase/repertorio_assets_clase.sql` (columnas `clase` y `simplificado`, sin tocar lo existente); el
     editor del recurso la pide con lista + casilla Simplificado(a); el nombre pasa a
     **Canción · Instrumento · Clase (simplificada) · Detalle · Dificultad** en `comun/nombre-asset.js` (regla 11:
     Biblioteca, Lector, Planificador, Entrenador, Compartir). Filtro "sin clase" para encontrar lo que falta
     clasificar.
- **Entrega 1 hecha (2026-10-29):** `REPERTORIO/index.html`: el botón que pasaba Todo → Canciones → Materiales →
  Estilos se cambió por tres pestañas fijas **🎵 Canciones · 📚 Materiales · 🥁 Estilos** (parte en Canciones; ya no hay
  "Todo"). El buscador dice cuántos hay en la pestaña ("Buscar en 102 canciones…") y busca solo ahí; los chips de
  curso siguen filtrando dentro de la pestaña. Nueva ficha parte en el tipo de la pestaña; al guardar o cambiar el
  tipo de una ficha se pasa a su pestaña. Prueba (navegador): 102 canciones / 20 materiales / 3 estilos; sin errores.
- **Entrega 2 hecha (2026-10-29):** `REPERTORIO/index.html`, ficha de la canción. "Assets" pasa a **Recursos**, en
  grupos plegables: **🎵 Canción** (letra, audio y, adentro, Extractos y versiones) · Guitarra · Ukelele · Bajo ·
  Metalófono · Piano (melodías del Editor para piano / melódica; las que son solo de metalófono van en Metalófono) ·
  Cajón / Ritmo (ritmos y cajón) · Otros (tablaturas sin instrumento, cifrado). Solo aparecen los grupos con algo
  (Canción siempre). En cada grupo, publicados arriba y "Borradores" abajo (borrador, experimental, archivado).
  **Publicado / Borrador / Ambos** arriba de la lista (recordado en el equipo); el contador dice "vistos / total"
  si hay ocultos. Recurso de instrumento sin dificultad: "sin dificultad" en naranjo. Arrastrar ordena dentro del
  grupo y del lote; el orden guardado sigue lo que se ve (los ocultos por el filtro no se mueven).
  Prueba (navegador): Go Away → Canción 2 (con 2 extractos), Guitarra 5 (4 + 1 borrador), Bajo 3, Piano 1;
  Publicado → Canción 0 / 2, Guitarra 4 / 5; Borrador → Guitarra 1 / 5; Aló, Aló muestra "sin dificultad"; sin errores.
- **Entrega 3 hecha (2026-10-29); `supabase/repertorio_assets_clase.sql` corrido por el PO (318 recursos, sin clase):** columnas `clase`
  (armonia · melodia · riff · acompanamiento · quintas, con verificación) y `simplificado` (no cambia lo existente).
  Editor del recurso (`REPERTORIO`): para todo recurso de instrumento, **Clase** (clic en la elegida la quita),
  **Simplificado(a)**, **Dificultad** (antes solo en tablaturas) y **Detalle** (ex Etiqueta), con "Se verá: …" al
  vuelo. Ritmo, cajón y melodía (su ✏️ abre su editor) suman 🏷 para eso. Corrección de paso: editar un recurso que
  no es tablatura ya no le copia el instrumento/dificultad de la última tablatura editada.
  Nombre (`comun/nombre-asset.js`, `?v=ep3`): **Canción · Instrumento · Clase · Detalle · Dificultad** ("Armonía
  simplificada", "Riff simplificado", "Quintas simplificadas"; sin "Melodía · Melodía"); nuevo `detalle` (clase +
  descripción) donde el instrumento ya se ve. Lugares (regla 11): Biblioteca (ficha, selector de tablaturas),
  Lector (`tabs/`), Planificador (canciones de las actividades, selector de metalófono) y Planificación del mes;
  sus consultas piden ahora `clase, simplificado`. Ficha: "sin clase · sin dificultad" en naranjo; catálogo:
  botón **🏷 Sin clase** (fichas con algo por clasificar: 25 canciones hoy).
  Prueba (navegador, antes del SQL): editor de Go Away / Guitarra → "Se verá: Go Away (feat. Best Coast) · Guitarra
  · Armonía simplificada · Parte C · Inicial"; nombres de ejemplo correctos; guardar queda para después del SQL.
  Prueba tras el SQL: guardar Armonía + Simplificado en una tablatura de Go Away queda en la base y el nombre sale
  "… · Guitarra · Armonía simplificada · Parte C · Inicial" (luego se dejó como estaba); las consultas del Plan,
  del selector de metalófono y del Lector con `clase, simplificado` responden bien.
- **Ajuste (PO 2026-10-29, con capturas; "PERFECTO, queda todo para validar en uso real"):** los extractos y versiones
  ya no van con títulos aparte ("Extractos y versiones" / "Extractos (2)"): son filas más de 🎵 Canción, como Letra y
  Audio, con **EXTRACTO** (o VERSIÓN) y debajo, más chico, su parte ("Parte C"); el nombre del archivo no se muestra
  (queda al pasar el mouse). Orden: extractos según las partes de la canción, luego versiones y otros. El número de
  Canción los cuenta. Prueba: Go Away → Canción 4 (Letra, Audio, Extracto Parte C, Extracto Coro); ▶ reproduce ahí.

---

### EQ. 🎤 Compartir una canción (audio + letra sincronizada) con los estudiantes por link o QR — HECHA
*Origen: PO 2026-10-29 ("¿puedo compartir canciones (melodía/karaoke) con letra vía link o QR?" → hoy no; "prepara
el plan"). Ya figuraba como siguiente paso del celular (DG/DH): "versión para alumnos por enlace / QR por canción".*
- **Auditoría:** el ✈ (`comun/compartir.js`: link, QR, guía QR) existe para metalófono (`m/`), piano (`p/`),
  tablaturas (`t/`) y cajón (`c/`); no para canciones. La letra es el recurso `letra` (`contenido` = texto con
  estrofas separadas por línea en blanco; `synced` = LRC con tiempos de entrada y, a veces, de salida) y los audios
  son recursos `audio` con `rol` melodia / karaoke, en el bucket público `repertorio-assets` (la sincronía es una sola
  y sirve a los dos audios). Las versiones de estudiante no usan la base de datos: leen un archivo público
  (`cajon/<id>.json`, `melodia/<id>.json`), y así sería aquí. **Sin cambios en tablas de Supabase.**
- **Plan:**
  1. **Página para estudiantes** nueva, `CANTAR/index.html`, con enlace corto `l/?a=<id de la canción>&n=<nombre>`.
     Sin clave ni base de datos; celular (vertical u horizontal) y PC. Muestra nombre, artista y carátula; la
     **letra con el verso que suena resaltado**, avanzando sola y con las estrofas separadas (como el modo Scroll del
     Entrenador); ▶ / ⏸, barra de avance, ⏪ 5 s; **tocar un verso salta ahí**; botón **🎤 Melodía / 🎶 Karaoke**
     (solo si la canción tiene los dos). Sin edición, colores, loops ni velocidad.
  2. **Compartir desde la ficha:** ✈ en la fila de la **Letra**, solo si la letra está **publicada y sincronizada** y
     hay al menos un audio **publicado** (solo se comparten los audios publicados). Al tocarlo se escribe el archivo
     público `cancion/<id>.json` (nombre, artista, carátula, letra, sincronía y direcciones de los audios) y se abre el
     menú de siempre (link, QR, guía QR, con la guía guardada en 📁 Archivos del curso).
  3. **Al día solo:** si la canción ya se compartió, el archivo se renueva cada vez que se guarda la letra o su
     sincronización en el Entrenador, o cambia el estado de la letra o de un audio (así un link ya entregado muestra
     siempre lo último).
  - Lugares (regla 11): ficha de la Biblioteca (PC) y el Entrenador (al guardar). El celular del profe no cambia.
  - Fuera de este paso (a decidir después): compartir por partes de la letra, velocidad / tono, y abrir la versión
    estudiante desde la Biblioteca del celular.
- **Hecho (2026-10-29):** `CANTAR/index.html` (página del estudiante) + `l/index.html` (enlace corto) y, en
  `REPERTORIO/index.html`, `cancionCompartible` · `lineasPublicas` (mismo armado de líneas que el Entrenador) ·
  `escribirCancionPublica` (archivo `cancion/<id>.json`: nombre, artista, carátula, líneas con tiempo de entrada y
  salida, y los audios publicados) · `compartirCancion` (✈ en la fila de la Letra) · `cancionPublicaAlDia` (renueva o
  quita el archivo 1,5 s después de: guardar la letra o su sincronía en el Entrenador, cambiar el estado de la letra o
  de un audio, editar su ficha —rol del audio— o borrarlos). Al guardar la letra del Entrenador se usa su copia.
  Hoy cumple 1 canción (From The Start, con Melodía y Karaoke): las demás tienen la letra o el audio en borrador.
  Prueba (navegador, 375×812): l/?a=… lleva a CANTAR; carátula, nombre, Melodía / Karaoke; 35 líneas (30 con tiempo,
  5 entre estrofas); en 0:39 resalta el verso que suena; cambiar a Karaoke sigue en el mismo segundo y sonando; sin
  errores.
- **Ajuste (PO 2026-10-29):** (1) "copia el estilo de la página donde se renderizan las letras en el Entrenador":
  `CANTAR/` se rehízo como el Entrenador del celular sin edición — mismas clases y colores (`#ent-header`,
  `#ent-zona`, `.ent-stanza`, `.ent-lyric-line` cursiva 700, activo naranjo `#ea580c` centrado), portada (nombre ·
  artista), chip 🎤 Melodía / 🎶 Karaoke y el mismo reproductor (al comienzo · ▶ naranjo · estrofa siguiente ·
  tiempos · barra con punto, arrastrable); letra de 24 px en el celular y 2,2 rem en el PC. Es una copia: si el estilo
  del Entrenador cambia, cambiar aquí también (regla 11, anotado en el archivo). (2) **📅 Disponible hasta**
  (opcional, solo canciones): `comun/compartir.js` suma la opción `plazo` al menú ✈ (fecha + ✕ sin fecha); la fecha va
  en el mismo archivo público (`hasta`, último día disponible) y se conserva al renovarlo. Después de ese día la
  página dice "Esta canción estuvo disponible hasta el …" y no muestra letra ni audio, y la próxima renovación
  quita el archivo; compartir de nuevo una vencida parte sin fecha. Límite: los audios siguen en el depósito público
  de la Biblioteca (los usa todo el sistema), solo deja de entregarse su dirección.
  Prueba (navegador): menú con 📅; fecha 28/10/2026 guardada en el archivo → la página avisa que estuvo disponible
  hasta el 28/10/2026; sin fecha → vuelve; estilo nuevo en 375×812 con el verso activo en naranjo; sin errores.
- **Futuro (PO 2026-10-29):** fecha límite también para los otros recursos que se comparten (metalófono, piano,
  tablaturas, cajón). La pieza `plazo` de `comun/compartir.js` ya sirve; falta que cada versión estudiante la respete.

### ER. 🎵 Lo típico de cada grupo en las evaluaciones en grupo (canción del curso, de la Biblioteca o texto) — HECHA
*Origen: PO 2026-10-29 ("en las evaluaciones en grupo, poder asignarle a cada grupo algo típico: una canción de la
sesión del curso en el Entrenador, cualquier canción de la Biblioteca o un texto libre").*
- **Necesidad:** al evaluar en grupos cada grupo suele trabajar "su" canción u obra; hoy eso no queda anotado y hay
  que recordarlo o escribirlo en el nombre del grupo.
- **Auditoría:** los grupos viven en `libro_evaluacion_grupos` (`supabase/libro_schema.sql`: `id`, `evaluacion_id`,
  `nombre`, `nota_grupal`, `adecuacion_grupal_id`, `terminado`); los integrantes en `libro_evaluacion_notas.grupo_id`.
  Bloqueos en la base: con la evaluación **cerrada** no se toca ningún grupo (I12) y un grupo **terminado** solo
  admite Reabrir (`libro_grupo_terminado_congela`); una columna nueva queda cubierta por ambos sin cambiarlos (no se
  puede cambiar lo típico de un grupo terminado sin reabrirlo, igual que su nombre). Dónde aparecen los grupos:
  pestaña **Grupos de trabajo** (tarjeta por grupo, `grupoColHTML`), ventana **Evaluar grupo** (`renderEvalModal`),
  **Resultados** (buscador: el nombre del grupo junto al estudiante), **📽️ Proyectar** de Grupos
  (`comun/libro-proyeccion.js`, tipo `grupos`) y el celular **Evaluar** (`MOVIL/evaluar.html`, lee `id,nombre`).
  El repertorio del curso es la sesión del Entrenador con `contexto_id` (`repertorio_sesiones_entrenamiento.canciones`,
  lista de `{ cancion_id }`), como en el 🎵 del Plan (`PORTAL/index.html`, `cancionesDelCurso`). El Libro hoy no lee
  la Biblioteca.
- **Plan propuesto:**
  1. **Supabase** (`supabase/libro_grupo_tipico.sql`, lo corre el PO): dos columnas en `libro_evaluacion_grupos`:
     `cancion_id` (canción de la Biblioteca, TEXT como su id y sin llave foránea: con ella, borrar una canción usada
     por un grupo terminado chocaría con sus bloqueos; si ya no existe, no se muestra) y `tipico` (texto libre). Uno u
     otro: elegir una canción borra el texto y al revés.
  2. **Dónde se elige:** en cada tarjeta de grupo (Grupos de trabajo) y arriba en la ventana Evaluar grupo, un botón
     "🎵 Elegir…" abre un selector con buscador: primero **Repertorio del curso** (sesión del Entrenador), después
     **Biblioteca** (todas las canciones, sin estilos) y al final **✏️ Escribir otra cosa** (texto libre). ✕ lo quita.
  3. **Dónde se ve:** la tarjeta del grupo, la ventana Evaluar grupo, Resultados (junto al nombre del grupo), el
     📽️ Proyectar de Grupos (bajo el nombre de cada grupo) y el celular Evaluar (junto al nombre del grupo).
  - Lugares (regla 11): Libro PC (Grupos de trabajo, Evaluar grupo, Resultados, Proyectar → Pizarra) y celular
    Evaluar. No cambia el Plan ni la Biblioteca.
  - Fuera de este paso: abrir la canción en el Entrenador desde el grupo; informes de UTP (no la incluyen).
- **Decisión del PO (2026-10-29):** plan aprobado tal cual.
- **Hecho (2026-10-29):** `supabase/libro_grupo_tipico.sql` (corrido por el PO; la primera versión creó `cancion_id`
  como UUID y los id de canciones son texto, el archivo la pasa a TEXT). `LIBRO/index.html`: `tipCargarBib`,
  `tipCargarCurso`, `tipicoDe` / `tipicoTxt` / `tipicoHTML`, selector `#tip-modal` (`tipAbrir`, `tipPintarLista`,
  `tipGuardar`, `tipGuardarTexto`); se muestra en la tarjeta del grupo y en Evaluar grupo (editable solo con el grupo
  abierto), en Resultados (junto al grupo) y en la foto de Proyectar (`tipico`). `comun/libro-proyeccion.js`: línea
  `.lpro-tip` bajo el nombre del grupo. `MOVIL/evaluar.html`: lee los grupos con `*` y el nombre de su canción, y lo
  muestra junto a los pendientes de cada grupo.
  Prueba (navegador, evaluación Karaoke de 8°): buscador con el repertorio de 8° arriba y la Biblioteca abajo; Grupo 1
  con canción y Grupo 2 con texto, guardados en la base y visibles al recargar en la tarjeta, Evaluar grupo,
  Resultados, Proyectar a pantalla completa y Evaluar del celular; después se dejaron vacíos como estaban. Sin errores.
- **Ajuste (PO 2026-11-02): varios ítems por grupo** — "debe poder incluir varios ítems por grupo (varias canciones, o
  varias líneas por separado de texto libre)". Plan: una lista por grupo, en orden y mezclable (canciones y líneas de
  texto), en una columna nueva `tipicos` (`supabase/libro_grupo_tipicos.sql`, lo corre el PO); `cancion_id` / `tipico`
  quedan sin uso (se leen si un grupo aún no tiene lista y se vacían al guardar; sin migrar datos, porque actualizar un
  grupo terminado o de una evaluación cerrada choca con sus bloqueos). En el selector, tocar una canción la agrega
  (✓) y tocarla de nuevo la quita; el texto se agrega línea por línea con ＋ Agregar; arriba se ven los elegidos con ✕;
  "Listo" cierra. Cada ítem se ve en su línea en la tarjeta del grupo (✕ por ítem, ＋ Agregar) y en Evaluar grupo; en
  Proyectar, una línea por ítem; en Resultados y el celular, en una línea separados por " · ".
  Lugares (regla 11): los mismos de ER (Libro PC: tarjeta, Evaluar grupo, Resultados, Proyectar → Pizarra; celular
  Evaluar). `comun/libro-proyeccion.js` acepta también el formato anterior (`tipico`).
  Hecho (2026-11-02): `supabase/libro_grupo_tipicos.sql` (corrido por el PO); en `LIBRO/index.html` `tipLista` (lista
  o formato anterior), `tipItems`, `tipicosTxt` / `tipicoTxt`, `tipicoHTML` (un ítem por línea), selector con
  `tipPintar`, `tipAlternarCancion`, `tipAgregarTexto`, `tipQuitar` y `tipGuardar(gid, lista)`. Prueba (navegador,
  Karaoke de 8°): el Grupo 3 (que tenía tres canciones escritas en un solo texto) quedó, a pedido del PO, como From
  the Start (Good Kid) · Para No Verte Más · "Plan A (Paulo Londra)" en texto (no está en la Biblioteca); en el
  Grupo 1 se agregaron y quitaron una canción y una línea (quedó solo Coqueta); al recargar se ve igual en la
  tarjeta, Resultados, Proyectar (una línea por ítem) y Evaluar del celular. Sin errores.

### ES. 🎹 Arreglo de piano: la armonía por compás de toda la canción + la melodía, con la grabación — HECHA (etapa 1)
*Origen: PO 2026-10-29 ("un arreglo de piano completo de una canción que ya está en la Biblioteca: la armonía con una
mano a lo largo de toda la canción y, donde va la melodía que ya existe, incluirla; con audio sincronizado y
compartible con los estudiantes hasta una fecha límite"). Primera prueba de un tipo de material que después se repite.*
- **Necesidad:** la pianista del taller necesita estudiar en la casa el arreglo entero de la canción, no solo la
  melodía, tocando al ritmo de la grabación real.
- **Auditoría:**
  - **Editor de Melodías** (`MELODIA/index.html`): guarda un recurso `melodia` (`repertorio_assets.contenido` = JSON
    en grados: `{ v, tempo, compas, fig, tonica, modo, inst, mano, notas: [[t, d, g, o, a, dig]] }`, t y d en
    semicorcheas), un MIDI `melodia/<id>.mid` para el Metalófono (corrido de octava hasta caber) y el archivo público
    `melodia/<id>.json` con alturas reales (`notas: [{ t, d, m, nombre, dig }]`, `mano`) para el Piano. Una sola mano
    por melodía; la digitación (paso ④) es por instrumento.
  - **Piano** (`PIANO/index.html`, enlace `p/?a=&n=`): estilo Synthesia sobre un teclado que se ajusta al rango; piano
    sintetizado propio; − / + y 🔁 +5; colores por mano ya previstos (derecha verde, izquierda azul, `n.mano`); sin
    grabación ni fecha límite.
  - **Cantar** (`CANTAR/`, `cancion/<id>.json`): grabación Melodía / Karaoke con botón, y `hasta` (fecha límite) que la
    Biblioteca escribe con el menú ✈ (`comun/compartir.js`, opción `plazo`).
  - **Entrenador**: ya cambia el tono de la grabación con SoundTouch (`soundtouchjs@0.1.30`, ±6 semitonos).
  - `repertorio_assets.tipo` no tiene restricción en la base (como `cajon`): un tipo nuevo `arreglo` no pide SQL.
  - Canción elegida: **COQUETA**. Melodía "Mambo" (8 compases, 4/4, ♩120, La mayor, mano derecha, con digitación) y
    dos grabaciones (Melodía y Karaoke, hoy en borrador). La grabación original está en **Mi**; el taller la toca en
    **La♭**; la pianista la aprendió en **La**.
- **Decisiones del PO (2026-10-29):**
  - Armonía escrita como **acordes por compás**, en **secciones con su orden** (Intro, Estrofa, Coro, Mambo…); la
    melodía va en su sección cada vez que aparece.
  - **Etapa 1 pedagógica:** el estudiante aprende los acordes por compás (un acorde por compás, sostenido). Cada acorde
    tiene **notas fijas (voicing)**: en una etapa posterior se le suma una rítmica con los mismos voicings.
  - Todo para la pianista **en La** (su teclado quizá no tiene transpose): la grabación (Mi) se sube 5 semitonos. El
    −1 del ensayo en el taller lo pone el profe en su teclado, no la app.
  - Grabación: **Melodía y Karaoke con botón**, como en Cantar.
  - **Recurso aparte** `🎹 Arreglo`, en el grupo **Piano** de la ficha de la canción. La melodía se **copia** al
    arreglo (no queda vinculada): corregir la melodía después no cambia el arreglo.
- **Plan propuesto:**
  1. **Editor de Arreglos** (`ARREGLO/index.html`, pestaña cerrable del Workspace, se abre desde la ficha de la
     canción: ＋ Arreglo en el grupo Piano, o el recurso):
     - **Base:** tonalidad, compás y tempo; "Copiar melodía" trae una Melodía de la canción (sus notas y digitación).
     - **Secciones:** nombre + acordes por compás escritos en texto (`A | E | F#m | D`, también `Am`, `D7`, `E/G#`);
       cada acorde recibe su voicing para la mano izquierda (posición cercana entre acordes, editable ▲▼ por
       inversión) y su digitación (sugerida 5-3-1, editable). Una casilla dice si la sección lleva la melodía.
     - **Orden:** la lista de secciones como suenan.
     - **Grabación:** se elige la de la canción (Melodía / Karaoke), su tono original (Mi → +5 hasta La) y dónde
       empieza el compás 1 (tapeando con Espacio sobre la grabación los primeros pulsos: da el inicio y el tempo
       exacto) + ajuste fino ± para que calce.
     - Escucha con la grabación ya transpuesta y el piano sintetizado encima.
     - Guarda el recurso (`tipo = 'arreglo'`, instrumento `piano`, `contenido` = JSON) y el archivo público
       `arreglo/<id>.json` (todas las notas desplegadas con mano y dedo, secciones con su compás de inicio, las dos
       grabaciones, +5, inicio y tempo).
  2. **Piano del estudiante** (`PIANO/index.html`, enlace `p/?r=<id>&n=`): con un arreglo, las dos manos (izquierda
     azul = acordes, derecha verde = melodía), el nombre del acorde sobre cada bloque, la sección que suena arriba y
     saltar a una sección; la grabación con 🎤 Melodía / 🎶 Karaoke, en La, y velocidad lenta sin cambiar el tono
     (SoundTouch, 50–100 %); 🎹 piano encendido o apagado encima. Respeta la fecha límite (`hasta`). Las melodías
     solas (`?a=`) siguen igual.
  3. **Biblioteca:** el recurso 🎹 Arreglo con su nombre de cortesía (`comun/nombre-asset.js`), ✈ con Copiar link · QR
     · Guía QR y **📅 Disponible hasta** (solo publicados); el archivo público se renueva al guardar.
  - Sin cambios en Supabase.
  - Lugares (regla 11): Biblioteca (ficha de la canción), Editor de Arreglos, Piano (PC y celular), menú ✈.
  - Fuera de esta etapa: la rítmica sobre los acordes, que la grabación cambie de tempo dentro de la canción (si se
    corre, se marca compás por compás en una etapa siguiente), y verlo desde el Entrenador o el Plan.
- **Decisión del PO (2026-10-29):** plan aprobado. Los acordes y el orden de Coqueta los escribe el PO en el editor
  (para eso existe); la prueba se hizo con acordes inventados en un arreglo aparte, borrado al terminar.
- **Hecho (2026-10-29):**
  - `ARREGLO/index.html` (Editor de Arreglos): ① Base (tonalidad, compás, tempo con decimales; "Copiar" trae la
    melodía elegida desde `melodia/<id>.json`, con sus dedos de piano); ② Secciones (nombre, acordes en texto —
    letras o do re mi, `/` para el bajo, `%` repite, dos acordes en un compás—, "Lleva la melodía" desde el compás N,
    aviso de lo que no entiende); ③ Orden (＋ por sección, ✕, arrastrar); ④ Acordes: cada acorde con sus notas para la
    mano izquierda (la posición más cercana a la anterior, dentro de una octava, cerca de Sol 3), ▼ ▲ para cambiarla,
    ♪ escuchar y dedos (5-3-1 o 5-2-1 sugeridos, editables); ↺ Recalcular todos; ⑤ Grabación: tono original → cuántos
    semitonos se mueve (−6 a +6), "Compás 1 en" (seg) y tempo con − / +, y ⏺ Marcar pulsos (suena la grabación ya en el
    tono del arreglo; Espacio en cada pulso desde el compás elegido; cuenta los pulsos saltados y calcula inicio y
    tempo con una recta). La vista previa a la derecha es el Piano (`PIANO/?vista=editor`) al día con cada cambio.
    Guarda `repertorio_assets` (`tipo 'arreglo'`, `instrumento 'piano'`, `contenido` = el arreglo) y el archivo público
    `arreglo/<id>.json` (notas desplegadas con mano y dedo, acordes, secciones, grabaciones, semitonos, inicio, tempo y
    `hasta` conservado). Borrador en el equipo y guardado al cerrar la pestaña, como el Editor de Melodías.
  - `comun/grabacion-tono.js` (`GrabacionTono`): la grabación con SoundTouch (tono y velocidad), sabiendo qué segundo
    se escucha (`oido`) y a qué hora sonará un segundo (`aCtx`), para dibujar y programar el piano a la par.
  - `PIANO/index.html`: con `?r=` lee el arreglo; barra propia (Desde: sección · 🎤 Melodía / 🎶 Karaoke · velocidad
    50–100 % · 🎹 piano encima); manos azul y verde, nombre del acorde sobre su bloque, línea y nombre de cada sección;
    empieza un compás antes de la sección (la grabación hace de precuenta; sin grabación, clics); cambiar velocidad,
    grabación o sección sonando sigue desde ahí; ✋ muestra las dos manos; fecha límite vencida → "estuvo disponible
    hasta el …". Las melodías solas (`?a=`) siguen igual. `p/index.html` pasa `r`.
  - Biblioteca (`REPERTORIO/index.html`): tipo 🎹 Arreglo en el grupo Piano ("+ Arreglo de piano" y en "+ Agregar
    asset"), con 🏷, 🎹, ✏️ y ✈ (solo publicados) con 📅 Disponible hasta (`plazo` de `comun/compartir.js`, escribe
    `hasta` en el archivo público; vencido, compartir de nuevo parte sin fecha); borrar el recurso o la canción borra
    el archivo; el Entrenador lo esconde. `comun/nombre-asset.js`: "Arreglo de piano".
  - Las grabaciones van aunque estén en borrador (las elige el profe en el arreglo); lo que se publica es el arreglo.
  - Sin cambios en Supabase.
  - Prueba (navegador, COQUETA, arreglo "PRUEBA borrar": Intro `A | % | D E | A` + Mambo con la melodía): melodía
    copiada (8 compases, mano derecha); grabación en Mi → "se sube 5 semitonos para quedar en La"; acordes A (mi la
    do♯), E (mi sol♯ si), F#m, D con dedos; vista previa sonando con la grabación a 120; pulsos simulados (con uno
    saltado) → compás 1 en 3,209 s y tempo 121,26; guardado → `p/?r=` en celular horizontal (844×390): barra sin
    desbordar, Desde: Mambo, 80 %, manos azul y verde, nombre de acordes y línea de la sección; ✈ con 📅 → fecha
    28/10/2026 en el archivo y la página avisa "estuvo disponible hasta el 28/10/2026"; Piano de melodía sola igual que
    antes. Arreglo de prueba y su archivo borrados. Sin errores.
- **Pendiente / futuro:** la rítmica sobre los mismos acordes (etapa 2); si la grabación cambia de tempo, marcar
  compás por compás; abrir arreglos desde el Entrenador o el Plan; probar el calce real con Coqueta y en un celular.

### ET. 🎤↔🎶 Cambio limpio entre Melodía y Karaoke — HECHA
*Origen: PO 2026-10-30 ("al tocar Melodía / Karaoke se produce un salto en el audio, se pierde la continuidad; el paso
entre esos dos audios debe ser completamente limpio", en todas las versiones del Entrenador y al compartir por QR o
link).*
- **Necesidad:** en clase y en la casa se cambia entre la canción con voz y sin voz para cantar solos; el corte rompe
  el pulso del curso.
- **Auditoría:** hoy el cambio **reemplaza el archivo** del único reproductor: se descarga el otro audio, se espera a
  que cargue, se salta al mismo segundo y se vuelve a tocar. Eso deja un silencio (lo que tarda en cargar) y un salto
  (el segundo exacto se pierde). Lugares:
  - Entrenador (`REPERTORIO/index.html`, `entCambiarAudio`): Biblioteca, sesión del curso, Plan (mínimo), celular
    (`?movil=1`); la copia en la Pizarra (`?espejo=1`) no suena y solo sigue al profe. Con **Pitch** activo el cambio
    además vuelve a descargar y decodificar el audio (`entActivarPitch`), con un corte más largo.
  - Cantar (`CANTAR/index.html`, `ponerAudio`): mismo mecanismo.
  - Piano con arreglo (`PIANO/`, ES): el 🎤/🎶 detiene y vuelve a empezar desde donde iba.
- **Plan propuesto:**
  1. **Los dos audios cargados y sonando juntos desde el principio**, uno en silencio. El de Melodía sigue mandando el
     tiempo (letra, loops, velocidad, saltos); el de Karaoke lo sigue (play, pausa, saltos, velocidad) y se corrige
     solo si se adelanta o atrasa (acelerándolo o frenándolo apenas, sin saltos). Cambiar = pasar el volumen de uno al
     otro en un fundido muy corto (~80 ms): sin silencio, sin salto y sin "clic".
  2. **Con Pitch:** las dos grabaciones quedan decodificadas y el cambio toma la otra en la misma muestra.
  3. **Cantar** y el **Piano con arreglo** usan la misma idea (Piano: `comun/grabacion-tono.js` cambia de grabación en
     la misma posición).
  - Costo: el celular descarga los dos audios al abrir la canción (hoy descarga el segundo al cambiar).
  - Lugares (regla 11): Entrenador en Biblioteca, sesión del curso, Plan mínimo y celular; Cantar; Piano con arreglo.
    La Pizarra (espejo) no cambia.
- **Decisión del PO (2026-10-30):** plan aprobado tal cual.
- **Hecho (2026-10-30):**
  - Entrenador (`REPERTORIO/index.html`): segundo reproductor `#entrenador-audio-k` con el Karaoke, cargado al abrir la
    canción (`entPrepararKaraoke`, en `abrirEntrenador` y `abrirEntrenadorConConfig`) y pausado al cerrar;
    `entSeguirMelodia` lo mantiene a la par de la Melodía (play, pausa, saltos, velocidad; cada 200 ms corrige
    acelerando o frenando hasta 4 %, o salta si se corrió más de 0,25 s); `entCambiarAudio` ya no cambia el archivo:
    `entFundir` pasa el volumen en 80 ms. `entAplicarSalidaAudio` decide cuál suena (también con el 🔊 Volumen, con
    Pitch y en la copia de la Pizarra, que no suena); en iPhone, que no deja cambiar el volumen de un audio, calla
    uno y da voz al otro en el mismo toque. Con **Pitch**: las dos grabaciones quedan decodificadas
    (`entPitchBuffers`) y SoundTouch lee la elegida en cada bloque (`entPitchCambiarBuffer`), sin rehacer nada.
  - Cantar (`CANTAR/index.html`): lo mismo con `#audio-k` (`seguir`, `fundir`, `ponerAudio`). Es copia de la lógica
    del Entrenador: si una cambia, cambiar la otra.
  - Piano con arreglo: `comun/grabacion-tono.js` suma `precargar` y `cambiar` (la fuente lee la grabación vigente en
    cada bloque, misma muestra); el 🎤/🎶 del Piano ya no detiene ni reinicia.
  - Prueba (navegador): Entrenador con COQUETA sonando desde 0:20 → Karaoke: la Melodía nunca se pausó, volúmenes
    1→0 y 0→1, desfase entre ambos 2 ms; vuelta a Melodía igual; con Pitch +2, el cambio usa la otra grabación en
    el mismo reproductor (sin recargar) y al quitar el Pitch vuelve la mezcla correcta. Cantar (From The Start,
    `l/`): mismo resultado, desfase 24 ms en corrección. Piano con arreglo: sonando, 🎤→🎶 sigue en la misma
    reproducción y el tiempo avanza sin corte. Sin errores. Falta probarlo en un celular (iPhone usa callar/dar voz).
- **Ajuste (PO 2026-10-30, "el karaoke suena cortado"):** la corrección aceleraba o frenaba cada 200 ms al Karaoke
  también mientras sonaba, y eso lo entrecortaba. Ahora **solo se corrige la grabación que está en silencio**: si
  suena el Karaoke, es la Melodía (callada) la que se ajusta a él; la que suena no se acelera, frena ni salta (salvo
  play, pausa o un salto del usuario). Corrección cada 250 ms, desde 30 ms de desfase, hasta 5 %; salto solo sobre la
  callada si pasa de 0,3 s (sin arrastrar a la otra). Igual en Cantar.
  Prueba (navegador): con el Karaoke sonando, 0 cambios de velocidad y 0 saltos en el Karaoke durante 6–8 s; desfase
  estable de 1–25 ms (Entrenador con COQUETA y Cantar con From The Start).
- **Ajuste 2 (PO 2026-10-30, "se pierde la línea temporal, da tropiezos, no es musicalmente perfecto"; pidió una
  barra mínima de carga):** dos reproductores separados nunca quedan exactos (en Android, centésimas que se oyen al
  cambiar). Ahora **un solo reproductor** para las dos grabaciones: `comun/dos-grabaciones.js` (`DosGrabaciones`)
  descarga con avance y decodifica las dos; el reproductor lee la elegida muestra a muestra y cambiar es pasar a la
  otra **en la misma muestra** con un fundido de 25 ms. El `<audio>` queda en silencio como reloj (letra, loops,
  saltos); el reproductor se arma alineado a él en cada play o salto y el traspaso se hace justo cuando empieza a
  oírse. Con tono o velocidad distintos usa SoundTouch (el mismo Pitch de antes); sin cambios lee la grabación directo.
  Mientras se preparan suena el `<audio>` con la Melodía y el botón Melodía / Karaoke espera con una **barra mínima**
  (línea naranja de 3 px en su borde de abajo que se llena). Se quitó el segundo `<audio>` y la corrección continua.
  - Entrenador: `entPrepararKaraoke` (carga con avance, `entPintarCargaAudio`), `entPitchCargarBuffer` (caché por
    audio de la canción abierta), `entActivarPitch` / `entCrearMotor` (con o sin SoundTouch), `entMotorVelocidad`
    (barra y loops), `entCambiarAudio` (espera a que estén listas; la copia de la Pizarra solo cambia el rol).
  - Cantar: `prepararDos`, `arrancarMotor` / `pararMotor`, `ponerAudio`; despierta el reproductor en el toque de ▶ y
    al tocar un verso (iPhone).
  - Costo: el celular descarga y decodifica las dos grabaciones completas al abrir la canción.
  - Prueba (navegador): Entrenador con COQUETA → barra y luego botón activo; sonando desde 0:20 el `<audio>` queda
    callado y suena el reproductor; al cambiar a Karaoke el mismo reproductor sigue (85 ms leídos en 50 ms: sin
    pausa) con la grabación del Karaoke. Cantar con From The Start: lo mismo; al pausar el reproductor se detiene.
    Barra: `45% 3px` en el borde del botón. Falta probarlo en el celular.
- **Ajuste 3 (PO 2026-10-30, celular Android: "funciona"; pero al manipular mucho Cantar quedaban varios versos en
  naranjo, y al ir a WhatsApp el audio se trababa; "el audio debe apagarse siempre que salga de la app"):**
  - Versos: al saltar (tocar un verso, ⏭ estrofa, barra) el verso marcado no se apagaba y se acumulaban; `ir` ahora
    lo apaga. Prueba: 9 saltos seguidos → 1 solo verso en naranjo.
  - Salir de la app: Cantar, Piano (estudiante) y el Entrenador del celular (`?movil=1`) se detienen al ocultarse la
    página (otra app, minimizar, apagar la pantalla) y al cerrarla; en pantallas táctiles también al abrir el selector
    de apps o la cortina de avisos (como el Lector, deuda DP). El Entrenador del PC sigue sonando (en clase se cambia
    de ventana con la música andando) y la vista previa del Editor de Arreglos tampoco se detiene.
    Prueba: con Cantar sonando, al cerrar la página se detuvo y se apagó el reproductor.
  - Metalófono (modo alumno, `stopAudio`) y Cajón (versión estudiante, `pausar`) tampoco se detenían: ahora lo hacen
    igual (ocultarse, cerrar, selector de apps). El modo profesor de ambos no cambia (PO 2026-10-30).
    Prueba: Cajón `c/` y Metalófono `m/` sonando → al salir se detienen. Con esto todas las versiones de estudiante
    (Lector, Cantar, Piano, Metalófono, Cajón) y el Entrenador del celular se detienen al salir de la app.

### EU. ⏱ Mapa de tempo de cada canción (pieza para el Arreglo y lo que venga) — HECHA (etapa 1)
*Origen: PO 2026-10-30 ("iteremos el arreglo de piano; antes necesito una pieza importante que se ocupará para muchas
cosas: una app que me permita hacer tempomaps de las canciones").*
- **Necesidad:** las grabaciones reales no tienen un tempo fijo (se aceleran, frenan, hay calderones). Para que el
  arreglo, y después la letra por compás, los loops, el cajón o el metrónomo, calcen con la grabación, hace falta saber
  dónde cae cada pulso de la canción.
- **Auditoría:**
  - Editor de Arreglos (ES): un solo tempo + "Compás 1 en" (recta por los pulsos marcados con Espacio). Si la
    grabación cambia de velocidad, el piano se descuadra. El Piano convierte pulso ↔ segundo con esa recta
    (`srcDePulso` / `pulsoDeSrc`).
  - Lector: lee mapas de tempo de Reaper (texto `PT` o `.mid`) por tablatura (`repertorio_assets.tab_sync`,
    `mode: 'tempomap'`, `map: [{ qn, bpm }]`, `start_qn`); no existe un mapa de la canción.
  - Melodía y Karaoke de una canción van exactamente juntas (ET): un mapa sirve para las dos.
  - `repertorio_assets.tipo` no tiene restricción: un tipo nuevo `tempo` no pide SQL.
- **Plan aprobado (PO 2026-10-30), etapa 1:**
  1. **App ⏱ Tempo** (`TEMPO/index.html`, pestaña cerrable del Workspace, desde la ficha de la canción): carga la
     grabación (Melodía o Karaoke); se marca el pulso con Espacio mientras suena (también más lenta sin cambiar el
     tono) y se guarda **cada pulso**; forma de onda con las marcas para arrastrar, borrar o agregar; dónde empieza el
     compás 1, la cifra y sus cambios; clic de metrónomo encima para comprobar. Importa mapas de Reaper.
  2. **Recurso de la canción** `⏱ Mapa de tempo` (`tipo = 'tempo'`, uno por canción, `contenido` = JSON) en el grupo
     🎵 Canción, y archivo público `tempo/<cancion_id>.json` para las páginas de estudiantes.
  3. **Pieza compartida** `comun/tempo-mapa.js` (`TempoMapa`): segundo ↔ pulso ↔ compás.
  4. **Arreglo usándola:** ya no pide pulsos ni tempo; dice desde qué compás de la canción empieza, y el Piano sigue
     la grabación aunque cambie de velocidad.
  - Sin cambios en Supabase.
  - Lugares (regla 11): Biblioteca (ficha), app Tempo, Editor de Arreglos (vista previa incluida), Piano con arreglo
    (PC y celular).
  - Después (cada uno aparte): Lector sin Reaper, loops del Entrenador por compás, Cajón y Metrónomo con la
    grabación, Editor de Melodías calzado con la canción.
- **Hecho (2026-10-30):**
  - `TEMPO/index.html`: barra con 🎤 Melodía / 🎶 Karaoke; ▶ Tocar (Espacio), ⏺ Marcar pulsos (desde el cursor; cada
    Espacio un pulso, Retroceso quita el último, Esc/Enter termina; lo marcado reemplaza los pulsos de ese tramo),
    velocidad 50–100 % sin cambiar el tono (`GrabacionTono`), 🔔 Clic en cada pulso (más agudo el tiempo 1), ↶ Deshacer
    (Ctrl+Z). Arriba la canción entera con su curva de tempo (amarilla) y lo que se ve abajo; abajo la onda con los
    pulsos: tiempo 1 en blanco con el número de compás, compás 1 en verde, el elegido en celeste, en rojo los
    intervalos disparejos (>18 % de sus vecinos); clic = cursor, arrastrar = mover, doble clic = agregar, Supr =
    borrar, ← → = pasar de pulso, rueda = acercar, Mayús+rueda = desplazar. "Aquí empieza el compás 1", cifra desde el
    compás del pulso elegido (2–7 pulsos; los cambios se listan con ✕). ✨ Emparejar (cada pulso a la recta de sus
    6 vecinos), 🎯 Ajustar a los golpes (el ataque más fuerte a ±60 ms, si destaca), 📥 Importar (líneas `PT` o `.mid`
    de Reaper, o el mapa de una tablatura de la canción). Guarda el recurso `tempo` (publicado, sin dificultad) y
    `tempo/<cancion_id>.json`; avisa a las otras pestañas (canal `profe-tempo`). Borrador en el equipo y guardado al
    cerrar la pestaña.
  - `comun/tempo-mapa.js` (`TempoMapa`): `segDePulso`, `pulsoDeSeg`, `pulsoDeCompas`, `compasDePulso`, `cifraEn`,
    `bpmEn` (fuera de lo marcado sigue el tempo del borde), `cargar` (archivo público) y `desdeReaper`.
  - Biblioteca: ⏱ Mapa de tempo en el grupo 🎵 Canción (✏️ y 🗑, sin estado ni dificultad, siempre visible);
    "+ Mapa de tempo" si la canción tiene audio y aún no tiene mapa; borrar el recurso o la canción borra el archivo;
    el Entrenador lo esconde. `comun/nombre-asset.js`: "Mapa de tempo".
  - Editor de Arreglos: ⑤ Grabación ya no marca pulsos ni pide "Compás 1 en" / tempo: con mapa muestra un resumen y
    "El arreglo empieza en el compás N de la canción" + ⏱ Editar el mapa; sin mapa, ⏱ Hacer el mapa de tempo (y el
    arreglo va sin grabación). Se pone al día solo al guardar el mapa en su pestaña. El archivo público lleva
    `audio.cancion` y `audio.desde`.
  - Piano con arreglo: con `audio.cancion` lee `tempo/<cancion>.json` y convierte pulso ↔ segundo con el mapa
    (arreglos antiguos: `inicio` + tempo fijo).
  - Sin cambios en Supabase.
  - Prueba (navegador, COQUETA): marcar 5 pulsos sonando → 5 pulsos, compás 1 en el primero, ♩ 118,8; importar
    `PT 0 120 / PT 40 100` con compás 1 en QN 4 → 410 pulsos, curva 120→100; cifra 3 desde el compás 5 (pulso 20 =
    compás 6.2); disparejo en rojo, elegido y compás 1 visibles; Emparejar, Ajustar a los golpes y Deshacer;
    guardado → recurso + archivo; la ficha lo muestra; Arreglo: resumen "134 compases, ♩ 100 (entre 100 y 120)",
    vista previa con pulso 0 = 2 s y pulso 40 = 22,4 s (tramo lento), "desde el compás 3" → pulso 0 = 6 s, y sonando
    2,5 s el pulso del piano coincide con la grabación. Mapa de prueba borrado (recurso y archivo); vuelve a verse
    "+ Mapa de tempo". Falta: el mapa real de COQUETA (lo marca el PO) y probarlo en el celular.
- **Ajuste (PO 2026-10-30, "si me equivoqué en un pulso no hay forma rápida de retroceder y retomar"; "el
  desplegable de velocidad no sirve, necesitamos el de siempre, el del Entrenador con los mismos atajos"):**
  - Velocidad = el chip del Entrenador (`1x`): `{` baja 5 %, `}` sube 5 %, `+` normal (50–150 %); sonando sigue desde
    donde iba. También `K` toca / detiene y `J` / `L` van 5 s atrás / adelante (botones ⏪ 5 s y 5 s ⏩).
  - Marcando, `J` (o ⏪) vuelve 5 s, borra lo marcado desde ese punto y se sigue marcando sin detenerse.
  - Prueba (navegador): `{ {` → 0.9x, `+` → 1x; marcando desde 0:10, 6 pulsos, J en 0:13,4 → vuelve a 0:08,8 sin
    pulsos y sigue; 4 pulsos más → quedan esos 4.
- **Ajuste 2 (PO 2026-10-30, "lo antinatural es que cada toque debería armar un compás, y está armando un compás con
  4 de mis toques"):** "Cada toque: **Compás** · Pulso" (parte en Compás; se recuerda en el equipo). Con Compás, cada
  Espacio es el 1 de un compás y la app reparte entre un toque y el siguiente tantos pulsos parejos como diga la cifra
  de ese compás; el compás 1 queda en un toque. Con Pulso, igual que antes. El botón pasa a "⏺ Marcar".
  Prueba (navegador): 4 toques cada 1,6 s desde 0:10 → 13 pulsos, compases 1.1 … 3.4 y 4.1, ♩ 149,5.
- **Ajuste 3 (PO 2026-10-30, "no escucho el clic contra la música, necesito un mezclador mínimo"):** dos barras en la
  barra de arriba, 🎵 grabación y 🔔 clic (se recuerdan en el equipo; el clic puede quedar más fuerte que la música);
  el clic suena más brillante (onda cuadrada) y se programa con su propio reloj cada 25 ms (antes iba con el dibujo de
  la pantalla, que se frena y lo podía atrasar o saltar). Soltar una barra devuelve el teclado a la app.
  Prueba (navegador): sonando desde 0:10, a los 2 s los clics ya estaban programados hasta 0:12 (suena 0:11,8);
  volumen de la grabación 30 % y del clic 80 % aplicados y guardados.
- **Ajuste 4 (PO 2026-10-30, "Compás / Pulso no hace diferencia, cada toque lo toma como un pulso"):** en la versión
  en línea, marcando sobre el mapa guardado de COQUETA (76 pulsos cada ~3 s, hechos antes del Ajuste 2), 4 toques
  cada 3 s → 13 pulsos parejos (3 compases): el reparto funciona; el mapa guardado era de antes. Corregido: al
  remarcar por compás, lo reemplazado llega hasta medio compás después del último toque (quedaba pegado un pulso
  viejo, que se veía disparejo). Prueba: el pulso viejo de 0:22,5 ya no queda.
- **Ajuste 5 (PO 2026-10-30, "¿tengo que marcar de nuevo el 1 de cada compás? Que lo interprete automáticamente"):**
  botón **÷ Eran compases**: los pulsos ya marcados pasan a ser el 1 de cada compás (el compás 1 se mantiene) y entre
  cada uno se reparten los pulsos de su cifra; se puede deshacer. Prueba (mapa guardado de COQUETA, sin guardar):
  76 pulsos → 301 pulsos, 76 compases, ♩ 78,9, compases 1.1 1.2 1.3 1.4 2.1…; Deshacer vuelve a 76.
- **Ajuste 6 (PO 2026-10-30, "¿qué hace la app para subdividir? ¿por qué me deja mover los golpes dentro de los
  compases?"; quitar "÷ Eran compases"; "solo quiero que Coqueta quede hecha correctamente"):** la app trabaja **solo
  con el 1 de cada compás**: es lo único que se marca (cada Espacio), se ve en blanco con su número y se arrastra,
  agrega (doble clic) o borra; los pulsos de adentro se ven tenues, no se toman y se reparten solos, parejos, según la
  cifra (al mover un 1 se reparten de nuevo los dos compases que toca). Emparejar, Ajustar a los golpes y lo disparejo
  (rojo) van sobre los compases. Se quitaron "Cada toque: Compás / Pulso" y "÷ Eran compases". Lo guardado sigue
  siendo la lista de pulsos (las otras apps no cambian); al abrir, la app toma de ahí el 1 de cada compás.
  COQUETA (único mapa hecho): sus 76 toques eran el 1 de cada compás → guardado como 76 compases (75 completos),
  301 pulsos, ♩ 78,9, compás 1 en el primer toque. Prueba: al mover el 1 del compás 3, sus pulsos y los del compás 2
  se reparten parejos; cifra 3 desde el compás 5 → 230 pulsos con los 1 en su lugar; Deshacer; guardado en la base y
  en el archivo público (301 pulsos, último = compás 76.1) y al volver a abrir quedan 76 compases.
- **Ajuste 7 (PO 2026-10-30, "navego con dos dedos y al soltar se hace un pequeño zoom"):** cada gesto de dos dedos
  o de rueda queda como desplazar o acercar según cómo empieza, hasta soltarlo (250 ms sin movimiento); el final de un
  deslizamiento horizontal ya no acerca. El zoom va según cuánto se mueve (parejo con dos dedos; con la rueda del
  mouse, lo mismo que antes). Prueba: deslizamiento horizontal que termina en vertical → se movió 1 s y el zoom no
  cambió; después la rueda acerca y aleja.
- **Ajuste 8 (PO 2026-10-30, "aquí mismo quiero poder etiquetar secciones, luego de haber hecho el tempo map"):**
  con un compás elegido, "🏷 Sección desde aquí" (Intro, Estrofa, Pre-coro, Coro, Puente, Interludio, Solo, Mambo,
  Final o cualquier nombre; Enter pone, vacío quita). Cada sección va desde su compás hasta la siguiente: franja de
  color con el nombre sobre la onda y raya de color arriba en la canción entera (mismo color para "Estrofa 1" y
  "Estrofa 2"); lista "Secciones" con el compás de cada una (clic = ir ahí, ✕ = quitar). La sección queda pegada al 1
  de su compás (lo sigue al moverlo). Se guarda en el mapa (`secciones: [{ compas, nombre }]`, también en el archivo
  público); `TempoMapa` da `m.secciones` y `m.seccionEn(c)` para el Arreglo y lo que venga.
  Prueba (COQUETA, sin guardar): Intro 0, Estrofa 1 4, Coro 12, Estrofa 2 20 → franjas y lista; al arrastrar el 1
  del compás 4 la Estrofa 1 lo siguió; `seccionEn(14)` = Coro. Deshecho, el mapa guardado quedó igual.
- **Ajuste 9 (PO 2026-10-30, "sí, que el Arreglo tome las secciones; y el metrónomo tiene que sonar siempre en esta
  app, sin interruptor"):**
  - Tempo: se quitó 🔔 Clic; el clic suena siempre que suena la grabación (se baja con su barra del mezclador).
  - Editor de Arreglos, ② Secciones: **⏱ Traer del mapa de tempo** (activo si el mapa tiene secciones) crea una
    sección por nombre (las que ya existen por nombre se conservan con sus acordes), arma el orden como suenan en la
    canción (pide confirmar si ya había orden) y el arreglo empieza en el compás de la primera. Cada sección muestra
    "en la canción: N compases" (en rojo si sus acordes no dan ese largo).
  - Prueba (COQUETA, sin guardar; secciones de prueba Intro 0 · Estrofa 4 · Coro 12 · Estrofa 20 · Coro 28 y un Coro
    ya escrito con 4 acordes): orden Intro · Estrofa · Coro · Estrofa · Coro, nuevas Intro y Estrofa, el Coro conservó
    sus acordes y quedó en rojo "en la canción: 8 o 49 compases", el arreglo empieza en el compás 0. Tempo: sonando
    desde 0:20 los clics se programan solos y ya no hay botón.
- **Ajuste 10 (PO 2026-10-30, "dejar fijos los inicios de compás: al elegir uno para poner una sección se mueve";
  "al hacer clic en los chips, ir a la sección"; "reproduciendo, si hago clic en otro lugar quiero ir allá aunque
  perdamos el cursor, y un botón que me devuelva al cursor"):**
  - **🔓 Compases editables / 🔒 Compases fijos** (se recuerda en el equipo): fijos, un clic solo elige el compás (para
    sección o cifra); no se marca, arrastra, agrega, borra, importa, empareja ni ajusta. Editables, un arrastre de
    menos de 4 px ya no mueve el compás (antes el pulso de la mano lo corría al elegirlo).
  - Chips de sección: llevan la vista y el cursor a la sección (sonando, suena desde ahí). Antes la lista se volvía
    a dibujar en medio del clic y el clic se perdía.
  - Sonando, la rueda o un clic en la canción entera llevan la vista allá y la vista deja de seguir lo que suena;
    aparece **⌖ Volver al cursor** (espacio reservado en la barra) cuando lo que suena o el cursor queda fuera de la
    vista, y al tocarlo la vista vuelve a seguir. Seguir lo que suena va ahora con el reloj del clic (no se frena).
  - Prueba (COQUETA, sin guardar): fijos, arrastrar 30 px el compás 4 → no se movió y quedó elegido; editables,
    temblor de 2 px → no se movió; chip "Estrofa" → vista y cursor en 0:10,2; sonando desde 0:20, clic al 80 % de la
    canción → vista en 3:08 y ⌖ visible; ⌖ → vista en 0:20 siguiendo lo que suena y el botón se oculta.

### EV. ⏱ El Mapa de tempo como ficha oficial de la canción (tonalidad, cifra, tempo, secciones) — HECHA (pasos 1, 2 y 3: Cajón, Metrónomo y Lector)
*Origen: PO 2026-10-30 ("el tempomapper debería ser la declaración de los estándares de las canciones: el tempomap,
las secciones, la tonalidad, cifra de compás, y eso debería poder leerse desde las otras instancias; desde aquí se
entrega lo oficial").*
- **Necesidad:** hoy cada app anota por su lado la tonalidad (cada melodía, cada tablatura), el tempo y la cifra
  (Editor de Melodías, Lector, Cajón, ritmos del Entrenador) y las secciones (mapa y Lector). Hace falta una sola
  verdad por canción que todas puedan leer.
- **Auditoría:**
  - El mapa (`tipo = 'tempo'`, `tempo/<cancion_id>.json`) guarda pulsos, compás 1, cifras y secciones. La cifra es
    solo "n pulsos" (sin el número de abajo: 6/8 y 3/4 no se distinguen). **No guarda tonalidad.** Lo leen solo el
    Arreglo de piano y el Piano (`TempoMapa.cargar`).
  - Tonalidad: en `repertorio_assets.tonalidad` por recurso; Melodía y Arreglo usan `{ tonica: 'A', modo: 'mayor' }`
    (letras en inglés, se muestra "La mayor").
  - La canción (`repertorio_canciones`) no tiene tonalidad ni tempo.
- **Plan aprobado (PO 2026-10-30), en 3 pasos (este es el 1):**
  1. **Ficha oficial en el Mapa de tempo:** tonalidad (tónica + mayor/menor), cifra completa (2/4, 3/4, 4/4, 6/8…)
     con sus cambios, tempo de referencia (calculado de lo marcado), compás 1 y secciones. La pieza `TempoMapa`
     entrega esos datos a cualquier app (`m.tonalidad`, `m.cifraTexto(c)`, `m.bpm`) y la ficha de la canción en la
     Biblioteca los muestra. Los mapas antiguos siguen sirviendo (sin número de abajo = /4).
  2. (Después) Editor de Melodías y Arreglo parten con lo oficial; si quedan distintos se marca "distinto de la canción".
  3. (Después, uno por uno) Lector, Cajón y Metrónomo leen secciones y tempo de la canción.
  - Sin cambios en Supabase (todo va en el mismo recurso y su archivo público).
  - Lugares (regla 11): app Tempo, `comun/tempo-mapa.js` (la leen Arreglo y Piano: no deben cambiar), Biblioteca (ficha).
- **Hecho (2026-10-30, paso 1):**
  - `comun/tempo-mapa.js`: cifras con `d` (número de abajo; sin él = 4), `tonalidad: { tonica, modo }`,
    `m.cifraTexto(c)`, `m.bpm` (mediana de lo marcado), `TempoMapa.nombreTonalidad(t)` ("Fa♯ menor") y
    `TempoMapa.TONICAS`; el archivo guardado lleva también `tonalidad` y `bpm`. `cifraEn` sigue siendo los pulsos del
    compás (Arreglo y Piano no cambian; en 6/8 se reparten 6 corcheas).
  - App Tempo: **Tonalidad** en la barra de arriba (tónica, — = sin declarar; mayor/menor con la misma tónica:
    La mayor → La menor); la cifra desde el compás elegido es un menú (2/4 3/4 4/4 5/4 6/4 7/4 2/2 3/8 6/8 7/8 9/8
    12/8) y los chips muestran "4/4"; la línea de abajo dice "tempo de referencia ♩ N".
  - Biblioteca: el ⏱ Mapa de tempo de la ficha muestra lo oficial ("sin tonalidad · 4/4 · ♩ 79 · 77 compases ·
    8 secciones").
  - Prueba (navegador, COQUETA, sin guardar): el mapa guardado abre como "Guardado" (4/4, ♩ 79); La → La menor →
    Mi♭ mayor; 6/8 desde el compás 5 (chip "Compás 5: 6/8", 6 pulsos por compás) → "Sin guardar"; deshecho y
    borrador borrado. Ficha: texto real y uno simulado ("Fa♯ menor · 4/4 (cambia) …"). `TempoMapa.cargar` de COQUETA
    da los mismos segundos que antes.
  - Falta: que el PO declare la tonalidad de COQUETA; pasos 2 y 3.
- **Paso 2 (aprobado PO 2026-10-30, "ok, paso dos"): Editor de Melodías y Arreglo parten con lo oficial.**
  - Auditoría: la Melodía nueva parte en 90 · 4/4 · Do mayor (solo admite 2/4, 3/4, 4/4); el Arreglo nuevo copia
    tempo, compás y tonalidad de la primera Melodía de la canción, y su "tono original de la grabación" parte en esa
    tonalidad. Ninguno lee la tonalidad ni la cifra del mapa.
  - Plan: (1) nuevo recurso → tonalidad, cifra (si es x/4 de 2 a 4) y tempo de referencia oficiales; en el Arreglo,
    el tono original de la grabación = la tonalidad oficial (la grabación ES la canción). Sin ficha oficial, como hoy.
    (2) Si la tonalidad o el compás quedan distintos de la canción, al lado se ve "≠ canción: La mayor", que al
    tocarlo adopta lo oficial; no impide nada (un arreglo puede ir en otro tono). El tempo no se marca (se practica
    más lento a propósito).
  - Lugares: Editor de Melodías (pasos ① y ②), Editor de Arreglos (① Base y ⑤ Grabación). El Piano no cambia.
  - **Hecho (2026-10-30):** `TempoMapa.mismaTonalidad(a, b)` (Re♭ = Do♯) y `m.compasSimple()`. Editor de Melodías:
    nueva → tonalidad, compás y ♩ oficiales; avisos "≠ canción" junto a Compás (paso ①) y Modo (paso ②), que al
    tocarlos adoptan lo oficial (con una cifra que no escribe, p. ej. 6/8, el aviso se ve pero no se toca); se pone al
    día al guardar el mapa (canal `profe-tempo`). Arreglo: nuevo → lo oficial por sobre lo de la Melodía, y el tono
    original de la grabación = la tónica oficial; avisos junto a Tonalidad, Compás y Tono original.
  - Prueba (navegador, COQUETA = Mi mayor declarada por el PO, sin guardar): Melodía nueva → Mi mayor · 4/4 · ♩ 79;
    oficial simulado Fa♯ menor 3/4 → avisos, al tocarlos la melodía queda en Fa♯ menor 3/4; 6/8 → aviso sin acción.
    Arreglo guardado (La mayor, grabación en Mi) → "≠ canción: Mi mayor" solo en Tonalidad. Arreglo nuevo → Mi mayor,
    4/4, ♩ 79, tono original Mi; tono original a La → aviso, tocarlo vuelve a Mi. Borradores de prueba borrados.
  - Visto en la prueba (preexistente, no de EV): el arreglo de COQUETA abre "Sin guardar" porque se guardó antes del
    Mapa de tempo (le falta `audio.desde`); al guardarlo una vez queda al día.
  - Falta: paso 3 (Lector, Cajón y Metrónomo leen secciones y tempo).
- **Paso 3a — 🪘 Cajón (aprobado PO 2026-10-30, "Sí, Cajón"; orden propuesto: Cajón → Metrónomo → Lector, este
  último después de decidir qué pasa con el Loop en pausa sin commitear en `tabs/index.html`).**
  - Auditoría: un ritmo nuevo de una canción parte en 4/4 a 100 (`prog`); cifras 2/4 3/4 4/4 5/4 6/8 7/8 12/8; el
    tempo del Cajón va en negras (`ritmo = bpm / 120`). La versión estudiante no carga la base de datos.
  - Plan: ritmo nuevo de una canción con ficha oficial → cifra (si el Cajón la tiene) y tempo oficiales (pasado a
    negras: en 6/8, ♪ 180 = ♩ 90); aviso "≠ canción: 6/8" junto a Compás, que al tocarlo cambia la cifra; el tempo
    no se marca. Estilos (Festejo, Landó…) no tienen mapa: como hoy. Versión estudiante sin cambios.
  - **Hecho (2026-10-30):** el Cajón (no la versión estudiante) carga `comun/tempo-mapa.js`; `nuevoRitmo` lee la
    ficha oficial de la canción y parte con su cifra (si está en la lista) y su tempo en negras; botón "≠ canción"
    junto a Compás (espacio reservado; deshabilitado si la cifra no existe en el Cajón o el ritmo está solo para
    mirar); se pone al día al guardar el mapa (`profe-tempo`). Abrir un ritmo guardado también muestra el aviso.
  - Prueba (navegador, sin guardar): ritmo nuevo de COQUETA → 4/4 · 79 BPM, sin aviso y sin "cambios"; oficial
    simulado 6/8 → "≠ canción: 6/8" visible, al tocarlo la cuadrícula pasa a 6/8; 9/8 → aviso sin acción;
    versión estudiante (`?modo=alumno`) sin base de datos ni TempoMapa y sin errores.
  - Siguen: 3b Metrónomo (elegir una canción) y 3c Lector (antes, decidir el Loop en pausa).
- **Paso 3b — ⏱ Metrónomo (aprobado PO 2026-10-30, "Sí, Metrónomo").**
  - Auditoría: `RITMOS/index.html` no conoce canciones ni usa la base de datos; ajustes en el equipo (cifra 2/4 3/4
    4/4 5/4 6/8; Fijo o Va subiendo desde/hasta). En 6/8 el pulso es la negra con punto.
  - Plan: botón **🎵 Canción** en la fila Tempo: elige entre las canciones que tienen Mapa de tempo (buscador); el
    metrónomo toma su cifra (si la tiene) y su tempo (en 6/8, ♪ → negra con punto): en Fijo, ese tempo; en Va
    subiendo, ese tempo pasa a ser el "hasta" (meta de práctica) y el "desde" baja si quedaba más alto. Se ve el
    nombre de la canción (✕ la quita) y "≠ canción" si después cambia el compás. También `?cancion=<id>`. Ritmos pasa
    a cargar Supabase solo para la lista de canciones (el resto sigue en el equipo).
  - **Hecho (2026-10-30):** Ritmos carga Supabase y `comun/tempo-mapa.js`. **🎵 Canción** (ancho fijo, ✕ para quitarla)
    abre un buscador con las canciones que tienen Mapa de tempo; al elegir una toma su cifra (si el metrónomo la
    tiene) y su tempo (6/8: ♪ ÷ 3 = negra con punto): Fijo = ese tempo; Va subiendo = la meta ("hasta") y el
    "desde" queda 20 abajo si no era menor (también al cambiar de modo con la canción puesta). "≠ canción" junto a
    Compás (espacio reservado). Se recuerda en el equipo; `?cancion=<id>`; se pone al día al guardar el mapa.
    De paso: "compáses" → "compases" en el texto de estado.
  - Prueba (navegador): partiendo de Fijo 3/4 a 100 → COQUETA (única con mapa; buscar "coq") → 4/4, 79; Va subiendo
    → de 59 a 79; 2/4 → "≠ canción: 4/4" visible, al tocarlo vuelve a 4/4; recargar → la recuerda; ✕ → "🎵 Canción".
  - Sigue: 3c Lector (antes, decidir qué pasa con el Loop en pausa sin commitear en `tabs/index.html`).
- **Loop IN/OUT en pausa — guardado (PO 2026-10-30, "Guardarlo como está"), antes del paso 3c (Lector):** los
  cambios sin commitear del Loop (IN/OUT en el extremo de nota visualmente más cercano, `nearestNoteEdgeTime`, en
  `tabs/index.html`) y el laboratorio `LOOP-LAB/loop-lab.html` se guardaron tal cual en el commit **1c318e7**; enseguida
  se revirtió solo `tabs/index.html` (commit siguiente), así el Lector en línea sigue como estaba y el Loop queda en
  pausa, recuperable desde 1c318e7. `LOOP-LAB/` (congelado) queda en el repositorio, sin enlaces.
- **Paso 3c — 🎼 Lector sincronizado con el Mapa de la canción (aprobado PO 2026-10-30, "Sí, apruebo").**
  - Auditoría: cada tablatura guarda su propia sincronización en `repertorio_assets.tab_sync`: `grid` (bpm + offset)
    o `tempomap` (mapa de Reaper `[{ qn, bpm }]` + `start_qn` = QN donde suena `notes[0]`); el motor convierte
    segundo ↔ QN con un mapa por tramos `[{ qn, bpm, startMs }]` (`tabSyncBuilt`). Las secciones salen de las marcas
    de ensayo de la partitura y las asignaciones a estudiantes van por su nombre (`alumno_tab_secciones`).
  - Plan: tercer modo **⏱ Mapa de la canción** (`tab_sync = { mode: 'cancion', desde: N }`, "la partitura empieza en
    el compás N de la canción"): se arma el mismo mapa por tramos desde el Mapa de tempo de la canción (un tramo por
    pulso; QN 0 = compás 1 de la canción) y `start_qn` = QN donde suena la primera nota (si el primer compás de la
    partitura es una anacrusa, el compás N es el primero completo). El motor no cambia. Las tablaturas con Reaper o
    grilla siguen igual; las secciones de la partitura no se tocan. Sirve también para el link de estudiantes
    (lee el archivo público del mapa).
  - **Hecho (2026-10-30):** `tabs/index.html` carga `comun/tempo-mapa.js`; en 🎵 Sincronización, tercera pestaña
    **⏱ Mapa de la canción** ("La partitura empieza en el compás N de la canción" + resumen del mapa: compases, cifra,
    ♩ y secciones; si la canción no tiene mapa, lo dice y no deja guardar). Si la tab no tiene sincronización, la
    ventana abre en esa pestaña cuando la canción tiene mapa. `tieneSyncReal` acepta `cancion` cuando el mapa cargó;
    estado "✓ ⏱ Canción desde el compás N". `construirSyncCancion` (un tramo por pulso) y `ajustarSyncCancion`
    (start_qn; anacrusa → el primer compás completo; se recalcula al volver a leer la partitura). Guardar conserva las
    secciones de `tab_sync`. Abrir la ventana sin sincronización real ya no precarga el panel de Reaper con datos vacíos.
  - Prueba (navegador, Hakuna Matata con mapa de Reaper, sin guardar): con un mapa de la canción armado desde el mismo
    Reaper (como 📥 Importar del Mapa de tempo), audio → partitura en 0/10/30/60/90 s y partitura → audio en 5/20/40 s
    dan **exactamente** lo mismo que el modo Reaper; "desde el compás 3" → start_qn 8 y estado "✓ ⏱ Canción desde el
    compás 3"; ventana con la pestaña nueva y el aviso "aún no tiene Mapa de tempo"; vuelta al modo Reaper intacta.
  - Falta: probarlo con una tablatura real de una canción con mapa (hoy solo COQUETA tiene mapa y no tiene tablaturas).
- **Ajuste (PO 2026-10-30, "renombrar esa sección, algo tipo Info General" → elige **Ficha de la canción**, "dale un
  aspecto mínimo"):** en todo lo visible "Mapa de tempo" pasa a **📋 Ficha de la canción** (o "su Ficha" en los avisos
  "≠ canción"): Biblioteca, app `TEMPO/` (título, pestaña del Workspace "<canción> · Ficha", 📋), Arreglo (📋 Traer de
  la Ficha, Hacer/Editar la Ficha), Melodía, Cajón, Metrónomo y Lector (pestaña 📋 Ficha de la canción, estado
  "✓ 📋 Ficha, desde el compás N"); `nombre-asset.js`: "Ficha de la canción". No cambian el tipo `tempo`, el archivo
  `tempo/<id>.json` ni `TempoMapa`. En la ficha de la Biblioteca la Ficha ya no es un recurso de la lista: es **una
  línea discreta** arriba del grupo 🎵 Canción ("📋 Ficha  Mi mayor · 4/4 · ♩ 79 · 77 compases · 8 secciones"; clic
  = editarla, 🗑 solo al pasar el mouse; no cuenta en el número del grupo); sin Ficha y con audio, "＋ Ficha de la
  canción" en el mismo lugar. Prueba (navegador, COQUETA): la línea se ve, mide 33 px (un recurso 46), 🗑 solo con el
  mouse encima; el grupo cuenta 3 (Letra, Melodía, Karaoke).
- **Ajuste 2 (PO 2026-10-30, aprobado "Sí, apruebo"): Ficha mínima + extractos desde "+ Audio".** "La ficha debe
  tener una primera interfaz mínima, donde poner la tonalidad, la cifra de compás, y ya al querer agregar tempomap
  entramos a la parte de tempomap; no necesito saber cuántos compases tiene ni cuántas secciones"; "no necesito
  saber que no hay extractos, ni un botón especial para agregar extractos: hay un audio Melodía, un Karaoke y el
  resto pueden ser extractos o versiones".
  - Plan: la línea 📋 Ficha de la Biblioteca se edita ahí mismo (tónica · modo · cifra, se guardan solas; ⏱ Tempo ♩ N
    abre la app de marcar el pulso; 🗑 al pasar el mouse); una Ficha puede existir sin tempo marcado (solo tonalidad y
    cifra) y las apps que leen lo oficial (Melodía, Arreglo, Cajón, Metrónomo) la leen igual
    (`TempoMapa.cargarFicha`); lo que sigue la grabación (Arreglo/Piano/Lector) sigue pidiendo pulsos. Extractos y
    versiones: sin texto de "no hay" ni botón propio; "+ Audio" ofrece Melodía · Karaoke · Extracto · Versión (los dos
    últimos piden curso y parte y van a 📁 Archivos del curso como hoy); soltar un archivo sobre 🎵 Canción sigue.
  - **Hecho (2026-10-30):** `TempoMapa.cargarFicha` (la Ficha aunque no tenga pulsos); la usan Melodía, Cajón,
    Metrónomo y el Arreglo (`fichaCancion` para tonalidad/compás/tempo inicial; el calce con la grabación sigue con
    `mapaTempo`); el Lector avisa "la Ficha aún no tiene el tempo marcado". Biblioteca: `lineaFicha` = 📋 Ficha ·
    tónica · modo · cifra · ⏱ Tempo ♩ N (deshabilitado sin audio) · 🗑 al pasar el mouse; solo en canciones (no en
    materiales ni estilos); `cambiarFicha` guarda solo (crea el recurso `tempo` si no existe, sube `tempo/<id>.json`,
    avisa por `profe-tempo`). La app del tempo toma la tonalidad y la cifra que llegan de la Biblioteca sin pisar sus
    pulsos (`ficha-datos`). Se quitó el resumen largo (`fichaOficial`). Extractos y versiones: sin el texto "Sin
    extractos…" ni el botón "+ Agregar extracto o versión"; "+ Audio" → Melodía · Karaoke · ✂️ Extracto · 🎙 Versión
    (propone el que falta; con los dos audios, Extracto), los dos últimos cierran la ventana y abren el formulario de
    la canción con ese tipo y el archivo elegido (o archivo/enlace si no se eligió). Soltar un archivo sigue igual.
  - Prueba (navegador, COQUETA): la línea muestra Mi · mayor · 4/4 · ⏱ Tempo ♩ 79 (35 px); con el guardado
    **simulado** (no se permite escribir en la base real desde la prueba): modo → Mi menor, cifra → 6/8 (pulsos
    intactos, archivo público tempo/<id>.json con el nombre), sin tónica → se quita la tonalidad y "modo" queda
    deshabilitado. "+ Audio" → Versión abre el formulario en Versión con archivo y enlace. Arreglo y Melodía nuevos de
    COQUETA parten en Mi mayor · 4/4 · 79. Sin extractos, no se ve nada. **Falta:** que el PO pruebe el guardado real
    en la Biblioteca.

### EW. 🧩 Estructura de la canción sin mapa de tempo (secciones por segundo) — HECHA
*Origen: PO 2026-10-31 ("a veces voy a querer estructurar las partes de una canción y no tener necesariamente un
tempomap; en la misma interfaz necesito una opción para marcar tempomap o estructura; si marco estructura no estoy
marcando compases, estoy marcando comienzos de secciones").*
- **Necesidad:** poner Intro, Estrofa, Coro… a una canción rápido, escuchándola, sin tener que marcar antes el 1 de
  cada compás. Lo que va por tiempo (saltar a una parte, loops por sección, Cantar) no necesita compases.
- **Auditoría:**
  - Hoy la sección se guarda "desde el compás N" (`secciones: [{ compas, nombre }]` en el recurso `tempo` y en
    `tempo/<cancion_id>.json`); sin pulsos no se puede poner ninguna ("🏷 Sección desde aquí" pide un compás elegido).
  - Adentro, la app `TEMPO/` ya guarda cada sección por su **segundo** (`S.secciones: [{ t, nombre }]`) y la pasa a
    compás solo al guardar: el cambio es chico.
  - Quién las lee hoy: solo el **Arreglo de piano** (📋 Traer de la Ficha, por compás) con `TempoMapa.secciones` /
    `seccionEn(c)`. El Piano y el Lector no las leen (el Lector tiene las suyas, de la partitura).
  - Una Ficha ya puede existir sin pulsos (EV, `cargarFicha`).
- **Plan aprobado (PO 2026-10-31, "Sí, apruebo"):**
  1. **Selector arriba en la app de la Ficha: ⏱ Tempo / 🧩 Estructura** (se recuerda en el equipo; si la canción no
     tiene pulsos, abre en Estructura).
     - **Tempo:** como hoy.
     - **Estructura:** sin metrónomo ni compases a la vista (la onda limpia). Suena la canción; **Espacio** pone el
       comienzo de una sección donde va sonando (nombre "Sección N" provisional, se cambia en la lista o con
       Intro/Estrofa/Coro…); **K** toca / detiene, J / L y la velocidad como en Tempo. Sobre la onda: arrastrar el
       comienzo para corregirlo, doble clic = nueva, Supr = quitar; chips con el nombre (clic = ir ahí).
       Mismos colores que hoy.
  2. **Cómo se guarda:** cada sección lleva siempre su **segundo** (`seg`) y, si hay pulsos, también su `compas`.
     - Sin pulsos: manda el segundo.
     - Con pulsos: manda el compás (como hoy) y el segundo se calcula.
     - Al marcar el tempo **después**, cada sección se pega sola al 1 del compás más cercano (se ve en la lista; se
       puede mover). Las fichas antiguas (solo `compas`) siguen igual.
  3. **`TempoMapa`:** cada sección trae `seg` además de `compas` (este puede faltar sin pulsos) y suma
     `seccionEnSeg(s)`. `seccionEn(c)` no cambia.
  4. **Arreglo:** "📋 Traer de la Ficha" solo con secciones con compás; si la Ficha tiene estructura pero no tempo,
     dice "falta marcar el tempo de la Ficha".
  - Sin cambios en Supabase (mismo recurso `tempo` y su archivo).
  - Lugares (regla 11): app `TEMPO/` (las dos vistas), `comun/tempo-mapa.js` (lo leen Arreglo, Piano, Melodía,
    Cajón, Metrónomo y Lector: solo el Arreglo usa secciones), Editor de Arreglos (② Secciones), Biblioteca (la línea
    📋 Ficha: el botón ⏱ Tempo abre la app; sin audio sigue deshabilitado).
  - Después (cada uno aparte, con su ficha): Entrenador (saltar a una sección, loop por sección) y Cantar.
  - Prueba: COQUETA (tiene pulsos) y una canción con audio y sin pulsos: marcar 4 secciones sonando, moverlas,
    guardar, volver a abrir; marcar después unos compases y ver que se pegan; Arreglo con y sin tempo.
- **Hecho (2026-10-31, commit d945793):**
  - `comun/tempo-mapa.js`: cada sección `{ compas, seg, nombre }` (`compas` null sin tempo en ese punto; con pulsos el
    `seg` se calcula del compás); `m.seccionEnSeg(s)`; `seccionEn(c)` solo mira las que tienen compás. Fichas antiguas
    (solo `compas`) se leen igual y al guardarse llevan también `seg`.
  - App de la Ficha (`TEMPO/`): selector ⏱ Tempo / 🧩 Estructura en la barra (abre en Estructura si no hay compases; si
    no, el último usado en el equipo). Estructura: sin ⏺ Marcar ni barra del clic (espacio reservado), sin la fila de
    compases ni Cifras/Emparejar/Ajustar/Importar/Borrar todos, sin clic de metrónomo, onda limpia con una línea por
    comienzo de parte (la elegida en celeste); Espacio = nueva parte donde suena (detenida, toca), "Sección N" de nombre
    provisional; fila con la sección elegida, su nombre (Enter; vacío = quitar) y 🗑 Quitar sección; arrastrar, doble
    clic, Supr, ← →; chips con el segundo (o el compás si cae en lo marcado). La posición de arriba dice en qué parte va.
    En las dos vistas, una sección dentro de lo marcado (± medio compás) se pega al 1 del compás más cercano; fuera, va
    por su segundo. Se puede guardar sin compases (solo estructura, tonalidad o cifra); un solo compás no.
  - Editor de Arreglos: "📋 Traer de la Ficha" usa solo las secciones con compás; si la Ficha tiene secciones pero no
    tempo, dice "La Ficha tiene secciones, pero falta marcar su tempo" (espacio reservado).
  - Prueba (navegador, sin escribir en la base): OLIMPO (sin Ficha) abre en Estructura; Espacio detenida toca, 3
    Espacios sonando + doble clic → 4 partes (11,2 · 12,4 · 13,7 · 40 s), renombrar a Intro; datos `{ seg, nombre }`;
    recargar → se recupera el borrador; a Tempo con 11 compases (10–30 s) → las de dentro se pegan (12 s = compás 2,
    14 s = compás 3) y la de 40 s sigue por segundo; ida y vuelta guardar/leer igual; `seccionEnSeg(41)` y
    `seccionEn(3)` correctos. COQUETA abre "Guardado" (sin cambios), en Estructura muestra sus 8 secciones. Arreglo de
    COQUETA: 8 secciones (Estrofa 12 compases, Coro 8…); con una Ficha simulada sin tempo, aviso visible y botón apagado.
    Visto en la prueba: dos partes a menos de un compás una de otra, al marcar el tempo, caen en el mismo compás y queda
    solo la segunda (en una canción real las partes están a varios compases).
  - **Falta:** que el PO marque la estructura de una canción real y la guarde.
- **Ajuste (PO 2026-10-31, "que la tecla para agregar marcadores sea Enter: le doy a Espacio para detener y se agregan
  marcadores erróneos; y que Retroceso vaya borrando desde el último"):** en las dos vistas **Espacio (o K) solo toca /
  detiene**. Tempo, marcando: **Enter** = el 1 de un compás, Retroceso quita el último, Espacio o Esc terminan (antes
  Espacio marcaba y Enter terminaba). Estructura: sonando, **Enter** pone una parte donde va; **Retroceso** quita la
  última que pasó (detenida, la última antes del cursor); Supr quita la elegida. Ayudas y avisos al día.
  Prueba (navegador, OLIMPO, sin guardar): Estructura: Espacio toca, 3 Enter → 3 partes, Retroceso → 2, Espacio
  detiene sin agregar; Tempo: 4 Enter marcando → Retroceso → 3, Espacio termina y detiene → 3 compases.

### EX. 🔗 Secciones de la Ficha ligadas a las estrofas de la letra — HECHA
*Origen: PO 2026-10-31 ("quiero que se puedan ligar algunas secciones (no todas) a letras de la canción; debería poderse
por proximidad de tiempo").*
- **Necesidad:** saber qué estrofa de la letra es el Coro, la Estrofa 2… sin escribirlo dos veces, para verlo al
  ensayar y, después, para repetir una sección desde la letra.
- **Auditoría:**
  - Letra: recurso `letra` (`contenido` = texto, una línea vacía entre estrofas; `synced` = LRC con el segundo de
    cada verso, en la misma grabación que Melodía/Karaoke, ET). El Entrenador une texto y tiempos con una cola por
    texto (`entrenadorLines`, `sinTiempo` si un verso no tiene tiempo) y arma las estrofas (`entParseStanzas`).
  - Secciones de la Ficha: `{ compas?, seg, nombre }` (EW); el segundo es de la misma grabación.
  - El Entrenador dibuja cada estrofa con `entStanzaHTML` (Scroll y Diapositiva; Sync y Edición tienen su propio
    dibujo); el tamaño de letra se pone verso a verso (`entAjustarFontSize`, Diapositiva). Ya carga `tempo-mapa.js`.
- **Plan aprobado (PO 2026-10-31, "apruebo"):**
  1. **Por cercanía:** una sección se liga a la estrofa cuyo primer verso con tiempo cae desde 1 s antes de su
     comienzo hasta 8 s después (sin pasar del comienzo de la siguiente sección); la más cercana. Así Coro y Estrofas
     se ligan solas e Intro/Mambo no.
  2. **Se corrige en la Ficha (vista 🧩 Estructura):** sobre la onda, una marca por estrofa con su primer verso (del
     color de su sección si está ligada, gris si no); la sección elegida tiene un menú "Letra" (— sin letra · las
     estrofas cercanas · la automática marcada); los chips de sección llevan 🔗 si están ligadas.
  3. **Se guarda poco:** en la sección, `letra: false` (desligada a mano) o `letraSeg: s` (ligada a mano a la estrofa
     que empieza en ese segundo); sin nada = automática. La estrofa se busca siempre por tiempo: corregir la letra o su
     sincronía no rompe la unión. Pieza: `TempoMapa.estrofasDeLetra(contenido, synced)` y `m.letraDeSecciones(inicios)`.
  4. **Entrenador:** sobre la estrofa ligada, una etiqueta chica con el nombre de la sección (Scroll y Diapositiva, con
     su tamaño proporcional a la letra). Sin letra sincronizada o sin Ficha, nada cambia.
  - Sin cambios en Supabase.
  - Lugares (regla 11): app `TEMPO/` (Estructura), `comun/tempo-mapa.js`, Entrenador en todos sus lugares (Biblioteca,
    sesión del curso, Plan/mínimo, celular `?movil=1`, copia en la Pizarra `?espejo=1`: mismo archivo y mismo
    `entStanzaHTML`).
  - Después (cada uno con su ficha): loop de una sección desde la letra, Cantar con los nombres, letra por sección en el
    Arreglo.
- **Hecho (2026-10-31, commit 5b575d2):**
  - `comun/tempo-mapa.js`: `TempoMapa.estrofasDeLetra(contenido, synced)` (mismo armado que el Entrenador) y
    `m.letraDeSecciones(inicios)` → `{ estrofa, auto }` por sección; primero las ligadas a mano (mandan), después las
    automáticas con las estrofas que quedan (una estrofa, una sección). Las secciones guardan `letra: false` o
    `letraSeg`. Versión de la pieza `ex1` en Biblioteca, Arreglo, Melodía, Cajón, Ritmos y Lector.
  - App de la Ficha (Estructura): abajo de la onda, una marca por estrofa con su primer verso (color de su sección si
    está ligada, gris si no); chips con 🔗 (el primer verso en el `title`); en la fila de la sección elegida, menú
    **🔗 Letra** (— sin letra · estrofas desde 3 s antes hasta la sección siguiente · "(por cercanía)" en la
    automática). Elegir la automática no guarda nada; otra = `letraSeg`; "sin letra" = `letra: false`. Lee la primera
    letra de la canción (la del Entrenador) si está sincronizada.
  - Entrenador: `entCalcularSecciones` (al dibujar Scroll y Diapositiva) y etiqueta `.ent-sec-tag` sobre la estrofa,
    sin ocupar lugar, ~38 % del tamaño de la letra (también en el modo Diapositiva que reparte versos sueltos).
  - Prueba (navegador, COQUETA, sin escribir en la base): la Ficha abre "Guardado"; se ligan solas Estrofa → "Pensando
    y viendo…" (9,8 s), Coro → "Coqueta, si me quieres…" (47 s), "Dame" (71 s), y lo mismo en la segunda vuelta; los
    dos Mambo quedan sin letra. Coro → "sin letra" guarda `letra: false`; Mambo → la estrofa "Mambo" (1:44) guarda
    `letraSeg: 104.24`; deshecho. Entrenador (Biblioteca y celular `?movil=1`): etiquetas ESTROFA · CORO · "DAME" ×2
    visibles en Scroll y en Diapositiva. La copia en la Pizarra y el Entrenador mínimo usan el mismo dibujo (no
    probados aparte).
  - **Falta:** que el PO lo vea en la Ficha y en el Entrenador con una canción real.
- **Ajuste (PO 2026-10-31, "hay versos que no alcanzan a quedar ligados; que se muestren los cercanos, 20 s antes y 20 s
  después, y los ocupados inhabilitados"; "eso en itálica"):** el menú 🔗 Letra ofrece las estrofas que empiezan hasta
  20 s antes o después del comienzo de la sección (antes: desde 3 s antes hasta la sección siguiente); las ligadas a otra
  sección se ven inhabilitadas con su nombre ("(Mambo)"). El primer verso de cada estrofa bajo la onda va en itálica.
  Prueba (COQUETA, sin guardar): Mambo ofrece 1:23 y 1:44; ligado Mambo a 1:23, "Dame" muestra 1:11 (por cercanía) y
  1:23 inhabilitada "(Mambo)"; deshecho.
- **Ajuste 2 (PO 2026-10-31, "que muestre versos"):** la unión es ahora con un **verso** (no con la estrofa entera):
  - `TempoMapa.versosDeLetra` (reemplaza a `estrofasDeLetra`) → `{ seg, texto, estrofa, primero }` por verso;
    `m.letraDeSecciones(versos)` → `{ verso, auto }`. Lo automático sigue buscando un comienzo de estrofa (−1 s a
    +8 s); a mano (`letraSeg`) se puede elegir cualquier verso. Pieza `ex2`.
  - Ficha: el menú 🔗 Letra lista los versos de ±20 s (ocupados inhabilitados con su sección); bajo la onda, una marca
    por comienzo de estrofa y por verso ligado.
  - Entrenador: la etiqueta va sobre el verso ligado; en medio de una estrofa abre su propio espacio (`.medio`).
  - Prueba (COQUETA, ligado solo en memoria): Mambo ofrece 8 versos (1:18 a 1:44); ligado a "Nomás contigo" (1:21, en
    medio de la estrofa) → la Ficha guarda `letraSeg: 81.98` y el Entrenador muestra MAMBO sobre ese verso, con
    espacio propio; las automáticas no cambian. Nada guardado en la base.

### EY. ✏️ Editor rápido de nombres de las secciones (Ficha) — HECHA
*Origen: PO 2026-10-31 ("un editor rápido de nombres de las estructuras, sencillo, mínimo: un listado con las
estructuras, al lado la letra si tiene ligada (siempre en itálica); moverme por los nombres con Enter o flechas; si ya
hay una "Estrofa" se empiezan a enumerar 1, 2, 3…; un botón "Editar nombres"; escuchar las secciones mientras navego").*
- **Necesidad:** después de marcar la estructura con Enter quedan "Sección 1…20"; nombrarlas una por una con el menú
  es lento.
- **Auditoría:** las secciones viven en `S.secciones` de `TEMPO/` (`{ t, nombre, letra?/letraSeg? }`); el verso ligado
  sale de `uniones()` (EX); renombrar ya existe para la elegida (`renombrarSeccion`). Sin cambios en la pieza ni en
  Supabase; las otras apps leen el nombre como siempre.
- **Plan (decisiones de detalle de Claude, a validar por el PO):**
  1. Botón **✏️ Editar nombres** junto a "Secciones:" (las dos vistas). Abre un panel: una fila por sección con su
     tiempo, el nombre editable y, al lado, el verso ligado en itálica (vacío si no tiene).
  2. **Enter** o **↓** = siguiente, **↑** = anterior; **← / →** pasan a la anterior / siguiente cuando el cursor está en
     el borde del texto (si no, mueven el cursor dentro del nombre). Al llegar a una fila, el nombre queda
     seleccionado (se escribe encima) y **la canción suena desde el comienzo de esa sección**; ⏸ / ▶ en el panel; la
     fila que va sonando se marca. **Esc** o **Listo** cierran (y detienen).
  3. **Numeración sola:** si un nombre se repite (sin contar el número del final), todas las secciones con ese nombre
     se numeran en orden: Estrofa 1, Estrofa 2…; si queda una sola, pierde el número. Se aplica al nombre que se
     escribe y al que tenía antes (así las "Sección N" que quedan se renumeran). Un nombre vacío no se acepta (vuelve
     al anterior). Cada cambio se deshace con ↶.
  - Lugares: solo la app de la Ficha (`TEMPO/`).
- **Hecho (2026-10-31):** botón ✏️ Editar nombres junto a "Secciones:"; panel con tiempo · nombre · verso ligado en
  itálica; Enter/↓, ↑, ←/→ en el borde; al llegar a una fila suena desde su comienzo (con 120 ms de espera: al pasar
  rápido por varias suena solo la última); la fila que suena con raya roja; ⏸/▶ y Listo/Esc (detiene); clic en el
  tiempo = escucharla. Numeración sola al escribir; la provisional "Sección" conserva su número aunque quede una.
  Prueba (OLIMPO, sin guardar): 6 secciones; Intro, Estrofa, Coro, Estrofa con Enter → Intro · Estrofa 1 · Coro ·
  Estrofa 2 · Sección 1 · Sección 2, foco en la 5ª y sonando desde 0:55; Estrofa 2 → Puente deja "Estrofa" sola; ← en
  el borde vuelve a la anterior; versos ligados visibles en itálica. Deshecho.

### EZ. 🧩 Estructura en el Entrenador: menú, mostrar/ocultar y secciones sin letra — HECHA
*Origen: PO 2026-10-31 ("en el entrenador, para las canciones que cuentan con ello, debería haber un menú de
estructura y la posibilidad de mostrar/ocultar la estructura en la letra; además, que se vean aquellas secciones que
no tienen letra: intro, mambo, coda…").*
- **Auditoría:** las etiquetas de sección (EX) salen de `entCalcularSecciones` (`entSecDeEstrofa`, solo secciones con
  verso). Las secciones sin verso no se dibujan. Saltar en el audio: `entAudio().currentTime` + `entPitchSyncPos()`
  (como `entSiguienteEstrofa`). La copia de la Pizarra comparte `localStorage` con el Entrenador del profe.
- **Plan (decisiones de detalle de Claude, a validar por el PO):**
  1. Botón **🧩 Estructura** en la barra de la letra (junto a Letra), solo visible si la canción tiene secciones en su
     Ficha (espacio reservado, no baila). Abre un menú: casilla **Mostrar en la letra** (se recuerda en el equipo;
     parte encendida) y la lista de secciones (nombre · tiempo · verso ligado en itálica); clic = ir a esa sección
     (el audio salta a su comienzo; si suena, sigue sonando).
  2. **Secciones sin letra** en la letra: una etiqueta con su propio espacio ("♪ MAMBO") justo antes del primer verso
     que se canta después de su comienzo; las que van después del último verso (Coda, Final) quedan al final.
  3. Apagado "Mostrar en la letra" no se ve ninguna etiqueta; el menú sigue sirviendo para saltar.
  - Sin cambios en Supabase ni en la Ficha. Lugares: Entrenador en todos sus lugares (Biblioteca, sesión del curso,
    Plan/mínimo, celular, copia en la Pizarra: la casilla se comparte por ser el mismo equipo).
- **Hecho (2026-10-31):** `REPERTORIO/index.html`: botón 🧩 Estructura entre Letra y Sync (oculto con espacio reservado
  si la canción no tiene secciones en su Ficha o el recurso no es letra); menú (se mueve a `body` para quedar bajo el
  botón y sobre el Entrenador) con "Mostrar en la letra" (`localStorage` `ent_estructura_ver`; la copia de la Pizarra se
  redibuja con el evento `storage`) y la lista nombre · tiempo · verso en itálica; clic = el audio salta al comienzo de
  la sección y se activa el primer verso que se canta desde ahí; Esc o clic afuera cierran. `entCalcularSecciones`
  ahora da varias etiquetas por verso (`[{ nombre, sola }]`): las secciones sin verso ligado van como "♪ NOMBRE" con
  espacio propio antes del primer verso que se canta después de su comienzo; las de después del último verso
  (`entSecFinal`) al final de la última estrofa (Scroll y Diapositiva). Sin letra sincronizada, el menú sirve igual
  para saltar y la letra no lleva etiquetas.
  Prueba (navegador, COQUETA): botón visible; menú con 8 secciones bajo el botón; clic en Mambo → audio en 1:35,
  verso activo "Mambo", la letra muestra "♪ MAMBO" sobre él con su espacio; el segundo Mambo (3:36) queda al final;
  apagado = 0 etiquetas, encendido = 8.
- **Ajuste (PO 2026-10-31, "corrige esto, tienen que verse consistentemente bien"; "el botón de Estructura no es
  consistente visualmente con el resto y debe mostrar su data no en menú dropdown sino como se muestra Loops"; "mientras
  se reproduce, poder romper la navegación y estar en otra parte de la canción sin que te devuelva siempre al verso
  activo, con botón que te devuelva"):**
  - Etiquetas: cuando un verso tiene más de una (♪ INTRO, ♪ ENTRA BANDA, ESTROFA 1) o alguna sin letra, todas van una
    bajo la otra, cada una con su espacio (antes la ligada flotaba encima de las otras).
  - Estructura como Loops: sale el botón de texto y el menú; entra el botón 🧩 junto a ⟳ (mismo estilo; oculto con su
    espacio si la canción no tiene secciones) y un panel lateral igual al de Loops (encabezado ESTRUCTURA con "En la
    letra" encendido/apagado; filas como las de un loop: ●/○, nombre, tiempo y el verso en itálica; la que suena,
    marcada). Clic en una fila = ir ahí. Celular, Pizarra y canciones sin audio: oculto como Loops.
  - Navegar libre: sonando, mover la letra (rueda, dedo o barra) deja de seguir lo que suena y aparece **⌖ Volver al
    verso** (abajo, al centro); al tocarlo, o al elegir un verso, una sección o un salto (↑ ↓, ⏮ ⏭), la letra vuelve
    a seguir. No aplica en Diapositiva, Sync ni Edición.
  - Prueba (navegador, Sin Sentimiento, 20 secciones): ♪ INTRO / ♪ ENTRA BANDA / ESTROFA 1 una bajo la otra (sin
    encimarse); 🧩 abre el panel con las 20 secciones y sus versos; sonando desde 0:30, una rueda deja la letra lejos
    6 s (sin volver) con ⌖ visible; ⌖ → el verso activo vuelve a la vista y el botón se oculta.
- **Ajuste 2 (PO 2026-10-31, "en estas etiquetas también debería poder hacer clic y que me lleve; separa esas etiquetas
  con por lo menos un enter; colorea la que esté activa, como los versos"):** cada etiqueta de la letra (también las ♪
  sin letra y las del final) lleva a su sección con un clic (como el panel); entre dos etiquetas seguidas hay una línea
  en blanco (2 em); la de la sección que suena va en naranjo, como el verso activo (se revisa cada 250 ms, también con
  el panel cerrado). Prueba (Sin Sentimiento): clic en ♪ ENTRA BANDA → audio en 0:12,1 y esa etiqueta en naranjo;
  INTRO · ENTRA BANDA · ESTROFA 1 con una línea en blanco entre cada una.
- **Ajuste 3 (PO 2026-10-31, "si hay una sección pero no un verso, Volver al verso no funciona; y el botón debería
  tener otro texto, más genérico"):** el botón dice **⌖ Volver a lo que suena** y lleva al verso activo o, si después de
  él empezó una sección sin verso (Intro, Mambo…), a su etiqueta (`entElemSonando`); sin nada activo, al comienzo.
  Siguiendo lo que suena, al empezar una sección sin verso la letra va sola a su etiqueta. Prueba (Sin Sentimiento,
  sonando en 3:19, dentro de Mambo 1): lo que suena = "♪ Mambo 1".

### FA. 🎧 Audios de la canción en el Entrenador del celular (Melodía, Karaoke, extractos y versiones) — HECHA
*Origen: PO 2026-10-31 ("en pwa, cuando renderizo letra de una canción veo modo claro/oscuro, letra, pero también
necesito poder navegar entre los audios de la canción: melodía, karaoke (si hubiera, y coordinado, como en Cantar) y
otros audios también: para extractos o versiones, no se muestra la letra").*
- **Auditoría:** en el celular (`REPERTORIO/?movil=1`) el único control de audio es el botón Melodía ↔ Karaoke, que solo
  aparece si la canción tiene Karaoke (el cambio ya es exacto, ET). Los extractos y versiones son medios de los cursos
  ligados a la canción (`curso_archivos.cancion_id`, `uso` extracto/version; archivo en `curso-archivos` o enlace);
  hoy solo se ven en la ficha de la Biblioteca del PC. Otros audios de la canción (recursos `audio` que no son Melodía
  ni Karaoke) no tienen cómo sonar en el Entrenador.
- **Plan (decisiones de detalle de Claude, a validar por el PO):**
  1. En el celular, el botón de audio pasa a ser **🎧 <lo que suena> ▾** (siempre que la canción tenga algún audio) y
     abre una hoja desde abajo: **Canción** (🎤 Melodía · 🎶 Karaoke, cambio exacto como hoy) y **Extractos y
     versiones** (✂️ / 🎙 con su parte, curso y fecha; también los otros audios de la canción).
  2. Al elegir un extracto, versión u otro audio: el audio de la canción se detiene y en lugar de la letra se ve una
     tarjeta con su nombre, curso y fecha y su reproductor (audio o video; un enlace de YouTube/Drive se abre aparte).
     Elegir Melodía o Karaoke vuelve a la letra. Al salir de la app se detiene (como todo el celular, ET).
  3. PC sin cambios por ahora (allá Melodía ↔ Karaoke sigue en su botón y los extractos están en la ficha); se puede
     llevar después si el PO lo pide.
  - Sin cambios en Supabase. Lugares: Entrenador del celular (`?movil=1`).
- **Hecho (2026-10-31):** `REPERTORIO/index.html` (solo `body.movil`): botón **🎧 <lo que suena> ▾** (ancho fijo, en vez
  de Melodía ↔ Karaoke) y hoja desde abajo con **Canción** (Melodía · Karaoke con `entCambiarAudio`, deshabilitado
  "Preparando…" hasta tener las dos grabaciones) y **Extractos y versiones** (`curso_archivos` de la canción: audio,
  video o enlace; con parte, curso y fecha; luego los otros audios de la canción). Elegir uno detiene la canción,
  esconde el reproductor de abajo (`.con-medio`) y muestra la tarjeta con su reproductor (`entPintarMedio`, que no se
  rehace al redibujar); "← Volver a la letra" o elegir Melodía/Karaoke vuelven a la letra; abrir otra canción también.
  Al salir de la app se detiene el extracto (como la canción).
  Prueba (navegador, vista de celular): Sin Sentimiento → 🎤 Melodía ▾; la hoja muestra Melodía y ✂️ "Coro: segunda
  voz" (Extracto · Taller de Cuerdas · 31/10/2026); al elegirlo, tarjeta con su audio (.opus), sin reproductor de abajo
  y el botón dice "✂️ Coro: segunda voz ▾"; redibujar no lo reinicia; Volver → 54 versos de nuevo. Milagro de Amor:
  Melodía y Karaoke; Karaoke cambia (🎶 Karaoke ▾). PC sin cambios.
- **Ajuste (PO 2026-10-31, "sí, llévalos al PC"):** en el PC, junto al botón Melodía ↔ Karaoke (que se queda: un clic),
  un botón **🎧 Audios** con la misma lista (Canción + Extractos y versiones), como ventana al centro; el extracto o
  versión se ve en la tarjeta en lugar de la letra, igual que en el celular. La copia en la Pizarra sigue mostrando la
  letra (el extracto suena solo en el computador del profe).
  Hecho: `#ent-btn-audios` en el PC dice "🎧 Audios" (o el extracto puesto) con el estilo de los otros botones; la lista
  se abre al centro. Prueba (Sin Sentimiento, PC): 🎧 Audios → Melodía y ✂️ Coro: segunda voz; elegirlo → tarjeta con
  su audio y sin reproductor de abajo; Volver → la letra. Lugares: celular y PC (la Pizarra no lo muestra).
- **Ajuste 2 (PO 2026-10-31, "el toggle Melodía/Karaoke es bueno, no toques eso: agrega otro botón para otros audios,
  con un menú dropdown como el de Recursos"):** el botón Melodía ↔ Karaoke vuelve tal cual también al celular (con un
  extracto puesto, tocarlo vuelve a la canción). En vez de la hoja y de 🎧 Audios, un desplegable **🎧 Otros audios ▾**
  con el mismo componente de Recursos (`.ent-res-dd`), solo con extractos, versiones y otros audios (y "← Volver a la
  letra" si hay uno puesto); se ve solo si la canción los tiene (su lugar queda reservado). En el celular el menú se
  centra bajo el botón.
  Prueba (PC y vista de celular): Sin Sentimiento → Otros audios con "✂️ Coro: segunda voz", al elegirlo la tarjeta y
  el botón en naranjo; Milagro de Amor → el desplegable oculto y el toggle Melodía/Karaoke a la vista (también en el
  celular); en el celular el menú queda dentro de la pantalla (48–315 de 375 px).
- **Corrección (PO 2026-10-31, "agregué un extracto y quedó ligado a Taller de Cuerdas sin yo haber hecho nada"):** el
  formulario "+ Audio → Extracto/Versión" de la Biblioteca dejaba elegido el último curso usado (se guardaba en el
  equipo). Ahora parte en "Curso…" y hay que elegirlo; se dejó de recordar. Nota: un extracto siempre pertenece a un
  curso (vive en 📁 Archivos del curso; `curso_archivos.contexto_id` es obligatorio en Supabase).

### FB. 🧩 Pantalla de estructura en el Entrenador del celular — HECHA
*Origen: PO 2026-10-31 ("en pwa móvil necesito una pantalla para ver la estructura, no como un menú, sino como una
pantalla en sí (que tape la letra), que me permita navegar entre las secciones, escuchando el audio, y que pueda
volver a la letra sin problemas").*
- **Auditoría:** el panel 🧩 Estructura (EZ) está oculto en el celular (como Loops); las secciones ya se calculan
  (`entEstrLista`) y saltar a una es `entEstrIr`.
- **Plan (decisiones de detalle de Claude, a validar por el PO):** botón **🧩** en la barra del celular (solo si la
  canción tiene secciones). Abre una pantalla sobre la letra (el reproductor de abajo queda visible): una fila grande por
  sección con su nombre, tiempo y verso en itálica; la que suena en naranjo y a la vista. Tocar una sección = el audio
  va ahí y suena (si estaba detenido, parte). **← Letra** (arriba) vuelve a la letra en lo que suena.
  - Sin cambios en Supabase. Lugares: Entrenador del celular (`?movil=1`).
- **Hecho (2026-10-31, commit 0408436):** botón 🧩 en la barra del celular (oculto con su espacio si no hay secciones;
  naranjo con la pantalla abierta); pantalla sobre la letra, hasta el reproductor de abajo; filas grandes (○/●, nombre,
  tiempo, verso en itálica); la que suena en naranjo y a la vista; tocar = ir ahí y sonar; ← Letra cierra y la letra va
  a lo que suena. Elegir un extracto o abrir otra canción la cierra.
  Prueba (vista de celular, Sin Sentimiento): 20 secciones; tocar "Estrofa 2" → audio en 0:38 sonando y Estrofa 2 en
  naranjo; ← Letra → la letra (54 versos); el reproductor de abajo visible con la pantalla abierta.

### FC. 🎧 Biblioteca de otros audios en el Entrenador (tipo audios de WhatsApp) — HECHA
*Origen: PO 2026-10-31 ("Otros audios en el Entrenador debería ser una biblioteca de audios tipo varios audios en
wasap: tenerlos todos a la vista, en una pantalla dedicada, con info mínima: primero los extractos (un título de
sección), mencionando solo lo necesario, p. ej. "Coro: segunda voz", no importa fecha (sí curso si hubiera), y luego
versiones; esto para el celular; en el PC un menú lateral como el de la estructura, con el mismo orden; el extracto de
Sin Sentimiento déjalo sin curso").*
- **Auditoría:** "🎧 Otros audios" es hoy un desplegable (FA ajuste 2) que muestra un extracto a la vez en una tarjeta
  en lugar de la letra. Los extractos y versiones viven en `curso_archivos` con `contexto_id` obligatorio (la ruta del
  archivo empieza por el curso).
- **Plan:**
  1. **Lista de audios a la vista**, cada uno con su reproductor propio (▶/⏸ redondo, barra de avance que se puede
     tocar, tiempo), como los audios de WhatsApp; uno a la vez (al tocar otro, el anterior se detiene; también se
     detiene la canción y viceversa). Orden: **Extractos** (título de sección; en el orden de las secciones de la Ficha,
     solo su nombre, p. ej. "Coro: segunda voz", y el curso si tiene), **Versiones** y **Otros audios**. Sin fechas.
     Un video se ve ahí mismo al tocar ▶; un enlace de YouTube/Drive se abre aparte (↗).
  2. **Celular:** botón 🎧 en la barra (solo si hay) → pantalla propia sobre la letra (como 🧩 Estructura), "← Letra"
     para volver. **PC:** botón 🎧 junto a 🧩 y ⟳ → panel lateral como el de Estructura. Sale el desplegable y la
     tarjeta en lugar de la letra.
  3. **Extractos sin curso:** `supabase/medios_sin_curso.sql` deja `contexto_id` opcional (lo corre el PO); el
     formulario de la Biblioteca ofrece "Sin curso" (archivo en `sin-curso/<año>/…`); un extracto sin curso no aparece
     en 📁 Archivos de ningún curso, solo en la canción. Con el SQL corrido, el extracto de Sin Sentimiento queda sin
     curso.
  - Lugares: Entrenador del celular y del PC (no la Pizarra), formulario de medios de la Biblioteca, `comun/archivos-curso.js`.
- **Hecho (2026-10-31):** `REPERTORIO/index.html`: fuera el desplegable "Otros audios" y la tarjeta en lugar de la letra.
  Un solo reproductor (`entOa`; los videos en su propio `<video>` dentro de la fila); la canción y los otros audios no
  suenan juntos. Lista `entOaHTML`: títulos Extractos / Versiones / Otros audios; cada fila ▶/⏸ redondo, nombre (la
  parte; si no, el nombre sin extensión), curso solo si tiene, barra que se toca para saltar y tiempo; enlaces con ↗.
  Extractos en el orden de las secciones de la Ficha. Celular: botón 🎧 (oculto con su espacio si no hay) → pantalla
  `#ent-oa-pantalla` sobre la letra hasta el reproductor de abajo (← Letra; abrir 🧩 la cierra y viceversa). PC: botón 🎧
  junto a 🧩 y ⟳ → panel `#ent-oa-panel` con los estilos de Loops/Estructura. Al salir de la app (celular) o abrir otra
  canción, se detiene. Biblioteca: el formulario de medios ofrece "Sin curso"; un medio sin curso muestra 🗑 en vez de ✏️
  (no está en 📁 Archivos de ningún curso). `comun/archivos-curso.js`: sin curso → `contexto_id` null y archivo en
  `sin-curso/<año>/…`. `supabase/medios_sin_curso.sql` (lo corre el PO).
  Prueba (navegador, Sin Sentimiento): PC → 🎧 abre el panel con EXTRACTOS · "Coro: segunda voz" (Taller de Cuerdas);
  ▶ suena (barra al 11 % a 1,7 s, botón ⏸); dar ▶ a la canción detiene el extracto. Vista de celular → 🎧 abre la
  pantalla con la misma fila; ▶ suena; 🧩 cierra la de audios y abre la de estructura; la pantalla llega justo al
  reproductor de abajo.
  - SQL corrido por el PO (2026-10-31). El extracto "Coro: segunda voz" de Sin Sentimiento quedó sin curso
    (`contexto_id` null; su archivo sigue en la carpeta del Taller de Cuerdas en el bucket, sin efecto visible); el
    Entrenador lo muestra sin curso.

### FD. 🖼 Las miniaturas del Plan son la diapositiva real (una sola pieza para la Pizarra y el Plan) — HECHA
*Origen: PO 2026-11-02 (la miniatura de una diapositiva con imagen muestra el texto `@img:…`; "sospecho que en las
previsualizaciones en general se ve 'casi' como se vería la diapo, pero no es certero, tiene que verse siempre real").
Aprobado: "hacerlo así" (una sola pieza).*
- **Auditoría:** el Plan (Vista previa y vista de clase) dibuja las diapositivas con una **copia** de las reglas de la
  Pizarra (`renderizarSlideHtml`, `parseInlinePreview`, sus estilos `.slide-prev .slide-content …` y `autoFitSlide`),
  y el modo remoto de la Pizarra con otra. Las copias se separaron: el Plan no sabe de `@img:` (y los `_` del nombre
  de la imagen pegada se leen como cursiva), el título usa otro color (`--slide-h1` vs `--slide-text`), los recuadros
  destacados tienen otros bordes y márgenes, y los márgenes de la diapositiva (6 % / 8 % de la ventana) y el tope de
  letra se aproximan con porcentajes de la miniatura.
- **Plan:** pieza **`comun/diapo.js`** (`Diapo`) + **`comun/diapo.css`**: temas, reglas de la diapositiva (texto,
  mensaje, imagen) y su ajuste de letra, usados por la Pizarra y por el Plan. La miniatura arma la diapositiva **al
  tamaño real de la ventana de la Pizarra** (la Pizarra lo anota en el equipo; si nunca se abrió, 1920 × 1080) con su
  franja de arriba y de abajo, y luego la achica como una foto. Video y Metalófono siguen como tarjeta (en la Pizarra
  son el video / el instrumento). No incluye la 📅 fecha ni lo que se pone encima en clase.
  - Lugares: Pizarra (diapositiva y modo remoto), Plan: Vista previa y vista de clase.
- **Hecho (2026-11-02):** `comun/diapo.js` (`Diapo`: temas, `htmlDiapo`, `ajustar`, `miniatura`, `tamPizarra` /
  `anotarTam`) + `comun/diapo.css` (estilos de texto, mensaje e imagen, con márgenes en `--dvh`/`--dvw`, y **un solo
  juego de letras** de los temas: el Plan descargaba otra versión de DM Sans, más ancha, y eso cambiaba dónde se
  cortaban las líneas). Pizarra: sin su copia de reglas y estilos; anota el tamaño de su ventana (`profe_pizarra_tam`,
  solo como ventana propia); su modo remoto usa la miniatura. Plan: sin su copia; `autoFitSlide` = `Diapo.miniatura`
  (Vista previa y vista de clase), se redibuja al cambiar la Pizarra de tamaño y al llegar una letra.
  Prueba (navegador, Tercero 2/11): a 1920 × 1080 la Pizarra y la miniatura dan la **misma letra** en las tres
  diapositivas de texto (148, 154 y 141 px; antes 141, 154 y 131); las tres con imagen muestran la imagen (antes el
  texto `@img:…`). Sin errores nuevos en la consola. Sin probar: vista de clase y modo remoto (sin clase en curso).
- **Ajuste (PO 2026-11-02):** el prefijo de una sola línea pasa a ser **`!L`** (el antiguo `1L` sigue valiendo en los
  textos ya escritos; la referencia de markdown muestra `!L`). La línea `!L` ya no suma espacio: era un `inline-block`
  dentro del párrafo, que guardaba el alto de la letra grande aunque la línea se achicara; ahora es un bloque y cada
  línea mide 1,3 veces su propia letra, como las demás.
- **Corrección (PO 2026-11-02, "al presentar se ven mal"):** con la clase en curso las miniaturas salían cortadas a la
  derecha y montadas unas sobre otras (vista de clase con 3 / 4 por fila y Vista previa en 2 columnas). Causa: la
  miniatura fijaba su **alto** en píxeles y, como también tiene proporción 16:9, ese alto amarraba su **ancho**; al
  angostarse la columna (otra vista, otro número por fila, ventana más chica) la caja no se achicaba y la diapositiva
  quedaba más grande que su lugar. Ahora la caja toma la forma de la Pizarra **por proporción** (`aspect-ratio` =
  ancho / alto de la ventana de la Pizarra) y cada miniatura se vuelve a escalar sola cuando cambia de ancho
  (`ResizeObserver` en `Diapo.miniatura`). Lugares: Vista previa, vista de clase y modo remoto de la Pizarra (la
  misma función); el Plan, al rehacer la Vista previa, traspasa la proporción en vez del alto.
  Prueba (navegador, Orientación 2/11, Pizarra anotada a 1280 × 720): antes, con la clase en curso, cajas de 293 px
  en columnas de ~180 px (texto cortado y montado); después, en vista de clase con 3 y 4 por fila y en Vista previa
  con 1 y 2 columnas, a 800, 1000 y 1400 px de ancho, cada diapositiva mide lo mismo que su caja y se ve completa.
  Sin probar: el modo remoto de la Pizarra en el celular.
- **Ajuste (PO 2026-11-02):** al insertar una imagen desde ＋ Insertar, la línea queda solo `@img:<dirección>`, sin
  `|<nombre del archivo>` (el nombre salía como título bajo la imagen y es irrelevante; el título sigue siendo
  opcional escribiéndolo a mano). Las imágenes ya insertadas no cambian.

- **Segunda corrección (2026-11-02, captura del PO en la clase pasada de Cuarto):** con la Vista previa en 2 columnas
  y la columna llena, las diapositivas se montaban y los títulos de actividad quedaban aplastados: la cuadrícula
  encogía sus filas para caber (las cajas tienen `overflow: hidden`, así que el navegador las deja achicarse). Ahora
  las filas miden lo que su contenido (`grid-auto-rows: max-content`, también en la vista de clase) y la miniatura vuelve
  a tener **alto en píxeles calculado del ancho**, pero sin proporción en CSS (`aspect-ratio: auto`), así el alto ya no
  amarra el ancho. Prueba (navegador, Cuarto 19/10 en 2 columnas, a 1900 y 1100 px): sin diapositivas montadas, títulos
  INICIO / MONTAJE visibles, cada diapositiva del mismo ancho que su caja y en 16:9.
### FE. 🕘 Historial del Plan: ✏️ Editar junto a la fecha y "Ir a la clase" (la clase pasada en gris, encima)
*Origen: PO 2026-11-02 (Historial del Plan de Cuarto: "que el botón de Editar se vea al lado de la fecha, y que además
exista un botón 'Ir a la clase' que me permita ir al planer de ese día, encima de lo que hay, en escala de grises, y
cerrarlo con una X en una esquina").*
- **Auditoría:** el 🕘 Historial del Plan (`cargarCurso` en `PORTAL/index.html`, deuda CL) muestra cada clase y nota
  con su título y, al pasar el mouse, ✏️ Editar al extremo derecho (el título ocupa todo el ancho). El Plan de otro día
  hoy solo se abre desde el Dashboard, en otra pestaña del Workspace.
- **Decisión del PO (2026-11-02):** (1) **capa encima** de todo el Planificador; al cerrar se vuelve a la clase de hoy
  tal como estaba; (2) la clase pasada es el Plan normal de ese día, **todo editable**; el gris es solo para saber que
  es el pasado; (3) todo en gris (imágenes y diapositivas incluidas) salvo una **franja** arriba "🕘 <fecha> · clase
  pasada" con la ✕; (4) **Cursos queda como posibilidad** (se instalará allá si el PO lo necesita).
- **Plan:** ✏️ Editar y ➜ Ir a la clase (solo en las clases, no en las notas) quedan junto a la fecha, al pasar el
  mouse. "Ir a la clase" abre una capa con el Plan de ese día (`PORTAL/index.html?ctx=&fecha=&pasado=1`) en gris; en
  ese Plan no se puede ▶ Comenzar clase, y su "Ir a la clase" cambia la misma capa de día. La ✕ guarda lo escrito y
  cierra. Lo que ese Plan le pida al Workspace (abrir el Libro, el Entrenador…) pasa por el Plan de hoy.
  - Lugares: Plan (🕘 Historial). Cursos: no (decisión del PO).
- **Hecho (2026-11-02):** `PORTAL/index.html`: ✏️ Editar y ➜ Ir a la clase junto a la fecha (al pasar el mouse;
  "Ir a la clase" solo en las clases); capa `#pasado-capa` (franja gris "🕘 <fecha> · clase pasada" + ✕ y el Plan de
  ese día en un marco con `filter: grayscale(1)`); `?pasado=1` oculta ▶ Comenzar clase y hace que "Ir a la clase"
  cambie la capa de día; la ✕ guarda (`guardarPlanParaCierre`) y cierra; los pedidos `ws-*` del Plan pasado se
  reenvían al Workspace. Prueba (navegador, Cuarto 2/11): botones junto a "Lunes 19 de octubre"; la capa abre el
  Plan del 19/10 en gris con su franja, sin ▶ Comenzar clase; desde adentro pasa al 5/10 en la misma capa; la ✕ cierra
  y vuelve al Plan de hoy. Sin errores nuevos en la consola. Sin probar: dentro del Workspace (abrir el Libro o el
  Entrenador desde la clase pasada).

### FF. 🔎 Buscar estudiante en la Administración del Lector (Cuerdas)
*Origen: PO 2026-11-02 ("en esta sección administrativa del lector de tabs necesito un campo de búsqueda para filtrar
por estudiante").*
- **Auditoría:** el panel 🎛 Administración — Cuerdas del Lector (`tabs/index.html`, Ctrl+Shift+A,
  `renderPanelAlumnos`) lista los alumnos por curso, los particulares y la asistencia de hoy, sin buscador (la columna
  Biblioteca sí tiene uno).
- **Plan:** un buscador bajo el título 👨‍🎓 Alumnos (fuera de la lista, así no pierde lo escrito al redibujarse) que
  deja ver solo los estudiantes cuyo nombre contiene lo escrito (sin importar tildes ni mayúsculas): alumnos por
  curso (se ocultan los cursos que quedan vacíos), particulares y asistencia de hoy. Solo en pantalla; no toca datos.
  - Lugares: Lector, panel de Administración (único).
- **Hecho (2026-11-02):** `tabs/index.html`: buscador `#palAlBuscar` bajo 👨‍🎓 Alumnos + `filtrarAlumnosPanel()` (se
  vuelve a aplicar cada vez que el panel se redibuja). Prueba (navegador): "lau" deja a Verónica (5°) y Wanda
  Urrejola (7°) con sus cursos; "ARRIETA" encuentra a Xiomara Arrieta; vacío vuelve a mostrar los 16.
- **Ajuste (PO 2026-11-02):** sin franja arriba; el título de la barra dice "Cuarto, lunes 19 de octubre *(clase
  pasada)*" (en cursiva) y la barra lleva **solo la ✕** en vez de sus botones (Pasar lista, Libro, etc.).

### FG. 🧵 Actividades que continúan clase a clase (Continuar en la próxima clase + hilo)
*Origen: PO 2026-11-02 ("en Cuarto tengo que seguir con Anacleto; pensaba en un botón que me permitiera copiar toda la
actividad"), sobre sus notas de Notion "Actividades y juegos como objetos de la app, con historial clase a clase"
(2026-10-24) e "Hilos de actividades y objetivos" (2026-10-15). Aprobado: plan B.*
- **Auditoría:** cada actividad del Plan (`plan_cards`: título, texto, canciones, minutos) vive solo en su clase; sus
  diapositivas van en `presentaciones.contenido` tras la marca `@actividad:<id>` y su bitácora en
  `memorias.contenido` bajo `### <título>`. Nada une el "Montaje: Anacleto" de una clase con el de la siguiente.
- **Decisión del PO:** plan B (primer paso hacia actividades como objetos; la biblioteca de actividades queda para
  después):
  1. ⋯ → **➜ Continuar en la próxima clase**: copia título, texto, canciones, minutos y sus diapositivas a la clase
     siguiente del curso (al final de su plan), lista para ajustar. La bitácora no se copia.
  2. **Hilo:** la copia queda unida a la anterior; la actividad muestra "🧵 3ª clase".
  3. **🧵 Ver el hilo:** todas las clases de esa actividad, de la más nueva a la más antigua, con lo planificado y su
     bitácora, y "Ir a la clase".
  4. Después, si el PO lo pide: continuar en otro curso; biblioteca de actividades.
- **Supabase (autorizado por el PO):** columna `plan_cards.hilo_id` (uuid, = id de la primera actividad del hilo) +
  índice, en `supabase/plan_cards_hilo.sql` (aditiva; la corre el PO en el SQL Editor).
- **Lugares:** Plan (actividades, ⋯), también dentro de la clase pasada (FE).
- **Hecho (2026-11-02):** `supabase/plan_cards_hilo.sql` (corrido por el PO). `PORTAL/index.html`: ⋯ → ➜ Continuar en
  la próxima clase (`continuarActividad`: clase siguiente con `Pendientes.proximaClase(cid, { despuesDe })`; marca el
  hilo de la original; avisa si ya continúa en esa clase; copia título, texto, canciones y minutos al final de su plan, y
  sus diapositivas tras su marca al final de su presentación, con la diapositiva de saludo si estaba vacía); "🧵 Nª clase
  de M" bajo el título (`pintarHilos`); 🧵 Ver el hilo (`verHilo`: cada clase con su Plan, su bitácora —el apartado
  `### <título>`— y ➜ Ir a la clase, que abre la clase pasada de FE).
  Prueba (navegador, uso real pedido por el PO): "Montaje: Anacleto" de Cuarto 26/10 → continúa el lunes 2/11 con sus
  4 canciones y 6 diapositivas; 26/10 muestra "🧵 1ª clase de 2" y 2/11 "🧵 2ª clase de 2"; el hilo muestra las dos
  clases (la del 26/10 con su bitácora). Antes de correr el SQL, el botón avisaba sin escribir nada. Sin errores en la
  consola.

### FH. 🎚️ Afinador en el menú + del Workspace
*Origen: PO 2026-11-02 ("en el menú + necesito un acceso al afinador").*
- **Auditoría:** el afinador (deuda CE) vive en el Lector (`tabs/index.html`, `abrirAfinador`), se abre con 🎚️ Afinar
  desde una partitura y ya permite elegir Guitarra / Ukelele / Bajo.
- **Hecho (2026-11-02):** `tabs/index.html?afinador=1` abre el afinador de inmediato (guitarra; al cerrarlo queda la
  entrada del Lector); `PC/workspace.html`: "🎚️ Afinador" en el catálogo (menú +, tras Tablaturas). Sin Supabase.
  Prueba (navegador): el menú + lo muestra; la pestaña abre el afinador con Mi Si Sol Re La Mi; la cuerda 6 suena
  repetida y al cerrar se calla. Sin errores en la consola.

### FI. ✈ QR del Lector (entrada de los estudiantes) en Administración — Cuerdas
*Origen: PO 2026-11-02 ("necesito un QR para compartir el lector tabs"; aprobó agregarlo en Administración).*
- **Auditoría:** el ✈ de la Biblioteca comparte una tablatura o sección (`t/?a=`); no había forma de compartir la
  entrada del Lector (`tabs/`: Taller de Cuerdas → Ingresar → ¿Quién eres?). El Lector no usa supabase-js.
- **Hecho (2026-11-02):** `tabs/index.html`: botón "✈ QR del Lector" en la cabecera del panel de Administración →
  menú de Compartir (`comun/compartir.js`: Copiar link · Generar QR · Generar guía QR) con
  `https://patolastra.github.io/profe-apps/tabs/`. Sus piezas (supabase-js, config, contextos, compartir, archivos del
  curso) se cargan solo al tocarlo. Prueba (navegador): QR con ese link; la guía QR lista los cursos. Sin errores.

### FJ. 🎭 Ensayos (y pruebas pendientes): un nuevo tipo de pendiente
*Origen: PO 2026-11-02 ("un nuevo tipo de pendiente: ensayos: es una lista de ensayos para tener durante los días
miércoles, también incluye pruebas pendientes").*
- **Auditoría:** los ✉️ Mensajes (deuda DD) ya son "otro tipo de pendiente": se anotan con `/msj a quién: qué` en un
  pendiente o en el editor de bloques (`Pendientes.desdeTexto` → `comoOtra`), quedan en `pendientes` con su propia
  categoría y se ven en su pestaña del Dashboard y del celular (`comun/mensajes.js`). La columna `categoria` es texto
  libre: un tipo nuevo no necesita cambios en Supabase.
- **Decisión del PO (2026-11-02):** cada ensayo = **quién** y **qué** (el curso se toma solo: donde se escribió); las
  pruebas pendientes **se anotan a mano**; se ve en una **pestaña propia del Dashboard** y **en el celular**; se anota
  con **/ensayo** en cualquier lado.
- **Plan:** `/ensayo quién: qué` y `/prueba quién: qué` (la prueba lleva 📝) en un pendiente, la bitácora, una
  actividad, el Historial o Cursos (también en el menú "/" del editor, sección Anotar) → categoría `ensayo`, texto
  "quién\nqué" (la prueba con "📝 " adelante). Pieza **`comun/ensayos.js`** + `ensayos.css` (como Mensajes): agrupados
  por curso, ✓ Hecho los deja abajo plegados (se dejan de ver a las 2 semanas), ✕ borra; al instante entre equipos.
  Pestaña 🎭 en el Dashboard y en el inicio del celular sin clase (que funciona sin señal: copia en el equipo).
  - Lugares: Dashboard, celular (inicio), editor de bloques (Plan, bitácora, Historial, Cursos PC y celular),
    pendientes (cualquier lista).
- **Hecho (2026-11-02):** `comun/ensayos.js` + `ensayos.css` (nuevos); `comun/pendientes.js` (`partesEnsayo`, `comoOtra`
  → categoría `ensayo`); `comun/editor-bloques.js` (`/ensayo` y `/prueba` en los comandos, marca 🎭 / 📝, y en el menú
  "/" → Anotar); Dashboard (`PORTAL/index.html`, pestaña 🎭 con su número); celular (`MOVIL/index.html`, pestaña 🎭;
  `sw-movil.js` suma las dos piezas y pasa a `profe-movil-v16`). Sin cambios en Supabase. Mapa en `LUGARES_DE_USO.md`.
  Prueba (navegador): "/ensayo Cajones: entrada de Anacleto" y "/prueba Quintina: melodía en metalófono" con el curso
  Cuarto → la pestaña 🎭 del Dashboard muestra "4️⃣ CUARTO" con los dos (la prueba con 📝) y el número 2; ✓ deja el
  ensayo en "✓ Hechos (1)"; en el editor, Enter sobre "/ensayo Cantantes: subir la voz" lo envía y el bloque queda
  "🎭 Cantantes: subir la voz"; el celular muestra la pestaña 🎭. Las dos filas de prueba se borraron. Sin errores.
- **Ajuste FI (PO 2026-11-02):** el QR del Lector va **sin "Generar guía QR"**: opción `sinGuia` de `Compartir.abrir`
  (los demás ✈ de la Biblioteca no cambian). Prueba: el menú muestra solo Copiar link y Generar QR.
- **Ajuste (PO 2026-11-04, "este apartado también tiene que tener su propio cuadro de texto"):** `comun/ensayos.js` +
  `ensayos.css`: arriba de la lista, selector de curso (se recuerda el último en el equipo; con "Sin curso") y cuadro
  "quién: qué" + Enter (con /prueba adelante, prueba pendiente), como el de ✉️ Mensajes. Opción `cursos` en el
  Dashboard (`PORTAL/`) y el celular (`MOVIL/index.html`; `sw-movil.js` → `profe-movil-v17`). Prueba (navegador):
  Dashboard: "/prueba ZZ: borrar" en Octavo aparece al tiro en 8️⃣ Octavo con 📝 y el número 1 (la fila se borró);
  celular a 375 px: selector y cuadro caben sin desbordar.

### FK. 🔊 Una sola pestaña suena a la vez en el Workspace (la que suena, en verde)
*Origen: PO 2026-11-04 ("solo una pestaña suene a la vez… la pestaña que está sonando debe pintarse de verde").*
- **Auditoría:** cada app suena por su cuenta y el Workspace no se entera: grabaciones con `<audio>`/`<video>`
  (Entrenador, `comun/dos-grabaciones.js`, Archivos del curso, audios de la bitácora) y sonido fabricado con Web Audio
  (`ritmo-render.js`, Metrónomo de Ritmos, Cajón, Lector y Afinador, Piano, Arreglo, Editor de Melodías, Ficha de la
  canción, Cuaderno) o Tone.js (Metalófono). Hay apps dentro de otras (Cajón en Ritmos, Metalófono en el Entrenador,
  Entrenador mínimo en el Plan). YouTube no avisa si suena.
- **Decisión del PO (2026-11-04):** al sonar una pestaña, las demás se **detienen** (con su propio stop; no vuelven
  solas); la que suena se pinta de **verde** en la barra (distinto aun siendo la activa, solo color: barra estable);
  dentro de una misma pestaña no cambia nada; fuera del Workspace todo igual; **YouTube fuera** por ahora.
- **Plan:** pieza **`comun/un-sonido.js`** (`UnSonido`) en cada app: detecta sola `<audio>`/`<video>` y los
  AudioContext que se ponen a sonar; cada app le dice cómo detenerse (`UnSonido.alDetener(fn)`); avisa al Workspace
  `ws-sonando` y obedece `ws-callar` (también a sus apps internas). `PC/workspace.html`: pestaña `.sonando` verde y
  orden `ws-callar` a las otras.
  - Lugares: Biblioteca/Entrenador (catálogo, sesión, Plan mínimo), Metalófono (pestaña y dentro del Entrenador),
    Lector y Afinador, Ritmos (Metrónomo y Cajón), Cajón, Piano, Arreglo, Editor de Melodías, Ficha de la canción,
    Cuaderno, Cursos (Archivos), Dashboard/Plan (audios de la bitácora).
- **Hecho (2026-11-04):** `comun/un-sonido.js` (nueva): detecta `<audio>`/`<video>` y los sonidos de Web Audio
  (osciladores y grabaciones; no cuentan las señales ConstantSource de Tone.js ni lo marcado mudo, como el ruido de la
  hoja del Cuaderno) y espera 2,5 s de silencio antes de decir "me callé" (entre golpes de un metrónomo).
  `comun/grabacion-tono.js` avisa con `UnSonido.suena` (su reproductor no pasa por esas puertas). `PC/workspace.html`:
  `ws-sonando` (busca la pestaña subiendo por las ventanas, sirve para apps internas), `ws-callar` a las otras,
  `.tab.sonando` verde `#16a34a` y, siendo la activa, borde claro `#bbf7d0`. Stop propio registrado en Biblioteca
  (canción, otros audios, ritmos), Metalófono (`stopAudio`), Lector (⏸ y el afinador), Ritmos (`detener`), Cajón
  (`detener`), Piano (melodía y arreglo), Editor de Melodías (escuchar y grabar), Ficha de la canción; Arreglo, Dashboard/Plan
  y Cursos solo con la detección (sus sonidos son cortos o `<audio>`). Sin Supabase; `ritmo.js` y `ritmo-render.js`
  intactos. Prueba (navegador): Metrónomo sonando → verde; tocar el Afinador lo detiene (▶ Tocar) y el verde pasa al
  Afinador; al revés igual; el Cajón dentro de Ritmos pinta Ritmos y se calla con ellos; una grabación en la
  Biblioteca detiene el Metrónomo y se pausa al volver a tocarlo; al callarse, el verde se va a los 2,5 s. Verde y
  verde-activa medidos, mismo ancho de pestaña (136 px) en los tres estados. Todas las apps cargan sin errores.
  No probado: sonido real por parlantes (ventana oculta) ni YouTube (fuera del alcance). Commit `35488e3`.
- **Ajuste (PO 2026-11-04, "toqué una melodía en metalófono desde biblioteca, nunca volvió a pintarse de color
  normal"):** al cerrar el Metalófono de la Biblioteca con la melodía sonando, su aviso de "me callé" se perdía. Ahora
  (1) el Workspace revisa cada 2 s, preguntándole directo a cada ventana, si sigue sonando (si se cerró o cambió de
  página, se apaga el verde); (2) cada app dice si está sonando según su propio ▶/■ (`UnSonido.alDetener(fn,
  estaSonando)`, revisado cada 0,5 s): un stop que deja notas ya programadas (Piano, Editor de Melodías, Cajón) o
  tocar una placa o una nota suelta ya no dejan la pestaña verde, y el verde se va al instante al apretar stop.
  Prueba (navegador): Metrónomo, Afinador y Metalófono (pestaña y dentro de la Biblioteca, cerrado sonando): el verde
  aparece y se va en menos de 1 s (el cerrado, en menos de 3 s).

### FL. 🎹 Metalófono: el aviso de "fuera de rango" dice el rango y hacia dónde se sale
*Origen: PO 2026-11-04 ("que mencione brevemente el rango permitido y si la melodía se sale hacia arriba o hacia abajo").*
- **Hecho (2026-11-04):** `METALÓFONO APP/METAL21 (ALPHA).HTML` (`validarMidi`): revisa todas las notas y avisa "Hay
  notas fuera del rango del metalófono (del La grave al La agudo): la melodía se sale hacia arriba / hacia abajo /
  hacia arriba y hacia abajo" (rango MIDI 81–105). **Ajuste (PO, mismo día):** en técnico, con octava y número MIDI:
  "Fuera de rango: el metalófono va de La5 (MIDI 81) a La7 (MIDI 105); la melodía se sale hacia arriba hasta Re8
  (MIDI 110)" (Do4 = MIDI 60; la nota extrema de cada lado). Lugares: pestaña Metalófono y Metalófono dentro del Entrenador
  (mismo archivo); el modo alumno no muestra la barra de estado. Prueba (navegador): MIDIs de prueba en rango, sobre,
  bajo y a ambos lados dan el mensaje correcto.

### FM. 🎹 Arreglo de piano — "/" para separar compases y ritmo de los acordes por sección
*Origen: PO 2026-11-04 ("el símbolo | es difícil de conseguir en algunos teclados, cámbialo por /"; "necesito alguna
manera sencilla de referenciar ritmos para los acordes").*
- **Auditoría:** `ARREGLO/index.html` (`compasesDe`) separa compases con "|" o salto de línea; la "/" ya se usa para el
  bajo de un acorde (`E/G#`, `leerAcorde`). Cada acorde suena una vez y se sostiene su compás (o su mitad, si hay dos).
- **Decisión del PO (2026-11-04):** la "/" **con espacios** separa compases; pegada sigue siendo el bajo ("|" y el salto
  de línea siguen sirviendo). Ritmo: **uno por sección**, armado en una cuadrícula tipo la del Cajón (propuesta en curso).
- **Hecho paso 1 (2026-11-04):** `compasesDe` cambia la "/" suelta por "|"; ayuda y ejemplo con "/". Prueba (navegador):
  `A / E/G# / F#m D` → A · E/G# · F#m D; `A | E | F#m` igual que antes; "/E" pegado mal escrito → "No entiendo".
- **Decisión del PO, ritmo (2026-11-04):** un ritmo **por sección**, armado en una cuadrícula tipo Cajón con dos filas:
  **Acordes** (en bloque, mano derecha, dedos 1-3-5) y **Bajo** (nota grave del acorde, mano izquierda; se puede
  apagar = acordes sin bajo). **Octava del bajo** y **octava de los acordes** se configuran en el editor (para todo el
  arreglo). Cada figura dura lo que valen sus casillas: clic = una casilla, **arrastrar = una figura larga** (dos
  blancas en corcheas = arrastrar 4 + 4), clic sobre una figura la borra. División (negras, corcheas, semicorcheas,
  tresillos), 1 o 2 compases que se repiten con el acorde que suena en cada momento. Patrones listos (Redonda, Blancas,
  Negras, Corcheas, Bajo + acorde, Vals) y Copiar de otra sección; ▶ Escuchar. Sin ritmo, la sección suena como hoy.
  En las secciones **con melodía manda la melodía**: la fila Acordes no suena ahí, solo el bajo. El ritmo se guarda
  **dentro del arreglo**. Sin arpegio (modo arpegio, más adelante). El Piano no cambia (lee mano y dedo de cada nota).
  - Lugares: Editor de Arreglos (vista previa = Piano `?vista=editor`) y Piano del estudiante (`p/?r=`).
- **Hecho paso 2 (2026-11-04):** `ARREGLO/index.html`: `A.octavas` (acordes 4, bajo 2) en ④ Acordes; `s.ritmo` por
  sección; botón 🥁 en cada sección (dice Redonda / Corcheas… o "Ritmo propio") que abre la cuadrícula (patrones,
  Copiar de, División, 1 / 2 compases, Con bajo, ▶ Escuchar con metrónomo, Quitar el ritmo); `desplegar` arma las
  notas: acordes mano derecha (posición de ④ llevada a su octava, dedos 1-3-5 / 1-2-5) y bajo mano izquierda (dedo 5);
  con melodía, solo el bajo. Sin ritmo, igual que antes (los arreglos guardados no cambian). Piano sin cambios.
  Prueba (navegador, canción nueva sin guardar; el borrador se borró): `C / G/B / Am F` + Corcheas → 8 acordes por
  compás con la mano derecha y bajo Do2 / Si1 / La1 (G/B toma Si de bajo); arrastrar 0→3 y 4→7 en corcheas = dos
  blancas; clic borra; un arrastre se detiene al chocar; corcheas → negras convierte; 1 → 2 compases copia; sin bajo y
  con melodía dan 0 notas de esa mano; octava 5 sube los acordes; ▶ Escuchar suena y se detiene (pestaña verde); la
  vista previa del Piano recibe 72 notas de la derecha y 3 del bajo. No probado a la vista (ventana oculta): el
  arrastre con el mouse real ni cómo se ve la cuadrícula.

### FN. 🎼 Compás 2/2 en el Arreglo, el Editor de Melodías, el Cajón y el Metrónomo
*Origen: PO 2026-11-04 ("agrega 2/2; se supone que esta data se comparte con todas las apps musicales").*
- **Auditoría:** la Ficha de la canción (Biblioteca y TEMPO) ya ofrece 2/2 y su mapa cuenta 2 pulsos (blancas) por
  compás. El Arreglo y el Editor de Melodías solo escriben 2/4, 3/4 y 4/4 (`compasSimple`), el Cajón 2/4–12/8 sin 2/2 y
  el Metrónomo 2/4–6/8: con 2/2 muestran "≠ canción" sin poder tomarla.
- **Decisión del PO (2026-11-04):** 2/2 en las cuatro apps, con **pulso de blanca**: el compás dura 4 negras, se cuenta
  en 2 (metrónomo y precuenta 2 veces por compás, acento en el 1), el tempo de la Ficha en 2/2 son blancas por minuto.
- **Plan:** `comun/tempo-mapa.js` `m.cifraApp()` → { compas (negras), pulso (negras por pulso: 1 o 2), texto } para
  2/4, 3/4, 4/4 y 2/2. Melodía y Arreglo guardan `pulso` (2 = 2/2; sin él = 1, lo guardado no cambia) y lo pasan al
  archivo público; el **Piano** lo usa para la precuenta y para calzar con el mapa (pulsos de blanca). Tempo en pantalla
  en la unidad del pulso. MIDI del Editor con cifra 2/2 (el Metalófono ya lee cifras /2). Cajón y Metrónomo: 2/2 en su lista.
  - Lugares: Editor de Melodías, Arreglo (y su 🥁 Ritmo), Piano (melodía y arreglo; vista previa), Metalófono (MIDI),
    Cajón (programador; versión estudiante), Metrónomo.
- **Hecho (2026-11-04):** `comun/tempo-mapa.js` (`cifraApp`); `MELODIA/` (botón 2/2, `M.pulso`, tempo en pantalla en
  blancas con 𝅗𝅥, metrónomo de grabar y escuchar en cada blanca, líneas de pulso, pentagrama 2/2, MIDI con cifra 2/2,
  `pulso` en lo guardado y en el archivo público); `ARREGLO/` (botón 2/2, `A.pulso`, tempo 𝅗𝅥, 🥁 Ritmo numerado por
  blanca y Bajo + acorde en blancas, metrónomo de Escuchar, `pulso` al Piano); `PIANO/` (`PU()`: precuenta y números en
  el pulso, calce con el mapa dividiendo por el pulso, tempo − / + y 🔁 +5 en blancas); `CAJON-PERUANO/` (2/2 en la
  lista; el tiempo del metrónomo es la blanca); `RITMOS/` (botón 2/2; 🎵 Canción en 2/2 toma el tempo en blancas).
  Lo guardado sin `pulso` sigue igual. Prueba (navegador): `cifraApp` da 2/2 → compás 4, pulso 2 (3/4 y 4/4 igual que
  antes, 6/8 nada); Metrónomo 2/2 = 2 círculos; Cajón 2/2 = compás de 4 negras con tiempo de blanca; Editor de
  Melodías nuevo de Coqueta (su Ficha ya está en 2/2 a 79) parte en 2/2 con 𝅗𝅥 79, + sube a 84, una línea de pulso por
  compás, sin "≠ canción", y 4/4 deja ♩ 84; Arreglo nuevo de Coqueta parte en 2/2 𝅗𝅥 79, 🥁 numera "1 2", Bajo + acorde
  = bajo en la 1ª blanca y acorde en la 2ª, la vista previa del Piano recibe pulso 2. Borradores de prueba borrados.
  Ojo: el arreglo ya guardado de Coqueta está en 4/4: con la Ficha en 2/2 hay que tocar "≠ canción" y guardarlo para
  que vuelva a calzar con la grabación.

### FO. 🎼 Todas las cifras del sistema en todas las apps musicales
*Origen: PO 2026-11-04 ("esa sección debería poder presentar todas las cifras de compás permitidas por el sistema, así
en todos los lugares").*
- **Auditoría:** la Ficha ofrece 12 cifras (2/4 3/4 4/4 5/4 6/4 7/4 2/2 3/8 6/8 7/8 9/8 12/8); el Cajón 8, el
  Metrónomo 6, Melodías y Arreglo 4. Error de FN: al cambiar de cifra el número del tempo se quedaba (4/4 ♩158 →
  2/2 𝅗𝅥158, el doble de rápido).
- **Decisión del PO (2026-11-04):** una sola lista (la de la Ficha) en una pieza común, como **lista desplegable** en
  todas las apps; se cuenta: x/4 en negras (♩), 2/2 en blancas (𝅗𝅥), 6/8 9/8 12/8 en negra con punto (♩.), 3/8 y 7/8 en
  corcheas (♪); al cambiar de cifra **las notas mantienen su velocidad**; el 🥁 Ritmo adapta sus divisiones y patrones;
  lo guardado sigue igual.
- **Plan:** `comun/tempo-mapa.js`: `TempoMapa.CIFRAS` y `TempoMapa.cifraInfo(texto)` → { n, d, compas (negras por
  compás), pulso (negras por pulso contado), pulsos, figura, mapa (negras por pulso del mapa = 4/d) }; `cifraApp()` la
  usa. Melodía y Arreglo guardan `cifra` (lo antiguo se lee de `compas` / `pulso`); el Piano cuenta en `pulso` y calza
  con el mapa en `mapa`. Cajón (lista propia, su versión estudiante no carga la pieza) y Metrónomo con las 12.
  - Lugares: Editor de Melodías (y su MIDI para el Metalófono), Arreglo (🥁 Ritmo), Piano (melodía, arreglo, vista
    previa), Cajón (programador y estudiante), Metrónomo, Ficha (misma lista).
- **Hecho (2026-11-04):** `comun/tempo-mapa.js` (`CIFRAS`, `cifraInfo`; `cifraApp` para las 12); la Ficha (Biblioteca y
  TEMPO) usa esa lista; `RITMOS/` (desplegable con las 12; 6/8, 9/8, 12/8 en ♩. con tres corcheas; 3/8 y 7/8 en ♪;
  🎵 Canción convierte el tempo de la Ficha al pulso contado); `CAJON-PERUANO/` (las 12; tiempo del metrónomo según el
  pulso); `MELODIA/` (desplegable, `M.cifra`; metrónomo de grabar y escuchar en el pulso contado; pentagrama y MIDI con
  la cifra y su pulso; tempo en la figura del pulso); `ARREGLO/` (desplegable, `A.cifra`; 🥁 Ritmo con divisiones que
  calzan con el pulso, patrones contados en el pulso —Redonda / Blanca con punto / Todo el compás, Blancas, Negras /
  Negras con punto / Corcheas, Corcheas, Bajo + acorde o Vals— y los ritmos se acomodan al cambiar de cifra; "¿hay
  cambios?" compara sin valores por defecto); `PIANO/` (cuenta en `pulso`, calza con el mapa en 4/d, tempo con la
  figura). Al cambiar de cifra las notas mantienen su velocidad; el tope del tempo va en negras (♩ 30–240). Lo guardado
  antes abre igual. Prueba (navegador, Coqueta sin guardar; borradores borrados): `cifraInfo` correcta en las 12;
  Metrónomo: 6/8 = 2 círculos sin tresillos, 7/8 = 7, 9/8 = 3, 3/8 = 3; Editor de Melodías: ♩158 se ve 𝅗𝅥79, ♩.105,
  ♪316 según la cifra sin cambiar la velocidad, líneas de pulso por compás 3/1/2/6/3; Arreglo: 6/8 ofrece Corcheas y
  Semicorcheas, Negras con punto = acordes en 1 y 4 (corcheas), 9/8 Vals, 3/8 Corcheas, 7/8 Bajo + acorde, 2/2
  Blancas, 12/8 numera 1234; el ritmo de Corcheas en 4/4 pasa a 6/8 como 6 corcheas; vista previa del Piano: pulso
  1,5, mapa 0,5, figura ♩.; el arreglo guardado de Coqueta abre "Guardado" y "≠ canción: 2/2" lo deja en 𝅗𝅥79 (antes
  quedaba en 𝅗𝅥158, el error de la captura del PO). No probado: tocar con la grabación real en 6/8 (Coqueta es 2/2).

### FP. 🎹 Arreglo: heredar la base, Secuencias armónicas y Estructura desde la Ficha
*Origen: PO 2026-11-04 ("heredar (si se quiere) tonalidad, compás y tempo, con aviso…; lo que se llama secciones son
secuencias armónicas; el orden debería heredar algunas (o todas) las secciones del tempomapper; hacer match entre
secuencias armónicas y secciones; clic en el título de una sección: el reproductor me lleva ahí y reproduce, haya o no
arreglo").*
- **Auditoría:** tonalidad y compás avisan "≠ canción", el tempo no. "Secciones" = bloques de acordes con nombre libre;
  "Orden" = fila de esos bloques, contiguos desde "empieza en el compás N"; "📋 Traer de la Ficha" crea bloques con los
  nombres de la Ficha. La vista previa (Piano `?vista=editor`) solo toca lo que tiene notas.
- **Decisión del PO (2026-11-04):** ① tonalidad, compás y tempo parten con los de la Ficha y avisan "≠ canción" (un
  toque vuelve a lo de la canción); ② "Secciones" → **Secuencias armónicas** (nombre libre, acordes, ritmo, melodía);
  ③ "Orden" → **Estructura**: las secciones de la Ficha (nombre no editable aquí), casilla para incluir cada una
  (Todas), selector de su secuencia (match), aviso si no calzan los compases; cada sección suena **en su lugar real**
  (saltarse una = el piano calla y la grabación sigue); **clic en el título** = la vista previa salta ahí y toca la
  grabación, haya o no arreglo. Sin Ficha con secciones, la Estructura es el orden manual de hoy. Lo guardado se
  convierte solo (mismo nombre = conectadas).
  - Lugares: Editor de Arreglos y su vista previa; Piano del estudiante (secciones en su lugar, toca hasta el final).
- **Hecho (2026-11-04):** `ARREGLO/index.html`: ① tempo en su fila con "≠ canción: 𝅗𝅥 79" (`tempoOficial`, se compara en
  negras); ② "Secuencias armónicas" (＋ Secuencia, nombre libre; su info dice en qué secciones se usa o "sin usar");
  "📋 Crear las que faltan" crea una secuencia por nombre de la Ficha sin secuencia y las une; ③ "Estructura":
  `A.estructura` [{ clave ("coro#2"), incluida, sec }] sobre las secciones de la Ficha (`itemsEstructura`; sin guardar
  se deduce del orden antiguo por nombre, sin marcar cambios), Todas / Ninguna, casilla, selector, aviso de compases
  (✓, ×N si la secuencia cabe N veces —se repite hasta llenar— o en rojo); `desplegar` ubica cada sección en
  (compás − origen) × compás, origen = compás de la 1ª sección de la Ficha, y el arreglo dura hasta el final de la
  canción (`fin`); "empieza en el compás" solo sin Ficha. Sin secciones en la Ficha, el orden manual de antes.
  `PIANO/`: `arreglo-tocar` (clic en el título → toca desde ese pulso, sin precuenta, con o sin notas) y el largo
  llega a `fin`. Prueba (navegador, sin guardar; borradores borrados): el arreglo guardado de Coqueta abre
  "Guardado" con sus 8 secciones conectadas por nombre (Estrofa ×3 en Estrofa 1, ×4 en Estrofa 2; las demás "sin
  acordes"), y en la vista previa sale cada sección en su compás (Coro 1 en el 13, Mambo 2 hasta el final); clic en
  "Coro 1" → el Piano toca la grabación desde el pulso 48 (c. 13); sacar Coro 1 lo saca del arreglo; arreglo nuevo:
  las 8 incluidas sin secuencia, "Crear las que faltan" crea Estrofa, Coro, "Dame", Mambo y las une; tempo ♩140 →
  "≠ canción: 𝅗𝅥 79" y un toque vuelve a ♩158 (𝅗𝅥79); sin Ficha, el orden manual sigue igual. Ojo: en el arreglo de
  Coqueta, las secciones ahora suenan en su lugar real (antes iban una tras otra desde el compás 1).

### FQ. 📋 Cambiar la cifra de una Ficha con tempo ya marcado: las secciones no se mueven
*Origen: PO 2026-11-04 (la Ficha de Coqueta quedó mal al pasarla de 4/4 a 2/2 desde la Biblioteca; "cómo se puede
arreglar esto?"; el PO ya corrigió Coqueta a mano: está en 2/2).*
- **Auditoría:** el selector de compás de la línea de la Ficha en la Biblioteca (`cambiarFicha`) cambia la cifra y deja
  los pulsos: los reagrupa (4/4 → 2/2 = 2 por compás) y las secciones guardan su n° de compás, así que se corren en el
  tiempo (Coro c. 13: 46,7 s → 28,5 s). ⏱ Tempo, en cambio, mantiene el 1 de cada compás (reparte de nuevo los pulsos).
- **Decisión del PO (2026-11-04):** (1) las secciones nunca se mueven en el tiempo: quedan en su segundo y se
  recalcula su compás; (2) con tempo marcado, al cambiar la cifra se pregunta: **Mantener los compases** / **Mantener
  los pulsos** / Cancelar, con el tempo que resulta; (3) igual en ⏱ Tempo; (4) sin tempo, directo como hoy.
- **Plan:** `comun/tempo-mapa.js`: `TempoMapa.cambiarCifra(datos, { compas, n, d }, 'compases' | 'pulsos')` y
  `TempoMapa.preguntarCambioCifra(...)` (la pregunta, igual en los dos lugares). `REPERTORIO/` (`cambiarFicha`) y
  `TEMPO/` (selector de cifra) la usan.
  - Lugares: línea de la Ficha en la Biblioteca y ⏱ Tempo (Ficha de la canción); leen el resultado Arreglo, Melodía,
    Metrónomo, Cajón, Piano, Entrenador.
- **Hecho (2026-11-04):** `comun/tempo-mapa.js`: `cambiarCifra` ('compases': el 1 de cada compás queda y se reparten
  sus pulsos; 'pulsos': las marcas se agrupan de nuevo; en los dos, cada sección queda en su segundo y toma el 1 de
  compás más cercano) y `preguntarCambioCifra` (ventana con las dos opciones, cuánto dura cada compás y el tempo que
  resulta, Cancelar / Esc; sin tempo marcado no pregunta). `REPERTORIO/` (`cambiarFicha(cid, 'cifra')` pregunta; al
  cancelar el selector vuelve; ⏱ Tempo muestra el tempo en la figura del pulso; el aviso a ⏱ Tempo abierto lleva la
  Ficha completa) y `TEMPO/` (el selector de cifra pregunta igual, desde el compás elegido). Prueba (navegador, sin
  guardar; el borrador de prueba se borró; la Ficha de Coqueta no se tocó: su última modificación es la del PO,
  11:36): Coqueta 2/2 → 4/4 "Mantener los pulsos" = compás 3,0 s, ♩79, Coro c. 13 en 46,7 s; "Mantener los
  compases" = compás 1,5 s, ♩158, Coro c. 25 en 46,7 s; ida y vuelta a 2/2 deja la Ficha idéntica; 6/8 también deja
  las secciones en su segundo; la ventana muestra los dos textos, Esc cancela; sin tempo cambia directo; en ⏱ Tempo
  el cambio a 4/4 manteniendo los pulsos deja 78 compases y las secciones en 10,2 / 46,7 / 71,0 s. No probado:
  aceptar en la Biblioteca (guarda en la base; se probó la misma pieza en ⏱ Tempo).

### FR. ✂ Arreglo: omitir tramos arrastrando en la vista previa
*Origen: PO 2026-11-04 ("que las secuencias armónicas en algunas secciones terminen antes / comiencen después"; "algo
visual… drag-drop…; la idea no es que la secuencia comience, desde su comienzo, más tarde, sino que hay partes que se
omiten").*
- **Decisión del PO (2026-11-04):** botón **✂ Omitir** en la vista previa del Editor (no lo ven los estudiantes); con el
  Piano detenido la rueda recorre la canción; arrastrar de arriba abajo tapa un tramo en rojo (se ajusta al tiempo del
  compás) y ahí no suena el piano (las dos manos); clic sobre un tramo rojo lo quita; la nota cortada suena solo fuera
  del tramo; el tramo queda en su lugar de la canción aunque cambien la secuencia o su ritmo. Después, si hace falta,
  omitir solo una mano.
- **Plan:** `ARREGLO/`: `A.omitidos` = [[desde, hasta]] en negras desde el origen del arreglo (solo si hay); `desplegar`
  recorta notas y nombres de acordes; mensajes `arreglo-omitir` / `arreglo-restaurar` desde la vista previa.
  `PIANO/` (solo `?vista=editor`): botón ✂, rueda con el Piano detenido, arrastre y tramos en rojo; ▶ toca desde
  donde quedó la vista.
  - Lugares: Editor de Arreglos (vista previa) y Piano del estudiante (recibe las notas ya recortadas).
- **Hecho (2026-11-04):** `ARREGLO/index.html` (`A.omitidos`, recorte en `desplegar` de notas y nombres de acordes,
  `omitidos` en los datos de la vista previa, mensajes `arreglo-omitir` —une tramos que se tocan— y
  `arreglo-restaurar`); `PIANO/index.html` (solo `?vista=editor`: botón ✂ Omitir, rueda con el piano detenido
  —`vistaP`—, arrastre ajustado al tiempo del compás, tramos en rojo, clic en uno lo quita, al detener la vista queda
  ahí y ▶ toca desde ahí). Sin tramos, lo guardado no cambia. Prueba (navegador, Coqueta sin guardar; borrador
  borrado): Estrofa `E / B / C#m / A`; arrastrar de 6,1 a 7,9 negras → tramo [6, 8] (ajustado al tiempo), la nota del
  compás 2 (4+4) queda 4+2 y la del compás 3 sigue igual; la vista previa recibe el tramo; clic en él lo quita y las
  notas vuelven; la rueda mueve la vista 4 pulsos. No probado a la vista (ventana oculta): cómo se ve el rojo y el
  arrastre con el mouse real.

### FS. 🖱 Piano con arreglo: la rueda del mouse mueve la canción también mientras suena
*Origen: PO 2026-11-04 ("necesito poder subir/bajar en la misma pantalla con el mousewheel mientras se reproduce").*
- **Hecho (2026-11-04):** `PIANO/index.html`: con un arreglo, la rueda funciona siempre (antes solo detenido y solo en
  la vista previa del editor): detenido recorre la canción y ▶ toca desde ahí; **sonando, la vista se mueve al tiro y la
  canción salta ahí al soltar la rueda** (0,22 s), sin detenerse. Rueda hacia arriba = más adelante. Vale en la vista
  previa del Editor y en el Piano del estudiante (PC). Prueba (navegador, arreglo de Coqueta sin cambios): sonando en el
  pulso 8,4, dos toques de rueda → la vista va al 24,4 y la grabación sigue desde ahí (24,4 → 29,8 a los 2,5 s);
  el arreglo sigue "Guardado".
- **Ajuste FR (PO 2026-11-04, "necesito poder hacer recortes entremedio de secciones"):** ✂ Omitir funciona también
  con la canción sonando (antes solo detenida, por eso en medio de una sección había que detenerse justo ahí); el
  tramo queda fijo en la canción. Prueba (navegador, arreglo de Coqueta sin guardar; borrador borrado): un tramo en
  medio de una sección detenida ([14, 16]) recorta solo esa parte; sonando desde el pulso 30, arrastrar de 40 a 44
  deja el tramo [40, 44] y la canción sigue sonando.

### FT. 👆 Piano con arreglo: deslizar arriba / abajo para recorrer la canción
*Origen: PO 2026-11-04 ("que también se pueda navegar con swipe arriba y abajo así como con mousewheel").*
- **Hecho (2026-11-04):** `PIANO/index.html`: con un arreglo, arrastrar sobre las notas (dedo o mouse) mueve la canción
  como la rueda (el dedo hacia abajo trae lo que viene); detenido mueve la vista (▶ toca desde ahí); sonando, la vista
  sigue al dedo y la canción salta ahí al soltar, sin detenerse. Con ✂ Omitir activo, arrastrar corta (no desliza).
  El lienzo no deja que el navegador use ese gesto (`touch-action: none`). Vale en la vista previa del Editor y en el
  Piano del estudiante (PC y celular). Prueba (navegador, arreglo de Coqueta sin cambios): detenido, deslizar 200 px →
  la vista avanza 4 pulsos; sonando en el 15,3, deslizar 400 px → la vista va al 23,3 y al soltar la grabación sigue
  desde ahí. No probado en un celular real.

### FU. 🎹 Piano con arreglo: acorde que suena, secciones más visibles, sin Melodía/Karaoke; la Estructura marca la que suena
*Origen: PO 2026-11-04 (capturas de la Estructura y del Piano: "que se coloree la sección que está siendo reproducida";
"que no se pueda escoger entre melodía y karaoke (por defecto melodía siempre)"; "en el rectángulo rojo se vea el acorde
que se está tocando (en cifrado latino)"; "la línea amarilla que divide las secciones resalte más y su label 25 % más
grande"; "el dropdown de las secciones muestre siempre la sección activa y sin 'Desde:'").*
- **Plan:** `PIANO/` (con arreglo, también estudiantes): se quita 🎤/🎶 (siempre Melodía); arriba a la derecha, el acorde
  que suena en cifrado latino (Fa♯m, Mi/Sol♯); línea de sección más gruesa y brillante, nombre de 14 → 17,5 px; el menú
  de secciones dice solo el nombre y sigue a la sección que suena; en la vista previa del Editor manda el pulso al
  editor. `ARREGLO/`: la fila de la Estructura que suena se colorea (verde suave).
  - Lugares: Piano del estudiante (`p/?r=`) y vista previa del Editor de Arreglos.
- **Hecho (2026-11-04):** `PIANO/index.html` (grupo 🎤/🎶 oculto: siempre Melodía; `latino()` y recuadro del acorde que
  suena arriba a la derecha; línea de sección 3 px dorada con halo y nombre 17,5 px; opciones del menú solo con el nombre
  y `seccionActiva` lo pone en la que suena —o en la de la vista detenida—; en `?vista=editor` manda `arreglo-pulso`
  cada 0,25 s) y `ARREGLO/index.html` (`marcarSonando`: la fila de la Estructura que suena en verde suave, se apaga al
  detener). Prueba (navegador, arreglo de Coqueta sin cambios): F#m → Fa♯m, E/G# → Mi/Sol♯, Bb7 → Si♭7, Ab/Eb →
  La♭/Mi♭; el botón Melodía/Karaoke no se ve; el menú dice "Estrofa 1 | Coro 1 | …"; sonando en el pulso 98 (c. 25)
  el menú pasa a "Coro 1", la fila "Coro 1" se pinta y el acorde de ahí es Bm; al detener la fila se apaga. No probado
  a la vista (ventana oculta): el recuadro del acorde y la línea dorada.
- **Ajuste FU (PO 2026-11-04, "borra aquellas claves americanas pequeñas"):** `PIANO/` ya no escribe el nombre de cada
  acorde (E, Bm…) sobre su bloque; el que suena queda solo en el recuadro grande en cifrado latino.
- **Ajuste FU (PO 2026-11-04, "te dije que quitaras el botón Melodía… también borra do re mi y pantalla completa…; + y −
  de a 5"):** el botón 🎤 Melodía seguía visible (la regla `body.arreglo .solo-arr { display: flex !important }` le
  ganaba al estilo de la línea): ahora no lleva esa clase y queda oculto, siempre Melodía. En el arreglo se ocultan
  "do re mi" (y los nombres de las notas) y ⛶; en el celular del estudiante (no dentro del editor) la pantalla completa
  y horizontal llega al primer toque, como el Lector. − / + de la velocidad: de a 5 % (50–100 %). El Piano de una
  melodía (sin arreglo) no cambia. Prueba (navegador, vista previa del arreglo de Coqueta): la barra queda ▶ Tocar ·
  secciones · − · + · 🎹 · ✂ Omitir; − − − + = 95 → 90 → 85 → 90 %. No probado en un celular real (pantalla completa).

### FV. ⏳ Piano con arreglo: espera quieto mientras carga la canción, con barra de avance
*Origen: PO 2026-11-04 ("al darle play dice 'cargando…' pero el arreglo empieza a descender; que muestre el mensaje con una
barra de progreso y cuando se cargue todo, recién empiece a avanzar").*
- **Auditoría:** mientras se descargaba la grabación, el pulso se calculaba con un reloj sin empezar (`t0 = 0`) y las
  notas corrían; el piano en sí no sonaba (tickArr esperaba).
- **Hecho (2026-11-04):** `comun/grabacion-tono.js`: `g.cargar(url, x => …)` informa el avance de la descarga (0..1)
  (TEMPO lo usa igual, sin avance); `PIANO/`: `rep.cargando` deja el piano quieto en su punto de partida hasta que la
  grabación suena; el aviso muestra "Cargando la canción…" con barra naranja y "Preparando…" al terminar la descarga;
  ya no se precarga el Karaoke (el arreglo suena siempre con la Melodía). Prueba (navegador, arreglo de Coqueta): al
  apretar ▶ el pulso se queda en −4 con el aviso y la barra (hasta 100 % → "Preparando…"), y recién cuando suena la
  grabación avanza; el aviso desaparece.

### FW. ✈ Compartir una canción (Cantar) aunque la letra no esté sincronizada
*Origen: PO 2026-11-04 ("acabo de agregar Reflections a la biblioteca pero no puedo compartirla, están todos los recursos
publicados"; aprobó también compartir sin sincronizar).*
- **Auditoría:** el ✈ de la Letra solo aparecía con letra publicada **y sincronizada** y un audio publicado; si faltaba
  algo, no aparecía y no decía nada. Reflections: letra (67 líneas) y los dos audios publicados, letra sin sincronizar.
- **Decisión del PO (2026-11-04):** el ✈ de la Letra siempre visible; si falta algo, al tocarlo dice qué; y se puede
  compartir sin sincronizar: el estudiante escucha el audio con la letra completa a la vista (sin el verso que avanza);
  al sincronizarla, el link la sigue solo.
- **Plan:** `REPERTORIO/` (`cancionCompartible` sin exigir la sincronía; `faltaParaCompartir`; ✈ siempre en la Letra) y
  `CANTAR/` (sin tiempos: letra clara, sin marcar versos).
  - Lugares: ficha de la canción en la Biblioteca (✈ de la Letra) y Cantar (`l/?a=`).
- **Hecho (2026-11-04):** `REPERTORIO/index.html`: `faltaParaCompartir` (falta escribir la letra / publicarla / un audio
  publicado) y `cancionCompartible` ya no exige la sincronía; el ✈ de la Letra siempre se ve (su título dice qué falta) y
  al tocarlo, si falta algo, lo avisa; sin sincronizar comparte y avisa que los estudiantes verán la letra completa.
  `CANTAR/index.html`: sin tiempos, la letra se ve clara (no gris) y sin verso que avanza. Prueba (navegador):
  Reflections queda compartible (67 líneas, ninguna con tiempo) y su ficha muestra el ✈ en la Letra; Cantar con una
  letra sin tiempos la muestra completa en claro, en sus estrofas. No se generó el link (escribe el archivo público:
  lo hace el PO al compartir).

### FX. 🖐 Arreglo de piano: digitación de los acordes por mano, tocando cada tecla — HECHA
*Origen: PO 2026-11-05 ("quiero, desde el editor de arreglos, poder modificar la digitación: estos números parecen
digitación pero no los entiendo").*
- **Necesidad:** el profe decide con qué dedos toca la estudiante cada acorde; hoy se escriben en un cuadro de texto
  ("5 3 1", de grave a agudo) que no se entiende, y solo valen para la mano izquierda: en las secciones con 🥁 ritmo los
  acordes van con la mano derecha y sus dedos (1-3-5) se ponen solos, sin poder cambiarlos (`acordeDer`).
- **Plan aprobado (PO 2026-11-05):** en ④ Acordes, cada acorde con **✋ Izquierda / ✋ Derecha**; el teclado muestra
  las notas y los dedos de esa mano (la derecha en su octava de acordes); tocar una tecla del acorde cambia su dedo
  1 → 2 → 3 → 4 → 5; sin cuadro de texto; leyenda fija "1 pulgar · 2 índice · 3 medio · 4 anular · 5 meñique". Los
  dedos de la derecha se guardan en el acorde (`voicings[n].dedosDer`; si no hay, los sugeridos) y llegan al Piano.
  Mover la posición (▼ ▲) o ↺ Recalcular vuelve a los dedos sugeridos de las dos manos.
  - Lugares (regla 11): Editor de Arreglos y Piano del estudiante (lee los dedos de cada nota; no cambia).
- **Hecho (2026-11-05):** `ARREGLO/index.html`: `svgAcorde(ms, dedos, mano)` (izquierda azul, derecha verde; cada tecla
  del acorde con su dedo, `?` si falta, y tocable), `manoAcorde` (qué mano se ve en cada tarjeta, solo en pantalla),
  botones Izquierda / Derecha, clic en una tecla = su dedo +1 (5 → 1), `dedosDerAuto` + `voicings[n].dedosDer` (usado
  por `acordeDer` si calza con las notas); ♪ suena la mano que se ve; leyenda de dedos; sin el cuadro de texto.
  Prueba (navegador, arreglo de COQUETA): Bm izquierda 5-3-1 → tocar la tecla grave → 1-3-1; Derecha (verde, octava de
  acordes) 1-2-5 → tocar la aguda → 1-2-1 y esos dedos van en las notas de la mano derecha del archivo del estudiante;
  los botones caben en las 4 tarjetas. Se dejó el arreglo como estaba (sin guardar los cambios de prueba).

### FY. 🎼 Editor musical: Melodía y Arreglo en una sola app (etapa 1) — HECHA
*Origen: PO 2026-11-05 ("el editor de melodías y el editor de arreglos deberían ser dos partes de una misma app; en
melodías podría editar también para metalófono; y más adelante, el editor de arreglos con melodías y acordes con
rasgueos, para el Lector de tabs").*
- **Necesidad:** para armar el material de una canción hoy se abren dos editores separados (dos pestañas del Workspace),
  cada uno con su propia carga de la canción, su Ficha y su grabación.
- **Auditoría:** `MELODIA/index.html` (recurso `melodia`, MIDI para el Metalófono, `melodia/<id>.json` para el Piano) y
  `ARREGLO/index.html` (recurso `arreglo`, `arreglo/<id>.json`, vista previa = Piano) se abren desde la ficha de la
  canción en la Biblioteca (`abrirEditorMelodia`, `abrirEditorArreglo`: pestañas `melodia:` / `arreglo:` del
  Workspace, con guardado al cerrar `ws-guardar`) y la Melodía también desde el menú + del Workspace (`melodias`, con
  su lista de canciones). Ambas avisan a su ventana de arriba (`ws-abrir` al Entrenador / la Ficha) y usan
  `comun/un-sonido.js` (una sola pestaña suena).
- **Plan propuesto (etapa 1):** página nueva `EDITOR/index.html` = **🎼 Editor musical** de una canción:
  1. Arriba, la canción y sus recursos en dos pestañas propias: **♬ Melodía** y **🎹 Arreglo de piano**; en cada una,
     los recursos de esa clase que ya tiene la canción (para elegir cuál editar) y ＋ Nueva.
  2. Cada pestaña es el editor de hoy, tal cual (por dentro), así nada de lo hecho cambia: mismos recursos, mismos
     archivos, links de estudiantes intactos. Cambiar de pestaña no pierde lo escrito (las dos quedan abiertas).
  3. Al cerrar la pestaña del Workspace se guarda lo pendiente de las dos.
  4. La Biblioteca abre el Editor musical (en la pestaña que corresponda) en vez de los dos editores sueltos; una
     canción = una sola pestaña del Workspace. El menú + "Editor de Melodías" pasa a "🎼 Editor musical" con la lista
     de canciones (y sus melodías y arreglos).
  - Sin cambios en Supabase.
  - Lugares (regla 11): Biblioteca (ficha de la canción: ＋ y ✏️ de Melodía y Arreglo), menú + del Workspace,
    Editor de Melodías y Editor de Arreglos (dentro del nuevo), Ficha / Entrenador que abren desde ellos.
- **Etapas siguientes (a decidir después):** (2) compartir de verdad entre pestañas: la Ficha, la grabación y una sola
  vista previa; que el Arreglo vea la melodía al día. (3) pestaña 🎸 Tablatura: melodía y acordes con rasgueos para
  el Lector.
- **Decisión del PO (2026-11-05):** etapa 1 aprobada tal cual.
- **Hecho (2026-11-05):** `EDITOR/index.html` (pestañas ♬ Melodía / 🎹 Arreglo de piano + selector del recurso de cada
  una con ＋ Nueva; cada pestaña = `MELODIA/` o `ARREGLO/` adentro, creadas al abrirlas y que quedan abiertas;
  cambiar de recurso guarda antes lo pendiente; un recurso nuevo recién guardado aparece solo en la lista;
  `ws-guardar` del Workspace → a los dos editores; los demás avisos `ws-*` de los editores pasan al Workspace;
  `ws-ir { tab, asset }` elige pestaña y recurso; sin canción, lista de canciones con cuántas melodías y arreglos
  tienen; con solo `?asset=` busca su canción). Biblioteca: `abrirEditorMusical(cancion, tab, asset)` (una pestaña
  `editor:<canción>` del Workspace; ＋ y ✏️ de Melodía y Arreglo y "+ Arreglo de piano" la usan). Workspace: la
  entrada del menú + `melodias` pasa a "🎼 Editor musical".
  Prueba (navegador, Workspace): desde la Biblioteca, ✏️ de la melodía Mambo de COQUETA → pestaña "COQUETA · Editor
  musical" en ♬ Melodía con Mambo elegida; ✏️ del arreglo → la misma pestaña (no una segunda) pasa a 🎹 Arreglo con
  "Acompañamiento piano" y la melodía sigue abierta; cerrar pide guardar a los dos editores y responde al instante;
  sin errores.

### FZ. 🎹 Piano de dos octavas para buscar un tono (menú + del Workspace) — HECHA
*Origen: PO 2026-11-05 ("quita [el Piano de estudiantes del menú] y agrega un nuevo Piano: un piano de dos octavas, a
veces necesito buscar un tono o algo; también ahí un botón Crear un arreglo que te lleve al editor musical").*
- **Necesidad:** tener a mano un teclado para encontrar una nota o un tono mientras se prepara material.
- **Decisión del PO (2026-11-05):** la entrada "Piano" del menú + deja de abrir el Piano de estudiantes (que sigue
  abriéndose con 🎹 desde la ficha de la canción y en la vista previa del Arreglo) y abre un piano nuevo de dos
  octavas, con el botón 🎼 Crear un arreglo que abre el Editor musical (lista de canciones).
- **Plan:** `TECLADO/index.html`: dos octavas (parte en Do4), ◀ ▶ para bajar o subir una octava, teclas con su nombre
  (do re mi, ♯), sonido de piano sintetizado (sin base de datos ni internet), se toca con el mouse, el dedo o el
  teclado del computador (A W S E D F T G Y H U J K…), la nota que suena en grande arriba; `comun/un-sonido.js`.
  - Lugares: Workspace (menú +, entrada `piano`). El Piano de estudiantes (`PIANO/`) no cambia.
- **Hecho (2026-11-05):** `TECLADO/index.html` como en el plan; `PC/workspace.html`: la entrada `piano` del menú + abre
  `TECLADO/`. Prueba (navegador, Workspace): 25 teclas do4–do6 con su nombre; la tecla J del computador suena "si4" y
  se ilumina, al soltar se apaga; ▶ → do5–do7, ◀ vuelve; 🎼 Crear un arreglo abre la pestaña del Editor musical con
  su lista de canciones. Sin errores.

### GA. 🎵 2ª voz: un tercer audio de la canción que suena encima de Melodía o Karaoke — HECHA
*Origen: PO 2026-11-05 ("quiero agregar un tercer tipo de audio, de segunda voz, que calza perfectamente con los
tiempos de melodía y de karaoke").*
- **Necesidad:** ensayar a dos voces: el grupo de la 1ª voz canta contra la 2ª (Karaoke + 2ª voz), se oyen las dos
  juntas (Melodía + 2ª voz) o el grupo de la 2ª ensaya con apoyo; en clase y en la casa.
- **Auditoría:** los audios de la canción tienen `rol` ('melodia' | 'karaoke', uno de cada uno por canción; regla
  `repertorio_assets_rol_chk` + índice único `(cancion_id, rol)`). Melodía y Karaoke suenan desde un solo reproductor
  (`comun/dos-grabaciones.js`, deuda ET), decodificadas y leídas muestra a muestra con el `<audio>` como reloj; el tono
  y la velocidad (SoundTouch) se aplican dentro de ese reproductor. Lo usan el Entrenador (`REPERTORIO/`, todas sus
  versiones) y Cantar (`CANTAR/`, archivo público `cancion/<id>.json` con `audios`). La Ficha (`TEMPO/`) y el Arreglo
  (`ARREGLO/`) eligen la Melodía con "el de rol melodía o, si no hay, el primero que no sea karaoke".
- **Decisión del PO (2026-11-05):** la 2ª voz es **un audio con solo la voz** (sin pista) y suena **como capa encima**
  de lo que esté sonando (Melodía o Karaoke), con su botón para prender / apagar y su volumen.
- **Plan:**
  1. Supabase: `rol = 'segunda'` permitido (`supabase/repertorio_audio_segunda.sql`), máx. una por canción (el índice
     único ya lo cuida).
  2. `comun/dos-grabaciones.js`: el reproductor suma una **capa** (`op.capa`, `r.capa(buffer, ganancia)`) leída en la
     misma muestra que la grabación principal, antes del tono y la velocidad: calza exacto, prender / apagar sin golpe.
  3. Biblioteca: "🎵 2ª voz (solo la voz)" al subir y al editar un audio (aviso si dura distinto que la Melodía);
     se ve como "· 🎵 2ª voz" en la ficha; no cuenta como Melodía ni como "otro audio".
  4. Entrenador: botón **🎵 2ª voz** (solo si la canción la tiene; se prepara junto con el Karaoke, misma barra) y su
     volumen al lado (oculto, con su lugar reservado, mientras está apagada). Sigue saltos, loops, velocidad y tono.
  5. Cantar: el link compartido trae la 2ª voz (`audios.segunda`) con su botón 🎵 2ª voz.
  6. Ficha y Arreglo: la 2ª voz no se toma nunca como Melodía.
  - Lugares (regla 11): Entrenador en la Biblioteca, en la sesión del curso, en el Plan, mínimo y en el celular (la
    copia de la Pizarra no suena: no cambia); Cantar; ficha de la canción (subir / editar); Ficha y Arreglo (solo la
    elección de la Melodía).
- **Hecho (2026-11-05):** `supabase/repertorio_audio_segunda.sql` (la regla del rol admite `'segunda'`; **la corre el
  PO** en Supabase: sin ella, subir o marcar una 2ª voz avisa "Falta actualizar Supabase").
  `comun/dos-grabaciones.js`: capa (`op.capa` / `op.capaGanancia`, `r.capa(buffer|null, ganancia)`), sumada en la
  misma muestra antes de SoundTouch, ganancia que se desliza en 25 ms. `REPERTORIO/index.html`: `audioDe(c,
  'segunda')`, `tieneSegunda`, `NOMBRE_ROL`, la 2ª voz nunca es Melodía ni "otro audio"; subir / editar con la opción
  "🎵 2ª voz (solo la voz)" y aviso de duración; "· 🎵 2ª voz" en la ficha; `entPrepararKaraoke` carga las grabaciones
  que haya (Melodía + Karaoke y/o 2ª voz); botón `#ent-btn-segunda` + volumen `#ent-segunda-vol` (oculto con su lugar
  reservado mientras está apagada; en el celular solo el botón), cada canción parte apagada, volumen recordado en el
  equipo (`ent_segunda_vol`); el archivo público de Cantar lleva `audios.segunda`. `CANTAR/index.html`: botón 🎵 2ª voz
  (la cabecera aparece con Karaoke o con 2ª voz). `ARREGLO/` y `TEMPO/`: la 2ª voz no se toma como Melodía.
  Prueba (navegador): reproductor con señales de prueba (Melodía 0,1 → + 2ª voz 0,2 = 0,3; a la mitad = 0,2; cambiar a
  Karaoke la mantiene; al apagarla queda solo el Karaoke). Entrenador con Reflections y una 2ª voz simulada (en memoria,
  sin guardar): el botón espera con la barra mientras se preparan las tres, luego se prende y el volumen aparece en su
  lugar; la 2ª voz no aparece entre los otros audios. Cantar con un archivo simulado: cabecera con 🎤 Melodía y
  🎵 2ª voz, las tres grabaciones preparadas, el botón prende la capa. **Falta:** probarlo con una 2ª voz real (tras
  correr el SQL).
- **Ajuste: equilibrio (PO 2026-11-05, "a veces querré que la segunda suene por sobre la melodía original"):** la
  barra de la 2ª voz pasa a ser de **equilibrio** (0–200, recordada en el equipo, `ent_segunda_eq`): de 0 a la mitad
  sube la 2ª voz; de la mitad al final la 2ª voz queda entera y la Melodía / Karaoke baja hasta 20 % (sin distorsión);
  su título dice cómo quedó ("2ª voz 100 % · Melodía 60 %"). `comun/dos-grabaciones.js`: `op.ganancia` /
  `r.principal(g)` (volumen de la grabación de abajo, se desliza). Solo en el Entrenador del PC (en el celular y en
  Cantar, solo el botón). Prueba (navegador): señales de prueba Melodía 0,1 + 2ª voz 0,2 con la de abajo a 50 % → 0,25,
  a 20 % → 0,22, sin capa → 0,1; La Bicicleta (2ª voz real) en 150 → "2ª voz 100 % · Melodía 60 %".
- **Ajuste: la sesión recuerda el equilibrio (PO 2026-11-05):** en una sesión del Entrenador (curso, Plan, celular) el
  equilibrio de la 2ª voz se guarda en la canción de la sesión (`canciones[n].segundaEq`, junto al tono y la velocidad;
  sin cambios en Supabase: va en el mismo JSON); fuera de una sesión sigue siendo el del equipo. La 2ª voz igual parte
  apagada. Prueba (navegador, sin guardar en Supabase): La Bicicleta en la sesión Séptimo 2026 → 170 queda en su
  ítem; abierta fuera de la sesión vuelve a 100 (equipo); al reabrir la sesión, 170.
- **Ajuste: la sesión recuerda también si queda prendida (PO 2026-11-05):** `canciones[n].segunda` (true / false); al
  abrir la canción en la sesión, la 2ª voz se prende sola apenas está preparada (`entSegundaAlAbrir`); fuera de una
  sesión parte apagada. Prueba (navegador, sin guardar en Supabase): La Bicicleta en Séptimo 2026 parte apagada →
  prenderla queda en su ítem; suelta en la Biblioteca parte apagada; al reabrir la sesión, prendida (botón activo y
  barra a la vista).
- **Ajuste: doble clic al centro (PO 2026-11-05):** doble clic en la barra de equilibrio la deja en la mitad (2ª voz y
  Melodía / Karaoke al 100 %); su título lo dice. Prueba (navegador): barra en 180 → doble clic → 100, el Entrenador
  sigue abierto (el doble clic no llega al del Entrenador).

### GB. 🎵 Versos con 2ª voz marcados en violeta — HECHA
*Origen: PO 2026-11-05 ("necesito marcar la letra de la canción que tiene segunda voz, aquellos versos / estrofas que
tienen segunda voz, con otro color").*
- **Necesidad:** que el curso vea dónde entra la 2ª voz mientras ensaya, en clase y en la casa.
- **Auditoría:** la letra del Entrenador son líneas (`entrenadorLines`, una por línea de `contenido`; `origIdx` = su
  posición). Los colores de clase (coloreados, escondidos) son de la **sesión**; los gestos de clic ya están todos
  ocupados (clic, Alt, Shift, Ctrl, clic derecho). Al editar la letra, los tiempos se reubican por posición (misma
  cantidad de líneas) o por texto (`entSalirEdicion`). La copia de la Pizarra recibe el estado por `espejoEstado`;
  Cantar recibe las líneas en `cancion/<id>.json` (`lineasPublicas`).
- **Decisión del PO (2026-11-05):** propuesta aprobada tal cual:
  1. Cada verso con 2ª voz lleva **una línea violeta a su izquierda** (siempre); con la 2ª voz **prendida**, además su
     **texto en violeta**. Los coloreados de clase mandan sobre el violeta; la línea queda.
  2. Se marca con un modo propio, **🎵 Marcar 2ª voz** (junto a Editar): clic = verso, Ctrl + clic = estrofa, Esc
     termina.
  3. Es un dato de **la canción** (se guarda en la letra), no de la sesión: lo ven todas las sesiones, el Plan, el
     celular, la copia de la Pizarra y Cantar.
  - Fuera por ahora: marcar solo algunas palabras de un verso.
- **Plan:** `supabase/repertorio_letra_segunda_voz.sql` (`repertorio_assets.segunda_voz jsonb`: posiciones de las
  líneas marcadas; lo corre el PO). `REPERTORIO/`: marcas en `entVoz2` (del asset letra), clase `voz2` en el verso,
  modo de marcar, guardado del asset, marcas reubicadas al editar la letra (como los tiempos), copia de la Pizarra
  (`voz2` y `voz2On` en el estado), archivo de Cantar (`v2: 1` en cada línea marcada). `CANTAR/`: la línea violeta y,
  con la 2ª voz prendida, el texto violeta.
  - Lugares (regla 11): Entrenador en la Biblioteca, sesión del curso, Plan, mínimo, celular (solo mirar) y copia de
    la Pizarra; Cantar.
- **Hecho (2026-11-05):** `REPERTORIO/index.html`: `entVoz2` (desde `segunda_voz` de la letra al cargarla),
  clase `voz2` en `entLineSpanHTML` (Scroll y Diapositiva), botón `#ent-btn-voz2` "🎵 Marcar 2ª voz" junto a Editar
  (solo con 2ª voz y la letra abierta; no en el celular), `entMarcarVoz2` / `entToggleVoz2` / `entToggleVoz2Estrofa`
  (sin mover el audio; Esc termina), guardado `update({ segunda_voz })` + archivo de Cantar al día; sin la columna,
  el botón avisa "Falta actualizar Supabase"; al editar la letra las marcas se reubican (por posición o por texto);
  copia de la Pizarra (`voz2`, `voz2On`); `lineasPublicas` pone `v2: 1`; atajo en ⌨. `CANTAR/index.html`: línea
  violeta y texto violeta con 🎵 2ª voz prendida. Prueba (navegador, La Bicicleta, sin guardar en Supabase: el guardado
  simulado): sin la columna avisa; clic en un verso y Ctrl + clic en una estrofa → 5 versos con la línea violeta y el
  audio quieto; Esc termina sin cerrar; con la 2ª voz prendida el texto queda violeta; agregar una línea arriba de la
  letra corre las marcas a los mismos versos; Cantar con un archivo simulado muestra la línea y el violeta.
  **Falta:** correr el SQL y marcar una canción real.

### GC. ⬇ Descargar cualquier recurso de la Biblioteca — HECHA
*Origen: PO 2026-11-05 ("los assets necesito poder descargarlos, hay assets que no puedo descargar").*
- **Auditoría:** en la ficha de la canción el audio no tenía ⬇ (se excluía a propósito) y los recursos sin archivo
  (letra, cifrado, ritmo, Ficha, Arreglo, Cajón) tampoco; los que sí lo tenían usaban `<a download>` hacia Supabase,
  que el navegador ignora por ser otro dominio: abría o reproducía el archivo en vez de bajarlo.
- **Decisión del PO (2026-11-05):** poder descargar todos los recursos.
- **Hecho (2026-11-05):** `REPERTORIO/index.html`: `descargarAsset(id)` — con archivo, el de Storage con `?download=`
  (Supabase lo entrega como descarga, con nombre UTF-8); sin archivo, su contenido (letra y cifrado `.txt`, la letra
  sincronizada además `.lrc`; Ficha, Arreglo y Cajón `.json`; ritmo `.txt`). Nombre = nombre de cortesía
  (`nombreAsset`) + la extensión del archivo (el audio suma su papel: Melodía / Karaoke / 2ª voz). ⬇ en todos los
  recursos de la ficha (también tablaturas y audio) y en la ventana 👁 Ver. Lugares: ficha de la canción (grupos por
  instrumento, tablaturas) y ventana Ver. Prueba (navegador): un recurso de cada tipo (letra, audio, tablatura MXL,
  Ficha, Cajón, Melodía MIDI, Arreglo, Ritmo, Metalófono) arma su descarga con nombre y extensión; el servidor
  responde `Content-Disposition: attachment` con el nombre; La Bicicleta muestra ⬇ en sus 4 recursos.

### GD. ✂ Separar voz y pista en el navegador — PRUEBA
*Origen: PO 2026-11-05 ("Ultimate Vocal Remover… quería agregarlo dentro de profe-apps"; aprobó partir con una prueba).*
- **Necesidad:** sacar de una canción el Karaoke (sin voz) y la voz sola (para la 🎵 2ª voz, deuda GA) sin salir de
  Profe Apps.
- **Auditoría:** UVR (licencia MIT) es una aplicación de escritorio en Python: no se puede meter en la web sin un
  servidor (con costo; descartado). Sus modelos MDX-Net vienen en ONNX y corren en el navegador con
  `onnxruntime-web` (WebGPU si el equipo lo tiene; si no, WASM). Modelo elegido: **Kim_Vocal_2** (66,8 MB, saca la
  voz; la pista = canción − voz), publicado en Hugging Face con permiso para bajarlo desde otra página. Ajustes
  comprobados en Python contra Reflections (Melodía − Karaoke = voz real, 30 s): `n_fft` 7680, `hop` 1024, 3072 bandas
  × 256 cuadros, solapamiento 25 % con ventana de Hann → voz con SDR 16,7 dB y pista 20,7 dB (con `n_fft` 6144, 16,2).
- **Decisión del PO (2026-11-05):** primero una **prueba aparte**, sin tocar la Biblioteca: medir cuánto demora en su
  computador y cómo suena; con eso se decide si entra.
- **Plan de la prueba:** página `SEPARAR/index.html` (sin base de datos propia; lee la lista de canciones con Melodía
  de la Biblioteca o un archivo del computador): baja el modelo una vez (queda guardado en el equipo), separa la
  canción (o solo 30 s, para medir rápido), muestra el avance y el tiempo, y deja escuchar y descargar **Voz** y
  **Pista** (WAV). No sube nada a la Biblioteca.
- **Resultado de la prueba (2026-11-05, computador del PO, 12 núcleos, con WebGPU; panel del navegador oculto):**
  la página funciona hasta el modelo (FFT propia comprobada contra la fórmula directa; 1,8 ms cada una), pero el modelo
  es demasiado pesado para el navegador en este equipo:
  - **Tarjeta gráfica (WebGPU):** ~10 s por segmento (un segmento ≈ 4,4 s de canción) y al segundo segmento Windows
    reinició la tarjeta (`DXGI_ERROR_DEVICE_HUNG`): no termina. La página ahora pasa sola al procesador si pasa eso.
  - **Procesador (WASM, 1 hilo, lo único posible en GitHub Pages sin encabezados especiales):** más de 3 minutos sin
    terminar un segmento (en Python, el mismo modelo con 1 hilo: 12,8 s; con 4 hilos: 4,5 s). Una canción de 3:30
    (~48 segmentos) tardaría más de una hora.
  - Con varios hilos (requiere un truco de service worker para "aislar" la página) se estima ~10 min por canción, y
    el navegador quedaría ocupado todo ese rato.
- **Recomendación al PO:** no seguir dentro de Profe Apps por ahora; usar Ultimate Vocal Remover en el computador y
  subir el resultado como Karaoke / 🎵 2ª voz. La página `SEPARAR/` queda guardada (sin enlaces) como referencia.

### GE. ✂ Extractos y versiones desde Compartir del celular (WhatsApp, grabadora) — HECHA (probada por el PO en el teléfono, 2026-11-07)
*Origen: PO 2026-11-07 ("desde la pwa… audios tipo extracto o versiones, desde audios de wasap o de la grabadora de
sonidos, mediante compartir… seleccionar el extracto dentro del audio recibido (cortar)").*
- **Necesidad:** los audios de la clase llegan por WhatsApp o quedan en la grabadora del teléfono; hoy hay que pasarlos
  al computador para ligarlos a una canción. Desde el celular solo se suben audios (nada de canciones, letras ni
  tablaturas).
- **Auditoría:** la app del celular (`MOVIL/manifest.webmanifest`) no aparece en Compartir (no tiene `share_target`).
  Guardar ya existe: `ArchivosCurso.guardar` con `cancionId`, `uso` (extracto / version), `parte` y curso opcional
  (`contextoId` null), y la canción lo muestra en 🎧 Otros audios. Web Share Target funciona solo en Android (el PO usa
  Android); el iPhone no lo permite.
- **Decisión del PO (2026-11-07):** Compartir → Profe → **✂ Recortar** (forma de onda, inicio y fin arrastrables,
  escuchar el trozo) → canción (obligatoria), Extracto / Versión, parte (extractos), curso opcional ("Sin curso") →
  Guardar; "Cortar otro del mismo audio". Se corta de verdad (archivo nuevo) y en **MP3**, con una copia de `lamejs`
  (libre, LGPL) dentro del proyecto para que funcione sin señal.
- **Plan:** `comun/lame.min.js` (lamejs 1.2.1); `manifest` con `share_target` (POST, archivo `audio`); `sw-movil.js`
  recibe lo compartido, lo deja en el equipo y abre `MOVIL/recortar.html`; esa página también permite elegir un audio
  del teléfono (y sirve para probar en el PC).
- **Hecho (2026-11-07):** `comun/lame.min.js` (lamejs 1.2.1, copia de cdnjs); `MOVIL/manifest.webmanifest` con
  `share_target` (POST multipart a `MOVIL/compartir-audio`, archivo `audio`); `sw-movil.js` (caché `profe-movil-v18`)
  atiende ese POST: guarda el audio en la caché `profe-compartido` (clave `compartido-audio`, nombre en `X-Nombre`) y
  redirige a `MOVIL/recortar.html?compartido=1`. **`MOVIL/recortar.html`**: forma de onda con inicio y fin (tocar o
  arrastrar mueve la manilla más cercana; ‹ › de 0,25 s; 🔍 Acercar al trozo), ▶ Escuchar el trozo, buscador de canción
  (solo canciones de la Biblioteca, obligatoria), Extracto / Versión, parte (sugerencias de `partesDeCancion`), curso
  (Sin curso por defecto; con la clase en curso parte en ese curso y liga la clase); Guardar = MP3 (mono 128 kbps,
  estéreo 160) → `ArchivosCurso.guardar` (`origen: 'celular'`); después ✂ Cortar otro del mismo audio o Listo (borra
  lo compartido). Sin audio compartido, "Elegir un audio" del teléfono. Entrada en el ☰ del inicio del celular
  ("✂ Extracto o versión de una canción"); `recortar.html`, el manifest y `lame.min.js` en la lista de "Cargar versión
  nueva". Lugares: solo el celular (el PC sigue con el formulario de la ficha de la canción).
- **Prueba (navegador, tamaño celular):** el service worker recibe un audio por POST y la página lo abre; arrastrar
  las manillas deja el trozo (3,6 s → 9,2 s), ‹ › y 🔍 funcionan; el MP3 de 5,6 s pesa 89 KB, se vuelve a abrir y
  dura lo mismo (0,4 s en armarlo); el buscador encuentra la canción y trae 23 partes; Versión oculta la parte. No se
  guardó nada en la Biblioteca (la subida es la misma pieza de 📁 Archivos). **Falta:** probar Compartir desde
  WhatsApp y la grabadora en el teléfono (puede requerir reinstalar la app una vez).
- **Ampliación (PO 2026-11-07, "poder hacer loops de esos audios"):** **🔁** en ✂ Recortar (repite el trozo elegido;
  al apagarlo sonando, termina la vuelta y se detiene) y **🔁 Repetir** general en 🎧 Otros audios del Entrenador
  (panel del PC y pantalla del celular; uno solo para el audio o video que suene, recordado en el equipo,
  `ent_oa_loop`). Recomendado uno general en vez de uno por audio: las tarjetas no se recargan y solo suena uno a la vez.
  Prueba (navegador): el trozo de 1 s sigue sonando a los 2,6 s con 🔁 y se detiene al apagarlo; en Otros audios, con
  🔁 el audio vuelve al comienzo al terminar y sigue sonando.
- **Hallazgo (2026-11-07):** "Profe" no aparecía en Compartir de WhatsApp: la app estaba instalada con **Brave**, que en
  Android la deja como acceso directo (sin WebAPK), y Compartir solo funciona con la app instalada desde **Chrome**.
  Solución: desinstalar e instalar desde Chrome (se puede seguir navegando con Brave).
- **Ajuste (PO 2026-11-07, "con el loop hay un silencio… cambia Repetir por Loop"):** el `<audio>` del navegador deja
  un hueco al repetir y el MP3 trae silencio en las puntas. Otros audios suenan ahora con **Web Audio**
  (`EntOaReproductor` en `REPERTORIO/index.html`, mismo uso que un `<audio>`: src, play, pause, currentTime, duration,
  loop y eventos): el audio se baja y decodifica al tocarlo, y el loop va del primer al último sonido (umbral −60 dB),
  sin silencio. El botón dice **🔁 Loop** (también en ✂ Recortar). Los videos siguen con su `<video>`. Prueba
  (navegador): un extracto MP3 de 12,1 s salta 29 ms de silencio inicial, con 🔁 vuelve sin detenerse y sin 🔁 termina
  y queda en 0.
- **Ajuste (PO 2026-11-07):** (1) con un otro audio sonando, la pestaña del Workspace no se pintaba de verde (el
  reproductor no está en la página, ni antes ni ahora con Web Audio): `UnSonido.alDetener` de la Biblioteca cuenta
  también `!entOa.paused`. (2) **✎ en cada extracto o versión** de la ficha de la canción (al pasar el mouse): edita
  ahí mismo su texto (`curso_archivos.parte`, el mismo que muestra 🎧 Otros audios), con las partes de la canción como
  sugerencias; Enter / salir guarda, Esc cancela. La versión muestra su texto antes de "no se comparte". Prueba
  (Workspace): pestaña verde al sonar y se apaga al pausar; ✎ guardó "Texto de prueba ✎" en Supabase y se devolvió a
  "Prueba".

### GF. Navegación Biblioteca ↔ Sesiones, barra de la sesión, teclado del Workspace y Otros audios — HECHA
*Origen: PO 2026-11-07 (pedidos sueltos durante el uso; implementados y subidos uno a uno).*
- **Biblioteca:** sin curso elegido, el botón Practicar dice **🎵 Sesiones** y abre la lista de sesiones (9c999cc); un
  extracto o versión sin curso se guarda directo (antes obligaba a elegir "Sin curso"). **← Biblioteca** en la vista
  Sesiones y **📚** dentro de una sesión (f26a885).
- **Pestaña de paso (opción 1 del PO):** la sesión que abre el Plan (`?practicar=` en una pestaña del Workspace) al
  salir (← / Esc = Sesiones, 📚 = Biblioteca) va a la pestaña Biblioteca fija y se cierra (`ws-salir` →
  `ws-ir {vista}`; 8c35387).
- **Barra de la sesión:** solo el nombre de la sesión, más grande; al pasar el mouse, con la portada de la letra fuera
  de la vista, un cuadro con canción y artista (1548dbe, 803a633).
- **Workspace — teclado:** la pestaña que se ve recibe el teclado (Espacio = play/pausa en el Entrenador) al abrirla y
  al cambiar de pestaña (1933906). **Rompió la clave** (los números iban a la pestaña de atrás): ahora el teclado pasa
  a la pestaña recién al desbloquear (8600b2b).
- **🎧 Otros audios:** tarjetas de alto fijo y barra fácil de tomar y arrastrar, también con el dedo (5858c41). Loop,
  pestaña verde y ✎ del texto: ver GE.
- Lugares: Biblioteca, sesiones del Entrenador (Biblioteca, pestaña del Plan, mínimo y celular para la barra), Workspace.

### GG. Libro — Grupos de trabajo: arrastrar estudiantes y "grupo de 1" — HECHA (falta probar en clase)
*Origen: PO (🐞 Mejoras: Tercero 28/10, Sexto 05/11; Notion "Mejora en libro de clases (pantallazo)" 29/10).
Necesidad: en clase hay estudiantes que trabajan aparte (otra actividad, computadores) y hoy no se les puede ligar
canción ni texto en el Libro; armar grupos solo con casillas es lento.*
- **Decisiones del PO (2026-11-08):** (1) arrastrar un estudiante de **Disponibles** a un grupo lo suma; a la tarjeta
  **＋ Nuevo grupo** crea un grupo con él; (2) **arrastrarlo de vuelta a Disponibles** lo saca del grupo (solo grupos sin
  terminar); (3) "Evaluar individualmente" pasa a **👤 Grupo de 1**: crea un grupo con solo ese estudiante, con su
  nombre de título, al que se le liga canción o texto (lo típico, deuda ER) y se evalúa como cualquier grupo.
- **Alcance:** solo `LIBRO/index.html` (tarjeta Grupos de trabajo de una evaluación). Sin cambios en Supabase.
  Sacar del grupo hace lo mismo que eliminar un grupo con sus integrantes: queda sin grupo y conserva sus valores.
- **Lugares (regla 11):** Libro (pestaña del Plan y 📒 Libros, mismo archivo). La proyección de grupos
  (`comun/libro-proyeccion.js`) muestra el grupo de 1 como un grupo más.
- La evaluación diferenciada (Notion, Media) queda cubierta en buena parte: un grupo de 1 lleva su propio objetivo
  (adecuación) e instrumento.
- **Hecho:** los chips de Disponibles se arrastran (`evalDragStart`); `evalDrop` acepta disponibles; tarjeta
  **＋ Nuevo grupo** al final (`evalDropNuevo`, también desde otro grupo sin terminar); zona Disponibles
  (`evalDropDisponibles`); `crearGrupoCon(ids, nombre)` sale de crear grupo; **👤 Grupo de 1** (`evalGrupoDeUnoSel`).
  Prueba (navegador, Sexto, "Creación de historia de terror", con el guardado simulado para no tocar datos): sumar a
  un grupo, soltar en ＋ Nuevo grupo (crea "Grupo 14"), sacar de vuelta a Disponibles y 👤 Grupo de 1 ("Yolanda",
  con 🎵 Agregar canción o texto…); en Supabase no quedó nada.
- **Ajuste (PO 2026-11-08):** sobran las casillas y los botones "＋ Crear grupo" y "👤 Grupo de 1": los grupos se arman
  **solo arrastrando** (un grupo de 1 = soltar a un estudiante en ＋ Nuevo grupo). La tarjeta **＋ Nuevo grupo va
  primera**, antes de los grupos, para no tener que bajar. Prueba (navegador, Sexto): sin casillas ni botones y
  ＋ Nuevo grupo primera.
- **Ajuste 2 (PO 2026-11-08, interfaz más limpia):** el nombre del grupo ya no se escribe: se pone solo, el primer
  "Grupo N" libre. "Evaluar grupo" dice **Evaluar**; Evaluar, 🗑, 🎵 Agregar canción o texto / ＋ Agregar y el ✕ de cada
  ítem aparecen **solo al pasar el mouse** por el grupo (guardan su espacio). Para sacar a un integrante basta
  **soltarlo fuera de las tarjetas**, en cualquier parte de la página; sobre otra tarjeta cambia de grupo; sobre un
  grupo terminado no pasa nada. Prueba (navegador, Sexto, guardado simulado): sale del grupo soltándolo en el fondo,
  cambia de grupo soltándolo en otra tarjeta, el grupo nuevo se llama "Grupo 15", los botones ocultos y visibles al
  pasar el mouse.
- **Ajuste 3 (PO 2026-11-08):** sin título ni explicación arriba; **＋ Agregar** (canción o texto) va abajo, junto a
  Evaluar y 🗑 (al pasar el mouse); botón **📋 Copiar** (uno para toda la pestaña, junto a "Grupos creados") que copia
  como texto el nombre de la evaluación, cada grupo con sus integrantes y sus canciones o textos, y quienes siguen sin
  grupo (`evalCopiarGrupos`). Prueba (navegador, Sexto): el texto copiado trae los 18 grupos con lo agregado.

### GH. 🎚️ Afinador — cejillo (también negativo) — HECHA (probada por el PO, 2026-11-08: "funciona")
*Origen: PO 2026-11-08 ("agregar un cejillo, también negativo, por si quisiera afinar más grave"). Necesidad:
afinar el instrumento con cejillo o más grave que la afinación estándar, para tocar en otro tono.*
- **Alcance:** en el afinador (`tabs/index.html`), un control **Cejillo − N +** bajo los instrumentos: de −6 a +9
  semitonos; las cuerdas cambian su nota y suenan así. Positivo = "Cejillo en el traste N"; negativo = "N semitonos
  más grave". Se recuerda por instrumento en el equipo; si se abre con una tablatura con capo del mismo instrumento,
  parte en ese capo. Sin cambios en Supabase.
- **Lugares (regla 11):** el afinador del Lector (PC y versión estudiante en el celular) y el afinador solo del menú +
  del Workspace (`?afinador=1`), el mismo código.
- **Hecho:** `afiCejillo` + `afiCambiarCejillo` (botones − / + y teclas + / −); la cuerda que suena sigue sonando con
  el cejillo nuevo. Prueba (navegador, `?afinador=1`): guitarra 0 = Mi Si Sol Re La Mi; +2 = Fa♯ Do♯ La Mi Si Fa♯
  ("Con cejillo en el traste 2"); −2 = Re La Fa Do Sol Re ("2 semitonos más grave"); el ukelele parte en su propio
  valor y al volver a la guitarra se recuerda −2.

### GI. Libro — informe de resultados de un solo estudiante — HECHA (falta probar en uso)
*Origen: PO 2026-11-08 ("generar informes de resultados de evaluaciones, pero individual, por estudiante").*
- **Decisiones del PO:** una evaluación, un estudiante; solo uno a uno (sin "imprimir todos por separado"); para UTP
  (nombre legal APELLIDO, NOMBRE, igual que el informe de resultados de hoy).
- **Alcance:** en la pestaña Estudiantes de una evaluación, un 🖨 al pasar el mouse por el nombre abre el mismo Informe
  de Resultados (encabezado, datos de la evaluación, nota, objetivo, instrumento y resultado por criterio) solo con ese
  estudiante; el PDF se propone con su nombre al final. Solo `LIBRO/index.html`; sin cambios en Supabase.
- **Lugares (regla 11):** Libro (pestaña del Plan y 📒 Libros, mismo archivo).
- **Hecho:** `abrirInformeResultados(notaId)` (sin notaId, todos como antes; título "Estudiante" y nombre legal al
  final del archivo); 🖨 `.est-impr` en cada fila de Estudiantes, visible al pasar el mouse. Prueba (navegador, Sexto,
  "Cantó el gallo con el diablo"): el 🖨 de Zulema abre su informe solo y propone "27-10-26 - 6TO - MÚSICA - RESULTADOS -
  VILLASECA, ZULEMA"; el informe de todos sigue con "Estudiantes (36)" y su nombre de siempre. Después el 🖨 pasó al menú ⋯ de la fila (GJ).
- **Hallazgo (2026-11-08):** en una evaluación **por toques** que además tiene rúbrica (p. ej. "Cantó el gallo con el
  diablo", Sexto) el informe muestra la nota y la rúbrica vacía "incompleta". El PO lo deja **para más adelante** ("por
  ahora no es problema"); anotado en Notion: "Libro: toques del celular como criterio de la rúbrica".

### GJ. Libro — fila del estudiante: menú ⋯ y comentario que se guarda solo — HECHA (falta probar en uso)
*Origen: PO 2026-11-08 (Adela Yrarrázaval, Metalófono "Melodía andina", Cuarto: "había puesto un comentario y ahora
no está"; "resumir todos los botones hover en un menú al final de la fila").*
- **Causa del comentario perdido:** el comentario de la pestaña Estudiantes quedaba solo en la pantalla hasta apretar
  "Guardar notas"; si la página se recargaba (otra pestaña, volver al Libro, otro equipo, reevaluar) se perdía. En
  Supabase no hay rastro de él: no se puede recuperar.
- **Alcance:** (1) el comentario se guarda solo al salir del cuadro (solo esa columna); (2) los botones que aparecían
  al pasar el mouse (Evaluar, No aplica / Aplicar, Reevaluar / Deshacer reevaluación) y el 🖨 del informe individual
  (GI) pasan a un menú **⋯** al final de la fila, visible al pasar el mouse. Solo `LIBRO/index.html`.
- **Lugares (regla 11):** Libro (pestaña del Plan y 📒 Libros).
- **Hecho:** `filaMenu` / `filaMenuItems` (✏️ Evaluar si hay instrumento · 🔁 Reevaluar o ↩ Deshacer reevaluación ·
  🚫 No aplica o ✅ Aplicar · 🖨 Informe de resultados; con la evaluación cerrada, solo el informe); el comentario hace
  `update({ comentario })` al salir del cuadro. Prueba (navegador, Sexto, guardado simulado): el ⋯ de un evaluado
  muestra las 4 opciones; ya no quedan botones sueltos en la celda de nota; escribir un comentario y salir lo manda a
  Supabase solo.
- **Revisión "Melodía andina" (Cuarto, PO 2026-11-08: "creí haberla hecho y no hay datos"):** en Supabase solo Adela
  Yrarrázaval tiene datos, todos del 2026-11-08 (rúbrica 6,7 → reevaluado 6,3, comentario). Los otros 24 nunca tuvieron nota
  ni resultados; la rúbrica y sus 3 criterios y las filas de estudiantes siguen intactas desde el 22/10 (no hubo
  borrado). Las bitácoras de Cuarto no mencionan esa evaluación. Nada que recuperar.
- **Cuadro del comentario (PO 2026-11-09: "no son visualmente consistentes, se cortan; Enter hace salto"):** al editar
  ya no flota encima de la fila (se salía y se cortaba): crece en su mismo lugar, la fila se alarga, tope de 180 px con
  desplazamiento. **Enter** (o Ctrl+Enter, o Esc) termina y guarda; **Mayús+Enter** = nueva línea. Prueba (navegador,
  Sexto, sin guardar): mismo lugar cerrado y abierto, texto largo queda dentro de la celda, Enter sale del cuadro.

### GJ2. Ficha — onda atrasada y cifra de un solo compás — HECHA (falta probar en uso)
*Origen: PO 2026-11-08 ("no calza lo que veo con lo que escucho", "Estrechez de Corazón"; "modificar cifras de compases
pero puntualmente").*
- **Onda atrasada (40c3e95):** la onda se armaba con un pico cada 44 muestras en vez de 44,1 por milésima (a 44,1 kHz):
  se corría ~0,8 s a los 5:40 respecto de lo que suena. Ahora cada pico es una milésima exacta. Solo el dibujo cambió
  (pulsos, clic y 🎯 Ajustar a los golpes estaban bien). Comprobado con ffmpeg: el silencio real va de 5:37,8 a 5:38,6.
- **Cifra de un solo compás (bd3aefe):** el cuadro del cambio de cifra suma **Solo este compás** (parte elegido) / **Hasta
  el final**; "solo" agrega la vuelta a la cifra anterior en el compás siguiente (`TempoMapa.cambiarCifra` con `hasta`);
  en "Cifras:" se ve "(solo)" y la ✕ lo quita entero. La Biblioteca sigue cambiando la cifra de toda la canción.
  Prueba con datos (node): mantener compases / pulsos, hasta el final y con otro cambio justo después.

### GK. ✂ Adaptaciones de la canción (versión recortada) en la Ficha — ETAPAS 1, 2 Y 3 HECHAS (falta probar en uso)
*Origen: PO 2026-11-08 ("una especie de versión recortada de la canción, omitiendo partes, aquí mismo en el
tempomapper"). Necesidad: tocar y cantar una canción más corta (clase, acto) sin editar el audio.*
- **Concepto (PO):** una **Adaptación** es una versión de la canción que se salta partes. **No es lo mismo que ✂ Omitir
  del Arreglo** (FR): ese recorta módulos de un arreglo de un instrumento; un arreglo puede partir de una adaptación y
  además omitir lo suyo (dos niveles). Tampoco es la "Versión" de 📁 Archivos (otra grabación, DU/GE).
- **Decisiones del PO (2026-11-08):** la usan **todas** las apps de la canción (Entrenador, Cantar, Arreglo / Piano…);
  se omite **por secciones y por compases**; **sin exportar MP3**.
- **Propuesta técnica (Claude):** se guarda en la 📋 Ficha de la canción (`contenido` del asset `tempo`, sin tablas
  nuevas): `adaptaciones: [{ id, nombre, omitir: [{ desde, hasta }] }]` en compases (una sección = sus compases). Al
  tocar una adaptación, la grabación original salta esos tramos; `TempoMapa` sabe qué compás suena. En la Ficha: crear,
  nombrar, marcar tramos (secciones con ✕ o arrastrando sobre la onda) y escucharla. Cada app ofrece "Original /
  <adaptación>"; el link de Cantar la lleva.
- **Etapas propuestas:** 1) Ficha (crear y escuchar) · 2) Entrenador y Cantar (la letra salta los versos omitidos) ·
  3) Arreglo y Piano (un arreglo elige su adaptación; su ✂ Omitir sigue aparte).
- **Por decidir:** el nombre visible (Adaptación / Versión recortada / Corte); si una canción sin tempo marcado puede
  tener adaptaciones (por segundos); si la adaptación se elige por curso (sesión del Entrenador) o en cada uso.
- **Decisión del PO (2026-11-08):** "Sí, etapa 1" (nombre visible, sin tempo y "dónde se elige" quedan con la
  recomendación: **Adaptación**; sin tempo se recorta por segundos; se elige en cada uso).
- **Etapa 1 HECHA (2026-11-08, falta probar en uso):** tercer modo **✂ Adaptaciones** en la Ficha (`TEMPO/index.html`):
  elegir / ＋ Nueva / nombre / 🗑 Borrar adaptación y su duración ("Dura 5:58 (completa: 6:30)"); **Omitir secciones**
  (cada sección como botón: omitirla o volver a incluirla); **Tramos omitidos** (c. 119–130 ✕; clic = ir ahí);
  arrastrar sobre la onda crea un tramo (con tempo se ajusta al 1 de los compases; Alt = libre; el primero crea la
  adaptación), arrastrar un borde lo cambia, Supr quita el elegido; tapados en la onda y en la canción entera. ▶ Tocar en
  este modo **salta lo omitido** sin chasquido (`comun/grabacion-tono.js`: `tocar(…, saltos)`, línea "virtual" con
  ~3 ms de fundido en cada junta; `oido`/`aCtx` siguen en segundos de la grabación; `omitido(seg)`); el metrónomo no
  suena en este modo. Datos: `adaptaciones` en la Ficha (`comun/tempo-mapa.js`: `m.adaptaciones`, `m.adaptacion(id)`,
  `TempoMapa.juntarTramos`), en segundos para que valgan sin tempo y no se muevan si se corrigen compases; la Biblioteca
  las conserva al cambiar tonalidad o cifra (pasa por `crear().datos()`). Sin cambios en Supabase.
- **Lugares (regla 11):** `grabacion-tono.js` también lo usan el Piano del estudiante y el Arreglo: sin `saltos` suenan
  igual que antes. Las otras apps aún no ofrecen elegir la adaptación (etapas 2 y 3).
- **Prueba (navegador, "Estrechez de Corazón", sin guardar):** omitir la sección Interludio → tramo c. 119–130, "Dura
  6:07"; tocando desde 3:41, lo que suena pasa de 3:44,2 a 4:07,0 (el Interludio va de 3:44,5 a 4:06,6); arrastrar de
  5:05,3 a 5:12,6 → se ajusta a los compases 163–167 (5:05,5 a 5:12,9); arrastrar su borde → hasta el 1 del compás
  169; Supr lo quita y ↶ Deshacer lo devuelve; al volver a ⏱ Tempo no hay saltos ni se ve la fila ✂.
- **Etapa 2 HECHA (2026-11-08, PO: "sigamos"; falta probar en uso):** el **Entrenador** (Biblioteca, sesión del curso,
  Plan, mínimo, celular: el mismo código) muestra en su barra una lista **✂ Completa / ✂ <adaptación>** si la Ficha de
  la canción tiene adaptaciones; se recuerda por canción en el equipo (`ent_adapt:<id>`). Con una elegida el reproductor
  queda siempre activo y **salta lo omitido en la muestra exacta** (`comun/dos-grabaciones.js`: `saltos` + `alSaltar`,
  la misma línea "virtual" con fundido de ~3 ms que `grabacion-tono.js`; también con tono y velocidad); el `<audio>`
  —reloj de la letra— salta justo cuando se oye (`entSaltarReloj`, sin rehacer el motor) y, si queda dentro de lo
  omitido (clic en un verso, loop, adelantar), pasa al final del tramo. Los versos omitidos van tenues (no los que entran
  menos de 0,5 s antes del final de lo omitido: anacrusa o sincronía adelantada). La copia de la Pizarra recibe la
  adaptación (`adapt`) y atenúa los mismos versos. **Cantar**: `l/?a=&n=&v=<id>` → lee los tramos de la Ficha pública
  (`tempo/<id>.json`), los salta igual, atenúa sus versos y el título dice "Canción · <adaptación>"; si la adaptación ya
  no existe, suena completa. **Compartir**: el ✈ de la Letra suma arriba **✂ Versión** (Canción completa / cada
  adaptación) y el link, el QR y la guía llevan la elegida (`Compartir.abrir(…, { variante })`). Las páginas piden
  `tempo-mapa.js`, `compartir.js(.css)` y `dos-grabaciones.js` con `?v=gk` (una copia vieja de `tempo-mapa.js` en la
  Biblioteca borraría las adaptaciones al cambiar la tonalidad o la cifra). Sin cambios en Supabase.
- **Lugares (regla 11):** Entrenador en todas sus versiones (mismo código; el celular no se probó en un teléfono) ·
  copia de la Pizarra (sin sonido, solo los versos tenues) · Cantar. Sin adaptación elegida todo suena como antes.
- **Prueba (navegador, sin guardar; adaptación de prueba solo en memoria):** "Estrechez de Corazón" con Interludio y
  c. 163–167 omitidos → la lista ✂ aparece con "Completa / Versión corta"; tenue solo "Oh-oh, oh-oh, tu corazón" (5:12,5);
  sonando desde 3:41 el reloj pasa de 3:44 a 4:06,6 justo al cortar, y a 0,8× de 5:05,3 a 5:14,9. Cantar (canción de
  prueba): 3 versos tenues, tocar dentro de lo omitido va a donde sigue, sonando salta de 0:17,1 a 0:31,9. Menú ✈:
  "✂ Versión" con las dos opciones; al elegir la adaptación el link suma `&v=`.
- **Etapa 3 HECHA (2026-11-08, PO: "sigamos con e3"; falta probar en uso):** en el **Editor de Arreglos**, ⑤ Grabación
  suma **✂ Adaptación** (Canción completa / cada adaptación de la Ficha con algo omitido; `A.audio.adaptacion`). El
  arreglo se arma igual sobre la canción completa y, al desplegarlo para el Piano, se **comprime** (`comprimir`): las
  notas y acordes de lo omitido se quitan, todo lo que sigue se corre hacia adelante, las secciones que quedan enteras
  fuera desaparecen y el largo baja; el archivo público lleva `audio.saltos` (segundos) y `audio.adaptacion` (nombre). En
  la Estructura, una sección que la adaptación deja fuera dice "✂ no va en la adaptación"; la duración del arreglo es la
  comprimida. La vista previa trabaja en la línea comprimida y el editor traduce lo que manda (pulso que suena, ✂ Omitir
  y restaurar, tocar desde una sección) a la canción completa (`aReal` / `aComprimido`): el ✂ Omitir del arreglo sigue
  guardándose en su lugar real. **Piano del estudiante** (`PIANO/`): con `audio.saltos` la grabación salta esos tramos
  (`GrabacionTono.tocar(…, saltos)`) y el reloj del piano (pulso ↔ segundo) pasa por los mismos cortes (`pReal` /
  `pComp`): las notas caen seguidas, sin hueco. `PIANO/` y `TEMPO/` piden `grabacion-tono.js` y `tempo-mapa.js` con `?v=gk`.
- **Lugares (regla 11):** Editor de Arreglos (y su vista previa) · Piano del estudiante con arreglo (`p/?r=`). El Piano
  con melodía (`p/?a=`) no cambia (no lleva grabación con mapa).
- **Prueba (navegador, "COQUETA", arreglo "Acompañamiento piano", adaptación de prueba solo en memoria, sin guardar):**
  omitir el Coro 1 (c. 25–40) → la lista ✂ aparece; la Estructura marca "✂ no va en la adaptación"; el despliegue pasa
  de 608 a 544 negras y de 391 a 295 notas, "Dame" 1 queda en el pulso 96 (antes 160); en la vista previa la grabación
  salta de 0:46,5 a 1:11,3 (el corte es 0:46,7 → 1:11,0) mientras el pulso del piano sigue parejo (95,4 → 96,7); un
  ✂ Omitir hecho en la vista previa se guarda en su pulso real (160–168) y se dibuja en el comprimido (96–104).

### GL. Ficha — arrastrar el comienzo de una sección a otro compás (⏱ Tempo) — HECHA (falta probar en uso)
*Origen: PO 2026-11-08 ("poder dragdropear para redefinir dónde empieza una sección; siempre comienza al comienzo de
un compás").*
- **Alcance:** en ⏱ Tempo, arrastrar sobre la **franja de colores de las secciones** (arriba de la onda) mueve el comienzo
  de esa sección; va siempre al 1 de un compás (el más cercano al ratón), entre la sección anterior y la siguiente.
  Funciona también con 🔒 Compases fijos; las líneas de compás no se mueven (arrastrarlas sigue moviendo el compás).
  ↶ Deshacer la devuelve. Solo `TEMPO/index.html`; sin cambios en Supabase.
- **Prueba (navegador, "Estrechez de Corazón", sin guardar):** "Fin intro marcha" del compás 36 al 34 (justo en el 1);
  arrastrada más allá de "Intro marcha" (c. 14) se queda en el 15; compases intactos; ↶ dos veces vuelve al 36.

### GM. ✂ Adaptaciones — apagar compases con Ctrl + clic, sin tocar la estructura — HECHA (falta probar en uso)
*Origen: PO 2026-11-08 ("para hacer una adaptación tengo que destruir la estructura de la canción… quiero omitir secciones
o compases aislados sin destruir la sección original"). El PO había creado secciones ficticias ("Recorte", "marcha tb",
"recrote") para omitir partes de "Intro marcha" en "Estrechez de Corazón". Arrastrar sobre la onda ya omitía sin tocar
las secciones, pero no se notaba. Decisión del PO: "ok" a las dos mejoras propuestas.*
- **Alcance (`TEMPO/index.html`, modo ✂ Adaptaciones):** (1) **un clic en un compás lo apaga o lo vuelve a encender**
  (`alternarTramo`); el cursor se mueve con un clic en la fila de los números de compás (sin tempo marcado, el clic en
  la onda sigue moviendo el cursor); arrastrar sigue omitiendo un tramo y arrastrar el borde lo cambia. (2) En "Omitir
  secciones", una sección con algunos compases apagados se ve **a medias** ("Intro marcha ½", rayada); clic = omitirla
  entera. Las secciones nunca cambian. Sin cambios en Supabase.
- **Prueba (navegador, "Estrechez de Corazón" con la adaptación que guardó el PO, sin guardar):** clic en los compases
  18, 19 y 24 los enciende (estaban apagados) → "c. 20–21", "c. 25–34"; otro clic en el 19 lo apaga → "c. 19–21"; clic en
  la fila de números mueve el cursor al compás 30 sin tocar los tramos; "Recorte ½" y "recrote ½" se ven a medias; el
  número de secciones no cambia.
- **Ajuste (PO 2026-11-08: "tiene que ser Ctrl+clic, clic solo es para navegar con el cursor de audio"):** apagar /
  encender un compás = **Ctrl + clic**; un clic en la onda (también dentro de un tramo) mueve el cursor. Prueba: clic en
  el c. 30 mueve el cursor sin tocar los tramos; Ctrl + clic en el 37 lo apaga ("c. 37") y otro Ctrl + clic lo enciende.
- **Pendiente del PO:** su Ficha guardada aún tiene las secciones ficticias; quitarlas con ✕ (Intro marcha vuelve a
  cubrirlo todo) y apagar los compases con clic.

### GN. Entrenador — el reproductor no volvía en una canción sin letra (con audio) — HECHA
*Origen: PO 2026-11-08 ("en una misma sesión, tras una canción sin audio el reproductor se esconde y al ir a una canción
sin letra pero con audio no se muestra").*
- **Causa:** "sin audio" (deuda DB) se recalculaba solo al cargar un recurso (letra, tablatura…); una canción sin
  ningún recurso se saltaba ese paso y heredaba el "sin audio" de la anterior.
- **Arreglo:** `entRenderChips` lo recalcula también cuando la canción no tiene recursos. Solo `REPERTORIO/index.html`.
- **Lugares (regla 11):** Entrenador en todas sus versiones (mismo código).
- **Prueba (navegador):** "Llorarás" (letra sin audio) → reproductor oculto; luego "A media luz" (audio sin letra) →
  reproductor visible; igual desde la sesión y desde la Biblioteca.

### GO. Biblioteca — un extracto seguía sonando al entrar al Entrenador — HECHA
*Origen: PO 2026-11-08 ("en la pantalla principal de la Biblioteca reproduzco un extracto, le doy a ▶ Ver letra y en
el Entrenador sigue sonando").*
- **Arreglo:** `callarBiblioteca()` detiene todo audio o video de la Biblioteca (extractos y versiones de la ficha, la
  vista de un audio) al abrir el Entrenador (`abrirEntrenador` y `abrirEntrenadorConConfig`). Solo `REPERTORIO/index.html`.
- **Prueba (navegador):** ficha de "Sin Sentimiento", extracto sonando (1,6 s) → ▶ Ver letra → el extracto queda en pausa.

### GP. Entrenador — 🧩 Estructura también en una canción sin letra — HECHA
*Origen: PO 2026-11-08 ("hay canciones con estructura en su ficha que no muestran el 🧩 en el Entrenador").*
- **Causa:** el menú 🧩 se armaba solo con una letra abierta; "Ven a bailar" (Ficha con 9 secciones, sin letra) no lo mostraba.
- **Arreglo:** `entCalcularSecciones` arma la lista 🧩 siempre que la Ficha tenga secciones (las etiquetas sobre los
  versos siguen pidiendo letra sincronizada) y se calcula también en la pantalla "Esta canción no tiene letra".
  Solo `REPERTORIO/index.html`.
- **Lugares (regla 11):** Entrenador en todas sus versiones (mismo código; en el celular, el 🧩 de su barra).
- **Prueba (navegador):** "Ven a bailar" → 🧩 visible, 9 secciones; tocar "Inter a marcha" salta el audio a 0:41.

### GQ. ⌨ Anotar rápido — Ctrl + Shift + 7 en cualquier parte (PC) — HECHA
*Origen: PO 2026-11-08 ("en cualquier parte, con un atajo aparece un cuadro abajo a la derecha donde agregar cualquier
pendiente, prueba, apoderado, ensayo, bug, mejora; sin curso queda en General").*
- **Decisiones del PO (2026-11-08):** atajo único **Ctrl + Shift + 7** en todos lados, también dentro de campos de
  texto · sin comando = **pendiente** · curso: parte **adivinado** (pestaña abierta o clase en curso; si no, General) con
  un selector para cambiarlo, y también se puede **escribir** al comienzo ("5° traer guitarras") · apoderado:
  **`/apod estudiante: motivo`**, eligiendo al estudiante de la lista del curso; en General se busca en todos los
  cursos y la cita queda en el curso del estudiante · tras Enter el cuadro **se cierra solo** y queda un **aviso** de qué
  se creó y dónde; **clic en el aviso lleva allí** (la clase en el Plan, el Dashboard en su pestaña, 🐞 Mejoras…).
- **Plan técnico:** pieza nueva `comun/anotar.js` (cuadro abajo a la derecha, Enter anota, Esc cierra, aviso de dónde
  quedó). Vive en el **Workspace**, que escucha el atajo también dentro de sus pestañas (y de las pestañas dentro de
  otras, p. ej. Ritmos → Cajón) sin tocar cada app. Usa `Pendientes.desdeTexto` (pendiente, /msj, /ensayo, /prueba,
  /bug, /mejora: lo mismo que ya hace el editor por bloques) y `Apoderados` (se le agrega crear + lista de estudiantes).
  Sin cambios en Supabase.
- **Lugares (regla 11):** todo el Workspace PC (cualquier pestaña). El celular queda fuera.
- **Hecho:** `comun/anotar.js` (nuevo) + `PC/workspace.html` (carga Supabase, Pendientes y Apoderados; curso sugerido =
  el de la pestaña, el abierto en Cursos o el de la clase en curso; el aviso abre el Plan de esa clase, el Dashboard en
  su pestaña Todos / ✉️ / 🎭 / 👪, o 🐞 Mejoras en Cursos) + `comun/apoderados.js` (expone `crear`, `alumnos`,
  `contextosConAlumnos`). El curso escrito se reconoce por su nombre ("quinto", "kids", "cuerdas") o "5°" / "5to"
  (un número solo no, para que "1 hora…" no sea Primero). Un pendiente con curso va a su próxima clase sin contar la de
  hoy si ya se dio o está en curso. Estudiantes: cada palabra escrita es el comienzo de una del nombre.
- **Prueba (navegador, sin guardar: escrituras anuladas):** atajo desde dentro del Dashboard y de Cursos (parte con
  Tercero, el curso abierto); "5° traer guitarras" → Quinto, clase del jue 12/11, el aviso abre ese Plan; /pdte kids /
  castigadas, /ensayo 7mo, /msj, /prueba, /bug; "1 hora de ensayo" queda General; /apod en General busca en todos los
  cursos (la cita queda en el curso del estudiante), Tab elige; avisos → Dashboard ✉️ y 👪, 🐞 Mejoras en Cursos.
- **Ajuste (PO 2026-11-08):** en el computador del PO, Ctrl + Shift + 7 no llega a la página (ni en Brave ni en
  Chrome; con teclas reales en el panel de pruebas sí funcionaba): el atajo pasa a **Ctrl + Shift + Ñ** (el 7 sigue
  aceptado).

### GR. Libro — Resultados de a uno, con flechas — HECHA (falta probar en uso)
*Origen: PO 2026-11-09 ("moverme flecha abajo/izquierda y arriba/derecha para retroceder/avanzar en el listado, que se
muestre solo un estudiante, en grande, con su nota … buscar por nombre/apellido que siga funcionando").*
- **Alcance:** pestaña Resultados de una evaluación (no la de "por toques"). Solo `LIBRO/index.html`.
- **Hecho:** se ve un solo estudiante en grande (nombre, grupo, ausente hoy, notas anteriores y su nota o
  Pendiente / No aplica) con ◀ ▶ y "N de M". En el buscador, ← / ↓ retroceden y → / ↑ avanzan en el orden del Libro
  (A–Z o 1–N); escribir nombre o apellido deja solo los que coinciden y las flechas recorren esos; Esc borra la
  búsqueda y se sigue desde el estudiante a la vista. La proyección no cambia (sigue mostrando solo pendientes).
- **Lugares (regla 11):** Libro (pestaña del Plan y 📒 Libros).
- **Prueba (navegador, Sexto, "Lectura rítmica en 6/8"):** parte en el 1 de 36; → ↑ avanzan, ↓ ← retroceden y se
  detienen en el primero; "agus" → 2 coincidencias recorribles; un apellido → 1; al borrar sigue en 6 de 36.
- **Ajuste (🐞 Mejoras, PO 2026-11-09):** "Resultados" y "Estudiantes" pasan a ser **una sola pestaña Resultados** con
  vistas **📋 Lista** (la tabla del curso de siempre) · **🔍 De a uno** (la vista grande con flechas) y, en las
  evaluaciones **por toques**, **👆 Toques** (la tabla de toques con la nota editable a mano). La vista grande también
  sirve en las por toques (muestra los toques del estudiante). Se recuerda la vista en el equipo; quien tenía guardada
  la pestaña Estudiantes entra a Resultados · Lista. La proyección de Resultados sigue mostrando solo pendientes en
  cualquier vista. Prueba (navegador, Sexto): normal → Lista / De a uno; "Cantó el gallo" (por toques) → De a uno con
  "0 toques 7,0", Toques con su tabla, Lista con la tabla del curso. La otra mejora anotada (evaluar a un estudiante
  con otra rúbrica, caso Eloísa Yrarrázaval) quedó en el Backlog de Notion.
- **Ajuste (PO 2026-11-09):** en 🔍 De a uno, bajo el estudiante, su **comentario** (el mismo de la columna Comentario
  de 📋 Lista), editable ahí: se guarda al salir del cuadro, Enter termina y Mayús+Enter = nueva línea; la Lista y su
  filtro 💬 quedan al día. Sin comentario se ve solo "(comentario)" tenue. Prueba (navegador, guardado simulado): lo
  enviado es `{ comentario }`, la Lista muestra el texto nuevo, un comentario largo crece sin cortarse.

### GS. Libro — grupos de trabajo: sin ausentes al proyectar y el grupo nuevo primero — HECHA (falta probar en uso)
*Origen: 🐞 Mejoras, PO 2026-11-10 (Sexto: "al proyectar grupos de trabajo en la pizarra, no se muestran las personas
ausentes del día, no deberían mostrarse"; "cuando hago un nuevo grupo por dragdrop … debería quedar ese grupo como
primer grupo").*
- **Hecho:** (1) la proyección de Grupos de trabajo deja fuera a los ausentes del día (Pasar lista) en los grupos, en
  el grupo que se arma y en los sin grupo; en la pantalla del profe se siguen viendo con su marca. (2) Los grupos se
  muestran del más nuevo al más antiguo, junto a ＋ Nuevo grupo (también en la Pizarra); "📋 Copiar" sigue del Grupo 1
  en adelante. Solo `LIBRO/index.html`.
- **Lugares (regla 11):** Libro (pestaña del Plan y 📒 Libros) y su proyección en la Pizarra. El celular (Evaluar)
  sigue con los grupos en orden de creación (no tiene ＋ Nuevo grupo).
- **Prueba (navegador, Sexto, "Lectura rítmica en 6/8"):** orden ＋ Nuevo grupo, Grupo 9 … Grupo 1; con un integrante
  del Grupo 1 marcado ausente, la proyección muestra 4 de sus 5 integrantes y no lo nombra.
- Las otras dos notas del día (analizador de registros vocales; "/rep" para pedir canciones) quedaron en Notion.

### GT. 🙋 Canciones pedidas sin curso: "/rep" en Anotar rápido y Pedir canción desde los grupos del Libro — HECHA (falta probar en uso)
*Origen: 🐞 Mejoras, PO 2026-11-10 ("un comando /rep para pedir canción … que quede sin curso asignado"; "en agregar
canciones a grupos de trabajo … si la canción no existe, un botón que llame a la misma función pedir canción").
DECISIÓN del PO 2026-11-10: "quedan en una lista general, sin curso".*
- **Auditoría:** los pedidos de hoy viven dentro de la sesión del Entrenador de un curso
  (`repertorio_sesiones_entrenamiento.pedidos`); "Cargar" crea la canción y la deja en esa sesión. Un pedido sin
  curso no tiene sesión donde ir.
- **Hecho (sin tocar la estructura de Supabase):** la lista general son filas de `pendientes` con categoría
  **`pedido_cancion`**, del contexto General (como ✉️ Mensajes y 🎭 Ensayos): activo = pedida, completado = cargada,
  descartado = descartada. Pieza nueva **`comun/pedidos-cancion.js`** (`PedidosCancion`: crear, listar, cargada,
  descartar, partes "Canción - Artista"). Lugares:
  1. ⌨ Anotar rápido (Ctrl + Shift + Ñ): **`/rep canción - artista`** → la lista general (sin curso, aunque se
     escriba un curso); el aviso lleva a la página de pedidos de la Biblioteca.
  2. Libro → Grupos de trabajo → ＋ Agregar: si lo buscado no está en la Biblioteca, **🙋 Pedir "…"** lo anota en la
     lista general y lo deja como ítem de texto del grupo.
  3. Biblioteca → "+ Canción" (página de pedidos): arriba, **🌐 Sin curso**, con Cargar (abre la canción nueva con
     nombre y artista ya escritos; al guardar, el pedido queda cargado) y Descartar.
- **Lugares (regla 11):** Workspace (Anotar rápido), Libro (pestaña del Plan y 📒 Libros), Biblioteca. Los pedidos
  por curso del Entrenador (🙋 Pedir canción) siguen igual.
- **Prueba (navegador, datos simulados; la lectura real de la lista funciona y hoy está vacía):** Anotar rápido con
  "/rep 1999 - Prince" → pista "🙋 Canción pedida · lista general, sin curso" (el 1999 no se toma como curso), pide
  "1999 - Prince" y el aviso lleva a la Biblioteca; Libro → ＋ Agregar con algo que no existe → 🙋 Pedir "…", pide y
  lo deja como ítem del grupo (con una canción existente no aparece); Biblioteca → 🌐 Sin curso arriba, Cargar abre la
  canción nueva con nombre y artista separados y al guardar el pedido queda cargado.

### GU. Planificaciones — 📑 Usar en otro curso — HECHA (falta probar en uso)
*Origen: PO 2026-11-10 ("que en Planificaciones pueda reutilizar una planificación de un curso, en otro").
DECISIÓN del PO 2026-11-10: opción desde la planificación de origen (no desde la celda vacía).*
- **Auditoría:** cada planificación es una fila de `planificaciones` (curso + año + meses, `relato` + `campos`), única
  por curso + año + meses. La rúbrica de cierre vive en el Libro (`libro_evaluaciones.planificacion_id`).
- **Alcance:** en 🗓️ Planificaciones, el menú del 📄 (👁 Ver · ⬇ Descargar) y la ventana Ver suman **📑 Usar en otro
  curso**: se elige el curso (1°–8°) y los meses (parten iguales); se crea una planificación nueva en ese curso con el
  relato y los campos de la original y se abre en el editor. Si ese curso ya tiene una en alguno de esos meses, se
  avisa y no se pisa. No se copia la rúbrica de cierre. Los OA quedan los de la original (se revisan a mano o con
  ✨ Generar). Sin cambios en Supabase.
- **Lugares (regla 11):** solo 🗓️ Planificaciones (menú del 📄 y ventana Ver).
- **Prueba (navegador, guardado simulado):** menú del 📄 con 👁 Ver · ⬇ Descargar · 📑 Usar en otro curso; 6° Sep → 5°
  Sep avisa "Quinto básico ya tiene una planificación en Sep–Oct" y no crea nada; 6° Sep → 5° Dic crea la fila con
  relato y campos de la original y abre el editor en 5° · Diciembre con "✓ Copiada de Sexto básico · revisa los OA";
  desde la ventana Ver abre la misma ventana.

### GV. Entrenador — 🎸 Bajo: escuchar la línea de bajo — HECHA (probada por el PO; ajuste de fondo en uso)
*Origen: PO 2026-11-10 ("un botón que me permita cambiar, en el audio que esté sonando (excepto extractos),
ecualización y pitch … recorte agresivo de frecuencias altas y medias, dejar solo graves, y un pitch de 12 o 24
semitonos, para escuchar la línea limpiamente"). DECISIÓN del PO 2026-11-10: aprobado el plan propuesto.*
- **Auditoría:** Melodía, Karaoke y 2ª voz suenan por el reproductor de `comun/dos-grabaciones.js` (con SoundTouch para
  tono y velocidad) → ganancia de volumen → salida; el Pitch del Entrenador hoy va de −6 a +6 y no se ve en el celular.
  Los extractos y versiones (🎧) suenan por otro reproductor.
- **Alcance:** botón **🎸 Bajo** al lado de Pitch: un clic corta todo sobre los graves (~200 Hz, filtro empinado) y
  sube el tono **+12**; un **▾** al lado elige **+12 / +24** y el corte (más o menos graves). Se suma al Pitch elegido,
  sigue la velocidad, los loops y las adaptaciones ✂. No toca extractos ni versiones. Se apaga al cambiar de canción
  y no se guarda. Solo en el computador (en el celular no, igual que el Pitch). Sin cambios en Supabase.
- **Hecho:** `REPERTORIO/index.html`: el reproductor sale a una entrada fija; con 🎸 Bajo prendido pasa por 4 pasabajos
  seguidos + un pasaaltos a 30 Hz y un refuerzo de volumen (×1,6), con el corte corrido según el tono (200 Hz +12 →
  400 Hz). El tono que recibe SoundTouch = Pitch + Bajo. ▾ abre +12 / +24 y el corte (80–500 Hz).
- **Lugares (regla 11):** Entrenador del PC en todas sus versiones (Biblioteca, sesión del curso, Plan, mínimo); la
  copia de la Pizarra no suena; en el celular queda oculto (como el Pitch).
- **Prueba (navegador, canción real):** prendido, el reproductor sube una octava (SoundTouch a ×2), el corte queda
  en 400 Hz y lo de 2–5 kHz desaparece (−214 dB contra −72 dB en 100–400 Hz); +24 → corte 800 Hz; con Pitch +2 →
  tono 26; apagado vuelve a tono 0; al cambiar de canción se apaga solo; sin errores.
- **Ajuste (PO 2026-11-10, "se entiende la línea pero no sé en qué parte de la canción estoy"):** con 🎸 Bajo prendido
  suena de fondo la canción original (el `<audio>` que hace de reloj, sin filtro ni tono, con la Melodía) al **25 %**
  del volumen; el ▾ suma una barra 🎵 de 0 a 60 %. Prueba: prendido → `<audio>` sin silenciar a 0,25 (40 % → 0,4) y
  el reproductor del bajo a ×2; apagado → vuelve a 1.
- **Ajuste 2 (PO 2026-11-10, "no están sincronizados, la línea de bajo va primero"):** el fondo ya no es el `<audio>`
  (que sale con más demora) sino un segundo reproductor de `comun/dos-grabaciones.js` con la misma grabación, el mismo
  reloj y los mismos saltos (y la velocidad), unido al del bajo (`entUnirMotores`: Melodía/Karaoke, 2ª voz, detener).
  SoundTouch adelanta su salida (golpe de prueba: 34–72 ms en +12); `entStAdelanto(tono, vel)` lo mide una vez por
  tono y velocidad y el motor lee desde un poco antes (`op.adelanto`, nuevo en `dos-grabaciones.js`, `?v=gv`; sin él,
  todo igual que antes: Cantar no cambia). Prueba con golpes graves cada 1 s grabando las dos salidas: sin compensar
  −34 a −72 ms; compensado, +1 a +4 ms (+12). +24 queda compensado con su medición (52 ms) pero sin la prueba de punta
  a punta (el panel del navegador quedó oculto).

### GW. Entrenador — 📋 Ficha de la canción desde el Entrenador — HECHA (probada por el PO; falta el mínimo del Plan)
*Origen: PO 2026-11-10 ("un botón para ir a la ficha de la canción desde el entrenador, aunque no la tenga, para desde
allí acceder a crearla"). DECISIÓN del PO 2026-11-10: aprobado el plan propuesto.*
- **Auditoría:** la Ficha (`TEMPO/index.html?cancion=<id>`) ya abre una canción sin Ficha y la crea al guardar; la
  Biblioteca la abre como pestaña `tempo:<id>` del Workspace. El Entrenador mínimo del Plan vive dentro del Plan, que
  no pasaba al Workspace lo que el mínimo pedía abrir.
- **Alcance:** botón **📋** al lado de 🧩 en la barra del Entrenador, siempre visible: abre la Ficha (o la deja lista
  para crearla) en su pestaña del Workspace; el título dice "Ficha de la canción" o "Crear la ficha de la canción".
  En el mínimo del Plan, el Plan pasa el pedido al Workspace. No aparece en el celular ni en la copia de la Pizarra.
- **Hecho:** `REPERTORIO/index.html` (botón 📋, `entAbrirFicha`, título según tenga Ficha; oculto en celular y en la
  copia de la Pizarra) y `PORTAL/index.html` (el Plan pasa al Workspace el `ws-abrir` del Entrenador mínimo).
- **Lugares (regla 11):** Entrenador de la Biblioteca y de la sesión del curso (pestaña Biblioteca del Workspace) y
  Entrenador mínimo del Plan (vía el Plan); suelto, abre una pestaña del navegador.
- **Prueba (navegador):** canción con Ficha → título "Ficha de la canción"; sin Ficha → "Crear la ficha de la
  canción"; en el Workspace, 📋 abre la pestaña "Llorarás · Ficha" (canción sin Ficha) lista para elegir tonalidad,
  cifra y secciones. El paso por el Plan (Entrenador mínimo) no se probó en el navegador.

### GX. Extractos — 🧩 sección de la Estructura, 📝 nota breve y orden de la canción — HECHA (probada por el PO)
*Origen: PO 2026-11-10 ("para los extractos de audio … poder linkear a una sección determinada de la estructura de la
canción, poder agregar … una nota breve de texto; … se ordenarían por el orden de la estructura de la canción (excepto
aquellos extractos que no estén ligados a alguna sección, no es obligatorio)"). DECISIÓN del PO 2026-11-10: solo
extractos (no versiones); la nota va más chica, debajo y en cursiva; autoriza el cambio en Supabase.*
- **Auditoría:** los extractos son filas de `curso_archivos` (uso `extracto`, `cancion_id`) con un texto `parte`
  (sugerido de las secciones) y se ordenaban cuando ese texto coincidía con el nombre de una sección de la Ficha. Se
  ven en la ficha de la canción (Biblioteca) y en 🎧 Otros audios del Entrenador (PC y celular).
- **Alcance:** dos columnas nuevas (`supabase/medios_seccion_nota.sql`): `seccion_seg` (segundo donde empieza la
  sección de la Ficha; las repetidas se distinguen por su minuto) y `nota`. En la ficha de la canción, cada extracto
  suma 🧩 (elegir la sección) y 📝 (nota), y muestra su sección y su nota (más chica, en cursiva). Orden: los ligados,
  en el orden de la Estructura; los demás, después. Un extracto antiguo cuyo texto coincide con una sección cuenta como
  ligado a ella. 🎧 Otros audios muestra sección y nota en el mismo orden. Queda para después: elegir la sección al
  recortar desde el celular.
- **Hecho:** `REPERTORIO/index.html`: `seccionesFicha(c)` (secciones de la Ficha en orden, las repetidas con su
  minuto) y `seccionDeMedio(f, secs)` (por `seccion_seg`, con 1,5 s de tolerancia si la sección se movió; si no, por
  el texto: nombre igual o el más largo con que empieza). Ficha de la canción: 🧩 y 📝 al pasar el mouse en cada
  extracto (selector y campo en la misma fila; Esc deja igual), sección en naranjo y nota en cursiva debajo; orden por
  la Estructura y los no ligados después. 🎧 Otros audios (PC y celular): sección y nota en una línea bajo la barra,
  mismo orden. Sin las columnas, guardar avisa "Falta actualizar Supabase (medios_seccion_nota.sql)".
- **Lugares (regla 11):** ficha de la canción (Biblioteca) y 🎧 Otros audios del Entrenador (todas sus versiones, PC y
  celular). 📁 Archivos del curso sigue mostrando solo la parte (no se pidió). Al recortar desde el celular: después.
- **Prueba (navegador, "Sin Sentimiento", extractos simulados):** orden Intro → Coro → Mambo 1 → sin sección; "Coro:
  segunda voz" (antiguo, sin sección) cuenta como Coro; el selector ofrece las 20 secciones; elegir Coro guarda
  `seccion_seg = 153.458` y la nota guarda `nota`; la versión no muestra sección ni nota; 🎧 igual. Sin errores.
- **Supabase:** el PO corrió `supabase/medios_seccion_nota.sql` (2026-11-10); las columnas responden. Commit `62b6e11` (subido).
- **Ajuste (PO 2026-11-10, "no era en la biblioteca, era en el entrenador"):** 🧩 y 📝 también en 🎧 Otros audios del
  Entrenador del PC (al pasar el mouse por la tarjeta de un extracto): selector de sección y nota en la misma tarjeta;
  al guardar la lista se vuelve a leer y ordenar (el que suena sigue marcado) y la ficha de la canción abierta se pone
  al día. Las teclas del Entrenador no actúan mientras se escribe. En el celular sigue solo para mirar. Prueba
  (simulada): elegir Coro y escribir la nota guardan y el extracto pasa entre Intro y Mambo 1.
- **Ajuste 2 (PO 2026-11-10):** en 🎧 la sección del extracto es un enlace: toca la grabación de la canción desde
  5 s antes de esa sección (para entrar a tiempo; detiene el extracto y la letra salta ahí; en el celular vuelve a la
  letra). Prueba: "🧩 Mambo 1" (197,9 s) parte en 192,9 s y suena.
- **Ajuste 3 (PO 2026-11-10):** en la ficha de la canción (Biblioteca) se quitan los botones 🧩 y 📝 de los extractos
  (se editan desde 🎧 del Entrenador; la sección y la nota se siguen viendo) y la fecha; ✎ "Cambiar el texto de este
  audio" pasa a ✏️ fijo junto a ▶ y 🗑 (como el lápiz de la Letra). El ✏️ que abría 📁 Archivos del curso pasa a 📁.

### GY. Entrenador — versiones de la canción en la barra grande (▾ junto a Melodía) — HECHA (falta probar en uso; celular corregido)
*Origen: PO 2026-11-10 ("en el caso de versiones (de Otros audios) quiero poder tener como opción también reproducirlas
por la barra de audio grande del Entrenador, como si se promovieran a opción principal"). DECISIÓN del PO 2026-11-10
(preguntas previas): el botón Melodía sigue alternando Melodía ↔ Karaoke y suma una flecha ▾ (como 🎸 Bajo) con un
menú para elegir una versión; aparecen todas las versiones de audio (o video, su sonido; no los enlaces de YouTube /
Drive); con una versión sonando la letra queda quieta (sin resaltar ni avanzar sola; se recorre a mano); siguen la
velocidad, el Pitch y 🎸 Bajo; también en el celular.*
- **Auditoría:** el `<audio>` del Entrenador es el reloj (letra, loops, saltos) y suena la Melodía; con Karaoke o tono,
  suena el reproductor de `comun/dos-grabaciones.js` con la grabación elegida. Las versiones son `curso_archivos`
  (uso `version`, bucket `curso-archivos`) y hoy solo se oyen en 🎧 Otros audios.
- **Alcance:** elegir una versión cambia el `<audio>` y el reproductor a esa grabación (desde el comienzo, sigue
  tocando si tocaba); la letra no sigue el tiempo ni mueve el audio al tocar un verso o con ↑ ↓; loops, ✂
  adaptaciones, 2ª voz y saltos a secciones no aplican (los saltos a una sección vuelven a la grabación original). Volver
  = elegir Melodía o Karaoke en el menú o clic en el botón. Al cambiar de canción, vuelve a la Melodía. Sin cambios en
  Supabase.
- **Hecho:** `REPERTORIO/index.html`: grupo `#ent-audio-grupo` (botón Melodía/Karaoke + ▾, visible con Karaoke o con
  versiones; el ▾ solo si hay versiones); `entMenuAudio` (Canción: Melodía, Karaoke · Versiones: cada una con su curso);
  `entElegirVersion` (cambia el `<audio>` y la fuente del reproductor: `entFuenteAudio`, que `entActivarPitch` y
  `entPitchCambiarBuffer` usan; `entPitchCargarBuffer` acepta `url`); con versión: `entSaltos` null, sin 2ª voz, ✂
  oculto (lugar reservado), loops avisan "son de la grabación original", la letra no sigue el tiempo y tocar un verso o
  ↑ ↓ no mueven el audio; 🧩 Estructura y la sección de un extracto vuelven solos a la grabación original. Corregido en
  la prueba: el botón y la lista de otros audios se pedían uno al otro sin fin (`entPintarBotonAudio` aparte).
- **Lugares (regla 11):** Entrenador en todas sus versiones (Biblioteca, sesión, Plan, mínimo) y el del celular (el
  grupo no se oculta ahí). La copia de la Pizarra no suena.
- **Prueba (navegador):** "Cuéntales mi amor" (sin Karaoke, una versión de audio real): aparece ▾ con "🎙 cuentales";
  elegirla cambia la grabación (5:45) y suena; 🎸 Bajo la toma (reproductor a ×2 con la versión); volver deja la
  Melodía. "Sin Sentimiento" (letra sincronizada, versión simulada): la letra no se marca sola, clic en un verso y ↓ no
  mueven el audio, el loop no se prende, ✂ queda oculto.
- **Corrección (PO 2026-11-11, celular: "la flechita no muestra nada"):** en el celular todo lo que cuelga del `body`
  fuera del Entrenador queda oculto; el menú ▾ se colgaba ahí. Se exceptúa `#ent-audio-pop`. Prueba (`?movil=1`,
  "Cuéntales mi amor"): el menú se ve con "🎤 Melodía" y "🎙 cuentales".

### GZ. Biblioteca — 🎶 Crear karaoke: separar la voz en el mismo computador — HECHA (falta que el PO guarde y escuche uno real)
*Origen: PO 2026-11-11 ("incluir un motor de ultimate vocal remover para tener en la misma app la posibilidad de crear
karaokes, que los mp3 generados sean livianos"). DECISIÓN del PO 2026-11-11 (plan aprobado): botón 🎶 Crear karaoke en
la ficha de la canción (solo PC, solo si no tiene Karaoke), parte de la Melodía, se escucha antes de guardar y se guarda
como el Karaoke de la canción en MP3 de 128 kbps. Fuera de esta etapa: 2ª voz desde la voz separada y recomprimir los
karaokes ya subidos.*
- **Auditoría:** los audios de la canción son `repertorio_assets` (`tipo = 'audio'`, `rol` melodia | karaoke | segunda,
  uno de cada uno); `comun/lame.min.js` ya codifica MP3 (lo usa ✂ Recortar del celular). Sin servidor ni pago: la
  separación corre en el navegador con **onnxruntime-web** (CDN jsDelivr, versión fija) y el modelo
  **UVR-MDX-NET-Inst_HQ_3** (equipo UVR; 67 MB, ONNX; parámetros de UVR: n_fft 6144, hop 1024, dim_f 3072, dim_t 256;
  salida = la parte instrumental). El modelo se descarga de Hugging Face (permite pedirlo desde la página) la primera vez y
  queda guardado en el equipo (Cache del navegador). GitHub Pages no permite hilos de WASM: se usa WebGPU si existe.
- **PENDIENTE (V1):** el repositorio de modelos de UVR no declara licencia (la app UVR es MIT); para uso personal no hay
  problema, para la V1 comercial hay que confirmarlo o cambiar de modelo.
- **Supabase:** sin cambios (se crea un recurso de audio con `rol = 'karaoke'` como al subirlo a mano).
- **Estado al pausar (2026-11-12, sin commit):** `comun/separador-voz.js` + `comun/separador-voz-worker.js` (separa
  trozos de ~6 s en varios Workers en paralelo, WASM de 1 hilo cada uno; une con fundido; adelanta 1105 muestras por el
  retraso del MP3 de lamejs) y en `REPERTORIO/index.html` el botón 🎶 en la Melodía + cuadro `#kar-panel` (`karCrear`,
  `karGuardar`). Probado: la separación funciona (en 30 s de "Cuéntales mi amor" la voz se quita donde se canta y en las
  pausas queda casi igual). **WebGPU descartado:** en la gráfica Intel del PC del PO Windows la reinicia a mitad
  (DXGI_ERROR_DEVICE_HUNG). WASM de 1 hilo: ~40 s por trozo; con 4 hilos ~12 s. **Falta:** medir la versión con varios
  Workers (tiempo y memoria), probar el botón y el guardado de punta a punta, y que el PO escuche un karaoke.
  Estimado: ~2 min de trabajo por minuto de canción en el PC del PO.
- **Próximo paso (DECISIÓN del PO 2026-11-12):** auditar lo implementado para ver si funciona y, si no, arreglarlo. Ojo:
  durante la prueba el PO cerró el computador y pudo quedar sin internet; parte de los cuelgues (incluido el de la
  gráfica) pueden venir de ahí y no del motor: volver a probar con el equipo despierto y con señal antes de concluir.
- **Auditoría y cierre (2026-11-12):** con el equipo despierto y con señal, todo funcionó. Motor final: el primer Worker
  descarga el modelo (una vez, Cache del navegador) y abre la sesión; luego se abren más Workers (núcleos − 2, máx. 6)
  que se reparten los trozos; WASM de 1 hilo cada uno (GitHub Pages no da hilos compartidos; WebGPU descartado por el
  cuelgue de la gráfica Intel). Corregido: el MP3 de lamejs sonaba 25 ms tarde (1105 muestras sin dato de retraso):
  ahora se adelanta y calza exacto con la Melodía (desfase medido 0). **Pruebas:** 30 s de "Cuéntales mi amor" con 6
  procesos: ~1,5 min de separación (~2 min de trabajo por minuto de canción en el PC del PO), 469 KB (128 kbps), la voz
  baja donde se canta y en las pausas queda casi igual; en la Biblioteca, 🎶 aparece solo en la Melodía sin Karaoke, el
  cuadro muestra las fases, la barra y el resultado para escuchar con Descartar / Guardar como Karaoke. No se guardó un
  karaoke de prueba (sería un recurso real a medias): el primer guardado lo hace el PO.
- **Lugares (regla 11):** pieza nueva usada solo en la ficha de la canción de la Biblioteca (PC); anotada en
  `LUGARES_DE_USO.md`.
- **Ajuste (PO 2026-11-12, "incluye este botón también en el header del entrenador, para las canciones que no tienen
  karaoke"):** botón 🎶 en la barra del Entrenador, junto a Melodía, solo en el PC y si la canción tiene Melodía y no
  Karaoke (todas las versiones del PC: Biblioteca, sesión, Plan, mínimo). Abre el mismo cuadro, que con el Entrenador
  abierto queda sobre su reproductor; al guardar, el Entrenador abierto prepara el Karaoke y el botón desaparece.
  Prueba: visible en "Cuéntales mi amor", oculto en "Milagro de Amor" (tiene Karaoke); el clic abre el cuadro.

### HA. Entrenador y Cantar — 🎤 Voz: mezcla entre Melodía y Karaoke — HECHA (falta probar en uso)
*Origen: PO 2026-11-12 ("quiero la posibilidad de mezclar el karaoke y la melodía original de manera de no hacer una
transición tan drástica… suena la melodía original o no, y quiero mezcla"). DECISIÓN del PO 2026-11-12 (plan aprobado):
barra 🎤 Voz 0–100 % en el menú ▾ del botón Melodía (100 = Melodía, 0 = Karaoke, entre medio suenan las dos en la misma
muestra); el botón sigue alternando pero con un fundido de 1 s y muestra la mezcla ("🎤 40 %"); en el Entrenador (todas
sus versiones, también el celular) y en Cantar; sigue con velocidad, Pitch, 2ª voz y Bajo. Sin Supabase.*
- **Auditoría:** `comun/dos-grabaciones.js` lee la grabación de abajo y suma una capa encima (2ª voz) con volumen que se
  desliza; cambiar Melodía ↔ Karaoke es cambiar la de abajo con fundido de 25 ms. Falta una segunda capa (la voz original
  y la 2ª voz pueden sonar juntas) y fundidos más largos.
- **Alcance:** el reproductor gana `mezcla(buffer, ganancia, segundos)` (otra capa) y `principal(ganancia, segundos)`
  con la duración del deslizamiento. Con Karaoke listo, abajo suena el Karaoke (1 − voz) y encima la Melodía (voz).
  Cada canción sigue abriendo en Melodía (100 %).
- **Hecho:** `comun/dos-grabaciones.js` (?v=ha): capas en una lista (2ª voz y mezcla), `mezcla()` y `seg` en `capa`,
  `principal` y `mezcla` (deslizamiento de 1 unidad por `seg`). `REPERTORIO/index.html`: `entVoz`, `entMezclaActiva`,
  `entOpcMotor` (capas + volumen de abajo para los dos motores, también el fondo de 🎸 Bajo), `entPonerVoz`, `entAplicarSegunda(seg)`;
  con Karaoke listo la grabación de abajo es el Karaoke (`entAudioAsset`); el ▾ aparece también solo con Karaoke y su menú
  lleva la barra 🎤 Voz (paso 5 %); el botón dice Melodía / Karaoke / "🎤 40 %" y su clic va al otro extremo en 1 s; cada
  canción abre en Melodía. `CANTAR/index.html`: barra 🎤 Voz a la vista junto al botón (para el estudiante) y el mismo
  fundido de 1 s.
- **Pruebas (navegador):** reproductor con dos tonos: 60/40 exacto y fundido parejo. Entrenador, "La Verdad" en un tramo
  cantado (peso medido de cada grabación en lo que suena): voz 100 → Melodía 0,92 / Karaoke 0,05; 50 → 0,43 / 0,54;
  0 → 0 / 0,97; clic a Karaoke y de vuelta a Melodía con fundido, sin cortes. Menú a la vista en PC y celular (`?movil=1`,
  "Milagro de Amor"). Cantar (`?a=` de "Milagro de Amor", celular): la barra aparece al quedar listas las grabaciones, 30 %
  → "🎤 30 %", el botón alterna con la barra al día. Sin probar: mezcla junto a 🎸 Bajo y a la 2ª voz (mismo cálculo).
- **Lugares (regla 11):** Entrenador en todas sus versiones (Biblioteca, sesión, Plan, mínimo, celular; la copia de la
  Pizarra no suena) y Cantar.

### HB. Libro — las canciones de los grupos de trabajo abren el Entrenador — HECHA (falta probar en uso)
*Origen y DECISIÓN del PO 2026-11-12: "esas canciones deberían ser links al entrenador para mostrar las canciones; si hay
una clase del curso que coincide con el curso que se ve en el libro en el plan abierta (no necesariamente 'clase en
curso') se abre en esa clase, en el entrenador embebido; y si no, en un entrenador dentro de la biblioteca".*
- **Auditoría:** el Libro (también dentro de 📒 Libros, que reenvía los mensajes `ws-*` al Workspace) muestra las
  canciones del grupo como texto (`tipicoHTML`). El Workspace sabe qué Plan está abierto: cada pestaña de Plan guarda su
  clase (`CURSO|fecha`). El Plan ya abre una canción en el **Entrenador mínimo** (así se llama el embebido:
  `abrirMini`, sobre Presentación + Vista previa). La Biblioteca (pestaña fija) ya atiende `ws-ir { practicar, cancion }`.
- **Alcance:** clic en una canción del grupo → mensaje `ws-entrenador { ctx, cancion }` al Workspace. Si hay un Plan
  abierto de ese curso (si hay varios, el de la clase en curso o el último abierto), se va a esa pestaña y abre la canción
  en su Entrenador mínimo (`ws-ir { cancion }`). Si no, va a la Biblioteca: la sesión del curso en esa canción si la
  tiene; si no, el Entrenador de la Biblioteca. El Libro suelto (fuera del Workspace) abre la Biblioteca en otra
  pestaña. Sin Supabase.
- **Hecho:** `LIBRO/index.html` (`tipAbrirCancion`, canción del grupo subrayada al pasar el mouse); `PC/workspace.html`
  (mensaje `ws-entrenador`); `PORTAL/index.html` (`ws-ir { cancion }` → `abrirMini`); `REPERTORIO/index.html`
  (`ws-ir { cancion, ctx }`: la sesión del curso si tiene la canción; si no, cierra lo abierto y abre el Entrenador).
  Si la Biblioteca no estuviera abierta, se abre con `?cancion=`.
- **Prueba (Workspace local, 📒 Libros en 8°):** sin Plan abierto, "Para No Verte Más" (del repertorio de 8°) abre la
  sesión "Octavo 2026" en esa canción y "La Verdad" (fuera del curso) el Entrenador de la Biblioteca, fuera de la sesión
  (corregido en la prueba: antes quedaba colgada de la sesión). Con el Plan de 8° del 12-11 abierto, la canción se abre
  en su Entrenador mínimo y el Workspace pasa a esa pestaña. Sin probar: dos Planes del mismo curso abiertos (elige el
  de la clase en curso o el último).
- **Lugares (regla 11):** Libro dentro de 📒 Libros y en su propia pestaña (los dos hablan con el Workspace).

### HC. Arreglo de piano — arreglos sobre una ✂ adaptación (Estructura recortada) — HECHA (2026-11-13)
*Origen: PO 2026-11-12 ("necesito poder hacer arreglos de piano pero en base a adaptaciones (el caso de estrechez de
corazón y la adaptación para las castigadas)"). Auditoría: el Arreglo ya sigue una adaptación (⑤ Grabación → ✂
Adaptación, GK etapa 3: lo omitido no suena ni se ve), pero la ③ Estructura muestra las secciones con su largo completo:
en "Estrechez de Corazón" / "Castigadas 2026" (5 tramos omitidos) cuatro cortes caen en mitad de una sección (p. ej.
Intro marcha, 25 compases, quedan ~10) y una secuencia de los compases que suenan sale "≠ compases".*
- **Plan aprobado por el PO (2026-11-12):** elegir la adaptación en ① Base; la ③ Estructura muestra la canción recortada
  (omitidas completas no aparecen; recortadas con ✂ y sus compases reales); la secuencia se reparte solo en los compases
  que suenan; vista previa y Piano igual que hoy; sin Supabase.
- **En espera:** el PO armó su arreglo de Estrechez para las Castigadas con el modelo actual (secuencias de la sección
  completa). Se le preguntó si el cambio aplica solo a arreglos nuevos (o activado a mano) para no correr los acordes del
  suyo (recomendación de Claude); sin respuesta aún.
- **Hecho (2026-11-13):** el PO escribe las secuencias leyendo la adaptación de corrido, así que aplica a todo arreglo con
  adaptación (también al suyo). Con ✂ Adaptación elegida (sigue en ⑤ Grabación), cada sección de la ③ Estructura cuenta
  solo los compases que suenan (`compasesQueSuenan`: un compás suena si su mitad no cae en un tramo omitido) y
  `desplegar()` reparte la secuencia, el ritmo y la melodía copiada de corrido en esos compases. La Estructura muestra
  "✂ 18 de 35" y compara la secuencia con los que suenan. Probado con Estrechez / Castigadas 2026: Coro 2 = 18 compases
  (163–179 + el 197), su secuencia tiene 14. Lugares: solo el editor del Arreglo (el Piano recibe el archivo ya armado).
- **Mano de los acordes (2026-11-13, pedido del PO):** en ④ Acordes, "Sin ritmo, los acordes van con la mano izquierda /
  derecha" (`A.manoAcordes`, en el contenido del arreglo). Con derecha, las secciones sin ritmo tocan cada acorde en la
  octava de los acordes con los dedos de la derecha (`acordeDer`), y las tarjetas muestran solo la derecha. Antes los
  botones Izquierda / Derecha de cada tarjeta solo cambiaban la vista.
- **Acorde que suena, resaltado (2026-11-13, pedido del PO):** mientras toca la vista previa, el acorde que suena se
  resalta en verde dentro del texto de su secuencia (`dondeSuena` + `posicionesTexto`; fondo detrás del cuadro, que ahora
  crece con su texto); al detenerse queda marcado el último, para revisar ahí. Sigue la adaptación (HC) y las repeticiones.
- **Ctrl + clic en un acorde (2026-11-13, pedido del PO):** la vista previa toca desde ese acorde. Si la secuencia suena
  en varios lugares, va al que se está escuchando (o al último escuchado), si no al siguiente, si no al primero
  (`lugaresSonido`). Clic simple sigue siendo para escribir; editar mientras suena no corta la vista previa (probado).
- **Arreglo previo (2026-11-12, ee36014, subido):** Guardar quedaba deshabilitado en arreglos con Ficha (el orden manual
  queda vacío cuando manda la Estructura). Ahora basta con tener secuencias (`hayAlgo`). El PO iba a recargar para
  recuperar su borrador (localStorage `arreglo_borrador:nuevo:<cancion>`) y guardarlo; sin confirmar.
- **Otro arreglo del día (d2c8d5f, subido):** en la Ficha de la canción, { } y + cambian la velocidad en vivo
  (`GrabacionTono.velocidad`, `comun/grabacion-tono.js?v=hc`), sin el retroceso que hacía al reiniciar.

### HD. Ficha de la canción — identidad fija de cada sección (el Arreglo no pierde sus secuencias) — HECHA
*Origen: PO 2026-11-13 (tras explicarle que el Arreglo reconoce las secciones por nombre + n° de vez: renombrar o agregar
una sección que se repite corría o perdía las secuencias). Además: la Coda agregada a Estrechez no aparecía en el Arreglo.*
- **Hecho (2026-11-13):** cada sección de la Ficha lleva `id` (en `repertorio_assets.contenido` y `tempo/<id>.json`; sin
  Supabase). `comun/tempo-mapa.js` lo conserva (`?v=hd` en todas las páginas); la Ficha (TEMPO) lo crea al guardar y lo
  mantiene al renombrar. El Arreglo reconoce la sección por `fid` y, en las de antes, por nombre + n° de vez; al guardar
  fija las `fid`. Probado: renombrar el Coro 2 y agregar un Coro antes deja cada secuencia en su lugar.
- **Coda:** quedaba después del último pulso marcado (369,96 s; la Coda empieza en 371,25 s), sin compás. Ahora la
  ③ Estructura avisa qué secciones no tienen tempo marcado. Falta que el PO marque el pulso de la Coda en la Ficha.
- **Ojo:** las secciones reciben su `id` la próxima vez que se guarda la Ficha de cada canción.

### HE. Arreglo de piano — acorde que dura varios compases ("_") — HECHA
*Origen: PO 2026-11-13 ("quiero poder dejar un acorde más largo que un compás… por ahora compases enteros").*
- **Hecho (2026-11-13):** un compás que es solo `_` deja sonando el acorde anterior un compás más, sin volver a tocarlo
  (`A / _ / _ / E`: La dura tres compases). Sin ritmo se alarga la nota; con 🥁 ritmo el ritmo sigue con ese acorde.
  Si un corte de la adaptación queda entremedio, se vuelve a tocar. El resaltado marca el `_` mientras suena. Dentro de
  un compás con otros acordes, `_` = repetir (como `%`). Sigue: duraciones menores a un compás.

### HF. Editor de arreglos con pestañas por instrumento — paso 1: 🪘 Cajón — HECHO (2026-11-13)
*Origen: PO 2026-11-13 ("quiero poder hacer, en la misma lógica, para la misma adaptación, un arreglo de cajón para la
misma canción; a futuro arreglos para piano, metalófono, cajón, guitarra, ukelele, bajo para una misma canción y/o
adaptación"; "el editor de arreglos debería tener pestañas para todos los instrumentos, para cualquier arreglo, y al
entrar a la pestaña se edita").*
- **Auditoría:** el Cajón guarda ritmos sueltos (`tipo = 'cajon'`: cifra, división, 1–8 compases, golpes `"c:t"` a
  480 ticks por negra, mano) que se repiten en bucle, con su propio reloj; no sigue la grabación. El Arreglo de piano
  ya sigue la Estructura de la Ficha, la adaptación (HC) y la grabación (`GrabacionTono`, mapa de tempo).
- **Plan aprobado por el PO (2026-11-13):** un arreglo = un recurso con una parte por instrumento; el Editor de
  arreglos tiene pestañas 🎹 Piano · 🪘 Cajón (después guitarra, ukelele, bajo, metalófono). Comparten Base, Estructura
  de la Ficha, adaptación y grabación. Cajón: a cada sección de la Estructura un ritmo 🪘 (de la canción o de los
  estilos; se copia al arreglo), uno nuevo, o silencio; se repite de corrido en los compases que suenan. Vista previa:
  la figura del cajón tocando junto a la grabación. Guardar y compartir con el estudiante. Sin Supabase.
  Después: remates/quiebres; los acordes pasan a ser de la canción cuando llegue el segundo instrumento con acordes.
- **Hecho (2026-11-13):** el Editor de arreglos (`ARREGLO/`, pestaña 🎼 Arreglo del Editor musical) tiene pestañas
  🎹 Piano · 🪘 Cajón. La parte del cajón va en el mismo recurso (`A.cajon = { ritmos: { <id>: { nombre, r } }, sec:
  { <id de sección o nombre#n>: <id> } }`): a cada sección de la Ficha un ritmo 🪘 de la canción o de los estilos (copia;
  ↻ trae los cambios del original; aviso si su cifra ≠ la del arreglo), repetido de corrido en los compases que suenan.
  El Cajón tiene un modo arreglo (`?vista=arreglo` por mensaje; estudiante `?modo=alumno&r=<id>`, link corto `c/?r=&n=`):
  figura + cinta + 🎤 Melodía / 🎶 Karaoke + "Ir a…" sección; golpes en segundos de la grabación (`GrabacionTono`,
  salta la adaptación). El archivo público `arreglo/<id>.json` lleva `cajon`. Biblioteca: 🪘 en el arreglo publicado
  comparte la parte del cajón (mismo plazo que el piano). Probado con Estrechez / Castigadas (Cumbia y Cueca en los coros).
  Sin probar: un estudiante real con el link (requiere guardar el arreglo).
- **Crear y editar ahí mismo (2026-11-13, pedido del PO):** cada sección del 🪘 Cajón tiene ＋ / ✏️, que abre el
  programador del Cajón en una ventana sobre el arreglo (`CAJON-PERUANO/?dentro=1`; avisa cada cambio con
  `cajon-prog` y el guardado con `cajon-guardado`). La vista previa toca cada cambio con la grabación. Un ritmo de la
  canción se edita; uno de un estilo se edita como variación nueva de la canción (el estilo no se toca). "Listo" guarda
  en la Biblioteca (protocolo `ws-guardar`); si se cierra sin guardar, la sección vuelve a su ritmo de antes.
  Probado sin guardar (variación de Cumbia en el Coro 2); el guardado en la Biblioteca queda para que lo pruebe el PO.

### HG. Todo se pone al día solo (Biblioteca, Entrenador, Ficha, Editor musical, Cajón, estudiantes) — PRINCIPIO APROBADO, PASO 1 HECHO (2026-11-13)
*Origen: PO 2026-11-13 ("esto debería ser un principio de actualización entre todos los elementos de la biblioteca y el
entrenador y la ficha y el editor de arreglos"; "en general creo que se deberían actualizar solos"; sobre las copias:
"empiezo a escribir un arreglo, no alcanzo a terminarlo, pero lo entrego y luego termino, por lo que creo que debería
actualizarse solo").*
- **Auditoría (2026-11-13):** no se pisan (cada uno guarda lo suyo), pero no se enteran: la Ficha lee la letra solo al
  abrirse; el Entrenador no repinta las secciones de la Ficha con la canción abierta (la Biblioteca recarga con
  `TiempoReal`, pero espera a que se cierre el Entrenador y su "foto" no mira el contenido de la Ficha); el arreglo copia
  melodía y ritmos; su archivo del estudiante se rehace solo al guardar el arreglo.
- **Principio (DECISIÓN del PO):** regla 12 de CLAUDE.md §4.
- **Paso 1 aprobado por el PO (2026-11-13)**, con aviso cada vez que se rehace lo de los estudiantes y 📌 Fijar por arreglo.
- **Hecho (2026-11-13):** pieza `comun/al-dia.js` (`AlDia`, `?v=hg`): BroadcastChannel `profe-al-dia` (mismo equipo) +
  Realtime de `repertorio_assets` (otros equipos). Avisan al guardar: Ficha (TEMPO y la línea de la Biblioteca), letra del
  Entrenador, Cajón, Editor de Melodías, Arreglo. Escuchan: la Ficha (vuelve a leer la letra), el Entrenador (repinta las
  secciones sin cortar el audio; editando o sincronizando, al terminar), el Editor de arreglos (Ficha; copias de melodía y
  ritmos siguen solas a su original, también al abrir; el mismo arreglo guardado en otro lado se recarga si no hay cambios
  sin guardar). `AlDia.rehacerArreglos`: al guardar la Ficha, un ritmo o una melodía, cada arreglo que los usa (de la
  canción o con su copia, no 📌 fijado) se abre escondido (`ARREGLO/?rehacer=1`, sin borrador), sigue a sus originales,
  guarda si cambió y rehace `arreglo/<id>.json`; toast "Se pusieron al día N arreglos". 📌 en la barra del arreglo
  (`A.fijo`). Probado: copia de ritmo traída sola y no traída con 📌; Ficha relee la letra; Entrenador repinta las
  secciones; rehacer de un arreglo inexistente no escribe nada (un archivo de prueba que sí se alcanzó a escribir se borró).
  Sin probar: el rehacer real sobre un arreglo del PO (escribe su archivo de estudiantes).
- **Siguen (paso 2):** Cantar y la letra; avisar antes de borrar algo que otro usa; el resto de la Biblioteca.

### HH. Cifra 1/4 en todo el sistema — HECHA (2026-11-16)
*Origen: PO 2026-11-16 ("quiero poder tener el compás de 1/4 en el tempomapper, lo que implicaría todo el editor de arreglos").*
- **Alcance aprobado:** 1/4 entra a las cifras del sistema (`TempoMapa.CIFRAS` en `comun/tempo-mapa.js` y la copia del
  Cajón), contado en negras (1 pulso por compás). Vale para la canción entera o para un compás suelto (cambio de cifra).
  Sin Supabase. Lugares: Ficha (TEMPO), Biblioteca (ficha), Editor de arreglos (piano y cajón), Melodías, Cajón,
  Metrónomo (RITMOS), Piano del estudiante, Lector (sincronía con la canción).
- **Hecho (2026-11-16):** 1/4 en `TempoMapa.CIFRAS` (`tempo-mapa.js?v=hh` en las 8 páginas) y en la copia del Cajón. En los
  ritmos del Arreglo, en 1/4 queda "Negra" + "Corcheas" (sin "Negras" repetido). Probado: mapa con compases de 1/4 y
  cambio a 4/4 (segundos y compases correctos); cambiar un compás suelto a 1/4 en la Ficha (los dos modos); Metrónomo
  tocando en 1/4; Cajón (cuadrícula de una negra por compás); Arreglo y Melodías aceptan 1/4.
- **Paso 2 — compás suelto (PO 2026-11-16: "un compás suelto"), hecho:** el Editor de arreglos usaba una sola cifra para
  toda la canción; un cambio de cifra a mitad (1/4 o 2/4 en una canción en 4/4) corría todo lo de después. Ahora, si el
  arreglo va en la cifra de la canción, dónde empieza y cuánto dura cada compás sale del mapa de la Ficha
  (`negDeCompas`, `largoEn`). En el compás corto: el acorde dura lo que el compás; el 🥁 ritmo y el 🪘 cajón tocan solo
  el comienzo de su compás; la melodía sigue de corrido; `_` alarga lo que dura ese compás. El archivo de estudiantes
  lleva `barras` (comienzo de cada compás) cuando hay compases disparejos, y el Piano dibuja ahí las líneas de compás.
  Si el arreglo está en otra cifra que la canción ("≠ canción"), sigue como antes (todos los compases iguales).
  Probado con una canción 4/4 con un 1/4 en el compás 3: acordes, bajo, ritmo, melodía, cajón, resaltado del acorde
  que suena, líneas del Piano; canción toda en 4/4 y sin Ficha quedan igual que antes.
  Sin probar: con una canción real del PO y su grabación.

### HI. Arreglo de cajón — adelante / atrás en la canción — HECHA (2026-11-16)
*Origen: PO 2026-11-16, editando el arreglo de cajón de Dinosaurio Anacleto (4° básico, con adaptación): "necesito poder
navegar hacia adelante o atrás en la canción, en el visor del arreglo para el cajón".*
- **Hecho:** en el Cajón con arreglo (vista previa del Editor `?vista=arreglo` y estudiante `c/?r=`): ⏪ ⏩ a los lados
  de ▶ y ← → saltan un compás (los omitidos por la adaptación no cuentan); arrastrar la cinta mueve la canción (mouse o
  dedo). Sonando sigue sonando desde ahí; en pausa solo se mueve. Probado con datos de prueba (saltos, adaptación,
  arrastre). Sin probar: con la grabación real.

### HJ. Editor de arreglos — pestaña 🎵 Metalófono (con la grabación y la adaptación) — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "quiero hacer un arreglo de metalófono ahora para la misma canción (Dinosaurio Anacleto, 4°
básico 2026)… también sería para la adaptación". Eligió la opción B (pestaña en el Editor de arreglos) en vez de una
Melodía suelta para el Metalófono (que suena sin grabación ni adaptación).*
- **Auditoría:** el Editor de arreglos ya tiene pestañas 🎹 Piano · 🪘 Cajón (HF): por sección de la Ficha se elige un
  ritmo (copia que se pone al día, HG) y el Cajón lo toca con la grabación (`GrabacionTono`), salta lo omitido por la
  adaptación y se comparte (`c/?r=`). El Metalófono de estudiantes hoy solo toca un MIDI suelto con Tone.js, sin
  grabación ni mapa de tempo; sus placas van de La5 a La7 (MIDI 81–105). Las Melodías de la canción (Editor de
  Melodías) no saben en qué compás de la canción empiezan.
- **Propuesta:** pestaña 🎵 Metalófono: por sección de la Ficha, una Melodía de la canción (copia que sigue a su
  original) y desde qué compás de la melodía; secciones sin melodía = el metalófono descansa. Se corre de octava hasta
  caber en las placas. Vista previa = el Metalófono (`?vista=arreglo`) con la grabación; estudiante
  `?modo=alumno&r=<id>` (link corto `m/?r=&n=`), lee la parte `metalofono` de `arreglo/<id>.json`: la grabación suena,
  las placas se iluminan y suenan (con botón para apagar su sonido), ⏪ ⏩ por compás. Sin Supabase. El modo profesor del
  Metalófono y el link `m/?a=` no cambian.
- **Aprobada por el PO (2026-11-16) y hecha:** `A.metal = { mels: { <melodía>: copia { etiqueta, tonalidad, notas } },
  sec: { <sección>: { mel, desde } } }`. Al elegir la melodía en una sección, "desde" sigue donde quedó la sección
  anterior con esa melodía (sus compases que suenan). Las copias siguen a su original (`sincronizarCopias`, AlDia) salvo
  📌 Fijar. `arreglo/<id>.json` lleva `metalofono: { notas: [{ s, e, m }], compases, secciones, audio }` (notas en
  segundos de la grabación, ya en las placas: la octava con más notas adentro, las demás dobladas). Metalófono:
  `?modo=alumno&vista=arreglo` (vista previa, mensajes `arreglo-metalofono` / `metal-listo`) y `?modo=alumno&r=<id>`
  (estudiante; link corto `m/?r=&n=`); grabación con `GrabacionTono` en su propio AudioContext, placas con sonido
  propio (🔔 / 🔕), ⏪ ⏩ / ← → por compás, Ir a… sección, 🎤 Melodía / 🎶 Karaoke; se detiene al salir de la app.
  Biblioteca: botón 🎵 en el arreglo publicado con metalófono (`compartirArreglo(…, 'metal')`, con 📅 Disponible hasta).
  Probado: reparto por secciones con adaptación (sección omitida), "desde" que continúa, octavas, vista previa tocando
  con una grabación de prueba (placas en orden, ⏩, fila de la sección marcada), link de estudiante inexistente (aviso),
  modo profesor y link `m/?a=` sin cambios. Sin probar: con la melodía y la grabación reales de Dinosaurio Anacleto;
  el link de estudiante con un arreglo guardado.

### HK. Borradores sin guardar que se perdían — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "tenía un arreglo de Dinosaurio Anacleto que al subirse la última versión se perdió".*
- **Auditoría:** el arreglo (cajón por secciones, adaptación "Cuarto básico 2026") nunca llegó a la base de datos ni a
  `arreglo/`: vivía como borrador del navegador. Los 3 ritmos 🪘 (Marcha 1, Entrada cajones, Coro) sí están guardados.
  Dos fallas: (1) el Editor de arreglos, el de Melodías y la Ficha recuperaban el borrador solo si partía exactamente de
  lo mismo; si no (p. ej. un arreglo nuevo cuyo punto de partida cambió con la Ficha), lo **borraban** sin avisar al
  abrir. (2) "Recargar" (y cerrar una pestaña) del Workspace esperaba solo 4 s a que la pestaña guardara; el Editor
  musical espera hasta 8 s y guardar un arreglo sube archivo y fila: la recarga podía cortar el guardado a la mitad.
- **Hecho:** un borrador nunca se descarta solo: nuevo → se recupera siempre; guardado que cambió en otro lado →
  pregunta. El Workspace espera hasta 20 s. Probado: borrador de arreglo nuevo con otro punto de partida se recupera.

### HL. Arreglo de metalófono — 🔁 repetir la melodía hasta el final de la sección — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "las melodías se repiten luego de terminadas? si la sección no ha terminado todavía, debería haber
la opción de que sí, de que se repita hasta que se termine la sección".*
- **Antes:** la melodía sonaba una vez; si terminaba antes que la sección, el resto quedaba en silencio.
- **Hecho:** botón 🔁 por sección (`A.metal.sec[…].rep`): la melodía, desde su compás "desde" hasta el final, se repite
  de corrido hasta que termina la sección (también en los compases que suenan de una adaptación). La fila dice
  "🔁 ×2,5" o, sin 🔁, "termina antes". Probado: melodía de 2 compases en una sección de 5 → 20 notas, la última
  termina con la sección.

### HM. Editor de Melodías — silencio al final (largo en compases) — HECHA (2026-11-16)
*Origen: PO 2026-11-16, editando la melodía de Dinosaurio Anacleto: "tiene un silencio de dos compases al final antes de
que se vuelva a repetir completa, pero el editor la termina cuando termina el último compás de la última nota".*
- **Hecho:** campo **Largo … compases** en ① Ritmo (muestra "(2 de silencio al final)"); menos que hasta la última nota
  vuelve a "hasta la última nota". Se guarda `largo` en el contenido solo si alarga (las melodías de antes no cambian);
  el archivo público `melodia/<id>.json` lleva `compases` (el largo total) y el MIDI termina al final del largo.
  Lo usan: el arreglo de metalófono (🔁 repite con el silencio incluido; las copias siguen el largo del original) y el
  Piano del estudiante (cada vuelta dura el largo). Probado: 2/4, 4 compases de notas + largo 6 → 2 de silencio en
  bloques y pentagrama, MIDI de 6 compases; bajar a 2 vuelve a 4.

### HN. Arreglo de metalófono — el compás de partida que se completa solo — HECHA (2026-11-16)
*Origen: PO 2026-11-16 (captura): Estrofa 1 con la melodía "Estrofas" (4 compases) desde el 1 con 🔁; la Estrofa 2 se
completó sola con 17 y quedó muda ("la melodía no llega…").*
- **Causa:** al elegir la misma melodía, "desde" sumaba los compases de la sección anterior sin mirar el largo de la
  melodía ni su 🔁.
- **Hecho:** si se pasa del final: con 🔁 en la anterior, sigue dentro de su vuelta (y hereda el 🔁); sin 🔁, parte en 1.
  El aviso dice "la melodía tiene N compases". Probado: 4 compases, Estrofa 1 de 16 con 🔁 → Estrofa 2 desde 1 con 🔁;
  la siguiente tras 6 compases → desde 3; sin 🔁 → desde 1.

### HO. 🎭 Ensayo del arreglo — letra + cajón + metalófono a la vez, con la adaptación — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "quisiera poder renderizar los dos arreglos que tengo, más la letra de la canción al mismo tiempo
para un ensayo en vivo en clases (cajón, metalófono y letra), todo con la adaptación 'Cuarto básico 2026'".*
- **Diseño aprobado por el PO (con boceto):** arriba, franja de la letra (solo el verso que suena y el que viene);
  abajo a la izquierda, el cajón (figura con las manos y debajo su cinta de golpes); abajo a la derecha, el metalófono.
- **Técnica:** página `ENSAYO/index.html?r=<arreglo>`: una sola grabación (`GrabacionTono`, con los saltos de la
  adaptación del arreglo) manda el tiempo; el Cajón (`?vista=arreglo&seguir=1`) y el Metalófono
  (`?modo=alumno&vista=arreglo&seguir=1`) siguen ese reloj por mensaje (`ensayo-seg`), sin sonido propio. La letra y
  su sincronía se leen de la Biblioteca (Supabase). Sin cambios en la base de datos. Se abre con 🎭 desde el Editor de
  arreglos y desde la ficha de la canción en la Biblioteca.
- **Hecho:** controles discretos arriba a la derecha (▶ ⏸, ⏪ ⏩ por compás, Ir a… sección, 🎤/🎶 si hay Karaoke, ⛶;
  teclas Espacio, ← →, F). La letra muestra "♪" en partes instrumentales y salta los versos de lo omitido. Sin parte de
  un instrumento, su lugar queda vacío. Botón 🎭 en la barra del Editor de arreglos (guarda antes) y en el arreglo de la
  ficha de la canción (Biblioteca), abre la pestaña `ensayo:<id>` del Workspace. Probado con el arreglo real de
  Dinosaurio Anacleto (`mwj7krwrrajn`, solo lectura): letra (28 versos), cajón y metalófono siguen la misma
  grabación al mismo segundo, ⏩ por compás. Sin probar: proyectado en la sala. Siguiente posible: mandarlo a la
  Pizarra con la clase en curso.
- **Corrección (2026-11-16, PO: "hago clic en ensayo y no muestra nada"):** el 🎭 del Editor de arreglos le hablaba
  directo al Workspace (`window.top`), pero el Editor de arreglos va dentro del Editor musical y el Workspace solo
  escucha a sus pestañas. Ahora va por la ventana de arriba (`window.parent`), que lo reenvía; igual "＋ Nuevo ritmo en
  el Cajón", que tenía la misma falla. Probado: Editor musical → Editor de arreglos → 🎭 llega el pedido de abrir.
- **Parte 2 (2026-11-16, PO: "que cada sección de instrumento permita escuchar/mutear su instrumento"), hecha:**
  botón redondo 🔇 / 🔊 arriba a la derecha de cada panel (dentro del Cajón y del Metalófono en `?seguir=1`; parte
  en 🔇 porque tocan los estudiantes). Encendido, cada uno programa su sonido (golpes del cajón, placas) al compás del
  reloj del Ensayo; un salto o una pausa cancela lo programado. Probado con el arreglo de Dinosaurio Anacleto:
  golpes y placas suenan con la grabación y se callan al silenciar. Siguen (PO, por partes): la letra del Ensayo con
  el estilo del Entrenador; abrir el Editor de arreglos desde una actividad del Plan.
- **Parte 3 (2026-11-16, PO: "que la franja de la letra respete el style del Entrenador"), hecha:** cursiva y negrita,
  verso que suena en naranjo (#ea580c) y el que viene como los demás versos (#334155; oscuro #64748b), tema claro como
  abre el Entrenador (#eef2f6) u oscuro (#0f172a) con ☀ / 🌙 (se recuerda en el equipo); el nombre de la sección en
  mayúsculas chicas arriba a la izquierda y "♪ SECCIÓN" en las partes sin letra, como las etiquetas del Entrenador; un
  verso largo se achica hasta caber (los dos con la misma letra). Probado a 1280 y 800 de ancho.

### HP. Plan — vincular un arreglo a una actividad y abrir el Editor de arreglos — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "que se pueda llamar al editor de arreglos desde una actividad del planer".*
- **Hecho:** el selector 🎵 de las actividades tiene una quinta pestaña **🎼 Arreglo** (los arreglos de las canciones
  del curso; al buscar, toda la Biblioteca y la canción se suma al curso, como los demás vínculos). El vínculo
  (`plan_cards.canciones` `{ cancion_id, asset_id }`, sin cambios en la base de datos) muestra "🎼 Canción · detalle"
  y al tocarlo (en la actividad, en la Presentación y en la vista de clase) abre el Editor musical de la canción en su
  pestaña 🎼 Arreglo y en ese arreglo (pestaña `editor:<canción>` del Workspace, la misma que abre la Biblioteca).
  Probado: selector con las 5 pestañas en el Plan de 4° (aparece el arreglo de Dinosaurio Anacleto) y el vínculo abre
  el Editor musical en el arreglo; no se agregó nada a ninguna actividad.

### HQ. Cajón y Metalófono de estudiantes — horizontal con un toque — HECHA (2026-11-16)
*Origen: PO 2026-11-16: los links de cajón y metalófono de un arreglo se quedan en "gira el celular" aunque se gire.*
- **Causa:** con el giro automático apagado, girar no cambia la pantalla; el Piano y el Lector ya pedían pantalla
  completa + horizontal al primer toque, el Cajón y el Metalófono (modo alumno) no.
- **Hecho:** en los dos, modo alumno en celular (no dentro de otra página), el primer toque pide pantalla completa y
  bloquea horizontal (se reintenta al siguiente si falla); el aviso dice "o toca aquí". Probado en vista de celular:
  los links `c/?r=` y `m/?r=` de Dinosaurio cargan acostados sin errores; el toque que gira se prueba en el celular.
- **Paso 2 (2026-11-16):** PO: la cinta del arreglo de cajón dejaba huecos en los compases omitidos por la ✂
  adaptación. Ahora la cinta cuenta solo los compases que suenan (`datos.vivos`; `segATick` y `tickASegArr` los
  saltan; los golpes dentro de lo omitido no se dibujan). Vale para estudiante, vista previa del Editor y Ensayo.
  Probado con Dinosaurio (Cuarto básico 2026): del compás 93 sigue el 98 sin hueco; ida y vuelta segundo ↔ cinta exacta.

### HR. Arreglos de cajón y metalófono — precuenta al ir a una sección y velocidad para practicar — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "para todas las selecciones de sección en el dropdown de cajón, y de metalófono… agregar
siempre una precuenta (si el compás es de dos golpes fuertes: 6/8 o 2/4, dos compases de precuenta); metalófono y
cajón al compartir el arreglo deberían poder tener controles de velocidad (con tope al 100%, que se pueda bajar)".*
- **Alcance:** Cajón (`CAJON-PERUANO/`, arreglo: estudiante y vista previa del Editor) y Metalófono (`?modo=alumno`
  con arreglo, estudiante y vista previa). "Ir a…" → precuenta de clics al tempo de esa parte de la grabación y
  la grabación parte justo en la sección: 1 compás; 2 compases si el compás tiene 2 pulsos (2/4, 6/8, 2/2); 4 si
  tiene 1 (1/4). Velocidad − / ＋ de a 5 puntos, de 50% a 100% (sin cambiar el tono), también sonando.
- **Pieza:** `comun/grabacion-tono.js` gana `opciones.en` en `tocar` (hora del audio en que parte, silencio antes),
  para que la precuenta calce exacta. Lugares de uso: Piano, Ficha (TEMPO), Ensayo, Cajón, Metalófono (sin cambio
  para los que no la usan; se sube su `?v=` en todos). El Piano ya tiene velocidad; su precuenta (1 compás de la
  grabación) queda como está salvo que el PO diga.
- **Hecho:** "Ir a…" del Cajón y del Metalófono (arreglo) toca la precuenta y la grabación parte en la sección
  (`grab.tocar(…, { en })`, clics programados en el audio; ▶, ⏪ ⏩ y arrastrar siguen sin precuenta). Velocidad
  − 100% ＋ al lado de Ir a… (`arrVel` / `vel`, `grab.velocidad` sonando). `grabacion-tono.js?v=hr` en Cajón,
  Metalófono, Piano, Ficha y Ensayo. Probado con Dinosaurio (2/4): Estrofa 3 → 4 clics (2 compases) y luego la
  grabación justo en 43,83 s; a 80% / 90% la grabación avanza a 0,8 / 0,9; la barra del Metalófono cabe a 812 de ancho.

### HS. Arreglos para estudiantes — practicar pasajes en bucle (melodías del metalófono, pasajes del cajón) — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "al compartir el arreglo… los estudiantes puedan revisar aquellas partes constitutivas del
arreglo: en el metalófono las melodías (Estrofa, Coro, No fui feliz); en el cajón poner marcadores para que revisen
pasajes específicos". Decisión del PO: con la grabación, en bucle; en el cajón, nombre + desde / hasta compás.*
- **Alcance:** Editor de arreglos, pestaña 🪘 Cajón: "🔁 Pasajes para practicar" (＋ Pasaje: nombre, desde y hasta
  compás de la canción; `A.pasajesCajon = [{ id, nombre, desde, hasta }]`). Archivo público: `cajon.practicar` y
  `metalofono.practicar` = `[{ nombre, desde, hasta }]` en segundos de la grabación (el metalófono, uno por melodía:
  la primera sección donde suena). Cajón y Metalófono (estudiante y vista previa): "Ir a…" suma el grupo 🔁 Practicar;
  al elegir uno, precuenta y la grabación toca el pasaje y vuelve a empezar (con precuenta) hasta "Dejar de repetir"
  o ir a otra parte; la velocidad sirve igual.
- **Hecho:** como el alcance. Ir a otra sección, ⏪ ⏩ o arrastrar la cinta dejan de repetir; ▶ / pausa siguen en el
  pasaje. El archivo público se rehace al guardar el arreglo (para que salgan las melodías del metalófono, guardar el
  arreglo una vez). Probado en el Editor con Dinosaurio, sin guardar: el metalófono ofrece 🔁 Estrofas, Coro y No fui
  feliz (precuenta y luego la grabación en 109,3 s); un pasaje del cajón (c. 32–33) repite 42,5 → 44,9 s con
  precuenta en cada vuelta.
- **Paso 2 (2026-11-16):** PO: en el Cajón el menú muestra solo "🎵 Canción completa" y los pasajes, sin las
  secciones de la canción (también en la vista previa del Editor). Canción completa = desde el comienzo de la
  grabación (precuenta solo si la grabación parte en el compás 1); el menú muestra lo que suena. El Metalófono queda
  con secciones + 🔁 Practicar.
- **Paso 3 (2026-11-16):** PO: el Metalófono igual que el Cajón: el menú muestra solo "🎵 Canción completa" y 🔁 cada
  melodía (Estrofas, Coro, No fui feliz en Dinosaurio), sin las secciones de la canción.

### HT. Arreglo de metalófono — cada melodía en el Metalófono de siempre (con ritmo y nota por nota) — HECHA (2026-11-16)
*Origen: PO 2026-11-16: "quiero poder ver las melodías del arreglo… en loop, tal como se renderizarían en el metalófono
tradicional (me falta la revisión nota por nota)". Decisiones del PO: en el mismo link del arreglo; las tres formas (nota
por nota, con ritmo sin grabación, con la grabación); las notas del arreglo.*
- **Hecho:** en el arreglo (estudiante), al elegir una melodía en el menú aparece **🎯 Sin la canción**: abre
  `?modo=alumno&r=<id>&mel=<i>` (mismo link, sin base de datos), que arma un MIDI con las notas de esa melodía en el
  arreglo (`metalofono.practicar[i]`: tono del arreglo, placas, el tramo de su primera sección, sin lo omitido), al
  tempo de la grabación en ese tramo y con la cifra de la canción, y lo toca con el Metalófono de siempre: ▶ con
  precuenta y − / ＋, en bucle a la misma velocidad (sin +5), y 🎯 Práctica nota por nota que vuelve a empezar al
  terminar. **↩ Con la canción** vuelve al arreglo con esa melodía elegida (`&p=<i>`).
- Probado con Dinosaurio: Coro = 36 notas, 106 BPM, 2/4, en negras exactas; vuelta 2 automática; nota por nota vuelve
  a la primera; ida y vuelta con la melodía elegida.

### HU. Editor de Melodías — agregar una nota en un silencio (sin regrabar) — HECHA (2026-11-17)
*Origen: PO 2026-11-17: si al tapear el ritmo el editor no tomó una nota, ¿cómo la agrego en mitad de la melodía sin
regrabar todo? Decisión del PO: doble clic en un hueco.*
- **Alcance:** `MELODIA/index.html`: doble clic en un hueco del lienzo (ritmo o una fila de la escala) pone ahí una
  nota de la figura más corta, ajustada a la cuadrícula; en la fila de ritmo queda sin grado, en una fila de la
  escala con ese grado. Luego se corrige como siempre (alargar, mover, D, U). Sin tocar lo demás.
- **Lugares de uso:** solo el Editor de Melodías (también dentro del 🎼 Editor musical, pestaña ♬ Melodía, que es el
  mismo archivo).
- **Hecho:** como el alcance; sobre una nota o donde no cabe la figura más corta no agrega nada ("Ahí ya hay una
  nota"). El doble clic se detecta a mano (dos clics en 400 ms en el mismo punto), porque el primer clic redibuja el
  lienzo y el navegador pierde el `dblclick`. Probado con doble clic real: hueco en el ritmo → nota sin grado en su
  lugar; en la fila mi → nota con grado 3.

### HV. Plan — los grupos de trabajo de una evaluación dentro de una actividad, con bitácora por grupo — HECHA, falta probar en clase (2026-11-17)
*Origen: 🐞 Mejoras (6°, 2026-11-17): "actividades por grupo de trabajo en una actividad del libro de clases (una
evaluación)". PO 2026-11-17: "debería ser una misma actividad (Karaoke) pero con llamada a cada grupo de trabajo…
dentro del plan, poder escribir la bitácora del grupo más o menos rápido; en el libro se arman los grupos".*
- **Auditoría:** los grupos viven en `libro_evaluacion_grupos` (nombre, `tipicos` = canción u obra del grupo) y sus
  integrantes en `libro_evaluacion_notas.grupo_id`; solo los cursos tienen evaluaciones. La bitácora de la clase es un
  solo texto (`memorias.contenido`) con un apartado `### <actividad>` por actividad (BW parte 2); el editor por bloques
  solo tiene 3 niveles de título.
- **Aprobado (PO 2026-11-17):** ⋯ de la actividad → **👥 Grupos de trabajo**: se elige una evaluación del curso (del
  año de la clase). La actividad muestra sus grupos (nombre, integrantes, canción del grupo, que abre el Entrenador
  mínimo); ✍🏼 en un grupo abre un cuadro para escribir su bitácora, que queda en la bitácora de la clase como apartado
  `### <actividad> · <grupo>` (junto al de la actividad), visible en Cursos, Historial y celular. Igual en la vista de
  clase. El Libro no cambia: los grupos solo se ven.
- **Supabase (lo corre el PO):** `supabase/plan_cards_evaluacion.sql` (`plan_cards.evaluacion_id`, se suelta si la
  evaluación se borra).
- **Lugares de uso:** Plan (columna Plan y vista de clase). "➜ Continuar en la próxima clase" lleva también la
  evaluación.
- **Hecho:** como lo aprobado. Integrantes con el nombre del Libro (con apellido si se repite o está marcado), A–Z;
  la canción u obra del grupo (🎵 abre el Entrenador mínimo, ✏️ texto); el grupo con bitácora muestra su texto bajo
  los integrantes. Un apartado nuevo de grupo queda justo después del de su actividad y de sus otros grupos. Los
  grupos se ponen al día al volver al Plan. Quitar los grupos no toca el Libro ni la bitácora. La lista de la vista de
  clase suma "👥 N grupos".
- **Probado** (sin guardar nada; la columna aún no existía): Karaoke de 6° del 17/11 con la evaluación Karaoke →
  8 grupos con integrantes y canciones; ✍🏼 abre y cierra el cuadro; vista de clase en grande; selector con las 4
  evaluaciones de 6° del año (Karaoke ✓, 8 grupos). El lugar del apartado en la bitácora, probado en memoria.
- **Pendiente del PO:** correr `supabase/plan_cards_evaluacion.sql` en Supabase; sin eso, vincular avisa que falta.

### HW. Plan — el plan de cada grupo de trabajo (objetivos y anotaciones) — HECHA (2026-11-17)
*Origen: PO 2026-11-17: "cada grupo de trabajo debería poder tener uno o varios OA, diferenciados de los demás,
anotaciones (tal como ocurre en todas las actividades, pero específica para cada grupo)". Sigue a HV.*
- **Aprobado (PO 2026-11-17):** en la actividad con grupos (HV), cada grupo tiene **📋 Plan** además de ✍🏼 Bitácora:
  el editor por bloques de las actividades (párrafo "O:" = objetivo, varios posibles) para lo que hará ese grupo; se
  ve bajo sus integrantes (y en grande en la vista de clase). Se guarda en la actividad de esa clase
  (`plan_cards.grupos_plan` = `{ "<id del grupo>": "texto" }`) y "➜ Continuar en la próxima clase" lo copia.
- **Supabase (lo corre el PO):** `supabase/plan_cards_grupos_plan.sql`.
- **Lugares de uso:** Plan (columna Plan y vista de clase).
- **Hecho:** cada grupo tiene 📋 (plan) y ✍🏼 (bitácora); el plan se ve bajo los integrantes con sus objetivos
  destacados, y la bitácora debajo con su rótulo; el cuadro de edición dice cuál de los dos se escribe. Borrar todo el
  texto del plan de un grupo lo quita. "➜ Continuar" copia el plan de los grupos con la actividad.
- **Probado** con Karaoke de 6° (17/11), antes de la columna: 📋 del Grupo 1 abre el editor, "O: …" se destaca y el
  guardado avisa que falta el SQL sin cambiar nada (prueba descartada).
- **Paso 2 (PO 2026-11-17):** (1) la bitácora de una actividad con grupos va con **un solo título** `## <actividad>`
  (su texto) y debajo un **subtítulo por grupo con sus integrantes**: `### <grupo> · <integrantes>`; lo escrito en la
  forma anterior (`### <actividad> · <grupo>`) pasa solo a esta al abrir el Plan (hecho con 6° del 17/11: los 8
  grupos con su texto intacto). El ✍🏼 de la actividad respeta ese título y sus grupos. (2) El **plan de cada grupo
  queda siempre a la vista** en un cuadro bajo sus integrantes (sin botón 📋). (3) ✍🏼 del grupo **solo para
  escribir**; **✍🏼 Ver / Ocultar bitácoras** en la cabecera de los grupos las muestra u oculta (se recuerda en el
  equipo, parte oculto). Probado: escribir un objetivo en el plan del Grupo 1 lo guarda (y borrarlo lo quita), Ver
  bitácoras muestra las 8, ✍🏼 abre lo escrito del grupo.
- **Falta probar (PO):** grupos y su plan en la vista de clase (con la clase de Karaoke en curso); subido y SQL corrido
  (`plan_cards.evaluacion_id`, `plan_cards.grupos_plan` existen).

### HX. Editor por bloques — títulos desplegables — HECHA, falta probar escribir bajo un título plegado (2026-11-17)
*Origen: PO 2026-11-17, mirando la bitácora de Karaoke (HV): "¿es posible hacer eso mismo pero desplegable (para el
título Karaoke)?".*
- **Auditoría:** `comun/editor-bloques.js` no pliega títulos; el texto guardado es una línea por bloque (`# `, `## `,
  `### `), que leen el celular y las demás vistas.
- **Aprobado (PO 2026-11-17):** cada título (Título 1, 2 y 3) lleva un triángulo a su izquierda; al tocarlo se pliega
  lo de abajo hasta el siguiente título de su nivel o mayor. No cambia el texto guardado: plegar es solo para
  mirar y se recuerda en el equipo (por nivel y texto del título). Parte todo abierto.
- **Lugares de uso** (la misma pieza, en edición y en lectura): Cursos PC (clases, notas, ☀ Hoy, 📚 Estudios), Plan
  (✍🏼 Bitácora, actividades, 🕘 Historial, bitácora de grupos), Pizarra (lo que usa la pieza), celular (Cursos e
  inicio).
- **Hecho:** ▶ girado = abierto, ▶ = plegado (en lectura, el título plegado termina en "…"). El estado se guarda en el
  equipo como nivel + texto del título (`profe_eb_plegados`), así que un mismo título (p. ej. "Karaoke") queda plegado
  en todas las bitácoras y vistas a la vez, y entre pestañas. Si se va a escribir en un bloque escondido (Enter tras un
  título plegado, flechas), lo que lo tapa se despliega solo. El texto guardado no cambia.
- **Probado:** Cursos de 6°: "Karaoke" (17/11) pliega sus 8 grupos, sigue plegado al recargar y se despliega con un
  toque; la vista de lectura del celular arma los triángulos.

### HY. Plan — vincular melodías del Editor y ritmos del Cajón a una actividad — HECHA, falta probar en clase (2026-11-17)
*Origen: PO 2026-11-17: "la canción Tetris no tiene letra pero tiene una melodía de metalófono; no puedo llamar a ese
asset desde el planificador; debería poderse (todos los elementos del arreglo de una canción)".*
- **Auditoría:** el selector 🎵 de las actividades lee de la Biblioteca solo `metalofono` (MIDI subido), `ritmo`, `tab` y
  `arreglo`; la melodía de Tetris es `tipo = 'melodia'` (Editor de Melodías, con su MIDI `melodia/<id>.mid` y en
  `contenido.inst` para qué instrumentos es) y los ritmos del Cajón son `tipo = 'cajon'`: no aparecen. El Entrenador
  tampoco abre `melodia`.
- **Aprobado (PO 2026-11-17):** sumar **Melodías del Editor** y **Ritmos del Cajón** (no la Ficha). Una melodía de
  metalófono se abre en el Plan, como los metalófonos de siempre (Entrenador mínimo; con la clase en curso, también en
  la Pizarra); una melodía de piano, en el **Piano de estudiantes**.
- **Diseño:** pestañas del selector: 🎹 Metalófono (MIDI subido + melodías para metalófono o sin instrumento),
  🎶 Piano (melodías para piano o melódica) y 🪘 Cajón. El vínculo de piano guarda `inst: 'piano'` (misma lista
  `plan_cards.canciones`, sin cambios en la base de datos). Piano y Cajón se abren en el panel sobre Presentación y
  Vista previa, con ✕ para cerrar; el Entrenador abre una melodía como un metalófono (su MIDI).
- **Lugares de uso:** actividad del Plan, cuadros de la Presentación, vista de clase; Entrenador (`?asset=` de una
  melodía).
- **Hecho:** como el diseño. Una melodía para los dos instrumentos aparece en 🎹 Metalófono y en 🎶 Piano. Piano y Cajón
  se abren en el panel con una barra delgada (✕ y el nombre); el Cajón abre en su programador (si se cambia el ritmo,
  guardarlo antes de cerrar). En la Pizarra (clase en curso), la melodía de metalófono va como los metalófonos de
  siempre; Piano y Cajón no van a la Pizarra.
- **Probado** (Plan de 6° del 10/11, sin agregar nada): pestañas 🎵 🎹 🎶 🪘 🥁 🎸 🎼; "tetris" en 🎹 Metalófono muestra
  "Tetris · Melodía"; abrirla muestra el Metalófono con la melodía de Tetris; una melodía de piano abre el Piano de
  estudiantes; un ritmo de cajón abre el Cajón; ✕ cierra el panel.
- **Falta probar (PO):** vincular Tetris a una actividad y abrirla en clase (copia en la Pizarra).

### HZ. Compartir con los estudiantes una melodía del Editor (metalófono) — HECHA, falta probar en el celular (2026-11-17)
*Origen: PO 2026-11-17 (Tetris): "esa melodía, creada en el editor de melodías, que se pueda compartir con QR y link y
todo eso, como todo el resto".*
- **Auditoría:** la ficha de la canción muestra ✈ solo para metalófonos de MIDI subido (`tipo = 'metalofono'`,
  `compartirMetalofono`: revisa que el MIDI tenga cifra de compás y arma `m/?a=<id>&n=`). El Metalófono de estudiantes
  (`?modo=alumno&a=`) busca `midi/<id>.mid` (o `.MID`); la melodía del Editor guarda su MIDI en `melodia/<id>.mid`.
- **Hecho:** ✈ también en las melodías del Editor para metalófono (publicadas), con el mismo menú (link, QR, guía QR);
  el Metalófono de estudiantes, si no encuentra `midi/<id>`, prueba `melodia/<id>.mid` (sin consultar tablas; el link
  es el mismo de siempre, `m/?a=<id>&n=`). Modo profesor sin cambios.
- **Lugares de uso:** ficha de la canción en la Biblioteca (PC); Metalófono de estudiantes (link y QR).
- **Probado:** `m/?a=<id de la melodía de Tetris>&n=Tetris` abre el Metalófono de estudiantes con la melodía (pide
  `midi/` y `.MID`, no están, y la toma de `melodia/`); su MIDI tiene cifra de compás; en la ficha de Tetris aparece ✈
  y abre Copiar link · Generar QR · Generar guía QR.
- **Falta probar (PO):** abrir el link o el QR en el celular.

### IA. Secciones de una canción sin grabación (Ficha) y el Metalófono por secciones — HECHA, falta probar con Tetris (2026-11-17)
*Origen: 🐞 mejora 2026-11-17 ("una melodía, solo en metalófono… no está la estructura… no puedo abrir la ficha porque
no hay audio") y PO 2026-11-17 (Tetris): "marcar secciones en la melodía, para todos los arreglos melódicos, y luego en
la Pizarra revisar esas secciones por separado; quizá desde la Ficha de la canción".*
- **Auditoría:** la 🧩 Estructura de la Ficha marca las secciones en segundos sobre la onda de la grabación; sin
  grabación no hay dónde marcarlas. `TempoMapa` ya acepta secciones por compás (`{ compas, seg, nombre }`). El
  Metalófono del arreglo tiene un menú Canción completa + melodías (HS); el Metalófono de una melodía suelta no.
- **Aprobado (PO 2026-11-17), pasos 1 y 2:** (1) Ficha sin grabación: la Estructura muestra compases numerados (largo =
  la melodía más larga de la canción) y se marcan las secciones por compás, con tonalidad, cifra y tempo; queda en la
  misma Ficha, para todas las melodías y arreglos. (2) Metalófono (Plan, Entrenador, copia en la Pizarra): menú
  🎵 Canción completa + una opción por sección; una sección suena y se ve sola, repitiéndose con precuenta.
  Paso 3 (después): arreglo de cajón en una canción sin grabación.
- **Hecho:** (1) **Ficha sin grabación** (`TEMPO/`): si la canción no tiene audio, toma sus melodías (Editor, `melodia/<id>.mid`)
  y MIDIs de metalófono, elige la más larga, la sintetiza (sonido del Editor) y la toca como si fuera la grabación; los
  compases salen de ella (tempo y cifra del MIDI, compás 1 = comienzo), quedan fijos y se ocultan Marcar, Emparejar,
  Ajustar, Importar, Borrar, la cifra por compás, Melodía/Karaoke y ✂ Adaptaciones; aviso "Sin grabación · suena: …".
  Las secciones se ponen como siempre (⏱ elegir un compás → 🏷 Sección desde aquí, o 🧩 Estructura) y se guardan por
  compás en la misma Ficha (pulsos de esa "grabación" sintetizada). Si la melodía cambia de largo, la Ficha rehace los
  compases y las secciones siguen en su compás. En la Biblioteca, ⏱ Tempo se habilita con una melodía aunque no haya audio.
  (2) **Metalófono por secciones:** modo profesor con `&cancion=<id>` (la Biblioteca y el Entrenador lo pasan solo en
  canciones **sin audio**) lee las secciones de `tempo/<id>.json` y muestra un menú 🎵 Canción completa · 🔁 cada sección;
  una sección deja solo ese tramo (tocar, 🎯 Práctica, 📝 Ver notas), se repite con precuenta a la misma velocidad
  (con 🔁 +5 prendido, sube como siempre). La copia en la Pizarra muestra las placas de lo que suena (sin menú).
- **Lugares de uso:** Ficha (Biblioteca ⏱ Tempo, 📋 del Entrenador); Metalófono abierto desde la ficha de la canción
  (🎼 / 🎹), el Entrenador (Biblioteca, sesión del curso, mínimo del Plan) y su copia en la Pizarra. El Metalófono de
  estudiantes no cambia.
- **No incluido:** canciones con audio (la melodía puede no empezar en el compás 1 de la grabación); paso 3 (arreglo
  de cajón sin grabación).
- **Probado** (sin guardar nada): Ficha de Tetris abre sin audio con 8 compases a ♩ 120, 4/4, aviso "Sin grabación";
  elegir el compás 5 y escribir "B" crea la sección (se guardaría como compás 5). Metalófono con la melodía de Tetris y
  secciones A (1) y B (5): el menú aparece; B deja 19 notas desde el comienzo y 4 compases; ▶ sigue sonando en bucle
  pasado el final; Canción completa vuelve a la melodía entera. Biblioteca: ⏱ Tempo de Tetris habilitado y el
  Metalófono recibe la canción.
- **Falta probar (PO):** marcar y guardar las secciones de Tetris en su Ficha; elegirlas en el Metalófono del Plan con la
  clase en curso (Pizarra).

### IB. Ficha — los compases marcados se ven en la 🧩 Estructura — HECHA (2026-11-18)
*Origen: 🐞 mejora 2026-11-16: "acabo de hacer el tempomap de Dinosaurio Anacleto y, teniendo todas esas marcas,
quisiera verlas en la pestaña Estructura, para estructurar la canción más rápido; no se muestran".*
- **Auditoría:** `dibujarEstructura` dibuja solo la onda, los segundos y los versos; los compases no. Al soltar una
  sección, `rehacer()` ya la pega al compás más cercano si cae en lo marcado, pero no se ve mientras se arrastra.
- **Aprobado (PO 2026-11-18):** con tempo marcado, la Estructura muestra cada compás (línea tenue y su número);
  arrastrar una sección salta de compás en compás; doble clic y Enter sonando la ponen en el compás más cercano. Sin
  tempo, igual que antes (por segundo).
- **Hecho:** como lo aprobado (`TEMPO/index.html`: `dibujarEstructura`, arrastre de sección y `agregarSeccion`); la
  ayuda de la Estructura lo dice. Lugar de uso: solo la Ficha.
- **Probado** (El Dinosaurio Anacleto, sin guardar): en 🧩 Estructura se ven las líneas de los compases con su número;
  una sección nueva entre los compases 5 y 6 queda en el 5; arrastrar Estrofa 1 la deja en el 1 de un compás (el 4);
  deshacer vuelve todo y la Ficha queda sin cambios.

### IC. Metalófono — nota de llegada al practicar una sección — HECHA, falta probar en clase (2026-11-18)
*Origen: PO 2026-11-18 (Tetris): "al subdividir la melodía para abordarla por partes en clase, las secciones quedan
incompletas: la sección 1 debería terminar haciendo sonar la primera nota de la sección 2, para dar la sensación de
completitud; lo mismo la 2 con la 3".*
- **Auditoría:** el menú de secciones del Metalófono (IA) corta el MIDI en el compás donde empieza la sección siguiente;
  el Metalófono profesor no usa la base de datos (lo abre la Biblioteca/Entrenador en un marco).
- **Aprobado (PO 2026-11-18):** al elegir una sección (no la última) se suma la primera nota de la siguiente, en su
  momento real, con su duración y su placa, también en 🎯 Práctica; botón **🔚 Llegada** junto al menú para prenderla
  o apagarla **por sección**, parte prendida, y queda guardado **con la melodía** (cada melodía lo suyo; por la
  identidad fija de la sección). Abierto suelto (sin la Biblioteca) suena igual pero no se puede cambiar.
- **Hecho:** el Metalófono suma, al cortar una sección que tiene otra después, la(s) primera(s) nota(s) de la siguiente
  (las que caen juntas en su primer momento, si cae dentro de su primer compás) y la vuelta dura hasta que esa nota
  termina. **🔚 Llegada** (naranja = prendida; se oculta sin sección o en la última, sin mover la barra). Lo apagado se
  guarda con la melodía como `{ <id de la sección>: false }`: en el `contenido` de una melodía del Editor (`llegada`,
  que el Editor conserva al guardar) o en `tab_sync.llegada` de un MIDI subido (ese tipo no lo usa). La Biblioteca lo
  pasa al Metalófono (`&asset=<id>&llegada=<ids apagadas>`) y guarda lo que el Metalófono le avisa (`metal-llegada`).
  Abierto sin la Biblioteca, el botón queda apagado (suena con llegada).
- **Lugares de uso:** Metalófono abierto desde la ficha de la canción, el Entrenador (Biblioteca, sesión, mínimo del
  Plan); la copia en la Pizarra muestra las placas (también la de llegada). Editor de Melodías (solo conserva el dato).
- **Probado** (Tetris, secciones de prueba A 1 · B 3 · C 5 sin guardarlas en la Ficha): A con llegada = 13 notas, la
  última en el compás 3, vuelta de 2 compases + esa nota; 🔚 apagado = 12 notas y 2 compases justos, y la melodía
  guardó `llegada: { sA: false }`; prenderlo de nuevo dejó el contenido de la melodía idéntico al original.
- **Falta probar (PO):** con las secciones reales de Tetris, en el Plan y en la Pizarra.

### ID. Metalófono — tocar varias secciones seguidas — HECHA, falta probar en clase (2026-11-18)
*Origen: PO 2026-11-18: "necesito reproducir algunas partes contiguas de la melodía (la primera y la segunda), para ir
ligando las melodías en la clase; hoy solo puedo la canción completa o una sección".*
- **Aprobado (PO 2026-11-18):** junto al menú de secciones, un menú **"hasta"** (parte en la misma sección; ofrece las
  siguientes); el tramo suena en bucle con precuenta, sirve para 🎯 Práctica y 📝 Ver notas; 🔚 Llegada es la de la
  última sección del tramo; con 🎵 Canción completa el menú se oculta sin mover la barra.
- **Hecho:** menú "hasta <sección>" (`#sel-hasta`, mismo aspecto que la barra, ancho fijo, oculto con visibilidad);
  elegir una sección lo deja en ella misma; el tramo `{ i, j }` va del comienzo de la sección i al final de la j, con la
  🔚 Llegada de la j (si es la última, sin llegada). Lugares de uso: los mismos del menú de secciones (IA).
  También: el menú de secciones toma el aspecto de los botones del Metalófono (PO 2026-11-18).
- **Probado** (Tetris, Partes 1–6 reales): Parte 1 sola = 7 notas (con la llegada); Parte 1 hasta Parte 2 = 13 notas,
  2 compases + llegada; hasta Parte 6 = sin 🔚 (última); elegir Parte 3 vuelve "hasta" a Parte 3.

### IE. Metalófono — 📝 Ver notas por secciones, con la nota de llegada marcada — HECHA, falta probar en clase (2026-11-18)
*Origen: PO 2026-11-18: "Ver notas ordena por compás; si la melodía tiene estructura, que se vea por estructura, y las
notas que se repiten (por la nota de llegada) se coloreen distinto, para señalarlas a los estudiantes como la misma
nota".*
- **Hecho:** con secciones de la Ficha (IA), 📝 Ver notas muestra las secciones del tramo elegido (o todas, con la
  canción completa): título de cada una y sus compases con el número real en la canción. Si la sección tiene 🔚 Llegada
  prendida, su último compás termina con "→" y la primera nota de la siguiente; esa nota va en naranja subrayado allí y
  al comienzo de la sección siguiente (la misma nota). 📋 Copiar copia lo mismo en texto (títulos y "→"). Sin secciones,
  igual que antes. Lugar de uso: el Metalófono del profe (no se proyecta).
- **Probado** (Tetris, Parte 1 hasta Parte 3): PARTE 1 · 1 … → La, · PARTE 2 · 2 La, (naranja) … → Si, · PARTE 3 ·
  3 Si, (naranja) … · 4 … → Re.

### IF. Ver notas — ajustes y copia en la Pizarra — HECHA, falta probar en clase (2026-11-18)
*Origen: PO 2026-11-18 (captura de Tetris): "borra los números de compás; el título sin el nivel 'Inicial' y más grande
que el resto; cada par de notas que se repiten con un color distinto (en Tetris son 4); y si la melodía está en la
Pizarra (clase en curso) y abro Ver notas (para el cuaderno), que se vea también en la Pizarra".*
- **Hecho:** por secciones, sin números de compás; título sin la dificultad y más grande que las notas; cada nota de
  llegada con su par en un color propio (naranja, celeste, rosado, verde, violeta, amarillo, en ese orden). La copia del
  Metalófono en la Pizarra (`espejoMetalFoto` / `espejoMetalAplicar`) lleva también Ver notas abierto o cerrado, con su
  título y lista, sin los botones Copiar y ✕ ni el pie.
- **Probado:** Tetris completo: 6 partes sin números, título «Tetris · Melodía» grande, llegadas en colores distintos;
  la "foto" que va a la Pizarra trae Ver notas abierto (título y lista) y, aplicada, lo muestra; cerrado, lo oculta.
- **Falta probar (PO):** con la clase en curso, Ver notas en la Pizarra.
- **Pendiente de proponer (PO):** marcar "esta parte es igual a la Parte X" (Ver notas no la repite; Práctica lo dice).

### IG. Metalófono — partes iguales ("Parte 6 = Parte 3") — HECHA, falta probar en clase (2026-11-18)
*Origen: PO 2026-11-18 (Tetris): "la Parte 6 es idéntica a la Parte 3; quiero decir 'estas partes son iguales', que Ver
notas no la repita (para que los niños escriban menos) y que al practicar diga 'Parte X, igual a Parte Y'".*
- **Aprobado (PO 2026-11-18):** menú **＝ Igual a** junto a 🔚 Llegada para la parte elegida (una de las anteriores o
  ninguna), guardado con la melodía como la llegada (cada melodía lo suyo). Ver notas muestra «PARTE 6 = PARTE 3» sin
  sus notas; el menú de partes y el aviso dicen «Parte 6 (igual a Parte 3)».
- **Hecho:** menú **＝** (＝ Única / ＝ una parte anterior) visible solo con una parte sola elegida (no la primera);
  guardado con la melodía como `iguales: { <id parte>: <id parte igual> }` (contenido de la melodía del Editor, que lo
  conserva; `tab_sync.iguales` de un MIDI subido), por el mismo camino que la llegada (`metal-igual`). Menú de partes
  «🔁 Parte 6 = Parte 3»; aviso «Parte 6 (igual a Parte 3)». Ver notas: «PARTE 6 = PARTE 3» sin sus notas **si la
  Parte 3 también está a la vista**; sola, la muestra con sus notas (los estudiantes las necesitan).
- **Probado** (Tetris, guardado real y luego devuelto): Parte 6 ＝ Parte 3 se guardó en la melodía; el menú y el aviso
  lo dicen; canción completa: «PARTE 6 = PARTE 3» sin notas; Parte 6 sola: título con «= PARTE 3» y sus notas. La
  melodía quedó idéntica a como estaba.

### IH. Ver notas — 📋 Copiar con formato para Word o Google Docs — HECHA (2026-11-18)
*Origen: PO 2026-11-18: "que el botón Copiar de Ver notas incluya, para Word o Google Docs, el tamaño, tipo y color de
letra".*
- **Hecho:** 📋 Copiar pone en el portapapeles el texto con formato (y el texto simple como respaldo): Segoe UI, título
  28 pt dorado, títulos de parte 12 pt dorados, notas 20 pt en negrita; las notas de llegada subrayadas con el color de
  su par (un tono más oscuro que en pantalla, para leerse sobre hoja blanca); las notas comunes en negro (en pantalla
  son blancas sobre fondo oscuro). Lugar de uso: Ver notas del Metalófono del profe.
- **Probado:** el botón dice "✔ Copiado"; el contenido con formato, dibujado sobre fondo blanco, muestra título,
  partes, notas y las llegadas en sus colores. Falta pegarlo en Word / Google Docs (PO).
- **Ajuste (PO 2026-11-18):** al copiar, el título y los títulos de parte (dorados) van subrayados; las notas de
  llegada ya no van subrayadas en ninguna parte (copiado, pantalla del profe y Pizarra), solo con su color.
  Títulos al copiar en negro y negrita (no dorados), PO 2026-11-18.

### II. Ver notas — 🔤 Placas: el nombre de cada placa con coma o comilla, en tres zonas — HECHA, falta probar en clase (2026-11-19)
*Origen: PO 2026-11-18: "un renderizado del metalófono, no para mostrar melodías, sino para distinguir las notas que
tienen coma abajo, coma arriba y las que no tienen".*
- **Aprobado (PO 2026-11-19):** botón **🔤 Placas** en la barra de Ver notas: muestra el metalófono completo (mismo
  dibujo) con el nombre de cada placa como en Ver notas, también las negras (La#, · Do# · Do#'); tres zonas con líneas
  verticales, un color de fondo por zona y su rótulo encima (GRAVES , · MEDIAS · AGUDAS '); igual en la Pizarra con la
  clase en curso; solo para mirar.
- **Hecho:** 🔤 Placas (naranja = prendido) deja ver el metalófono de siempre bajo Ver notas, con cada placa nombrada
  como en la lista (`nombreNotaLista`: La, · La#, · Do … Si · Do' … La', en latino o americano según el cifrado) en
  letra más grande; zonas azul (GRAVES ,), verde (MEDIAS) y naranja (AGUDAS ') con líneas blancas entre ellas, cortadas
  entre Si, y Do y entre Si y Do'; rótulos que se achican si la zona es angosta. Al apagarlo o cerrar Ver notas vuelven
  los nombres de siempre y la lista. La Pizarra copia las placas, la clase de la página y las zonas (en % del ancho).
- **Probado:** Tetris: tres zonas y nombres correctos; apagar devuelve «A / La» y la lista; la "foto" para la Pizarra
  trae «placas», «La,» y las 3 zonas, y aplicada las muestra.

### IJ. Plan — armar grupos de trabajo en la actividad (sin evaluación), con repertorio, plan y bitácora por grupo — HECHA, falta probar en clase (2026-11-19)
*Origen: PO 2026-11-19: "en una actividad de una clase en curso, poder generar grupos de trabajo pero en el planer, que
funcione igual que en el libro de clases, con el drag drop… que a cada grupo (también individualmente) se pueda añadir
un repertorio, y la bitácora, la planificación". Más adelante se podría convertir en evaluación (por ahora no). Sigue
a HV/HW.*
- **Auditoría:** los grupos del Libro viven en `libro_evaluacion_grupos` y exigen una evaluación; el Plan solo los
  muestra (HV) con plan (HW, `plan_cards.grupos_plan`) y bitácora por grupo (`### <grupo> · <integrantes>` bajo
  `## <actividad>` en `memorias.contenido`). La lista del curso la da `comun/asistencia.js` (misma regla que el Libro).
- **Aprobado (PO 2026-11-19):** ⋯ → 👥 Grupos de trabajo ofrece **✋ Armar los grupos aquí** (nuevo) o usar los de una
  evaluación (HV, sigue igual). Al armar: los estudiantes del curso (ausentes de Pasar lista en gris) se arrastran a
  **＋ Nuevo grupo**, a **＋ Individual** (grupo de uno con su nombre) o a un grupo; soltarlos en Disponibles los saca.
  Cada grupo: **repertorio** (🎵 canciones, melodías, ritmos, como la actividad), **plan** (HW) y **bitácora** (HV).
  Se arma y se mueve en el Plan y en la vista de clase. "➜ Continuar" copia los grupos (integrantes, repertorio y
  plan; la bitácora queda en cada clase). Nada más por ahora.
- **Supabase (lo corre el PO):** `supabase/plan_cards_grupos.sql` (`plan_cards.grupos` JSONB =
  `[{ id, nombre, integrantes: [estudiante_id], canciones: [vínculos], individual? }]`).
- **Lugares de uso:** Plan (columna Plan y vista de clase). El Libro no cambia.
- **Hecho:** ⋯ → 👥 Grupos de trabajo: ✋ Armar los grupos aquí (arriba) o una evaluación del Libro. Disponibles con los
  estudiantes del curso (`Asistencia.poblacion`, ahora pública; nombres como en el Libro, con apellido si se repite;
  ausentes tachados), ＋ Nuevo grupo ("Grupo N" automático), ＋ Individual (su nombre, arrastrable), soltar en
  Disponibles lo saca. Al pasar el mouse por un grupo: ＋ Repertorio (el selector de la actividad; la canción se suma al
  curso si no estaba) y 🗑. Plan (HW) y bitácora (HV: `### Grupo N · integrantes` o `### Nombre`) con las mismas
  piezas. Pide confirmar solo si se pierde un plan, repertorio o bitácora; el individual que queda vacío se quita.
  Cambiar a una evaluación o ✕ Quitar borra los grupos armados (con aviso). Vista de clase: "👥 N grupos" y el mismo
  cuadro en grande. Continuar copia `grupos`. Los ausentes se ponen al día al pasar lista y al volver al Plan.
- **Probado** (6° 17/11, en una actividad de prueba que después se borró junto con su bitácora): armar, mover entre
  grupos, individual, sacar a Disponibles, guardado en Supabase; repertorio del grupo (no toca la actividad); plan
  "O:" del grupo; bitácora `## PRUEBA GRUPOS / ### Grupo 1 · Zulema`; el cuadro grande se pone al día con el del Plan;
  🗑 con y sin aviso; ✕ Quitar deja `grupos` y `grupos_plan` vacíos.
- **Falta probar (PO):** en clase real con el arrastre a mano (la prueba simuló el arrastre) y ➜ Continuar.


### IK. Melodías subidas → melodías del Editor (un solo tipo de melodía) — HECHA (2026-11-19)
- **Origen (PO):** las melodías MIDI subidas antes del Editor se tratan distinto de las del Editor (no entran al
  Arreglo ni al Piano; no se piensan por secciones). El PO ya no subirá melodías: todas se escribirán en el Editor.
- **Auditoría:** el Metalófono da las partes igual a las dos (requisito: Ficha con secciones y canción sin grabación);
  la diferencia real es que el Arreglo y el Piano solo aceptan `tipo = 'melodia'`. Hay 11 subidas (`tipo = 'metalofono'`)
  en 7 canciones; todas de una sola nota a la vez, en la cuadrícula de semicorcheas (salvo duraciones apenas cortas).
- **Aprobado (PO):** sin botón nuevo; Claude las convierte una vez. Cada una queda como melodía del Editor en su
  canción, en Borrador, con su misma etiqueta; la subida no se toca hasta que el PO revise. Las 3 publicadas
  conservan su subida hasta fin de año (links/QR entregados). Partes en canciones con grabación: más adelante.
- **Cómo:** script fuera de la app lee cada MIDI (tempo, cifra, notas; tonalidad elegida por sus notas, etiqueta y nota
  final) y arma el contenido del Editor (grados, octava elegida para que el MIDI del Metalófono vuelva a las mismas
  placas); se guarda con el propio `guardar()` del Editor (MIDI, archivo público, fila, AlDia).
- **Supabase:** solo filas nuevas en `repertorio_assets` y archivos `melodia/<id>.*` (autorizado por el PO); sin columnas.
- **Hecho:** las 11 convertidas (Borrador, misma etiqueta): Cumpleaños Feliz `mwnpgufwnjab`; Melodía Andina `mwnphxghg1rd`,
  loop inicial `mwnphs37lyjh`, cierre `mwnphuqvujot`; El Crack Completa `mwnpi2lkihk6`, Parte 1 `mwnpi00lu794`,
  Parte 2 `mwnpi5c8j6e5`, Final parte 1 `mwnpiaeqmn78`, Final parte 2 `mwnpi7t4rkq2`; Anacleto Acompañamiento
  `mwnpicx118d9`; Aló, Aló Intro completa `mwnpiflfw5rx`. Tonalidades: Mi♭ menor (Andina), Do mayor (Crack,
  Cumpleaños), Si♭ mayor (Acompañamiento), Sol mayor (Aló, 6/8). Ninguna nota alterada fuera de la escala.
- **Probado:** el MIDI que genera el Editor para cada una es igual al subido (mismas notas, alturas, inicios,
  duraciones en semicorcheas, tempo y cifra); todas caben en el Metalófono.
- **Falta (PO):** revisarlas; con su OK se borran las 8 subidas en borrador (las 3 publicadas quedan hasta fin de año).
  Para tener partes: Ficha con secciones en Cumpleaños Feliz y Melodía Andina.
- **Hecho (borrado, con OK del PO):** antes de borrar, 12 presentaciones (diapositivas `@metal:` de clases pasadas) y la
  actividad "Montaje: Anacleto" se apuntaron a las melodías nuevas (`melodia/<id>.mid`); luego se borraron las 8
  subidas en borrador (fila + `midi/<id>.mid`). Quedan las 3 publicadas.

- **Cierre (2026-11-23, PO):** las 11 melodías convertidas se publicaron. Las 3 subidas publicadas se borraron de la
  Biblioteca (filas de `repertorio_assets`); antes se repuntaron 4 diapositivas y 2 actividades del Plan a sus
  melodías nuevas. Sus MIDI públicos (`midi/mw23y47glocl.mid`, `midi/mpkka8oqzfjn.mid`, `midi/muvtzpj4huv2.mid`) **se
  dejan** para que los links y QR ya repartidos sigan abriendo (no se ponen al día con la melodía nueva).

### IL. Estructura propia de cada melodía (🧩 Partes en el Editor de Melodías) — HECHA, falta probar en clase (2026-11-19)
- **Origen (PO):** en canciones con grabación la Ficha va según el audio; las melodías de una canción necesitan su
  propia estructura para enseñarlas por partes.
- **Auditoría:** hoy el Metalófono toma las partes de la Ficha (`tempo/<cancion>.json`) solo si la canción no tiene
  audio (`abrirMetalofono` pasa `&cancion=`); 🔚 Llegada e ＝ Igual se guardan en la melodía con el id de cada sección.
  El Metalófono del profe no usa la base de datos: lee archivos públicos y parámetros.
- **Aprobado (PO):** cada melodía del Editor tiene sus partes (desde qué compás, con nombre), con o sin grabación.
  **Solo la propia**: la Ficha deja de dar partes al Metalófono. **Siempre desde cero** (sin copiar de la Ficha).
- **Diseño:** en el Editor, clic en la franja de números de compás → "empieza aquí una parte" (nombre; cambiar o
  quitar), etiqueta morada sobre el compás. Se guarda en `contenido.secciones = [{ id, nombre, compas }]` (antes de
  `llegada`/`iguales`) y en el archivo público `melodia/<id>.json`. La Biblioteca abre el Metalófono con
  `&asset=<id>&partes=1` (solo melodías del Editor); el Metalófono lee las partes de `melodia/<id>.json`.
- **Tetris:** su melodía ya tiene Llegada e Igual sobre las secciones de su Ficha; para no perderlas se le copian esas
  secciones con los mismos ids (única excepción a "desde cero", para no romper lo que ya funciona).
- **Supabase:** sin columnas nuevas (va dentro de `contenido`).
- **Lugares de uso:** Editor de Melodías; Metalófono del profe abierto desde la Biblioteca, el Entrenador (chip) y el
  Plan (mínimo); Ver notas y su copia en la Pizarra (usan las mismas partes).
- **Hecho:** Editor de Melodías: franja de números de compás con "＋ parte" al pasar el mouse y etiqueta 🧩 morada;
  clic → nombre (Enter / Listo), Quitar; `contenido.secciones` y `melodia/<id>.json` (`secciones`). Metalófono: lee
  las partes de `melodia/<asset>.json` con `&partes=1` (ya no de la Ficha). Biblioteca (`abrirMetalofono`): solo
  melodías del Editor, con o sin grabación. Tetris (`mwknj2ficu6n`) recibió las 6 secciones de su Ficha con sus ids.
- **Probado:** crear, renombrar y quitar una parte (vuelve a "Guardado ✓", sin borrador); Tetris en el Metalófono
  desde la Biblioteca: Canción completa + Parte 1–6, "Parte 6 = Parte 3" y la Llegada apagada se conservan; El Crack
  (con grabación, sin partes) abre sin menú de partes.
- **Falta probar (PO):** marcar partes en una melodía de canción con grabación y usarlas en clase.

### IM. La canción del Entrenador no se detiene al ocultar la ventana — HECHA, falta probar en el PC (2026-11-19)
- **Necesidad:** dejar sonando una canción del Entrenador (embebido en el Plan) para que el curso cante mientras el
  profe hace otras cosas en el computador; al cambiar de pantalla la canción se pausaba (también anotado en 🐞 Mejoras:
  "audio que se corta al minimizar").
- **Auditoría:** cambiar de pestaña dentro del Workspace no la detiene (probado). Con Karaoke, tono cambiado o una
  ✂ adaptación suena el reproductor de `comun/dos-grabaciones.js` y el `<audio>` queda **en silencio** (`muted`) como
  reloj; Chrome/Brave pausan el audio en silencio cuando la ventana no se ve (minimizada u otro programa encima), y
  `audioEl.onpause` detiene el reproductor. No hay código que pause el Entrenador del PC al ocultarse (solo el celular).
- **Aprobado (PO):** arreglarlo ya.
- **Hecho:** `entAplicarSalidaAudio()` (REPERTORIO): fuera de la copia de la Pizarra el reloj ya no se silencia; queda
  con volumen 0.0001 (≈ −80 dB, no se oye) mientras suena el reproductor, y como piso del volumen del profe (🔇).
  La copia de la Pizarra sigue en silencio total. Supabase sin cambios.
- **Lugares de uso:** el Entrenador en todas sus versiones (Biblioteca, sesión del curso, Plan, mínimo); la copia de
  la Pizarra queda igual a propósito; las versiones de estudiantes siguen deteniéndose al salir (ET).
- **Falta probar (PO):** en el PC, con una canción con Karaoke sonando, minimizar el navegador o poner otro programa
  encima: debe seguir sonando.

### IN. Partes de la melodía en la versión del estudiante — HECHA y probada en el celular por el PO (2026-11-23)
- **Necesidad:** que el estudiante practique en su celular una parte de la melodía en bucle, como en clase.
- **Auditoría:** las 🧩 partes (IL) solo las usa el Metalófono del profe (`?asset=&partes=1`); el estudiante (`m/?a=<id>`)
  ve la melodía completa. 🔚 Llegada e ＝ Igual viven en `contenido` de la melodía y llegan al profe por la dirección;
  el archivo público `melodia/<id>.json` no los tenía.
- **Aprobado (PO):** sí, hacerlo.
- **Hecho:** Metalófono, modo alumno con `?a=` de una melodía del Editor: lee `melodia/<id>.json` y muestra el menú
  🎵 Canción completa · 🔁 cada parte (con "= otra" si es igual); la parte elegida se repite con precuenta a la misma
  velocidad (también 🎯 Práctica sobre esa parte), con la nota de llegada según la melodía. Sin menú "hasta", sin
  🔚 ni ＝ (son del profe). Editor de Melodías: el archivo público lleva `llegada` e `iguales`. Biblioteca: al cambiarlos
  desde el Metalófono también se reescribe el archivo público. Links de MIDI subidos y de arreglos: sin cambios.
- **Lugares de uso:** Metalófono del estudiante (`m/?a=`); Editor de Melodías (archivo público); Biblioteca (llegada e
  iguales). El Metalófono del profe queda igual.
- **Falta probar (PO):** abrir el link de una melodía con partes en un celular, elegir una parte y tocarla.

### IO. Orden de la ficha de una canción con muchos recursos (caso: El Dinosaurio Anacleto) — HECHA (2026-11-23)
- **Necesidad:** una canción con muchos recursos (Anacleto: 14) se vuelve difícil de leer en la ficha de la Biblioteca.
- **Auditoría:** (1) 3 ritmos viejos de palmas (4/4, 90) repiten a los 3 ritmos nuevos de cajón (2/4, 105); (2) la
  melodía "No fui feliz" no tiene instrumento y cae en Piano; (3) el arreglo vive en el grupo Piano aunque ya trae
  cajón y metalófono, y su nombre queda tapado por los botones; (4) dentro de cada grupo el orden es el de creación
  (o el arrastrado a mano), no el de la canción; (5) "sin clase · sin dificultad" se repite en todos. La Ficha en Sol y
  las melodías en Si♭ es a propósito (PO).
- **Aprobado (PO):** limpieza y nuevo orden.
- **Plan:** archivar (no borrar) los 3 ritmos viejos y marcar "No fui feliz" como metalófono; grupo propio
  🎛️ Arreglos después de 🎵 Canción (con "+ Arreglo"); dentro de cada instrumento, primero lo que no es de una
  sección y luego en el orden de las secciones de la Ficha (por nombre, como los extractos; sin cambios en Supabase),
  con el arrastre a mano todavía posible; borradores plegados bajo "Borradores (n)"; sin el rótulo "sin clase · sin
  dificultad" en la ficha.
- **Hecho:** datos (autorizado): los 3 ritmos viejos de Anacleto quedan **archivados** y "No fui feliz" como melodía de
  metalófono. Ficha de la Biblioteca: grupo propio **🎶 Arreglos** después de 🎵 Canción (con "+ Arreglo"; se ve si la
  canción tiene arreglos o recursos de instrumento; los botones del arreglo pasan a otra línea para que se lea su
  nombre); en cada grupo de instrumento, **🧩** (al pasar el mouse por la cabecera, si la Ficha tiene secciones) ordena
  según la canción: primero lo que no es de una sección y luego en el orden de la Ficha (por nombre, sin números,
  plurales ni tildes, o la sección como palabra dentro del nombre); reescribe el mismo orden guardado del arrastre,
  que sigue funcionando y que usa también el Entrenador. Borradores plegados bajo "▸ Borradores (n)" cuando hay
  publicados; archivados aparte, siempre plegados, "▸ Archivados (n)". Se quitó el rótulo "sin clase · sin dificultad"
  (el filtro 🏷 Sin clase del catálogo sigue). Anacleto ya quedó ordenado (Metalófono y Cajón).
- **Lugares de uso:** ficha de la canción en la Biblioteca (PC); el orden guardado también lo ve el Entrenador.
- **Falta probar (PO):** mirar la ficha de Anacleto y otra canción con varios recursos; probar 🧩 en una de ellas.


### IP. El arreglo muestra su ✂ adaptación y comparte la letra y el audio de esa adaptación — HECHA (2026-11-23)
- **Necesidad:** en la ficha no se ve de qué ✂ adaptación es un arreglo, y para que los estudiantes ensayen la letra de
  esa misma versión hay que ir a la letra y elegirla a mano en ✈ → ✂ Versión.
- **Auditoría:** el arreglo guarda su adaptación en `contenido.audio.adaptacion` (id de la Ficha; GK etapa 3). La letra
  se comparte con `compartirCancion` (Cantar, `l/?a=&n=&v=`), que ya ofrece elegir la versión.
- **Aprobado (PO):** sí (pedido directo).
- **Plan:** la fila del arreglo muestra "✂ <nombre de la adaptación>" bajo su nombre; botón 🎤 en la fila que abre el
  mismo menú de compartir de la letra con esa adaptación ya elegida (si la canción se puede compartir). El tono es el de
  la grabación (Cantar no transpone).
- **Hecho:** Biblioteca: la fila del arreglo dice "✂ <adaptación>" (si la que eligió sigue en la Ficha); 🎤 en la fila
  abre el menú de compartir de la canción (Cantar) con esa ✂ Versión ya elegida (se puede cambiar ahí). Probado con
  Anacleto ("✂ Cuarto básico 2026").
- **Lugares de uso:** ficha de la canción en la Biblioteca (PC). El ✈ de la letra queda igual (parte en Canción completa).
- **Falta probar (PO):** compartir con 🎤 desde el arreglo de Anacleto y abrir el link en un celular.



### IQ. En el Plan, el arreglo vinculado muestra sus partes — HECHA (2026-11-23)
- **Necesidad:** una actividad con un arreglo vinculado (Montaje: Anacleto) solo muestra la pastilla del arreglo, que abre
  el Editor; en clase hay que llegar a la letra de su versión, a los ritmos y pasajes del cajón y a las partes del
  metalófono sin pasar por la Biblioteca.
- **Auditoría:** el vínculo (`plan_cards.canciones`, `{ cancion_id, asset_id }`) solo abre el Editor musical (HP). El
  arreglo guarda su ✂ adaptación (`contenido.audio.adaptacion`) y los ritmos de cajón copiados (`contenido.cajon.ritmos`,
  por id del ritmo original); su archivo público `arreglo/<id>.json` trae los 🔁 pasajes del cajón y del metalófono
  (`cajon.practicar`, `metalofono.practicar`) y la parte de piano. El nombre de la adaptación está en
  `tempo/<canción>.json`. El Metalófono ya abre un pasaje con `&p=`; el Cajón y el Entrenador no.
- **Aprobado (PO):** sí.
- **Plan:** bajo la pastilla del arreglo (actividad del Plan, Presentación y vista de clase), una fila por instrumento
  armada con lo que tenga el arreglo: 🎤 Letra (con la ✂ versión del arreglo: Entrenador mínimo con `&adapt=`) ·
  🪘 Cajón completo, 🔁 cada pasaje (`&p=`, nuevo en el Cajón) y cada ritmo · 🎹 Metalófono completo y 🔁 cada parte ·
  🎶 Piano · 🎭 Ensayo. La pastilla sigue abriendo el Editor. Sin cambios en Supabase.
- **Hecho:** Planificador: bajo la pastilla de un arreglo vinculado, filas 🎤 Letra (✂ su versión; el Entrenador mínimo
  acepta `&adapt=<id>` y abre en esa versión sin cambiar la recordada) · 🪘 Cajón (Completo, 🔁 pasajes, 🥁 ritmos) ·
  🎹 Metalófono (Completo, 🔁 partes) · 🎶 Piano (si el arreglo tiene parte de piano) · 🎭 Ensayo. Cajón, Metalófono y
  Piano se abren en el panel con ✕ (versión del estudiante, `?modo=alumno&r=`, con `&p=` para un pasaje; el Cajón
  aprendió `&p=`), el ensayo en su pestaña del Workspace. En la actividad, en la Presentación y en la vista de clase
  (más grande). Probado con Anacleto (clase de 4° del 16/11): letra en "Cuarto básico 2026", cajón en "Entrada a coro",
  metalófono en "No fui feliz".
- **Lugares de uso:** actividad del Plan, Presentación, vista de clase (no probada en clase en curso para no tocar la
  clase real). La Biblioteca sigue igual.
- **Ajuste (PO, mismo día):** las filas quedaban desordenadas. Ahora la pastilla del arreglo se nombra por su versión
  ("El Dinosaurio Anacleto · ✂ Cuarto básico 2026": el arreglo entero es de esa adaptación) y debajo va **un chip por
  instrumento** (🎤 Letra · 🪘 Cajón · 🎹 Metalófono · 🎶 Piano · 🎭 Ensayo): clic = la canción completa en esa versión;
  **▾** (si hay más de una opción) = menú con los 🔁 pasajes, y en el Cajón también sus ritmos. Probado en el Plan del 16/11.
- **Falta probar (PO):** en clase, abrir desde la vista de clase la letra, un pasaje del cajón y una parte del metalófono.


### IR. Pasajes del arreglo en bucle: precuenta en cada vuelta o solo al inicio — HECHA (2026-11-23)
- **Necesidad:** la parte de un instrumento en un arreglo suele ser una célula que se repite muchas veces; al
  practicar un 🔁 pasaje en el Cajón o el Metalófono del arreglo, la precuenta en cada vuelta corta el pulso.
- **Auditoría:** Cajón (`?modo=alumno&r=` / `?vista=arreglo`) y Metalófono del arreglo repiten el pasaje deteniendo la
  grabación y partiendo de nuevo con precuenta (HS). Sin precuenta, partir de nuevo deja un hueco (~0,15 s).
- **Aprobado (PO):** sí (pedido directo).
- **Plan:** botón al lado del menú de pasajes, visible con un pasaje elegido: "Precuenta: cada vuelta" / "Precuenta: solo
  al inicio" (se recuerda en el equipo; parte en cada vuelta, como hasta hoy). Solo al inicio: la grabación vuelve al
  comienzo del pasaje justo a tiempo, sin hueco (`GrabacionTono.tocar(…, { en, relevo: true })`: la nueva parte a la
  hora exacta en que termina la vuelta y la anterior se apaga ahí). Sin cambios en Supabase.
- **Hecho:** Cajón y Metalófono del arreglo (estudiante `c/?r=` · `m/?r=`, vista previa del Editor y el panel del Plan):
  con un 🔁 pasaje elegido aparece "🥁 Cada vuelta" / "🥁 Solo al inicio" (clave `arr_precuenta` en el equipo, común a
  los dos). Solo al inicio: la vuelta se prepara 0,35 s antes y la grabación vuelve al comienzo a la hora exacta en que
  termina (`GrabacionTono`, opción `relevo`; `?v=ir` en sus 5 páginas), con los golpes y notas del final de la vuelta.
  Probado: Cajón, "Entrada de cajones" (7,95 s) da vueltas de 7,97 s sin parar; con Cada vuelta, precuenta de 2,25 s
  como antes; Metalófono, "No fui feliz" sigue sonando después de dos vueltas.
- **Lugares de uso:** Cajón y Metalófono del arreglo. El Metalófono de siempre (🔁 partes de la melodía, 🔁 +5) tiene su
  propio motor y sigue con precuenta en cada vuelta: pendiente si el PO lo quiere también ahí.
- **Falta probar (PO):** en el celular, un pasaje corto del cajón con "Solo al inicio".


### IS. Cajón, Metalófono y Piano de un arreglo, en la Pizarra durante la clase — HECHA (2026-11-23)
- **Necesidad:** en clase, lo del arreglo que se abre desde el Plan (IQ) debe verse proyectado; hoy solo la letra llega a
  la Pizarra (el cajón, el metalófono y el piano quedan en el panel del profe).
- **Auditoría:** la Pizarra ya pone encima copias que siguen al panel (Entrenador, canal `profe-espejo-entrenador`;
  Lector, `profe-espejo-lector`). El Cajón y el Metalófono ya saben seguir un reloj ajeno sin sonar (`?vista=arreglo&
  seguir=1`, mensajes `ensayo-seg` y datos `arreglo-cajon` / `arreglo-metalofono`, deuda HO); el Piano no.
- **Aprobado (PO):** sí. También quitar las 3 pastillas "Recurso no encontrado" (hecho: 6 actividades "Montaje: Anacleto"
  de clases anteriores apuntaban a 3 recursos que ya no existen).
- **Plan:** pieza `comun/espejo-arreglo.js` (`EspejoArreglo.emitir`): con `&pizarra=1&sesion=` (lo pone el Plan con la
  clase de esa sesión en curso), el Cajón, el Metalófono y el Piano del arreglo avisan "on" (instrumento + arreglo), su
  segundo de la grabación y si suena (canal `profe-espejo-arreglo`), y "off" al cerrarse. La Pizarra pone encima la copia
  (Cajón y Metalófono en modo seguir, con los datos del archivo público; Piano con `&espejo=1`, nuevo: sin barra, sigue
  el segundo que llega) y la quita con "off". Sin cambios en Supabase.
- **Hecho:** como en el plan. Además, `&prof=1` (lo pone el Plan y la Pizarra): el profe abre el arreglo aunque su
  "📅 Disponible hasta" para estudiantes ya venció (Cajón, Metalófono y Piano). Probado con dos pestañas y una sesión de
  prueba (sin comenzar clase): Cajón (figura y cinta siguen el pasaje), Metalófono (placas), Piano (teclado sin barra,
  mismo pulso que el panel); al cerrar el panel la copia se quita.
- **Lugares de uso:** chips del arreglo en la actividad, la Presentación y la vista de clase del Plan. La 🎤 Letra ya iba a
  la Pizarra (Entrenador mínimo). El Ensayo y la vista previa del Editor no cambian.
- **Falta probar (PO):** en clase real con el proyector: abrir 🪘 Cajón y un pasaje, 🎹 Metalófono, ✕.


### IT. Vista de clase: actividades en acordeón y arreglo en una card doble — HECHA (2026-11-23)
- **Necesidad (PO, con capturas):** al comenzar la clase, el panel del profe muestra solo la actividad elegida (Inicio) y
  hay que volver con "← Actividades" para ver las demás; y en la Presentación de la clase, la card del arreglo deja mucho
  espacio vacío con los chips en una franja aparte.
- **Aprobado (PO):** pedido directo.
- **Plan / hecho:** columna izquierda de la vista de clase: todas las actividades siempre a la vista; la elegida se
  despliega (su texto, grupos, ⏱, ✍🏼) y las demás quedan plegadas (título y resumen); clic en el título de una plegada
  la despliega y pliega la anterior (y la derecha muestra sus diapositivas, como antes). Sin "← Actividades". Derecha: un
  arreglo vinculado ocupa el lugar de dos diapositivas: a un lado la card con su nombre y ✂ versión, al otro los chips.
- **Lugares de uso:** vista de clase del Plan (solo con la clase de esa sesión en curso).
- **Ajuste (PO, mismo día):** el arreglo es **una sola card** de dos espacios (nombre y ✂ versión a la izquierda, chips a la
  derecha en dos columnas, un solo marco y el mismo alto que una diapositiva) y en clase **su título no abre el Editor**:
  solo los chips abren partes de la canción.
- **Arreglos (PO, mismo día):** chips parejos (un nombre largo se corta con "…" y la ▾ siempre se ve); el arreglo sale
  siempre como card doble (sin el parpadeo de una card simple mientras se leen sus partes) y con su alto desde el primer
  dibujo; la actividad escogida ya no salta a Inicio si la Pizarra deja de dar señales un momento.
- **Parpadeo en el Plan y la Presentación (PO):** al volver a la página del Plan, las partes de los arreglos se borraban
  y se volvían a leer (los chips desaparecían un instante). Ahora se releen en segundo plano y solo se repinta si cambió.


### IU. Al volver a la página: releer solo si se cortó y redibujar solo lo que cambió — HECHA (2026-11-23)
- **Necesidad (PO):** en clase, al volver a la pestaña del Plan (p. ej. tras pasar por la ventana de la Pizarra), la card
  del arreglo, sus chips y las actividades pestañean.
- **Auditoría:** los cambios de otros equipos ya llegan al instante (avisos de Supabase, deuda BE). Además, como resguardo,
  `TiempoReal.alVolver` hacía releer **todo** (Biblioteca completa, actividades, diapositivas, materiales, grupos) cada vez
  que la página volvía a verse tras 2 s, y los grupos también con cada `focus` de la ventana; cada respuesta borraba y
  redibujaba su parte entera aunque fuera idéntica (actividades con sus editores, panel de la clase, chips).
- **Aprobado (PO):** releer solo si se cortó · si se cortó, pedir solo lo nuevo · redibujar solo lo que cambió.
- **Hecho:**
  - `comun/tiempo-real.js` (todas las páginas que lo usan: Plan, Cursos PC y celular, Libro, Evaluar, Pizarra,
    Biblioteca): `alVolver` avisa solo si la conexión de avisos **se cortó y volvió**, si la página estuvo oculta más de
    **10 minutos**, al volver la señal o al volver de la memoria del navegador. Una página sin avisos conectados sigue
    como antes.
  - Plan, solo lo nuevo: las actividades preguntan solo `id` y hora del último cambio y se recargan solo si algo cambió
    (las tablas de la Biblioteca no tienen hora de cambio: se releen, pero solo se repinta si algo cambió); los
    materiales, solo si cambiaron.
  - Redibujar solo lo que cambió: el panel de la clase (izquierda y derecha), los chips de cada actividad y los grupos se
    arman y, si quedan iguales a lo que se ve, no se tocan (solo se mueve el marco de la diapositiva en la Pizarra).
- **Lugares de uso:** `TiempoReal` en sus 7 páginas; el resto, Plan (actividad, Presentación, vista de clase).
- **Falta probar (PO):** en clase, ir y volver de la ventana de la Pizarra: no debe pestañear nada; un cambio en el Libro
  (grupos) debe seguir viéndose en el Plan.


### IV. ⌨ Anotar rápido: el 🐞 bug o ✨ mejora guarda el lugar exacto donde se anotó — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras 2026-11-12 "Ctrl V para pegar la imagen", replanteada):** lo que de verdad se pierde al
  anotar un bug o una mejora en la marcha es el **contexto exacto** en que se descubrió la necesidad; leída después, la
  anotación queda descontextualizada. La imagen pegada queda como complemento futuro.
- **Auditoría:** el cuadro (`comun/anotar.js`) guarda solo el texto, el curso y nada más. El atajo ya llega desde la
  ventana exacta donde se apretó (también dentro de ventanas embebidas: Entrenador en el Plan, Cajón en el Ritmos…).
  `pendientes` no tiene dónde guardar más datos; los /bug y /mejora solo se ven en 🐞 Mejoras (Cursos PC y celular).
- **Aprobado (PO):** el cuadro captura al abrirse dónde se estaba y lo guarda como una segunda línea "📍 …" del mismo
  texto (sin cambios en Supabase); solo para /bug y /mejora; se ve antes de enviar y se puede quitar (✕). Paso 1:
  lo general (pestaña del Workspace, ventanas embebidas con su app y su dirección, clase en curso, día y hora, botón o
  campo con el cursor, lo que estaba bajo el mouse, texto marcado). Paso 2: módulo por módulo lo que conviene precisar
  (`window.anotarContexto()`), partiendo por el Entrenador y el Plan.
- **Hecho (paso 1):** al abrirse con Ctrl + Shift + Ñ, el cuadro anota la pestaña, cada ventana embebida hasta la que
  tenía el teclado (nombre de la app y dirección, sin la versión), lo que la app diga de sí (`window.anotarContexto()`,
  si existe), la clase en curso, día y hora, el control con el cursor, lo que estaba bajo el mouse y el texto marcado.
  Con /bug o /mejora se ve una línea gris "📍 …" con ✕ para no guardarla; al enviar va como segunda línea del texto.
  🐞 Mejoras (Cursos PC y celular) la muestra en gris bajo la anotación. El Workspace entrega `pestana` y `clase`.
  Probado en el Workspace local (sin enviar a la base): Entrenador solo y con una ventana dentro de otra.
- **Lugares de uso:** el cuadro ⌨ Anotar rápido (todo el Workspace); 🐞 Mejoras en Cursos del PC y del celular. Un /bug
  escrito en el editor por bloques (bitácora, Plan) no lo captura: ya guarda curso y clase.
- **Hecho (paso 2):** `window.anotarContexto()` en la Biblioteca / Entrenador (todas sus versiones: canción y sesión,
  recurso abierto, Melodía / Karaoke / versión, ✂ adaptación, segundo y si suena, velocidad, tono, 🎸 Bajo, 2ª voz, loop,
  verso actual, modo y el id de la canción; sin Entrenador, la ficha abierta) y en el Plan (pestaña de la izquierda,
  vista de clase y su actividad escogida, actividad donde se escribe, actividad en curso, Entrenador mínimo abierto,
  diapositiva en la Pizarra y el id de la sesión). Con el Entrenador dentro del Plan se juntan los dos. Probado en el
  Workspace local con "Estrechez de Corazón" y un Plan de Castigadas (sin escribir nada).
- **Hecho (paso 3, PO "súmalo"):** el mismo gancho en **Cursos** (curso, ☀ Hoy, 📚 Estudios y su título, 🐞 Mejoras;
  clase o nota donde se escribe o bajo el mouse), **Libro** (instancia, vista, evaluación / participación / entrega
  abierta con su id), **Ficha de la canción** (⏱ Tempo o 🧩 Estructura, audio, segundo, velocidad, marcando, compás y
  sección elegidos, ✂ adaptación), **Editor musical** (pestaña) con **Editor de Melodías** (nombre, paso, tonalidad,
  cifra, tempo, grabando, nota del cursor, compás) y **Editor de arreglos** (nombre, pestaña de instrumento, tonalidad,
  cifra, tempo) y **Cajón** (MIDI / programador / parte de un arreglo y su pasaje, editando o mirar, cifra, compases,
  bpm, tocando). Probados en el Workspace local (Cursos Quinto, Libro Quinto, Cajón en Ritmos, Editor con el arreglo de
  "Estrechez de Corazón", Ficha y Melodía nueva sin guardar).
- **Falta probar (PO):** anotar un /bug real desde el Entrenador embebido en un Plan y mirarlo en 🐞 Mejoras.
- **Primer uso real (PO, mismo día):** la primera ✨ mejora anotada llegó con su 📍 (Plan de 6° con el 🕘 Historial). Ajuste:
  el Plan ahora dice también si el 🕘 Historial está abierto al lado y sobre qué clase o nota estaba el mouse.
- **Esa mejora, resuelta (PO: "quiero seleccionar parte del texto del Historial para pegarlo en una diapo"):** en el
  texto de solo lectura (`.eb-lectura`: Historial del Plan, en su pestaña y al lado) arrastrar el mouse ya no arma el
  marco de selección de bloques (que anulaba la selección): marca el texto como en cualquier página, para copiarlo.
  Pieza `comun/editor-bloques.js` (todas sus páginas; los editores no cambian). Probado en el Plan de 6° (24/11).


### IW. Plan: card "Inicio" fija para anotar el comienzo de la clase — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 en el Plan de 6°):** el Inicio de la clase solo tiene diapositivas (cuadro Inicio de la
  Presentación); no hay dónde anotar qué hacer o decir al comenzar.
- **Auditoría:** las actividades son filas de `plan_cards` (título + texto por bloques); sus diapositivas van tras una
  marca `@actividad:<id>` y las de antes de toda marca son el Inicio. Leen `plan_cards`: el Plan (carga, avisos al
  instante, relectura al volver, Continuar, hilos), la Planificación del mes ("Traer lo del mes") y `Pendientes`
  (crea actividades al final). Ninguna actividad existente se llama "Inicio".
- **Aprobado (PO):** una card "Inicio" fija arriba del Plan, siempre visible, sin arrastre ni título editable, con el
  mismo editor (O:, viñetas, /pdte…); sus diapositivas son las del Inicio de siempre; en la vista de clase, Inicio
  muestra su texto; ➜ Continuar la copia a la clase siguiente. Sin cambios en Supabase: una fila de `plan_cards` con
  título reservado `@inicio` (orden −1), creada recién al escribir. Después, si sirve: 🎵 canciones y 👥 grupos.
- **Hecho:** card "Inicio" arriba del Plan (fuera de la lista de actividades: no se arrastra, ▶ va a las diapositivas del
  Inicio, ⋯ → ➜ Continuar). Se guarda como las actividades (al instante entre equipos, relectura al volver) y la fila
  se crea con lo primero escrito. En la vista de clase, Inicio aparece si tiene diapositivas **o** anotaciones y
  desplegado muestra su texto. ➜ Continuar suma su texto al Inicio de la clase siguiente (debajo de lo que tenga; sin
  repetirlo; sus diapositivas no). La Planificación del mes lo trae como "Inicio de la clase". 📍 Anotar dice
  "escribiendo en el Inicio". Probado en el Plan de 6° (24/11) con el guardado interceptado (no se escribió nada).
- **Lugares de uso:** Plan (columna 📋 Plan y vista de clase), Planificación del mes. El Historial, la Pizarra y el
  celular no muestran actividades del Plan.
- **Falta probar (PO):** escribir en el Inicio de una clase real, verlo en la vista de clase y ➜ Continuar.


### IX. 😀 Panel grande de emojis para las diapositivas — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 en un cuadro de la Presentación de 6°):** un menú grande de emojis para incluir en
  las diapositivas (el de Windows, Win + punto, es chico y en inglés).
- **Auditoría:** los cuadros de la Presentación son `textarea` (texto markdown); ＋ Insertar escribe en el último cuadro
  con el cursor (`presTa()`). La Pizarra y las miniaturas muestran los emojis tal cual (son texto).
- **Aprobado (PO):** un botón 😀 **al lado** de ＋ Insertar (no dentro de su menú) que abre un panel grande: grupos
  (música, caras, manos, escuela primero; luego animales, naturaleza, comida, celebración, deportes, símbolos),
  buscador en español, usados últimamente arriba; clic pone el emoji donde estaba el cursor y el panel queda abierto;
  Esc lo cierra. Sin internet ni Supabase. Pieza `comun/emojis.js` (`Emojis.abrir`) para sumarla después al editor de
  actividades y a la bitácora si el PO lo pide.
- **Hecho:** `comun/emojis.js` (`Emojis.abrir / cerrar / abierto`): ~600 emojis en 10 grupos con palabras en español,
  buscador (cada palabra escrita es el comienzo de una palabra del emoji o de su grupo; Enter pone el primero),
  "Usados últimamente" (24, en el equipo: `profe_emojis_usados`), nombre del emoji al pasar el mouse. Botón 😀 junto a
  ＋ Insertar en la Presentación del Plan: el emoji va al cursor del último cuadro usado (`presTa()`), se guarda como
  cualquier texto y se ve en la vista previa y la Pizarra. Probado en el Plan de 6° (24/11) con el guardado interceptado.
- **Lugares de uso:** Presentación del Plan. La vista de clase (✏️ de una diapositiva) no lo tiene aún.
- **Falta probar (PO):** en uso real, y si sirve, sumarlo al editor de actividades, la bitácora y la vista de clase.


### IY. Presentación: listas que siguen solas con Enter — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 en un cuadro de la Presentación de 6°):** al dar Enter en una línea de lista ("- " o
  "1. ") que la siguiente se arme sola, y que Backspace la deshaga, aunque sea texto con marcas.
- **Auditoría:** los cuadros de diapositivas son `textarea` con marcas (`comun/diapo.js` entiende "- " y "N. "; los
  números se ordenan solos al mostrarse). Cuadros: los de la Presentación (`.psec-ta`), el texto completo (`#pres-area`) y
  el ✏️ de una diapositiva en la vista de clase (`.cl-edit-box textarea`). Ninguno usa Enter para otra cosa.
- **Aprobado (PO):** pedido directo (mejora chica).
- **Hecho:** en esos tres cuadros, Enter al final o en medio de "- algo" / "3. algo" abre "- " / "4. " en la línea
  siguiente (con la misma sangría; lo que estaba después del cursor pasa al ítem nuevo); Enter en un ítem vacío quita
  la marca (termina la lista); Backspace justo después de la marca la quita. Mayús+Enter sigue siendo un salto simple.
  Se escribe con `execCommand('insertText')`: Ctrl+Z lo deshace. Probado con teclas reales en un cuadro de la
  Presentación de 6° (24/11), guardado interceptado (la diapositiva real no cambió).
- **Lugares de uso:** Presentación del Plan (cuadros por actividad y texto completo) y ✏️ de la vista de clase.


### IZ. Presentación: plegar el cuadro de diapositivas con clic en su título — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 en la Presentación de 6°):** con muchas diapositivas en el Inicio, plegar su cuadro
  de texto haciendo clic en su título.
- **Auditoría:** cada cuadro (`.psec`: Inicio y uno por actividad) tiene encabezado con título, canciones y n° de
  diapositivas; clic en el encabezado = ir a sus diapositivas (o abrir el cuadro si la actividad no tiene).
- **Aprobado (PO):** pedido directo (mejora chica). Clic en el **título** (con ▾ / ▸ al lado) pliega o despliega; el
  resto del encabezado sigue llevando a sus diapositivas. Solo para mirar: se recuerda en el equipo por clase y cuadro;
  el texto y las diapositivas no cambian. Si algo escribe en un cuadro plegado (＋ Insertar, 😀, clic en una
  diapositiva de la vista previa), el cuadro se despliega.
- **Hecho:** como lo aprobado (`presPlegar`, clave `profe_pres_plegados`, máx. 300). Probado en el Plan de 6° (24/11):
  clic en "Inicio" lo pliega (queda la línea con ▸ y "4 diapos."), sigue plegado al recargar y se despliega solo al
  escribir en él.
- **Lugares de uso:** Presentación del Plan (cuadro Inicio y los de cada actividad). La vista de clase no tiene cuadros.


### JA. Plan: plegar los grupos de una actividad y ordenarlos arrastrando — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 sobre el Grupo 1 de "Karaoke", Plan de 6°):** plegar los grupos para ver solo su
  nombre e integrantes, y así ordenarlos arrastrando.
- **Auditoría:** los grupos de una actividad son los de una evaluación del Libro (`libro_evaluacion_grupos`, en orden
  de creación) o los armados en el Plan (`plan_cards.grupos`, en su orden). Cada uno lleva plan (`plan_cards.grupos_plan`,
  `{ id del grupo: texto }`), repertorio y bitácora. Se ven en la columna del Plan y en la vista de clase.
- **Aprobado (PO):** botón para plegar / desplegar los grupos de la actividad (recordado en el equipo); plegados, cada
  grupo es una línea con su nombre e integrantes y se ordena arrastrándolo. El orden de los del Libro vale **solo en esa
  actividad del Plan** (guardado en `grupos_plan.__orden`, sin tocar Supabase ni el Libro); los armados en el Plan se
  reordenan en su propia lista.
- **Hecho:** con 2 o más grupos, "▸ Plegar / ▾ Desplegar" en el título de los grupos (`profe_grupos_plegados`, por
  actividad). Plegados: cada grupo en una línea (nombre + integrantes; sin plan, repertorio, bitácora, Disponibles ni
  ＋ Nuevo grupo) con su ⋮⋮ para arrastrar; una raya azul marca dónde queda. Los del Libro se ordenan con
  `grupos_plan.__orden` (`ordenGr`), los armados en el Plan reordenan `plan_cards.grupos`. Vale en la columna del Plan y
  en la vista de clase (mismo dibujo). Probado en "Karaoke" (6°, 24/11, grupos del Libro) y con grupos propios de
  prueba, guardado interceptado (la base no cambió).
- **Falta probar (PO):** ordenar los grupos de Karaoke de verdad y ver que el orden se mantiene al volver al Plan.


### JB. Plan: sin "✍🏼 Ver bitácoras" general; cada grupo muestra la suya con su ✍🏼 — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 sobre "Ver bitácoras", Plan de 6°):** el botón general "Ver / Ocultar bitácoras"
  está de más; la bitácora de cada grupo se muestra y se oculta con su propio ✍🏼. Igual en los grupos armados en la
  actividad.
- **Auditoría:** el título de los grupos tiene "✍🏼 Ver bitácoras" (`gruposVerBit`, `profe_grupos_verbit`), que muestra
  lo escrito de todos los grupos como texto de solo lectura (`.pgr-bitl`). El ✍🏼 de cada grupo ya abre (y cierra) su
  parte de la bitácora en un cuadro bajo el grupo, con lo escrito adentro.
- **Aprobado (PO):** quitar el botón general y la vista de solo lectura; el ✍🏼 de cada grupo abre y cierra lo suyo
  (con lo escrito a la vista, editable). Columna del Plan y vista de clase; grupos del Libro y propios.
- **Hecho:** fuera el botón, `gruposVerBit` / `profe_grupos_verbit` y la vista `.pgr-bitl`. De paso: al cerrar el ✍🏼
  de un grupo (o Listo) el cuadro quedaba a la vista, porque el redibujo "solo si cambió" (IU) no cuenta el cuadro
  abierto; ahora `cerrarGrupoBit` fuerza el redibujo. Probado en "Karaoke" (6°, 24/11): abre, cierra, reabre y Listo
  cierran bien; guardado interceptado (nada se escribió).
- **Lugares de uso:** grupos en la columna del Plan y en la vista de clase (mismo dibujo), del Libro y propios.

### JC. Plan: tomar a un estudiante para un grupo sin que aparezca un cuadro de selección — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 sobre "Arrástralo a un grupo", Plan de 6°):** al tomar un estudiante para llevarlo
  a un grupo aparece un cuadro de selección molesto (bug).
- **Aprobado (PO):** reproducirlo y arreglarlo.
- **Causa y arreglo:** apretar sobre un estudiante (dentro de la actividad, que es zona del editor por bloques) empezaba
  el marco para seleccionar bloques del editor. Los estudiantes arrastrables llevan ahora `data-eb-no-marco` (como los
  ⋮⋮). Probado con grupos propios de prueba en memoria (6°, 24/11): sin el arreglo aparece el marco, con él no.
- **Lugares de uso:** estudiantes de los grupos armados en la actividad (columna del Plan y vista de clase).


### JD. Presentación y Vista previa se pliegan juntas por actividad — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 sobre el plegado del cuadro Inicio, Plan de 6°):** al plegar un cuadro de la
  Presentación (Inicio o una actividad), que se plieguen también sus miniaturas en la Vista previa y queden así; y clic
  en el título de esas diapositivas en la Vista previa pliega / despliega las dos cosas.
- **Auditoría:** el plegado de IZ es por clase y cuadro (`profe_pres_plegados`, `presPlegar`). La Vista previa tiene
  un rótulo por actividad (`.prev-act`, `data-act-rot`; '' = Inicio) y cada miniatura sabe de cuál es (`data-act`;
  Tiempo libre: `.libre-prev[data-libre]`). Hoy clic en el rótulo = ir a sus diapositivas.
- **Aprobado (PO):** solo Presentación y Vista previa (las cards del Plan no, por ahora). Un solo estado por actividad:
  plegar en cualquiera de las dos pliega ambas; recordado igual que IZ. Clic en el rótulo de la Vista previa = plegar /
  desplegar (con ▾ / ▸). La vista de clase no cambia.
- **Hecho:** `prevPlegar()` marca rótulos (`.plegada`) y oculta sus miniaturas (`.pleg`) según `profe_pres_plegados`;
  corre al dibujar la Vista previa y en `presPlegar`. Clic en el rótulo pliega el cuadro (o, si la actividad no tiene
  cuadro abierto, como un Tiempo libre, solo su parte de la Vista previa). El rótulo ya no lleva a las diapositivas (eso
  sigue en el encabezado del cuadro). Probado en el Plan de 6° (24/11): plegar Inicio desde la Presentación pliega sus 4
  miniaturas, el rótulo lo despliega todo y sigue plegado al redibujar; nada se escribió.
- **Lugares de uso:** Presentación + Vista previa del Plan. La vista de clase tiene su propio panel (sin cambios).


### JE. Barra de la clase más corta; Libros y Biblioteca van al curso de la clase en curso — HECHA (2026-11-23)
- **Necesidad (PO, 🐞 Mejoras con 📍 en la barra de la vista de clase, 6°):** simplificar la barra. Se quedan Pasar
  lista, ✍🏼 Bitácora, 📔 Cuaderno, 🔔 Recurrentes, 🔴 Puntero, 📽️ Abrir Pizarra y ↔ Cambiar de pantalla; se van 📒
  Libro, 🎵 Repertorio, 📱 Remoto y ◀ ▶. A cambio, con una clase en curso, la pestaña 📒 Libros abre el curso de la
  clase y la 📚 Biblioteca la sesión (repertorio) de ese curso.
- **Auditoría:** los botones están en `.hdr-ses-right` del Plan (`abrirLibro`, `abrirRepertorioCurso`,
  `mostrarQRRemoto`, `navPizarra`). El Workspace conoce la clase en curso (`ClaseVivo.enCurso()`: `ctx`, `sesionId`)
  y ya manda `ws-ir` a Libros (`{ ctx, sesion }`) y a la Biblioteca. Libros recargaba el Libro en cada `abrir`.
- **Aprobado (PO):** opción B: **cada vez que se entra** a la pestaña (clic en ella) durante la clase, salta al curso
  de la clase (aunque se haya elegido otro a mano). Biblioteca: al entrar, se muestra la sesión del curso; todo se
  valida en uso real. Siguiente paso aparte (PO): agregar canciones a la sesión del curso sin salir de ella.
- **Hecho:** fuera los 4 botones (las funciones `abrirLibro` / `abrirRepertorioCurso` / `mostrarQRRemoto` / `navPizarra`
  quedan, sin botón). Workspace: `alEntrarEnClase(key)` al hacer clic en la pestaña 📒 Libros (`ws-ir { ctx, sesion }`)
  o 📚 Biblioteca (`ws-ir { cursoEnClase }`). Libros ya no recarga el Libro si ya está en ese curso y clase. Biblioteca:
  abre la sesión del curso (`practicarSesion`) salvo que ya esté en ella (no corta lo que suena). Probado en el
  Workspace local con una clase de 6° simulada (24/11): Libros entra en 6°, 8° a mano → al volver, 6°; sin recargar al
  repetir; Biblioteca abre la sesión de 6° y al volver sigue en la misma canción; sin clase no cambia nada; nada se
  escribió.
- **Lugares de uso:** barra del Plan (vista normal y de clase); pestañas Libros y Biblioteca del Workspace PC.


### JF. Entrenador: agregar y sacar canciones de la sesión sin salir de ella — HECHA (2026-11-24)
- **Necesidad (PO):** sumar canciones al repertorio de un curso es engorroso: hay que salir de la sesión (ficha de la
  canción o editor de la sesión). Con esto casi no haría falta salir de la sesión del curso.
- **Auditoría:** la lista ☰ de la sesión del Entrenador (`#ent-sesion-lista`, `entRenderListaSesion`) solo navega.
  La ficha de la canción ya agrega / saca de la sesión de un curso con `cursoAsignar` (lee la lista al día, guarda en
  `repertorio_sesiones_entrenamiento.canciones`, aplica con `cursoAplicar` y avisa a las otras pestañas por
  `pedidosCanal`). Sin cambios en Supabase.
- **Aprobado (PO):** al final de la lista ☰, **＋ Agregar canción**: buscador de la Biblioteca ahí mismo (sin
  distinguir tildes; las que ya están, marcadas); clic = al final de la sesión, guardada, sin cortar lo que suena; si no
  está, 🙋 Pedir canción. **✕** al pasar el mouse sobre una canción para sacarla, con confirmación. Vale en todas las
  sesiones del Entrenador del PC (Biblioteca, pestaña de la sesión del curso, Plan); no en el celular ni en la copia de
  la Pizarra.
- **Hecho:** pie de la lista con ＋ Agregar canción y buscador (`eslBuscar`: sin tildes, por palabras, nombre y artista,
  sin Estilos; ↑ ↓ Enter, Esc cierra; sus teclas no llegan a los atajos del Entrenador); clic = `sesionAsignar` (lo
  común de `cursoAsignar`, sirve para cualquier sesión) y el buscador queda abierto para sumar otra. ✕ en cada canción
  salvo la abierta, con confirmación (avisa si tenía loops). Solo con `eslEditable()` (sesión, PC, sin espejo ni
  mínimo). Probado en la sesión de 6° (24/11): "cancion" encuentra "Canción"; Espacio en el buscador no toca el audio;
  agregar suma al final sin cambiar la canción abierta; ✕ saca tras confirmar; guardado interceptado (nada se
  escribió).
- **Lugares de uso:** Entrenador en sesión: Biblioteca, pestaña de la sesión del curso, sesión abierta desde el Plan
  (misma página). Fuera: celular (`?movil=1`), copia de la Pizarra (`?espejo=1`), Entrenador mínimo (`?mini=1`).


### JG. Pizarra: con el reloj de tiempo perdido a la vista, un clic no cambia las diapositivas de abajo — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras con 📍 sobre el reloj 🎮 del Plan, clase de 6°):** con el tiempo perdido a la vista pero
  detenido, un clic en la Pizarra cambia las diapositivas que quedan debajo del reloj.
- **Auditoría:** la capa del reloj (`#clase-perdido`, encima de todo) tiene `pointer-events: none`: el clic pasa a
  `#slide-area` (`handleClickArea` = siguiente diapositiva), sin verse.
- **Aprobado (PO):** arreglarlo. Mientras el reloj está a la vista (corriendo o detenido) la capa recibe el clic y no
  hace nada; al quitarlo, la Pizarra sigue donde estaba.
- **Hecho:** `#clase-perdido.show` con `pointer-events: auto`. Probado en una Pizarra de prueba (`?sesion=prueba-jg`,
  24/11): sin reloj el clic avanza; con el reloj a la vista (quieto) el clic queda en el reloj; al quitarlo vuelve a avanzar.
- **Lugares de uso:** ventana de la Pizarra (Modo Clase). Las teclas ← → siguen funcionando con el reloj a la vista.


### JH. Entrenador: una canción suelta se abre sola (sin la sesión anterior) y con la barra en cero — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras 11/11 + uso real):** (1) abrir una canción suelta desde el Entrenador la carga "dentro"
  de una sesión anterior ("Ven a bailar" dentro de la de Boyacá); (2) a veces, al abrir una canción, la barra de
  progreso del audio queda como a la mitad de la canción anterior.
- **Auditoría:** (1) `cerrarEntrenador` esconde el botón ☰ pero no la lista de la sesión (`#ent-sesion-lista`), y
  `abrirEntrenador` (canción suelta) no la toca: la canción suelta aparece con la lista de la última sesión al lado.
  Además `abrirEntrenador` no sale del modo sesión si se llama con una sesión abierta. (2) `abrirEntrenador` cambia el
  audio pero no reinicia la barra ni el tiempo (solo lo hace el cambio de canción dentro de una sesión); en pausa la
  barra no se mueve hasta que suena.
- **Aprobado (PO):** arreglar ambas.
- **Hecho:** `entEsconderSesion()` (lista, ☰, 📚, 🙋 y el pie ＋ Agregar) al cerrar y al abrir una canción suelta;
  `abrirEntrenador` sale del modo sesión (guardando lo suyo) si había una abierta, y pone la barra y el tiempo en cero.
  Probado en la Biblioteca local (24/11): sesión de 6° con la canción a la mitad → canción suelta: sin lista ni ☰,
  barra 0 %; sesión → cerrar → canción suelta: sin lista; volver a la sesión: la lista y ＋ Agregar reaparecen; nada se
  escribió.
- **Lugares de uso:** Entrenador de la Biblioteca, pestaña de la sesión del curso y sesión desde el Plan (misma
  página); el celular y el mínimo ya escondían la lista.


### JI. Entrenador: menús de Melodía y 🎸 Bajo claros y de a uno; ⌨ Anotar en claro — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras 11/11):** los desplegables de Melodía y Bajo del Entrenador (y el cuadro ⌨ Anotar
  rápido) deberían ser blancos, como el modo claro; son oscuros. Además los dos desplegables se pueden abrir a la vez.
- **Auditoría:** los menús (`#ent-audio-pop`, `#ent-bajo-pop`) cuelgan del body, fuera del Entrenador: no les llega
  el modo claro (`.ent-light`) y tienen colores oscuros fijos. Cada uno se cierra con un clic fuera de él, pero abrir
  el otro no lo cierra (el clic del botón no llega al documento). ⌨ Anotar (`comun/anotar.js`, solo en el Workspace)
  tiene colores oscuros fijos.
- **Aprobado (PO):** menús en claro cuando el Entrenador está en modo claro (en oscuro siguen oscuros); abrir uno
  cierra el otro. ⌨ Anotar siempre en claro.
- **Hecho:** los menús llevan `.claro` si `entrenadorModoClaro` (estilos claros propios); abrir uno quita el otro.
  ⌨ Anotar con fondo blanco, texto oscuro y bordes grises (`comun/anotar.js`; lo renueva el Workspace con cada
  versión). Probado (24/11): en el Entrenador claro, Melodía → blanco; abrir Bajo cierra Melodía y viceversa; clic
  fuera cierra; ⌨ Anotar en el Workspace local: fondo blanco, campos claros.
- **Lugares de uso:** Entrenador del PC (Biblioteca, sesión del curso, Plan, mínimo); el menú de grabaciones también en
  el celular (sigue el tema del Entrenador). ⌨ Anotar: Workspace PC (todas las pestañas).


### JJ. Entrenador: J / L (∓5 s) con una ✂ adaptación ya no se quedan pegadas — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras 12/11, Entrenador en el Plan de Castigadas, adaptación "Castigadas 2026" de Estrechez
  de corazón):** la tecla J (−5 s) se queda pegada en un punto.
- **Auditoría:** `entrenadorSkip` mueve el audio 5 s a ciegas. Justo después de un tramo omitido, −5 s cae dentro de
  él y el Entrenador salta al final del tramo (lo omitido no suena): vuelve donde estaba. L puede caer igual dentro de
  un tramo (salta al final: avanza de más).
- **Aprobado (PO):** arreglarlo: los 5 s se cuentan sobre lo que suena, saltando lo omitido.
- **Hecho:** `entSkipDestino(t, seg)` recorre los tramos omitidos de la adaptación (hacia atrás o adelante) y descuenta
  solo lo que suena. Probado con Estrechez de corazón + "Castigadas 2026" (24/11): desde 63,52 s (1 s tras el tramo
  42,26–62,52) J → 38,26 y J → 33,26 (nunca dentro de lo omitido); L desde 40,26 → 65,52.
- **Lugares de uso:** Entrenador con teclado (Biblioteca, sesión del curso, Plan, mínimo). Sin adaptación, igual que antes.


### JK. Biblioteca: buscar sin tildes y ver el catálogo como lista — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras 23/11):** que la búsqueda de canciones de la Biblioteca no distinga tildes, y que haya una
  vista tipo listado.
- **Auditoría:** el buscador del catálogo (`render`) compara con `toLowerCase().includes`: "cancion" no encuentra
  "Canción". El catálogo es solo de tarjetas grandes con carátula (`cardHTML`, grilla de 220 px).
- **Aprobado (PO):** búsqueda sin tildes (por palabras, nombre y artista). Botón al lado del orden para pasar a
  **lista**: una fila por canción con carátula chica, nombre, artista, género, recursos y cursos; clic = su ficha,
  igual que la tarjeta. Se recuerda en el equipo. Vale en las tres pestañas (Canciones, Materiales, Estilos).
- **Hecho:** `render` busca con `sinTildes` y por palabras; botón ☰ / ▦ junto al orden (`toggleVistaLista`,
  `profe_bib_lista`), filas `filaHTML` (`#lista.listado`). Probado en la Biblioteca local (24/11): "cancion" encuentra
  las dos "Canción", "corazon estrechez" encuentra "Estrechez de Corazón"; la lista muestra las 145 canciones en filas.
- **Lugares de uso:** catálogo de la Biblioteca (pestaña fija del Workspace). El buscador del celular y el de la sesión
  (JF) ya iban sin tildes.


### JL. Plan: clic en un integrante de un grupo = escribir sobre él en la bitácora del grupo — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras con 📍 sobre los integrantes de un grupo de "Karaoke", vista de clase de 6°):** elegir a
  un estudiante y escribir sobre él en la bitácora sin tener que escribir su nombre.
- **Auditoría:** los integrantes de un grupo del Libro son un texto corrido (`.pgr-mie`, `g.miembros`); los de grupos
  armados en la actividad son fichas arrastrables (`.pgr-alu`). El ✍🏼 del grupo abre su parte de la bitácora en un
  cuadro bajo el grupo (`abrirGrupoBit`, editor por bloques).
- **Aprobado (PO):** opción A, para probar en uso real las dos maneras: clic en un integrante → si la bitácora del
  grupo está abierta, agrega una línea "**Nombre:** " al final con el cursor listo; si está cerrada, la abre y agrega
  la línea. Grupos del Libro y propios, en el Plan y en la vista de clase. Más adelante, si hace falta: "@" en cualquier
  bitácora (opción B).
- **Hecho:** integrantes de los grupos del Libro como nombres tocables (`.pgr-mie-n`); en los propios, las fichas de
  cada grupo (`.pgr-alu`). Clic → `escribirSobre`: abre el ✍🏼 del grupo si hace falta y agrega "**Nombre:** " (nombre
  en minúsculas con mayúscula inicial) con el cursor al final; se guarda al escribir. Plegados: no hace nada. Probado en
  "Karaoke" (6°, 24/11): con la bitácora cerrada, clic en YOLANDA la abre con "Yolanda:"; abierta, clic en
  BERTA agrega "Berta:"; lo escrito queda tras el nombre en negrita; guardado interceptado (la bitácora real no
  cambió).
- **Falta probar (PO):** en clase, cuál de las dos maneras acomoda más. Si se toca un nombre y no se escribe nada, la
  línea con el nombre igual queda (se puede borrar).
- **Lugares de uso:** grupos de las actividades del Plan (columna y vista de clase), del Libro y armados en la actividad.


### JM. Registro del sonido para encontrar por qué se corta el Entrenador del Plan — HECHA (2026-11-24)
- **Necesidad (PO, 🐞 Mejoras n° 5):** el Entrenador abierto dentro del Plan a veces deja de sonar al minimizar o al
  cambiar de ventana o pestaña. No se ha podido reproducir; el PO pide un registro que muestre qué pasa cuando ocurre
  en uso real.
- **Auditoría:** el Entrenador mínimo es un iframe del Plan (`#prev-mini`, `abrirMini`) dentro de la pestaña del
  Workspace. Puede callarlo: el árbitro de "una sola pestaña suena" (`ws-callar`, `comun/un-sonido.js` y
  `PC/workspace.html`), un cambio de `src` o el retiro del iframe al repintar el Plan, la pausa al salir (solo con
  `?movil=1`), el navegador al suspender el AudioContext o congelar la página, o un error de la grabación.
- **Aprobado (PO):** registro en el equipo, sin tocar Supabase.
- **Hecho:** pieza `comun/registro.js` (`Registro`) en el Workspace, el Plan y la Biblioteca/Entrenador. Anota sola,
  con la hora y la página: ocultar / mostrar, foco, congelar / reanudar, pagehide; play, pause (con quién lo pidió),
  ended, waiting, stalled y error de `<audio>`; los AudioContext (estado y suspend / close con quién); `ws-callar`
  recibido; iframes que cambian de dirección o se quitan; y, mientras suena, un pulso cada 10 s (tiempo del audio y
  del AudioContext, para ver si se congeló). Guarda en `localStorage` (cada página su propia clave, 2 h). El Workspace
  anota además a quién manda callar y el cambio de pestaña. Al anotar un `/bug` o `/mejora` con ⌨ Anotar rápido se
  adjuntan los últimos 10 minutos como línea "🧾 …" (Mejoras la muestra plegada).
- **Probado** en local (24/11): el Entrenador mínimo anota AudioContext, play / pause() con quién lo pidió, iframes
  y ws-callar; Workspace y Plan cargan sin errores; Mejoras pliega el 🧾. Falta que ocurra en uso real.
- **Uso (PO):** cuando se corte, Ctrl + Shift + Ñ → `/bug se cortó el Entrenador` → Enter.
- **Lugares de uso:** Workspace PC, Plan (Portal) y Biblioteca/Entrenador (todas sus versiones dentro del Workspace).


### JN. Espacio en Supabase: comprimir los audios de las canciones — HECHA (2026-11-24)
- **Necesidad (PO, Notion "Espacio en Supabase", Alta):** queda poco espacio en el plan gratis; las canciones y
  karaokes lo llenarán. Lo ideal: no tener que preocuparse del espacio, a costo cero.
- **Auditoría (24/11, solo lectura):** archivos = 791 MB (límite gratis ~1 GB). Audios de canciones
  (`repertorio-assets/audio/`) = 757 MB en 159 MP3: 16 a 320 kbps (138 MB), 65 a 192 (351 MB), el resto a 128 o menos.
  Lo demás < 35 MB. No se pudo medir la base de datos ni lo de la app de ensayo (se ve en el panel de Supabase).
  La subida (`sbSubirArchivo`) guarda el archivo tal cual; `comun/lame.min.js` ya codifica MP3 en el navegador
  (recortar del celular, separador de voz con su ajuste de 1105 muestras).
- **Riesgo:** recodificar un MP3 puede correr el audio unas milésimas; Melodía y Karaoke deben seguir calzando en la
  misma muestra (ET) y la letra sincronizada, el mapa de tempo y los extractos dependen del segundo exacto.
- **Propuesta:** (1) respaldo de los 159 originales en el computador; (2) pasar los 81 de 192/320 a 128 kbps estéreo
  en el mismo archivo (mismo link, nada que reconfigurar), comprobando cada uno contra el original (mismo largo y
  sin corrimiento; si no calza, no se reemplaza); (3) la Biblioteca comprime sola a 128 los audios nuevos que vengan
  con más calidad. Libera ~200 MB.
- **Aprobado (PO, 24/11):** el plan completo.
- **Hecho:** (1) respaldo de los 160 audios originales (758 MB, tamaños comprobados) en
  `Desktop\PROFE\RESPALDO AUDIOS BIBLIOTECA 2026-11-24\` con `_lista.json`. (2) Los 81 de 192/320 kbps pasados a
  128 kbps estéreo con ffmpeg (libmp3lame, sin carátula ni datos), cada uno comparado con su original: mismo largo y
  corrimiento 0 en tres puntos (correlación > 0,99); 81 de 81 calzaron. Comprobado además en el navegador con 3 (mismo
  largo en muestras, corrimiento 0). Reemplazados en el mismo archivo (`audio/<id>.mp3`): mismos links, la letra, el
  tempo, los extractos y Melodía ↔ Karaoke siguen calzando. Archivos: 791 → 591 MB (audios 757 → 558 MB).
  (3) La Biblioteca comprime sola al subir un audio de canción con más de 160 kbps (`audioLiviano`, lamejs a 128 con
  el ajuste de 1105 muestras; si falla, sube el original). Probado con un WAV de 20 s: 3,4 MB → 313 KB, corrimiento 0.
- **Falta probar (PO):** escuchar algunas canciones en clase; subir un audio nuevo de calidad alta.
- **Lugares de uso:** subida de Melodía / Karaoke / 2ª voz en la ficha de la canción (el karaoke creado con el
  separador ya salía en 128; extractos y versiones van a 📁 Archivos del curso sin cambio).


### JO. Diseño: jerarquía de las piezas de una canción y el Editor de arreglos — DISEÑO APROBADO (2026-11-24)
- **Necesidad (PO, Notion "El Arreglo no es solo de piano"):** las piezas de una canción (Ficha, audios, letra,
  versiones, melodías, ritmos, acordes, arreglos) están desordenadas y el Editor de arreglos se presenta como "de
  piano" aunque hace mucho más.
- **Hecho:** conversación con el PO y documento `AUDITORIA/DISENO_CANCION_Y_ARREGLO.md`: cinco niveles (canción tal
  como es · versiones · materiales · arreglos · lo que se usa); todo opcional salvo el nombre; Ficha siempre presente
  y sin fricción; Secciones (de la canción) ≠ Partes (de un material); todo material es de la canción y el arreglo
  lo elige (variantes en vez de copias); el material dice *qué* suena y la fila del instrumento *cómo*; el editor como
  mapa instrumentos × secciones, sin instrumento principal. Sin cambios en la app.
- **Siguiente:** revisar con el PO el orden de etapas (§4 del documento) antes de implementar.


### JP. Etapa 1 del diseño JO: nombres — "🎶 Arreglo" y "Secciones" / "Partes" — HECHA (2026-11-24)
- **Necesidad (PO):** primera etapa de `DISENO_CANCION_Y_ARREGLO.md` §4: que la app ya no diga "Arreglo de piano" y que
  "secciones" (de la canción) y "partes" (de un material) se usen siempre con su sentido.
- **Auditoría:** "Arreglo de piano" visible en `comun/nombre-asset.js` (nombre de cortesía de todo asset arreglo),
  Piano (título de la pestaña), Editor musical (📍 Anotar) y el aviso del Editor de arreglos. Ícono del arreglo
  disparejo: 🎹 (tipo en la Biblioteca, botón ＋, cabecera del editor), 🎼 (pestaña del Editor musical, vínculo del
  Plan), 🎶 (grupo de la ficha). La Ficha llama "parte" a sus secciones (ayudas de 🧩 Estructura); el Metalófono del
  profe llama "sección" a las partes de la melodía (desde IL). Las claves internas (`secciones` en el JSON de la
  melodía) no se tocan: no se ven y las leen los links ya compartidos.
- **Aprobado (PO):** la etapa 1 (decisión del diseño: el arreglo se llama 🎶 Arreglo).
- **Lugares de uso:** Biblioteca (ficha, catálogo, botón ＋), Editor musical, Editor de arreglos, Piano, Plan, Ficha
  de la canción, Metalófono del profe, ⌨ Anotar.
- **Hecho:** "Arreglo de piano" → "Arreglo" en el nombre de cortesía (`nombre-asset.js`, `?v=jp` en sus 4 páginas),
  la pestaña del Piano ("· Arreglo · Piano"), el 📍 del Editor musical y el aviso del editor. Ícono 🎶 para el
  arreglo en todas partes (tipo y botón ＋ de la Biblioteca, cabecera del editor, pestaña del Editor musical, vínculo
  del Plan). La Ficha dice "sección" en sus ayudas de 🧩 Estructura; el Metalófono dice "parte" (selector y nombre
  por defecto). Claves internas sin cambio. Probado (24/11): Biblioteca, Ficha, Editor de arreglos, Editor musical,
  Piano, Plan y Metalófono cargan sin errores con los textos nuevos.
- **Queda (PO):** el 🎶 también lo usan el chip 🎶 Piano del Plan y el tipo Flauta.


### JQ. Íconos claros: 🎤 Karaoke, 💿 Melodía, 🎼 Arreglo, 🎹 Piano, 🪈 Flauta y dibujo propio del metalófono — HECHA (2026-11-24)
- **Necesidad (PO):** tras JP, 🎶 quedó para el Arreglo y también para el Karaoke, el chip del Piano del Plan y la
  Flauta; el metalófono usaba 🎹, 🎼 o 🎵 según la pantalla.
- **Aprobado (PO, 24/11):** 🎤 = Karaoke · 💿 = Melodía (la grabación original) · 🎼 = Arreglo (pentagrama) ·
  🎹 = Piano · 🪈 = Flauta · metalófono = **dibujo propio** que viaja con la app (opción A: placas de colores
  colgando de una barra café arriba, sin baqueta). El dibujo se escala; solo donde el navegador acepta únicamente
  texto (menús desplegables nativos, título de la pestaña del navegador) va la palabra "Metalófono".
- **Auditoría:** ~45 lugares en Biblioteca/Entrenador, Plan, Workspace, Editor de arreglos, Editor musical, Cajón,
  Cantar, Ensayo, Piano, Ficha y Separar. La letra en los chips del arreglo del Plan usaba 🎤: pasa a 📝 (el ícono
  de la Letra en la Biblioteca). "🎤 Grabar audio" del celular sigue igual (es grabar, no karaoke).
- **Hecho:** pieza `comun/iconos.js` (`Iconos.metal`: el dibujo `comun/iconos/metalofono.svg` como `<i>` que toma
  el tamaño de la letra; `Iconos.texto(s)` lo quita donde solo va texto).
  Cambiados: Biblioteca (tipos, grupos de la ficha, botones ＋, Entrenador: Melodía / Karaoke, crear karaoke, mezcla de
  voz), Plan (chips del arreglo, vínculos, menú insertar, panel), Workspace (pestaña Metalófono; el 📍 lo quita),
  Editor de arreglos (pestaña y cabecera), Editor musical, Cajón, Cantar, Ensayo, Piano, Ficha y Separar. Probado
  (24/11): las 11 páginas cargan; el dibujo se ve a 13, 22 y 48 px; 🪈 se ve en Windows.
- **Lugares de uso:** `comun/iconos.js` en Workspace, Plan, Biblioteca y Editor de arreglos (las que muestran el
  metalófono).


### JR. Dibujo propio del cajón y metalófono ajustado — HECHA (2026-11-24)
- **Necesidad (PO):** 🪘 es un djembe, no un cajón; en el metalófono la vara café sobresalía mucho a la derecha.
- **Aprobado (PO, 24/11, tras varias pruebas):** cajón en perspectiva visto desde atrás (aristas iguales y paralelas,
  agujero con perspectiva intermedia, madera clara, sin borde) y metalófono con la vara al ancho de las placas.
- **Hecho:** `comun/iconos/cajon.svg` y `metalofono.svg` (nuevo); `Iconos.cajon` (`comun/iconos.js?v=jr`, ahora en
  Workspace, Plan, Biblioteca, Editor de arreglos, Cajón y Ritmos). Reemplaza a 🪘 en: Biblioteca (tipo, botón ＋,
  compartir la parte del cajón; también el de la parte del metalófono, que tenía 🎵), Plan (vínculos, chip del
  arreglo, panel), Editor de arreglos (pestaña, título, ritmos, ventana de ritmo), Cajón (nombre del ritmo, listas) y
  Ritmos (pestaña). En títulos de solo texto va la palabra "Cajón". Probado (24/11): las 6 páginas cargan; los dos
  dibujos se ven a 13, 22 y 56 px.


### JS. Etapa 2 del diseño JO: la Ficha siempre presente y que se llena sola — HECHA (2026-11-24)
- **Necesidad (PO):** que la Ficha nunca se pida y se complete sola mientras se trabaja (`DISENO_CANCION_Y_ARREGLO.md`).
- **Auditoría:** la Ficha (`repertorio_assets` tipo `tempo` + `tempo/<canción>.json`) ya se crea sola al primer
  guardado (Biblioteca `cambiarFicha`, app TEMPO). El 📋 del Entrenador decía "Crear la ficha" si no existía. El
  Editor de Melodías, el Arreglo y el Cajón solo la **leen** (parten con ella y avisan "≠ canción"). El tempo de la
  Ficha sale de los pulsos marcados (`TempoMapa.bpm`): no hay un tempo guardado sin marcar.
- **Aprobado (PO, 24/11):** 📋 siempre "Ficha de la canción"; al guardar un editor, lo que **falte** en la Ficha se
  completa (nunca se pisa): Melodía → tonalidad y cifra · Arreglo → tonalidad, cifra y tempo · Cajón → cifra; aviso
  breve de lo completado; pieza común.
- **Hecho:** pieza `comun/ficha.js` (`Ficha.completar(sb, canción, { tonalidad, cifra })`): lee la Ficha, completa
  solo lo que falta (si no existe, la crea), guarda fila + `tempo/<canción>.json`, avisa por `profe-tempo` y AlDia
  (rehace los arreglos de los estudiantes); los estilos rítmicos no tienen Ficha; si algo falla no corta el guardado.
  Conectada al guardar del Editor de Melodías (tonalidad y cifra), del Arreglo (tonalidad y cifra) y del Cajón (cifra),
  con aviso "📋 Ficha de la canción: Sol mayor · 6/8, desde esta melodía". 📋 del Entrenador: siempre "Ficha de la
  canción". Probado (24/11) con una base falsa: sin Ficha la crea; con tonalidad no la pisa y completa la cifra;
  completa no escribe; estilo no escribe; conserva secciones y adaptaciones. Los tres editores cargan sin errores.
- **Queda (PO):** el **tempo** desde el Arreglo no se hizo: la Ficha solo tiene tempo cuando se marca el pulso (sale
  de los pulsos); guardar un tempo sin marcar requiere cambiar `comun/tempo-mapa.js` (pieza que usan ~15 páginas).
- **Lugares de uso:** Editor de Melodías, Editor de arreglos, Cajón (versión del profe), Entrenador (📋).


### JT. Etapa 3 del diseño JO: 🎶 Armonía como material de la canción — HECHA (2026-11-24)
- **Necesidad (PO):** los acordes viven solo dentro del arreglo y las "secuencias armónicas" mezclan *qué acordes* con
  *cómo los toca el piano* (COQUETA: tres secuencias con los mismos acordes y distinto ritmo).
- **Auditoría:** 4 arreglos (Tu Amor, Estrechez de Corazón, COQUETA, El Dinosaurio Anacleto); 3 con acordes. Cada
  secuencia (`A.secciones`) lleva acordes (texto) + lo del piano (ritmo, melodía, desde qué compás); la Estructura las
  une a las secciones de la Ficha. El archivo público del arreglo lleva los acordes ya armados (los estudiantes no
  cambian). Las copias del arreglo (melodías, ritmos) siguen a su original (`sincronizarCopias`, AlDia).
- **Aprobado (PO, 24/11):** nace el material **Armonía** (varias por canción, el arreglo elige una); por ahora se
  escribe dentro del arreglo (lo escrito en ② se guarda en la Armonía, con la marca "nació en el arreglo"); más
  adelante, un espacio propio para escribirla rápido; el arreglo la transporta si está en otra tonalidad; los 3
  arreglos con acordes pasan a su Armonía (respaldo antes).
- **Ícono:** 🎶 (quedó libre: Karaoke 🎤, Arreglo 🎼; 🎹 es Piano).
- **Hecho:** material `repertorio_assets` tipo `armonia` (contenido `{ v, tonica, modo, partes: [{ id, nombre, acordes }],
  nacio, de }`). Editor de arreglos: barra "🎶 Armonía" en ② (elegir otra de la canción, ＋ Variante); cada secuencia
  elige qué **parte** toca (las que tocan la misma cambian juntas; ＋ Parte nueva); `A.armonia` + `s.parte`, y
  `s.acordes` queda como copia transportada a la tonalidad del arreglo, que sigue a la Armonía (`seguirArmonia`, dentro
  de `sincronizarCopias`; lo escrito sin guardar no se pisa). Al guardar, lo de ② pasa a la Armonía (`guardarArmonia`;
  un arreglo 📌 fijado no la toca) y AlDia rehace los arreglos que la usan (`al-dia.js?v=jt`, tipo `armonia`).
  Biblioteca: grupo 🎶 Armonías (sus partes y tonalidad; ✏️ abre el arreglo que la usa); `nombre-asset.js?v=jt`.
  De paso: el editor ya no abre "Sin guardar" los arreglos guardados antes de elegir la mano de los acordes.
- **Paso de los arreglos (24/11, con respaldo en `Desktop\PROFE\RESPALDO ARREGLOS 2026-11-24\`):** Tu Amor (2 partes),
  Estrechez de Corazón (8) y COQUETA (3) ya tienen su Armonía; El Dinosaurio Anacleto no tiene acordes. Sin unir
  partes iguales a propósito (en Estrechez, intro y Estrofa coinciden hoy pero son partes distintas): en COQUETA el PO
  puede unir sus tres secuencias a una parte con el selector.
- **Probado (24/11):** transposición (letras, solfeo, bajos, ida y vuelta); con base falsa: nace la Armonía, dos
  secuencias en la misma parte cambian juntas, guardar actualiza la parte y otro arreglo en La menor la recibe
  transportada; COQUETA real abre con su Armonía y sin cambios pendientes; la ficha de la canción muestra 🎶 Armonías.
- **Queda:** un espacio propio para escribir la Armonía rápido (PO); ojo con el nombre: la "Clase" de un recurso (EP)
  también tiene la opción "Armonía".

### JU. Etapa 4 del diseño JO: el mapa instrumentos × secciones como corazón del Editor de arreglos — HECHA (2026-11-25)
- **Necesidad (PO):** el editor está armado alrededor del piano (pasos ① a ⑤) y el cajón y el metalófono son
  pestañas aparte: no se ve de un vistazo qué toca cada instrumento en cada sección, que es lo que es un arreglo.
- **Boceto aprobado (PO, 25/11):** arriba, la base común (versión, grabación, tono, tempo); al medio, el mapa:
  columnas = secciones de la versión en su orden real (sin secciones en la Ficha: una columna "Toda la canción"),
  filas = Piano, Cajón, Metalófono (ninguno principal) y ＋ Instrumento; cada casilla dice qué toca (parte de la
  Armonía, Melodía, ritmo o silencio), con color por tipo de material; clic en una casilla abre abajo su detalle en
  dos capas: **Qué toca** (elegir o agregar material) y **Cómo lo toca** (lo propio del instrumento: en el piano,
  acordes con dedos, ritmo del acompañamiento y octava de cada mano).
- **Auditoría (25/11):** `ARREGLO/index.html` (2356 líneas). Hoy los datos ya están por sección, solo que repartidos:
  piano = `A.secciones` (secuencias: acordes, parte de la Armonía, ritmo, melodía) unidas a las secciones de la Ficha
  por `A.estructura` (`{ clave, incluida, sec, fid }`) o, sin secciones en la Ficha, por `A.orden`; cajón =
  `A.cajon.sec[clave] → ritmo`; metalófono = `A.metal.sec[clave] → melodía + compás`. Las columnas del mapa salen de
  `itemsEstructura()` (ya respeta la ✂ adaptación). Hay una vista previa por instrumento (Piano, Cajón, Metalófono
  en tres iframes).
- **Alcance propuesto:** es un cambio de **cómo se ve y se ordena** el editor; el formato guardado del arreglo, su
  archivo público y los links de estudiantes **no cambian** (los arreglos siguen copiando melodías y ritmos: apuntar
  en vez de copiar es la etapa 5). Pasos: (1) base arriba juntando ① y ⑤; (2) el mapa leyendo los tres datos de hoy;
  (3) detalle de casilla con lo que hoy está en ②/④ (piano), la lista del cajón y la del metalófono; (4) la ③
  Estructura queda como las columnas (incluir o no una sección = casilla del encabezado); (5) la vista previa sigue
  a la fila elegida; (6) ＋ Instrumento ofrece solo los tres que existen hoy (los demás, etapa 6).
- **Decidido (PO, 25/11):** el mapa y la vista previa **no se muestran juntos**. El mapa es **referencial**: se ve
  el arreglo entero y desde ahí se entra a un instrumento (clic en su fila o en una casilla) a una pantalla propia
  con su vista previa, donde se arregla todo lo de ese instrumento (el piano: lo de hoy en ②, ③ y ④); un botón
  vuelve al mapa. Esto reemplaza el paso (3) "detalle abajo" y el (5) del alcance.
- **Decidido (PO, 25/11):** canción sin secciones en la Ficha (modo `A.orden`) → el mapa muestra **una sola
  columna, "Toda la canción"**; el orden de las secuencias se sigue armando en la pantalla del Piano.
- **Decidido (PO, 25/11):** los 🔁 Pasajes del cajón quedan en la pantalla del Cajón.
- **Lugares de uso:** Editor de arreglos (Biblioteca, menú +, Editor musical pestaña Arreglo); sin cambio en Piano,
  Cajón, Metalófono de estudiantes, 🎭 Ensayo ni Plan (leen el archivo público, que no cambia).
- **Hecho (25/11):** `ARREGLO/index.html`: pestaña **Mapa** (primera de la barra, se abre por defecto; `?inst=piano|cajon|metal`
  abre otra y el rehacer de AlDia sigue en Piano). Arriba, la base solo para mirar (✂ versión, grabación, tono, compás,
  tempo); la tabla: columnas = secciones de la versión con su compás (las que la ✂ adaptación quita no salen) o "Toda
  la canción"; filas = los instrumentos que el arreglo usa (piano: parte de la 🎶 Armonía de cada secuencia + Melodía;
  cajón: el ritmo; metalófono: la melodía y desde qué compás); **＋ Instrumento** ofrece los que faltan. Clic en una
  fila o casilla abre la pantalla de ese instrumento (la de siempre, con su vista previa) y marca esa sección
  (`pintarMapa`, se repinta con cada cambio). El formato guardado y los archivos públicos no cambian.
- **Probado (25/11, sin guardar):** Tu Amor (piano en 2 secciones), El Dinosaurio Anacleto (cajón + metalófono, con
  adaptación), COQUETA (piano en todas; sin secciones en la Ficha → una columna con sus secuencias); clic en casilla
  lleva al instrumento y a la sección sin dejar cambios pendientes.
- **Queda:** el botón "Escuchar todo" del boceto (el mapa no suena aún); la etapa 5 (apuntar en vez de copiar).

### JV. Etapa 5 del diseño JO: el arreglo apunta en vez de copiar, y las variantes — HECHA (2026-11-25)
- **Necesidad (PO, diseño JO):** el arreglo **elige** materiales de la canción; para hacerlo más fácil o más difícil
  no se cambia por dentro: se crea una **variante** (material nuevo que sabe de cuál viene) y el arreglo la elige.
- **Auditoría (25/11):** las "copias" del arreglo ya se comportan como punteros: `A.melodia` (piano), `A.metal.mels`,
  `A.cajon.ritmos` y los acordes de la Armonía guardan el contenido **y** el id de su original, y `sincronizarCopias`
  + AlDia los ponen al día solos cada vez que el original cambia (salvo 📌 Fijado). Desde el arreglo no se puede
  editar una copia por dentro: solo cosas del arreglo (desde qué compás, repetir, mano, octavas, ritmo del piano).
  La copia sirve para tres cosas: 📌 Fijar (congela lo que ven los estudiantes), que el arreglo siga sonando si se
  borra el original, y armar el archivo público sin otra consulta. Variantes hoy: 🎶 Armonía ya tiene ＋ Variante
  (JT); el Cajón hace "variación" de un ritmo de estilo para la canción; **las melodías no tienen variantes**.
- **Propuesta:**
  1. **Las copias se quedan** como respaldo interno (no se ven ni se editan): sacarlas no cambia nada visible y
     rompería 📌 Fijar y los arreglos cuyo original se borre. El arreglo ya "apunta" en la práctica.
  2. **＋ Variante de melodía**: en la pantalla del Piano y del Metalófono del arreglo (junto a la melodía elegida)
     y en el Editor de Melodías: crea una melodía nueva de la canción ("Estrofas · fácil"), con la marca "viene de
     Estrofas", la abre en el Editor de Melodías para simplificarla y el arreglo pasa a usarla en esa sección.
  3. **Ritmos**: la misma ＋ Variante para un ritmo de la canción (hoy solo para los de estilo), con su "viene de".
  4. **Biblioteca**: cada variante se ve debajo de su original (↳ fácil), en melodías, armonías y ritmos.
  5. **Antes de borrar** una melodía, armonía o ritmo que un arreglo usa, avisar cuál (regla 12.7).
- **Aprobado (PO, 25/11):** 1–5; el nombre de la variante lo escribe el profe al crearla (parte con "<original> · ").
- **Hecho (25/11):** el material guarda `de: <id del original>` en su contenido (melodía, ritmo; la Armonía ya lo
  tenía). **Editor de Melodías:** botón **＋ Variante** (con la melodía guardada; guarda lo pendiente, pide el nombre y
  abre `?variante=<id>&nombre=`: parte de la original, "Sin guardar" hasta Guardar, que la crea aparte con `de`).
  **Editor de arreglos:** ＋ Variante junto a Copiar (melodía del piano) y **＋** por sección en el Metalófono: abren el
  Editor de Melodías en una pestaña; al guardarse, AlDia avisa y el arreglo pasa a usarla donde se pidió
  (`varPend`, `melodiaNueva`). **＋** por sección en el Cajón: abre el programador con una copia del ritmo, el nombre y
  `de` (`abrirEditorCajon(x, true)`); el Cajón guarda `de` (`contenidoProg`) y el arreglo lo ignora al comparar copias
  (`leerRitmo`). **Biblioteca:** cada variante va debajo de su original, corrida con ↳ (`fichaGruposHTML` → `lote`);
  al borrar una melodía, ritmo o armonía que usa un arreglo, la confirmación dice cuál y que seguirá sonando con su
  copia sin ponerse al día. Las copias del arreglo se quedan (punto 1).
- **Probado (25/11, base falsa, sin guardar en Supabase):** variante de melodía abre con su nombre, sus notas y `de`;
  Guardar la crea como melodía nueva con `de` y sube su MIDI y su archivo; el arreglo (El Dinosaurio Anacleto) recibe el
  aviso y pone la variante en la sección pedida del metalófono; variante de ritmo abre el Cajón con la copia, el nombre
  y `de`; Biblioteca: la variante sale con ↳ debajo de "Estrofas"; borrar "Estrofas" avisa que la usa el arreglo.
- **Falta probar (PO):** el recorrido completo de verdad (crear una variante, simplificarla, guardarla y ver el arreglo).

### JW. 🎶 Armonía: hoja propia para escribirla rápido — HECHA (2026-11-25)
- **Necesidad (PO, 24/11):** hoy la Armonía solo se escribe dentro del arreglo (paso ②, texto `A / E / F#m`); falta
  un espacio propio y rápido.
- **Boceto aprobado (PO, 25/11):** una **hoja**: cada parte con su título y una sola línea (sin pentagrama) que se
  dibuja sola, **4 compases por renglón**; clic en un compás y se escribe el acorde; Tab / Espacio pasa al siguiente
  (en el último, agrega uno); "%" = igual al anterior. Menú del compás (clic derecho o ⋯): 2 acordes en el compás ·
  4 acordes (uno por tiempo). ▶ por parte la toca en bloques al tempo de la canción (se ilumina el compás). Arriba:
  nombre, tono, cifra y tempo, ＋ Variante, Guardar; abajo: ＋ Parte, ＋ Una por sección de la Ficha.
- **Decidido (PO, 25/11):** cambiar el tono **transporta solos** los acordes, con un aviso de que se transportó;
  **＋ Armonía** en la Biblioteca crea una sin arreglo; el **ritmo por compás** queda para una segunda etapa (y será
  cómo suenan los acordes; el arreglo lo toma como punto de partida).
- **Alcance:** página `ARMONIA/index.html` (`?asset=` / `?cancion=`), tercera pestaña del Editor musical; la
  Biblioteca la abre con ✏️ de una Armonía y ＋ Armonía. Mismo contenido de siempre (`{ v, tonica, modo, partes: [{ id,
  nombre, acordes }], nacio?, de? }`, acordes en texto): los arreglos que la usan no cambian y la siguen solos (AlDia
  tipo `armonia`, `rehacerArreglos`).
- **Hecho (25/11):** `ARMONIA/index.html` (nueva): la hoja con 4 compases por renglón y un compás fantasma ＋ al final;
  cada compás es 1, 2 o 4 casillas (menú con clic derecho o ⋯: 1 / 2 / 4 acordes, insertar, borrar); Tab, Espacio,
  Enter y → pasan a la siguiente (en el último compás con algo, agrega uno; vacío, salta a la parte siguiente);
  Mayús+Tab y ← vuelven; Retroceso en el último compás vacío lo quita; lo que no se entiende va en rojo y la parte
  dice cuántos. ▶ por parte (bajo + acorde en bloque, al compás y tempo de la Ficha; ilumina el compás). Tono: al
  cambiarlo transporta y avisa; Mayor / Menor solo cambia el modo. ＋ Una por sección de la Ficha (una por nombre, con
  los compases de la primera vez que suena). ＋ Variante (`?variante=`, con `de`). Al guardar: AlDia avisa y rehace los
  arreglos que la usan; la Ficha toma el tono si le falta; "Usada en:" lista los arreglos. Borrador en el equipo.
  Los compases vacíos del final no se guardan. **Editor musical:** pestaña 🎶 Armonía (entre Melodía y Arreglo).
  **Biblioteca:** el grupo 🎶 Armonías se ve siempre, con ＋ Armonía; ✏️ abre la hoja.
- **Probado (25/11, sin guardar en Supabase):** COQUETA abre sus 3 partes sin cambios pendientes; escribir con teclas,
  Tab y Espacio; 2 acordes en un compás; La → Sol transporta todo con aviso; ▶ suena e ilumina; nueva en El Dinosaurio
  Anacleto: parte en Sol mayor (Ficha), ＋ Una por sección crea 5 partes con sus compases y Guardar (base falsa) la
  crea como `armonia` con su texto; Editor musical y Biblioteca la abren.
- **Queda:** etapa 2, el ritmo de cada compás (PO 25/11).
