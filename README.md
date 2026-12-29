# n0m4dH Academy · Cybersecurity Auditing — Theory & Practice

Edición piloto v0.3. Programa curricular v1.1:
4 áreas, 56 módulos, 299 temas (42 nuevos temas propuestos). Sesenta y nueve unidades disponibles:
- M.00.01.01–M.00.01.11 — Cybersecurity Auditing & Pentesting, dividido en micro-unidades (un objetivo, un mapa conceptual y 2–3 preguntas por unidad).
- M.00.02.01–M.00.02.12 — Security Principles: CIA, AAA & Defense in Depth, con micro-unidades visuales y un caso integrador.
- M.00.03.01–M.00.03.13 — Assets, Threats, Vulnerabilities & Risks: micro-unidades visuales, evaluación del riesgo y caso integrador.
- M.00.04.01–M.00.04.15 — Operating Systems: Linux & Windows, fundamentos visuales y reconocimiento local de solo lectura.
- M.00.05.01–M.00.05.17 — Files, Processes, Permissions & Users, con permisos Linux y Windows y revisión de acceso integradora.
- M.06.03.01 — TCP Flags.
Las demás están en preparación.

HTML, CSS y JavaScript nativos. Sin servidor de aplicación, dependencias externas
ni cuentas.

## Probar
1. Descomprimir conservando la estructura. Abrir `index.html` en Firefox, Chrome
   o Safari. La página inicial muestra las cuatro áreas; abrir TCP Flags directamente
   o navegar por Methodology > M.06 > M.06.03 > M.06.03.01.
2. Explorar el índice lateral, buscar temas, abrir cualquier tema en preparación,
   comprobar las conexiones con otras áreas y realizar los nueve ejercicios.
3. Recargar para comprobar la persistencia. El almacenamiento en archivos locales
   depende del navegador; para una experiencia consistente, servir la carpeta
   mediante `python -m http.server 8000` y abrir http://localhost:8000.

## Arquitectura
- `Curriculum.md`: programa curricular aprobado, fuente de referencia.
- `curriculum.js`: áreas, módulos, temas, unidades planificadas, referencias cruzadas.
- `units/M/00/01/01.js` … `11.js`: micro-unidades de fundamentos con diagramas y evaluación.
- `units/M/00/02/01.js` … `12.js`: principios de seguridad, micro-unidades y evaluación.
- `units/M/00/03/01.js` … `13.js`: activos, amenazas, vulnerabilidades, exposición y riesgo.
- `units/M/00/04/01.js` … `15.js`: sistemas operativos Linux y Windows, sus capas, interfaces y servicios.
- `units/M/00/05/01.js` … `17.js`: archivos, procesos, identidades y control de acceso.
- `units/M/06/03/01.js`: unidad de demostración; conserva identificadores de preguntas.
- `app.js`: motor de navegación, renderizado, ejercicios y progreso local.
- `style.css`: diseño de libro digital, responsive y temas.
- `scripts/build.py`: regenera la lista de scripts a partir de los archivos de unidades
  y opcionalmente genera un HTML autónomo.
- `scripts/validate.js`: pruebas de integridad curricular y de contenido.

## Añadir unidades sin modificar el motor
1. Crear un archivo en `units/<área>/<módulo>/<tema>/<unidad>.js`, duplicando la
   plantilla de la unidad existente y cambiando `id`, `module`, `topic` y contenido.
   Ejemplo: `units/M/00/01/01.js`, con ID M.00.01.01, módulo M.00 y tema M.00.01.
   Cada archivo registra exactamente una unidad con `ACADEMY.units[id] = {...}`.
2. Ejecutar `python scripts/build.py` para incorporar automáticamente el nuevo
   archivo al HTML; no se modifica app.js. Opcional: `python scripts/build.py --demo demo.html`.
3. Ejecutar `node scripts/validate.js`. Las unidades aparecen bajo su tema; si una
   unidad estaba prevista en curriculum.js su registro real reemplaza la vista pendiente.
   Si se incorpora un módulo o tema nuevo, añadirlo al programa y curriculum.js;
   actualizar las cantidades esperadas de la prueba de regresión cuando cambie el currículo.

Preguntas disponibles: text, select y choice. Bloques visuales: flags, sequence,
responses (y párrafo sin tipo). Las unidades con `layout: 'lesson'` admiten bloques de párrafos, listas, tablas, tarjetas y diagramas conceptuales, referencias y conceptos esenciales. Con `micro: true` se añade la navegación secuencial, progreso por unidad, una idea esencial y referencias desplegables. IDs de preguntas únicos por unidad; corrección al
100 %. La práctica de laboratorio es autorregistro, no certificación profesional.
El código contiene las soluciones: no es un examen supervisado.

## Progreso
Utiliza el mismo almacenamiento local `n0m4dh-academy-v1` que el prototipo.
Si el registro anterior 06.03 está presente en ese mismo origen se migra a
M.06.03.01. El enlace antiguo #unit/06.03 redirige al código nuevo. Una copia
HTML con otra ruta, un navegador diferente o GitHub Pages pueden usar otro
origen y no compartir el progreso. No se sincroniza entre dispositivos. Las cinco respuestas de la antigua unidad larga M.00.01.01 se conservan como registro histórico local y se trasladan a sus micro-unidades correspondientes, sin marcarlas como superadas automáticamente.

## Despliegue
Preparado para GitHub Pages: rutas relativas y navegación por hash, sin compilación
en el servidor. Copiar estos archivos a la raíz del repositorio y configurar Pages
desde la rama main y la raíz del repositorio.
