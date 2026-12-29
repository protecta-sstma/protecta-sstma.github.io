// masegtra.com · interacciones (versión 3). Sin librerías ni servicios externos: nada sale del navegador.
// Lista de los 60 estándares (Res. 0312 de 2019), copiada de ukan/diseno/prototipo/std.json.
// Columnas: código, nombre, ciclo PHVA, listas donde aparece (1 = 7 estándares, 2 = 21, 4 = 60).
(function () {
  'use strict';
  var raiz = document.documentElement;
  raiz.classList.add('js');
  var menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var STD = [
    ["1.1.1", "Responsable del SG-SST designado", "P", 7],
    ["1.1.2", "Responsabilidades en SST asignadas a todos los niveles", "P", 4],
    ["1.1.3", "Recursos asignados al SG-SST", "P", 6],
    ["1.1.4", "Afiliación al Sistema General de Riesgos Laborales", "P", 7],
    ["1.1.5", "Trabajadores de alto riesgo identificados y pensión especial", "P", 4],
    ["1.1.6", "COPASST o Vigía de SST conformado", "P", 6],
    ["1.1.7", "COPASST o Vigía de SST capacitado", "P", 4],
    ["1.1.8", "Comité de Convivencia Laboral conformado", "P", 6],
    ["1.2.1", "Programa de capacitación en promoción y prevención", "P", 7],
    ["1.2.2", "Inducción y reinducción en SST", "P", 4],
    ["1.2.3", "Responsable del SG-SST con curso virtual de 50 horas", "P", 4],
    ["2.1.1", "Política de SST firmada, fechada y comunicada al COPASST o Vigía de SST", "P", 6],
    ["2.2.1", "Objetivos del SG-SST claros, medibles y con metas", "P", 4],
    ["2.3.1", "Evaluación inicial e identificación de prioridades", "P", 4],
    ["2.4.1", "Plan anual de trabajo con objetivos, metas, responsables, recursos y cronograma, firmado", "P", 7],
    ["2.5.1", "Archivo y retención documental del SG-SST", "P", 6],
    ["2.6.1", "Rendición de cuentas sobre el desempeño", "P", 4],
    ["2.7.1", "Matriz legal actualizada", "P", 4],
    ["2.8.1", "Mecanismos de comunicación y autorreporte", "P", 4],
    ["2.9.1", "Criterios SST para la adquisición de productos y servicios", "P", 4],
    ["2.10.1", "Evaluación y selección de proveedores y contratistas", "P", 4],
    ["2.11.1", "Gestión del cambio", "P", 4],
    ["3.1.1", "Descripción sociodemográfica y diagnóstico de condiciones de salud", "H", 6],
    ["3.1.2", "Actividades de promoción y prevención en salud", "H", 6],
    ["3.1.3", "Perfiles de cargo informados al médico", "H", 4],
    ["3.1.4", "Evaluaciones médicas ocupacionales según peligros y periodicidad", "H", 7],
    ["3.1.5", "Custodia de historias clínicas", "H", 4],
    ["3.1.6", "Restricciones y recomendaciones médico-laborales", "H", 6],
    ["3.1.7", "Estilos de vida y entornos saludables", "H", 4],
    ["3.1.8", "Agua potable, servicios sanitarios y disposición de basuras", "H", 4],
    ["3.1.9", "Eliminación adecuada de residuos sólidos, líquidos o gaseosos", "H", 4],
    ["3.2.1", "Reporte de accidentes y enfermedades laborales a ARL, EPS y Ministerio", "H", 6],
    ["3.2.2", "Investigación de incidentes, accidentes y enfermedades laborales", "H", 6],
    ["3.2.3", "Registro y análisis estadístico de accidentes y enfermedades", "H", 4],
    ["3.3.1", "Indicador de frecuencia de accidentalidad", "H", 4],
    ["3.3.2", "Indicador de severidad de accidentalidad", "H", 4],
    ["3.3.3", "Indicador de mortalidad por accidente de trabajo", "H", 4],
    ["3.3.4", "Indicador de prevalencia de enfermedad laboral", "H", 4],
    ["3.3.5", "Indicador de incidencia de enfermedad laboral", "H", 4],
    ["3.3.6", "Indicador de ausentismo por causa médica", "H", 4],
    ["4.1.1", "Metodología de identificación de peligros y valoración de riesgos", "H", 7],
    ["4.1.2", "Identificación de peligros con participación de todos los niveles", "H", 4],
    ["4.1.3", "Identificación de sustancias carcinógenas o con toxicidad aguda", "H", 4],
    ["4.1.4", "Mediciones ambientales (químicas, físicas, biológicas)", "H", 4],
    ["4.2.1", "Medidas de prevención y control implementadas", "H", 5],
    ["4.2.2", "Verificación de que los trabajadores aplican las medidas", "H", 4],
    ["4.2.3", "Procedimientos de las tareas críticas", "H", 4],
    ["4.2.4", "Inspecciones con participación del COPASST o Vigía de SST", "H", 4],
    ["4.2.5", "Mantenimiento periódico de instalaciones, equipos y herramientas", "H", 6],
    ["4.2.6", "Entrega de EPP, también a contratistas y subcontratistas", "H", 6],
    ["5.1.1", "Plan de prevención, preparación y respuesta ante emergencias", "H", 6],
    ["5.1.2", "Brigada de emergencias conformada, capacitada y dotada", "H", 6],
    ["6.1.1", "Indicadores del SG-SST definidos", "V", 4],
    ["6.1.2", "Auditoría anual al SG-SST", "V", 4],
    ["6.1.3", "Revisión anual por la alta dirección", "V", 6],
    ["6.1.4", "Planificación de la auditoría con el COPASST o Vigía de SST", "V", 4],
    ["7.1.1", "Acciones preventivas y correctivas según resultados del SG-SST", "A", 4],
    ["7.1.2", "Acciones de mejora según la revisión de la alta dirección", "A", 4],
    ["7.1.3", "Acciones de mejora según investigaciones de accidentes y enfermedades", "A", 4],
    ["7.1.4", "Plan de mejoramiento por requerimientos de autoridades y ARL", "A", 4]
  ];
  // Señales de estado, como en la señalización de seguridad: forma + palabra.
  var SENAL = {
    ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="3" fill="#0e7c4a"/><path d="M5.5 10.2l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var CICLOS = [['P', 'Planear'], ['H', 'Hacer'], ['V', 'Verificar'], ['A', 'Actuar']];
  var PESO = { P: '25 %', H: '60 %', V: '5 %', A: '10 %' };
  var BIT = { 7: 1, 21: 2, 60: 4 };
  function estandaresDe(lista) {
    return STD.filter(function (r) { return r[3] & BIT[lista]; }).map(function (r) {
      return { c: r[0], n: r[1], k: r[2], s: 'base' };
    });
  }
  function nombreCiclo(k) {
    for (var i = 0; i < CICLOS.length; i++) if (CICLOS[i][0] === k) return CICLOS[i][1];
    return '';
  }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // El anillo: marca de 54 sobre un radio de 198 (cuadro de 500), marca y media entre ciclos.
  // Al día: marca completa. Pendiente: la mitad de afuera. Vencido: completa y sobresale 16.
  function anillo(items, opciones) {
    opciones = opciones || {};
    var hueco = 1.5, C = 250, R = 198, largo = 54;
    var grupos = CICLOS.map(function (c) {
      return { k: c[0], items: items.filter(function (i) { return i.k === c[0]; }) };
    }).filter(function (g) { return g.items.length; });
    var unidades = items.length + hueco * grupos.length;
    var paso = 2 * Math.PI / unidades;
    var pos = hueco / 2, svg = '', n = 0;
    function p(r, a) { return (C + r * Math.sin(a)).toFixed(1) + ' ' + (C - r * Math.cos(a)).toFixed(1); }
    grupos.forEach(function (g) {
      var s = '';
      g.items.forEach(function (it, j) {
        var a = (pos + j + 0.5) * paso;
        var r1 = it.s === 'pend' ? R - largo * 0.55 : R - largo;
        var r2 = it.s === 'venc' ? R + 16 : R;
        var grosor = Math.min(20, paso * (R - largo / 2) * 0.62).toFixed(1);
        s += '<path class="m m-' + it.s + '" d="M' + p(r1, a) + 'L' + p(r2, a) + '" stroke-width="' + grosor + '" data-i="' + (n++) + '"' +
          (opciones.codigos ? ' data-c="' + esc(it.c) + '"' : '') + '/>';
      });
      pos += g.items.length + hueco;
      svg += '<g class="tramo" data-k="' + g.k + '">' + s + '</g>';
    });
    return '<svg class="anillo" viewBox="34 34 432 432" aria-hidden="true" focusable="false">' + svg + '</svg>';
  }
  function pintar(caja, items, opciones) {
    caja.insertAdjacentHTML('afterbegin', anillo(items, opciones));
    var svg = caja.querySelector('svg.anillo');
    if (opciones && opciones.entra && !menosMovimiento) {
      caja.classList.add('entra');
      svg.querySelectorAll('.m').forEach(function (m) { m.style.setProperty('--i', m.getAttribute('data-i')); });
    }
    return svg;
  }
  function cambiarAnillo(caja, items, opciones) {
    var viejo = caja.querySelector('svg.anillo');
    if (viejo) viejo.remove();
    return pintar(caja, items, opciones);
  }
  function apagar(svg, k) {
    svg.querySelectorAll('.tramo').forEach(function (t) { t.classList.toggle('off', k !== null && t.getAttribute('data-k') !== k); });
  }

  // Menú del celular
  var botonMenu = document.getElementById('boton-menu');
  var menu = document.getElementById('menu-celular');
  if (botonMenu && menu) {
    botonMenu.addEventListener('click', function () {
      var abierto = botonMenu.getAttribute('aria-expanded') === 'true';
      botonMenu.setAttribute('aria-expanded', String(!abierto));
      menu.hidden = abierto;
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.hidden = true; botonMenu.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Momento grande: los 60 estándares se encienden uno por uno al llegar a la sección.
  var rPortada = document.getElementById('anillo-portada');
  if (rPortada) {
    var todos = estandaresDe(60);
    var svgPortada = pintar(rPortada, todos, { codigos: true });
    var marcas = svgPortada.querySelectorAll('.m');
    marcas.forEach(function (m) { m.style.setProperty('--i', m.getAttribute('data-i')); });
    var centro = rPortada.querySelector('.centro');
    var contador = document.getElementById('contador');
    var momento = document.getElementById('sesenta');
    var botones = document.querySelectorAll('[data-ciclo]');
    var cicloElegido = null, encendido = false;
    var CENTRO_INICIAL = centro.innerHTML;
    function encender() {
      if (encendido) return;
      encendido = true;
      momento.classList.add('encendido');
      marcas.forEach(function (m) { m.classList.add('m-ok'); });
      todos.forEach(function (i) { i.s = 'ok'; });
      if (menosMovimiento || !contador) return;
      var inicio = null, dur = 60 * 22 + 400;
      function paso(t) {
        if (inicio === null) inicio = t;
        var f = Math.min(1, (t - inicio) / dur);
        contador.textContent = String(Math.round(60 * f));
        if (f < 1) requestAnimationFrame(paso);
      }
      contador.textContent = '0';
      requestAnimationFrame(paso);
    }
    if (menosMovimiento || !('IntersectionObserver' in window)) encender();
    else {
      var vigiaMomento = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { encender(); vigiaMomento.disconnect(); }
      }, { threshold: 0.35 });
      vigiaMomento.observe(momento);
    }
    function mostrarCiclo() {
      if (cicloElegido === null) { centro.innerHTML = CENTRO_INICIAL; contador = document.getElementById('contador'); return; }
      var cuantos = todos.filter(function (i) { return i.k === cicloElegido; }).length;
      centro.innerHTML = '<b>' + cuantos + '</b><span>estándares de ' + nombreCiclo(cicloElegido) + ', ' + PESO[cicloElegido].replace(' ', '\u00a0') + ' del puntaje</span>';
    }
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        encender();
        var k = b.getAttribute('data-ciclo');
        cicloElegido = cicloElegido === k ? null : k;
        botones.forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-ciclo') === cicloElegido)); });
        apagar(svgPortada, cicloElegido);
        mostrarCiclo();
      });
    });
    svgPortada.addEventListener('mouseover', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      var it = todos.filter(function (i) { return i.c === c; })[0];
      centro.innerHTML = '<b class="cod">' + esc(it.c) + '</b><span>' + esc(it.n) + '</span>';
    });
    svgPortada.addEventListener('mouseleave', mostrarCiclo);
  }

  // Cinta: los estándares pasan, en dos filas que van en sentidos contrarios.
  [['fila-1', 0], ['fila-2', 30]].forEach(function (f) {
    var fila = document.getElementById(f[0]);
    if (!fila) return;
    var trozo = STD.slice(f[1], f[1] + 30).map(function (r) {
      return '<span><b>' + esc(r[0]) + '</b>' + esc(r[1]) + '</span>';
    }).join('');
    fila.innerHTML = trozo + trozo;
  });

  // Sus estándares: la misma regla de UKAN (standardsListFor en @cca/shared).
  var trabajadores = document.getElementById('trabajadores');
  var deslizador = document.getElementById('trabajadores-rango');
  var clases = document.querySelectorAll('input[name="clase"]');
  var rCalculo = document.getElementById('anillo-calculo');
  var ROMANOS = ['I', 'II', 'III', 'IV', 'V'];
  var ARTICULO = { 7: 'artículo 3', 21: 'artículo 9', 60: 'artículo 16' };
  var listaActual = null;

  function listaPara(n, clase) {
    if (clase >= 4 || n > 50) return 60;
    return n <= 10 ? 7 : 21;
  }
  function claseElegida() {
    var v = 1;
    clases.forEach(function (c) { if (c.checked) v = Number(c.value); });
    return v;
  }
  function leerTrabajadores() {
    var n = Math.floor(Number(trabajadores.value));
    if (!isFinite(n) || n < 1) n = 1;
    if (n > 100000) n = 100000;
    return n;
  }
  // El correo lleva el resultado solo si la persona usó la calculadora y decide enviarlo.
  function llevarResultado(texto) {
    document.querySelectorAll('[data-lleva-resultado]').forEach(function (a) {
      var base = a.getAttribute('data-base') || a.getAttribute('href');
      if (base.indexOf('mailto:') !== 0) return;
      a.setAttribute('data-base', base);
      a.setAttribute('href', base.replace('Resultado%20del%20estudio%3A%20', 'Resultado%20del%20estudio%3A%20' + encodeURIComponent(texto)));
    });
  }
  function calcular(animar) {
    if (!trabajadores || !rCalculo) return;
    var n = leerTrabajadores(), clase = claseElegida(), lista = listaPara(n, clase);
    var porque;
    if (clase >= 4) porque = 'por la clase de riesgo ' + ROMANOS[clase - 1] + ', sin importar el tamaño';
    else if (n > 50) porque = 'por tener más de 50 trabajadores';
    else if (n <= 10) porque = 'por tener hasta 10 trabajadores y riesgo ' + ROMANOS[clase - 1];
    else porque = 'por tener de 11 a 50 trabajadores y riesgo ' + ROMANOS[clase - 1];
    document.getElementById('dice-lista').innerHTML = 'A su empresa le aplican <b>' + lista + ' estándares mínimos</b>, ' + porque + '.';
    document.getElementById('norma-lista').textContent = 'Resolución 0312 de 2019, ' + ARTICULO[lista] + '.';
    if (animar) llevarResultado(lista + ' estándares mínimos (' + n + (n === 1 ? ' trabajador' : ' trabajadores') + ', riesgo ' + ROMANOS[clase - 1] + ')');
    if (lista !== listaActual) {
      listaActual = lista;
      var items = estandaresDe(lista).map(function (i) { i.s = 'lista'; return i; });
      cambiarAnillo(rCalculo, items, { entra: animar });
      rCalculo.querySelector('.centro').innerHTML = '<b>' + lista + '</b><span>estándares</span>';
      document.getElementById('cuantos-lista').textContent = 'Ver los ' + lista + ' estándares';
      var html = '';
      CICLOS.forEach(function (c) {
        var del = items.filter(function (i) { return i.k === c[0]; });
        if (!del.length) return;
        html += '<h3>' + c[1] + ' · ' + del.length + '</h3><ul>' + del.map(function (i) {
          return '<li><b>' + esc(i.c) + '</b><span>' + esc(i.n) + '</span></li>';
        }).join('') + '</ul>';
      });
      document.getElementById('detalle-lista').innerHTML = html;
    }
  }
  if (trabajadores) {
    function sincronizar() { if (deslizador) deslizador.value = String(Math.min(leerTrabajadores(), Number(deslizador.max))); }
    trabajadores.addEventListener('input', function () { sincronizar(); calcular(true); });
    trabajadores.addEventListener('blur', function () { trabajadores.value = String(leerTrabajadores()); });
    if (deslizador) deslizador.addEventListener('input', function () { trabajadores.value = deslizador.value; calcular(true); });
    document.querySelectorAll('[data-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        trabajadores.value = String(Math.max(1, leerTrabajadores() + Number(b.getAttribute('data-paso'))));
        sincronizar();
        calcular(true);
      });
    });
    clases.forEach(function (c) { c.addEventListener('change', function () { calcular(true); }); });
    calcular(false);
  }

  // Página de citas de Microsoft Bookings. Vacía: el botón abre un correo.
  // Al ponerla, cambian el texto, el botón y el aviso de datos. Es un enlace: la CSP no cambia.
  var PAGINA_DE_CITAS = 'https://bookings.cloud.microsoft/book/MASEGTRA1@masegtra.onmicrosoft.com/';
  var botonCitas = document.getElementById('citas-boton');
  if (botonCitas && /^https:\/\/(outlook\.office(365)?\.com|bookings\.cloud\.microsoft)\//.test(PAGINA_DE_CITAS)) {
    botonCitas.href = PAGINA_DE_CITAS;
    botonCitas.target = '_blank';
    botonCitas.rel = 'noopener noreferrer';
    botonCitas.removeAttribute('data-lleva-resultado');
    botonCitas.textContent = 'Ver horarios disponibles';
    document.getElementById('citas-texto').textContent = 'Elija el tema, el día y la hora. La cita queda en nuestro calendario y la confirmación le llega al correo.';
    document.getElementById('citas-datos').hidden = false;
  } else {
    // Los demás botones de citas traen la dirección en index.html; sin página de citas, bajan a la sección.
    document.querySelectorAll('[data-abre-citas]').forEach(function (a) {
      a.setAttribute('href', '#agendar');
      a.removeAttribute('target');
    });
  }

  // Recorrido de UKAN, con una empresa de ejemplo de 21 estándares (datos ficticios).
  var ESTADO_EJEMPLO = { '1.1.6': 'venc', '3.1.4': 'venc', '2.4.1': 'pend', '4.2.6': 'pend', '5.1.2': 'pend', '6.1.3': 'pend' };
  var rInicio = document.getElementById('anillo-inicio');
  if (rInicio) {
    var itemsInicio = estandaresDe(21).map(function (i) { i.s = ESTADO_EJEMPLO[i.c] || 'ok'; return i; });
    pintar(rInicio, itemsInicio, {});
  }
  // Panel de MASEGTRA: solo cifras de cada cliente. Conteos por ciclo: [al día, pendientes, vencidos].
  document.querySelectorAll('[data-avance]').forEach(function (fila) {
    var datos = JSON.parse(fila.getAttribute('data-avance'));
    var ok = 0, pend = 0, venc = 0;
    Object.keys(datos).forEach(function (k) { ok += datos[k][0]; pend += datos[k][1]; venc += datos[k][2]; });
    var total = ok + pend + venc;
    var items = [];
    CICLOS.forEach(function (c) {
      var d = datos[c[0]];
      if (!d) return;
      ['ok', 'pend', 'venc'].forEach(function (s, j) { for (var x = 0; x < d[j]; x++) items.push({ c: '', n: '', k: c[0], s: s }); });
    });
    var caja = fila.querySelector('.chico');
    if (caja) caja.innerHTML = anillo(items, {});
    var pista = fila.querySelector('.pista');
    if (pista) {
      [['ok', ok], ['pend', pend], ['venc', venc]].forEach(function (p) {
        var i = document.createElement('i');
        i.className = p[0];
        i.style.width = (100 * p[1] / total).toFixed(1) + '%';
        pista.appendChild(i);
      });
    }
  });
  // El momento de UKAN: al aprobar, el estándar pasa a al día.
  var aprobar = document.getElementById('aprobar-ejemplo');
  if (aprobar) {
    aprobar.addEventListener('click', function () {
      var paso3 = document.getElementById('paso-aprobacion'), paso4 = document.getElementById('paso-vigente');
      paso3.className = 'hecho'; paso3.querySelector('i').textContent = '✓';
      paso4.className = 'hecho'; paso4.querySelector('i').textContent = '✓';
      document.getElementById('estado-expediente').innerHTML = SENAL.ok + 'Al día';
      document.getElementById('historia-nueva').hidden = false;
      aprobar.disabled = true;
      aprobar.textContent = 'Versión 3 aprobada';
      if (rInicio) {
        var m = rInicio.querySelector('.tramo[data-k="P"] .m-pend');
        if (m) { m.classList.remove('m-pend'); m.classList.add('m-ok'); }
      }
    });
  }

  // Pestañas del recorrido, con flechas del teclado
  var pestanas = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function abrirPestana(p, enfocar) {
    pestanas.forEach(function (otra) {
      var activa = otra === p;
      otra.setAttribute('aria-selected', String(activa));
      otra.tabIndex = activa ? 0 : -1;
      var vista = document.getElementById(otra.getAttribute('aria-controls'));
      var texto = document.getElementById(otra.getAttribute('data-texto'));
      if (vista) vista.hidden = !activa;
      if (texto) texto.hidden = !activa;
    });
    var cuenta = document.getElementById('barra-cuenta');
    if (cuenta && p.getAttribute('data-cuenta')) cuenta.textContent = p.getAttribute('data-cuenta');
    if (enfocar) p.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-abre]'), function (b) {
    b.addEventListener('click', function () {
      var p = document.getElementById(b.getAttribute('data-abre'));
      if (p) abrirPestana(p, true);
    });
  });
  pestanas.forEach(function (p, i) {
    p.addEventListener('click', function () { abrirPestana(p, false); });
    p.addEventListener('keydown', function (e) {
      var destino = null;
      if (e.key === 'ArrowRight') destino = pestanas[(i + 1) % pestanas.length];
      else if (e.key === 'ArrowLeft') destino = pestanas[(i - 1 + pestanas.length) % pestanas.length];
      else if (e.key === 'Home') destino = pestanas[0];
      else if (e.key === 'End') destino = pestanas[pestanas.length - 1];
      if (destino) { e.preventDefault(); abrirPestana(destino, true); }
    });
  });

  // Sección actual en el menú
  if ('IntersectionObserver' in window) {
    var enlaces = document.querySelectorAll('.capsula .enlaces a');
    var secciones = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        enlaces.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { secciones.observe(s); });
  }

  // Títulos que entran palabra por palabra.
  function partir(el) {
    var n = 0;
    Array.prototype.slice.call(el.childNodes).forEach(function (nodo) {
      if (nodo.nodeType === 3) {
        var trozos = nodo.textContent.split(/( +)/);
        var frag = document.createDocumentFragment();
        trozos.forEach(function (t) {
          if (!t) return;
          if (/^ +$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          var s = document.createElement('span');
          s.className = 'pal';
          s.textContent = t;
          s.style.setProperty('--d', (n++ * 70) + 'ms');
          frag.appendChild(s);
        });
        nodo.parentNode.replaceChild(frag, nodo);
      } else if (nodo.nodeType === 1) {
        nodo.classList.add('pal');
        nodo.style.setProperty('--d', (n++ * 70) + 'ms');
      }
    });
  }
  var titulos = document.querySelectorAll('.palabras');
  if (!menosMovimiento) titulos.forEach(partir);

  // Elementos que aparecen al bajar, escalonados entre hermanos.
  var aparecen = document.querySelectorAll('[data-aparece]');
  aparecen.forEach(function (el) {
    var hermanos = Array.prototype.filter.call(el.parentNode.children, function (h) { return h.hasAttribute('data-aparece'); });
    var i = hermanos.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 90, 450) + 'ms');
  });
  if (menosMovimiento || !('IntersectionObserver' in window)) {
    aparecen.forEach(function (el) { el.classList.add('visto'); });
    titulos.forEach(function (el) { el.classList.add('visto'); });
  } else {
    var vigiaEntrada = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('visto');
        vigiaEntrada.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    aparecen.forEach(function (el) { vigiaEntrada.observe(el); });
    titulos.forEach(function (el) { vigiaEntrada.observe(el); });
  }

  // Luz que sigue al cursor en las piezas del mosaico.
  document.querySelectorAll('.pieza').forEach(function (p) {
    p.addEventListener('pointermove', function (e) {
      var r = p.getBoundingClientRect();
      p.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      p.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
