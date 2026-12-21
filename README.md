# Prototipo UMAPAL — Sistema de Registro y Control de Conductores

**Trabajo académico de Ingeniería de Requisitos (UTPL).** Interfaz interactiva realizada con ayuda de IA (ChatGPT) y basada en el Documento de Visión y Alcance del caso UMAPAL.

## Abrir el prototipo

- Publicación mediante GitHub Pages: configurar **Settings → Pages → Deploy from a branch → main → /(root)**.
- Una vez publicado, entrar a la dirección que muestre GitHub Pages.
- También es posible descargar el repositorio y abrir `index.html` en un navegador moderno compatible con `DecompressionStream`.

**No se requiere instalar programas ni iniciar sesión.** Elige un perfil de demostración: *Logística y Transporte*, *Conductor* u *Operador de maquinaria*.

## Funcionalidades que se pueden explorar

- Panel de control y estadísticas.
- Catálogo de vehículos y maquinaria.
- Nueva asignación de unidad a un conductor u operador.
- Validaciones ilustrativas de vigencia de licencia, categoría compatible, vínculo laboral y disponibilidad.
- Registro de salida y retorno, con kilometraje u horómetro.
- Registro de novedades de una unidad.
- Historial de movimientos e informes descargables en CSV.
- Navegación por perfiles ficticios y vista adaptable a dispositivos móviles.

## Recorrido recomendado para el foro

1. Elegir el perfil **Logística y Transporte**.
2. En **Asignaciones → Nueva asignación**, probar *Conductor demo B* con la unidad `UV-101`: se muestra bloqueo por licencia vencida.
3. Probar *Conductor demo F* con `UV-101`: debería permitir la asignación en los datos ilustrativos.
4. En **Movilizaciones → Registrar salida**, usar esa asignación para registrar el destino, solicitante y lectura inicial (por ejemplo, 18320 km).
5. En **Registrar retorno**, comprobar que una lectura final menor que la inicial es rechazada; registrar un valor válido.
6. Entrar a **Informes y consultas** y descargar el CSV de demostración.
7. Probar el perfil de conductor u operador y revisar el diseño móvil.

## Alcance y limitaciones

> **Este sitio es exclusivamente un prototipo académico.** No es un producto oficial ni una implementación autorizada de la institución.

- Todas las personas, unidades, códigos, cifras y registros del prototipo son **ficticios**.
- No existe autenticación real, autorización en servidor ni integración con SIGAME, nómina, bases municipales o equipos institucionales.
- Los cambios se almacenan solo en el navegador del visitante mediante `localStorage`; pueden reiniciarse y no quedan compartidos.
- Los tipos y categorías de licencia son reglas de demostración, no una comprobación normativa.
- No implementa GPS, manejo integral de mantenimiento, sincronización sin internet o control real de combustible.
- El prototipo requiere investigación, revisión de interesados, validación de requisitos, controles de privacidad y pruebas antes de una implementación real.

## Tecnologías

HTML, CSS y JavaScript del navegador. Se incluye un cargador de JavaScript comprimido para simplificar esta publicación; el archivo fuente original y editable de la demostración se conserva en el [paquete ZIP compartido con el autor durante el desarrollo]. No se requieren bibliotecas externas ni servicios API.

**Autor:** Proyecto académico UTPL. **Diseñado con:** ChatGPT.
