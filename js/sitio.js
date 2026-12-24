// masegtra.com · interacciones de la página. Sin librerías ni servicios externos: nada sale del navegador.
(function () {
  'use strict';
  var raiz = document.documentElement;
  raiz.classList.add('js');
  var menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      if (e.target.closest('a')) {
        menu.hidden = true;
        botonMenu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Anillo PHVA: cada etapa con su peso en la calificación de la Res. 0312
  var ETAPAS = {
    P: {
      nombre: 'Planear',
      peso: '25 %',
      texto: 'Recursos y gestión integral del SG-SST: responsable con licencia, política y objetivos, evaluación inicial, plan anual de trabajo, archivo, rendición de cuentas, contratistas y gestión del cambio.'
    },
    H: {
      nombre: 'Hacer',
      peso: '60 %',
      texto: 'Gestión de la salud, de los peligros y riesgos, y de las amenazas: exámenes médicos, accidentes e incidentes, matriz de peligros, medidas de prevención, plan de emergencias y brigada.'
    },
    V: {
      nombre: 'Verificar',
      peso: '5 %',
      texto: 'Verificación del SG-SST: indicadores, auditoría anual y revisión por la alta dirección, con el COPASST al tanto.'
    },
    A: {
      nombre: 'Actuar',
      peso: '10 %',
      texto: 'Mejoramiento: acciones preventivas y correctivas que salen de los indicadores, la auditoría, la investigación de accidentes y los requerimientos de la ARL o de las autoridades.'
    }
  };
  var anillo = document.querySelector('.anillo');
  var botonesEtapa = document.querySelectorAll('[data-elegir-etapa]');
  var detalle = document.getElementById('detalle-etapa');
  var centro = anillo ? anillo.querySelector('.centro') : null;
  var etapaActual = null;

  function elegirEtapa(clave) {
    if (!anillo || !detalle || !centro) return;
    if (etapaActual === clave) clave = null;
    etapaActual = clave;
    anillo.classList.toggle('eligiendo', clave !== null);
    anillo.querySelectorAll('.tramo').forEach(function (t) {
      t.classList.toggle('activo', t.getAttribute('data-etapa') === clave);
    });
    botonesEtapa.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-elegir-etapa') === clave));
    });
    if (clave === null) {
      centro.innerHTML = '<b>PHVA</b><span>Res. 0312</span>';
      detalle.innerHTML = '<b>Elija una etapa</b>Así se reparte el puntaje de los estándares mínimos.';
      return;
    }
    var e = ETAPAS[clave];
    centro.innerHTML = '<b>' + e.peso.replace(' ', '\u00a0') + '</b><span>' + e.nombre + '</span>';
    detalle.innerHTML = '<b>' + e.nombre + ' · ' + e.peso + ' del puntaje</b>' + e.texto;
  }
  botonesEtapa.forEach(function (b) {
    b.addEventListener('click', function () { elegirEtapa(b.getAttribute('data-elegir-etapa')); });
  });
  if (anillo) {
    anillo.querySelectorAll('.tramo').forEach(function (t) {
      t.addEventListener('click', function () { elegirEtapa(t.getAttribute('data-etapa')); });
    });
  }

  // ¿Qué le aplica? La misma regla de UKAN (standardsListFor y committeeFor, paquete shared).
  var trabajadores = document.getElementById('trabajadores');
  var deslizador = document.getElementById('trabajadores-rango');
  var clases = document.querySelectorAll('input[name="clase"]');
  var cifra = document.getElementById('cifra-estandares');
  var textoLista = document.getElementById('texto-lista');
  var norma = document.getElementById('norma-lista');
  var comite = document.getElementById('comite');
  var normaComite = document.getElementById('norma-comite');
  var marcas = document.querySelectorAll('[data-lista]');
  var ROMANOS = ['I', 'II', 'III', 'IV', 'V'];

  function listaPara(n, clase) {
    if (clase >= 4 || n > 50) return 60;
    return n <= 10 ? 7 : 21;
  }
  function representantes(n) {
    if (n < 50) return 1;
    if (n < 500) return 2;
    if (n < 1000) return 3;
    return 4;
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
  function calcular(animar) {
    if (!trabajadores || !cifra) return;
    var n = leerTrabajadores();
    var clase = claseElegida();
    var lista = listaPara(n, clase);
    var antes = cifra.textContent;
    cifra.textContent = String(lista);
    if (animar && antes !== String(lista) && !menosMovimiento) {
      cifra.classList.remove('cambio');
      void cifra.offsetWidth;
      cifra.classList.add('cambio');
    }
    var porque;
    if (clase >= 4) porque = 'Por la clase de riesgo ' + ROMANOS[clase - 1] + ', sin importar el tamaño.';
    else if (n > 50) porque = 'Más de 50 trabajadores, riesgo ' + ROMANOS[clase - 1] + '.';
    else if (n <= 10) porque = 'Hasta 10 trabajadores, riesgo ' + ROMANOS[clase - 1] + '.';
    else porque = 'De 11 a 50 trabajadores, riesgo ' + ROMANOS[clase - 1] + '.';
    textoLista.innerHTML = '<b>estándares mínimos</b>' + porque;
    norma.textContent = lista === 7 ? 'Resolución 0312 de 2019, artículo 3.' : lista === 21 ? 'Resolución 0312 de 2019, artículo 9.' : 'Resolución 0312 de 2019, artículo 16.';
    if (n >= 10) {
      var r = representantes(n);
      comite.innerHTML = 'COPASST, con ' + r + (r === 1 ? ' representante' : ' representantes') + ' por la empresa y ' + r + ' por los trabajadores, cada uno con suplente.';
      normaComite.textContent = 'Resolución 2013 de 1986, artículos 1 y 2.';
    } else {
      comite.innerHTML = 'Vigía de Seguridad y Salud en el Trabajo, una persona.';
      normaComite.textContent = 'Decreto 1295 de 1994, artículo 35.';
    }
    marcas.forEach(function (m) { m.classList.toggle('esta', Number(m.getAttribute('data-lista')) === lista); });
  }
  if (trabajadores) {
    trabajadores.addEventListener('input', function () {
      if (deslizador) deslizador.value = String(Math.min(leerTrabajadores(), Number(deslizador.max)));
      calcular(true);
    });
    trabajadores.addEventListener('blur', function () { trabajadores.value = String(leerTrabajadores()); });
    if (deslizador) {
      deslizador.addEventListener('input', function () {
        trabajadores.value = deslizador.value;
        calcular(true);
      });
    }
    document.querySelectorAll('[data-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        trabajadores.value = String(Math.max(1, leerTrabajadores() + Number(b.getAttribute('data-paso'))));
        if (deslizador) deslizador.value = String(Math.min(leerTrabajadores(), Number(deslizador.max)));
        calcular(true);
      });
    });
    clases.forEach(function (c) { c.addEventListener('change', function () { calcular(true); }); });
    calcular(false);
  }

  // Recorrido de UKAN: pestañas con flechas del teclado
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
    var clave = p.getAttribute('aria-controls').replace('vista-', '');
    document.querySelectorAll('[data-menu]').forEach(function (li) {
      li.classList.toggle('actual', li.getAttribute('data-menu') === clave);
    });
    if (enfocar) p.focus();
  }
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

  // Aparecer al desplazarse y sección actual en el menú
  if ('IntersectionObserver' in window) {
    if (!menosMovimiento) {
      var vistos = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('visto'); vistos.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('.revelar').forEach(function (el) { vistos.observe(el); });
    }
    var enlaces = document.querySelectorAll('.nav .enlaces a');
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
  } else {
    document.querySelectorAll('.revelar').forEach(function (el) { el.classList.add('visto'); });
  }
})();
