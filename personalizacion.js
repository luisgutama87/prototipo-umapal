/*
 * PERSONALIZACIÓN DE LA CABECERA — PROTOTIPO UMAPAL
 *
 * Para cambiar la fecha superior, modifica solo FECHA_FIJA.
 * Formato: AÑO-MES-DÍA. Ejemplo: "2026-11-18".
 *
 * Esta fecha es únicamente la que se muestra en la cabecera.
 * No cambia los registros de demostración ni el reloj del dispositivo.
 */
(() => {
  'use strict';
  const FECHA_FIJA = '2026-12-18'; // 21 de noviembre de 2026. Cambia aquí la fecha.
  const ETIQUETA = 'Prototipo';

  const raiz = document.getElementById('app');
  if (!raiz) return;

  function actualizarCabecera() {
    const fecha = raiz.querySelector('.topbar .date-tag');
    if (fecha && /^\d{4}-\d{2}-\d{2}$/.test(FECHA_FIJA)) {
      const [anio, mes, dia] = FECHA_FIJA.split('-').map(Number);
      const fechaFormateada = new Date(anio, mes - 1, dia).toLocaleDateString('es-EC', {
        day: '2-digit', month: 'short', year: 'numeric'
      });
      if (fecha.textContent !== fechaFormateada) fecha.textContent = fechaFormateada;
    }

    const distintivo = raiz.querySelector('.topbar .badge-teal');
    if (distintivo && distintivo.textContent.trim() !== ETIQUETA) {
      distintivo.textContent = ETIQUETA;
    }

    // En la cabecera dejamos únicamente la fecha y «Prototipo».
    // El aviso de que son datos ficticios sigue visible dentro de la aplicación.
    const otroDistintivo = raiz.querySelector('.topbar .badge-amber');
    if (otroDistintivo) otroDistintivo.remove();
  }

  const observador = new MutationObserver(actualizarCabecera);
  observador.observe(raiz, { childList: true, subtree: true });
  actualizarCabecera();
})();
