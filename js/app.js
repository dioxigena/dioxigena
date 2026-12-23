(function () {
  "use strict";
  var C = window.CONFIG, P = window.PRODUCTS, KEY = "tienda_agua_cart_v1";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var money = function (n) { return "$" + Number(n).toLocaleString("es-MX") + " MXN"; };
  var find = function (id) { return P.find(function (p) { return p.id === id; }); };
  // Un químico solo se vende con registro y ficha de seguridad
  var vendible = function (p) { return !p.quimico || !!(p.registro && p.fichaSeguridad); };
  var precio = function (p) { return p.precio == null ? "Precio a cotizar" : money(p.precio); };
  var wa = function (t) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(t); };

  var s = 'fill="none" stroke="#005B6A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  var A = {
    pastillas: '<rect x="55" y="42" width="90" height="118" rx="12" fill="#fff" ' + s.replace('fill="none"', '') + '/><rect x="62" y="22" width="76" height="22" rx="5" fill="#005B6A"/><rect x="55" y="78" width="90" height="46" fill="#FFE600"/><path d="M100 84c-9 13-13 18-13 24a13 13 0 0 0 26 0c0-6-4-11-13-24z" fill="#005B6A"/><ellipse cx="158" cy="164" rx="20" ry="10" fill="#fff" stroke="#005B6A" stroke-width="5"/>',
    filtro: '<path d="M20 48h160" ' + s + '/><rect x="55" y="28" width="90" height="36" rx="7" fill="#005B6A"/><rect x="62" y="64" width="76" height="110" rx="12" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="82" y="72" width="36" height="86" rx="4" fill="#FFE600"/><path d="M82 90h36M82 108h36M82 126h36M82 144h36" stroke="#005B6A" stroke-width="3"/>',
    carbon: '<rect x="68" y="24" width="64" height="152" rx="8" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="68" y="24" width="64" height="20" rx="6" fill="#005B6A"/><rect x="68" y="156" width="64" height="20" rx="6" fill="#005B6A"/><g fill="#0b2a30"><circle cx="85" cy="64" r="6"/><circle cx="106" cy="72" r="8"/><circle cx="88" cy="92" r="8"/><circle cx="114" cy="100" r="6"/><circle cx="96" cy="118" r="7"/><circle cx="116" cy="132" r="7"/><circle cx="84" cy="138" r="6"/></g>',
    osmosis: '<rect x="40" y="26" width="120" height="30" rx="9" fill="#FFE600" stroke="#005B6A" stroke-width="5"/><path d="M58 56v16M100 56v16M142 56v16" stroke="#005B6A" stroke-width="5"/><rect x="42" y="72" width="32" height="100" rx="9" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="84" y="72" width="32" height="100" rx="9" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="126" y="72" width="32" height="100" rx="9" fill="#fff" stroke="#005B6A" stroke-width="5"/><path d="M42 92h32M84 92h32M126 92h32" stroke="#005B6A" stroke-width="5"/>',
    uv: '<path d="M16 62h40M144 138h40" stroke="#005B6A" stroke-width="5" stroke-linecap="round"/><rect x="56" y="34" width="88" height="132" rx="12" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="56" y="22" width="88" height="20" rx="6" fill="#005B6A"/><rect x="56" y="158" width="88" height="20" rx="6" fill="#005B6A"/><rect x="91" y="54" width="18" height="92" rx="9" fill="#FFE600" stroke="#005B6A" stroke-width="4"/><path d="M80 74l-10-5M80 100H69M80 126l-10 5M120 74l10-5M120 100h11M120 126l10 5" stroke="#005B6A" stroke-width="4" stroke-linecap="round"/>',
    portafiltro: '<path d="M22 50h156" stroke="#005B6A" stroke-width="5" stroke-linecap="round"/><rect x="52" y="28" width="96" height="40" rx="8" fill="#005B6A"/><path d="M60 68h80v84a22 22 0 0 1-22 22H82a22 22 0 0 1-22-22z" fill="#fff" stroke="#005B6A" stroke-width="5"/><path d="M80 84v64M100 84v64M120 84v64" stroke="#FFE600" stroke-width="8" stroke-linecap="round"/>',
    membrana: '<rect x="66" y="40" width="68" height="120" rx="6" fill="#fff" stroke="#005B6A" stroke-width="5"/><path d="M68 72l64-24M68 100l64-24M68 128l64-24M68 154l64-24" stroke="#FFE600" stroke-width="7"/><rect x="66" y="40" width="68" height="120" rx="6" fill="none" stroke="#005B6A" stroke-width="5"/><rect x="88" y="16" width="24" height="24" rx="4" fill="#005B6A"/><rect x="88" y="160" width="24" height="24" rx="4" fill="#005B6A"/>',
    tds: '<rect x="74" y="16" width="52" height="130" rx="14" fill="#FFE600" stroke="#005B6A" stroke-width="5"/><rect x="84" y="34" width="32" height="34" rx="4" fill="#fff" stroke="#005B6A" stroke-width="5"/><circle cx="100" cy="92" r="8" fill="#005B6A"/><path d="M80 146h40v20H80z" fill="#005B6A"/><path d="M92 166v18M108 166v18" stroke="#005B6A" stroke-width="5" stroke-linecap="round"/>',
    medidor: '<rect x="62" y="18" width="76" height="124" rx="14" fill="#005B6A"/><rect x="74" y="34" width="52" height="38" rx="4" fill="#FFE600"/><path d="M82 60v-8M94 60V46M106 60v-10M118 60V42" stroke="#005B6A" stroke-width="5"/><circle cx="86" cy="98" r="8" fill="#fff"/><circle cx="114" cy="98" r="8" fill="#fff"/><path d="M88 142h24v28l-12 14-12-14z" fill="#fff" stroke="#005B6A" stroke-width="5"/>',
    tiras: '<rect x="34" y="50" width="74" height="122" rx="10" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="38" y="30" width="66" height="22" rx="5" fill="#005B6A"/><rect x="48" y="80" width="46" height="14" fill="#fff6a0"/><rect x="48" y="100" width="46" height="14" fill="#FFE600"/><rect x="48" y="120" width="46" height="14" fill="#8ec5cd"/><rect x="48" y="140" width="46" height="14" fill="#005B6A"/><rect x="138" y="34" width="22" height="138" rx="3" fill="#fff" stroke="#005B6A" stroke-width="5"/><rect x="141" y="136" width="16" height="22" fill="#FFE600"/>'
  };
  var art = function (k) { return '<svg viewBox="0 0 200 200" aria-hidden="true">' + (A[k] || A.filtro) + "</svg>"; };
  var pic = function (p) {
    return '<div class="pic">' + (p.imagen ? '<img src="' + esc(p.imagen) + '" alt="' + esc(p.nombre) + '">' : art(p.icono)) + "</div>";
  };

  /* Catálogo */
  var filtro = "Todos";
  var ICO_CARRITO = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h3l2.700 12.500h11L21 7H6"/><circle cx="9.500" cy="20" r="1.500"/><circle cx="17" cy="20" r="1.500"/></svg>';
  // Cantidad que ya está en el carrito, sobre el ícono de cada tarjeta
  function marcas() {
    document.querySelectorAll("[data-quick]").forEach(function (b) {
      var n = (cart || {})[b.dataset.quick] || 0, p = P.find(function (x) { return x.id === b.dataset.quick; }), s = b.querySelector(".n");
      s.textContent = n; s.hidden = !n;
      b.setAttribute("aria-label", "Agregar " + p.nombre + " al carrito" + (n ? ", llevas " + n : ""));
    });
  }
  function renderGrid() {
    var cats = ["Todos"].concat(Array.from(new Set(P.map(function (p) { return p.categoria; }))));
    $("filters").innerHTML = cats.map(function (c) {
      return '<button data-cat="' + esc(c) + '" aria-pressed="' + (c === filtro) + '">' + esc(c) + "</button>";
    }).join("");
    $("grid").innerHTML = P.filter(function (p) { return filtro === "Todos" || p.categoria === filtro; }).map(function (p) {
      return '<div class="cell"><a class="card' + (vendible(p) ? " buy" : "") + '" href="producto.html?id=' + encodeURIComponent(p.id) + '">' + pic(p) + '<div class="txt"><h3>' + esc(p.nombre) +
        "</h3><p>" + esc(p.resumen) + '</p><span class="price">' + precio(p) + (vendible(p) ? "" : " · Próximamente") + "</span>" + notaHtml(p) + "</div></a>" +
        (vendible(p) ? '<button class="quick" data-quick="' + esc(p.id) + '" title="Agregar al carrito">' + ICO_CARRITO + '<span class="n" hidden></span></button>' : "") + "</div>";
    }).join("");
    marcas();
  }

  var faqs = function (l) {
    return l.map(function (x, i) { return "<details" + (i ? "" : " open") + "><summary>" + esc(x[0]) + "</summary><p>" + esc(x[1]) + "</p></details>"; }).join("");
  };

  /* Ficha */
  function renderDetail() {
    var p = find(new URLSearchParams(location.search).get("id"));
    if (!p) { $("detail").innerHTML = '<h1>Producto no encontrado</h1><p><a href="index.html#productos">Ver todos los productos</a></p>'; return; }
    document.title = p.nombre + " · " + C.negocio;
    var li = function (a) { return (a || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
    var ok = vendible(p), docs = "";
    if (p.registro) docs += "<li>Registro: " + esc(p.registro) + "</li>";
    if (p.fichaSeguridad) docs += '<li><a href="' + esc(p.fichaSeguridad) + '" target="_blank" rel="noopener">Ficha de seguridad (PDF)</a></li>';
    $("detail").innerHTML = '<a href="index.html#productos">← Todos los productos</a><div class="detail">' + pic(p) + "<div><h1>" + esc(p.nombre) +
      "</h1><p>" + esc(p.descripcion) + '</p><div class="price">' + precio(p) + (ok ? "" : " · Próximamente") + "</div>" + notaHtml(p) +
      '<button class="btn" data-add="' + esc(p.id) + '"' + (ok ? "" : " disabled") + ">" + (ok ? "Agregar al pedido" : "No disponible") + "</button>" +
      (ok ? "" : '<div class="notice">Estará a la venta cuando publiquemos su registro y su ficha de seguridad.</div>') +
      "<h2>Características</h2><ul>" + li(p.caracteristicas) + "</ul><h2>Modo de uso</h2><ol>" + li(p.uso) + "</ol><h2>Precauciones</h2><ul>" + li(p.avisos) + "</ul>" +
      (docs ? "<h2>Documentación</h2><ul>" + docs + "</ul>" : "") + "</div></div>" +
      ((p.preguntas || []).length ? '<section class="faq pfaq"><h2>Preguntas frecuentes sobre este producto</h2><div>' + faqs(p.preguntas) + "</div></section>" : "");
  }

  /* Íconos de los métodos de pago (según su id en config.js) */
  var IP = {
    transferencia: '<path d="M4 13 20 5l16 8v3H4zM8 16v13M16 16v13M24 16v13M32 16v13M4 34h32M6 29h28"/>',
    oxxo: '<rect x="3" y="10" width="34" height="20" rx="3"/><circle cx="20" cy="20" r="5"/><path d="M9 20h.1M31 20h.1"/>',
    tarjeta: '<rect x="3" y="8" width="34" height="24" rx="4"/><path d="M3 16h34M9 25h8"/>',
    paypal: '<path d="M6 12a4 4 0 0 1 4-4h20v6M6 12v18a4 4 0 0 0 4 4h24V14H10a4 4 0 0 1-4-2z"/><path d="M34 20h-7a4 4 0 0 0 0 8h7"/>',
    mercadopago: '<rect x="10" y="3" width="20" height="34" rx="4"/><path d="M17 32h6M15 17l4 4 7-8"/>'
  };
  var icoPago = function (id) {
    return '<svg class="ico" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IP[id] || IP.tarjeta) + "</svg>";
  };

  /* Carrito */
  var cart = {}, envio = C.envios[0].id, pago = "";
  // [clave, etiqueta, atributos, cómo validar]
  var texto = function (v) { return v.length > 0; };
  var CAMPOS = [
    ["nombre", "Nombre", 'autocomplete="given-name"', texto],
    ["apellido", "Apellido", 'autocomplete="family-name"', texto],
    ["telefono", "Número de teléfono (10 dígitos)", 'type="tel" inputmode="tel" autocomplete="tel-national"', function (v) { return v.replace(/\D/g, "").length === 10; }],
    ["correo", "Correo electrónico (opcional)", 'type="email" inputmode="email" autocomplete="email"', function (v) { return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }],
    ["calle", "Calle y número", 'autocomplete="address-line1"', texto],
    ["cp", "Código postal (5 dígitos)", 'inputmode="numeric" maxlength="5" autocomplete="postal-code"', function (v) { return /^\d{5}$/.test(v); }],
    ["colonia", "Colonia", 'autocomplete="address-level3"', texto],
    ["ciudad", "Municipio o ciudad", 'autocomplete="address-level2"', texto],
    ["estado", "Estado", 'autocomplete="address-level1"', texto],
    ["referencias", "Referencias del domicilio (opcional)", 'rows="3" maxlength="300" placeholder="Ej. entre qué calles está, color de la fachada"', function () { return true; }]
  ];
  var ESTADOS = ["Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua", "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas"];
  var cliente = {};
  CAMPOS.forEach(function (c) { cliente[c[0]] = ""; });
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function lineas() {
    return Object.keys(cart).map(function (id) { return { p: find(id), n: cart[id] }; })
      .filter(function (l) { return l.p && vendible(l.p) && l.n > 0; });
  }
  function setQty(id, n) {
    if (n > 0) cart[id] = Math.min(n, 99); else delete cart[id];
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    renderCart();
  }
  var KEYC = KEY + "_cupon", cupon = "", errorCupon = "";
  try { cupon = localStorage.getItem(KEYC) || ""; } catch (e) {}
  if (!Object.prototype.hasOwnProperty.call(C.cupones, cupon)) cupon = "";
  function ponerCupon(txt) {
    var c = txt.trim().toUpperCase(), ok = Object.prototype.hasOwnProperty.call(C.cupones, c);
    errorCupon = !txt.trim() || ok ? "" : "El cupón «" + txt.trim() + "» no es válido.";
    cupon = ok ? c : "";
    try { localStorage.setItem(KEYC, cupon); } catch (e) {}
    renderCart();
    $(cupon ? "quitarCupon" : "cupon").focus();
  }
  function nota(p) { return (C.notasCategoria || {})[p.categoria] || ""; }
  function notaHtml(p) { return nota(p) ? '<span class="lead-time">' + esc(nota(p)) + "</span>" : ""; }
  // Aviso si algún producto del pedido se surte sobre pedido
  function aviso(ls) { return ls.some(function (l) { return nota(l.p); }) ? C.avisoSobrePedido || "" : ""; }
  function resumen() {
    var ls = lineas(), e = C.envios.find(function (x) { return x.id === envio; });
    var sub = ls.reduce(function (s, l) { return s + (l.p.precio || 0) * l.n; }, 0);
    var desc = cupon ? Math.round(sub * C.cupones[cupon].porcentaje) / 100 : 0;
    return { ls: ls, e: e, sub: sub, desc: desc, total: sub - desc + e.costo, cotizar: ls.some(function (l) { return l.p.precio == null; }) };
  }
  var importe = function (l) { return l.p.precio == null ? "A cotizar" : money(l.p.precio * l.n); };
  function pasoCorte() {
    var h = new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: C.zonaHoraria }).format(new Date());
    return parseInt(h, 10) >= C.horaCorteDiaSiguiente;
  }
  /* Pedido por pasos */
  var paso = 0, editando = false;
  var PASOS = [["Tus productos"], ["¿Quién recibe el pedido?", ["nombre", "apellido", "telefono", "correo"]],
    ["¿A dónde lo enviamos?", ["calle", "cp", "colonia", "ciudad", "estado", "referencias"]],
    ["Elige la velocidad de tu envío"], ["¿Cómo quieres pagar?"], ["Revisa y envía tu pedido"]];
  var FIN = PASOS.length - 1;
  var AYUDA = { correo: "Lo usamos para mantener una mejor comunicación contigo y enviarte la información de pago." };
  var ERR = { correo: "Revisa el correo, por ejemplo nombre@correo.com.", telefono: "Escribe los 10 dígitos de tu número.", cp: "Escribe los 5 dígitos.", estado: "Elige tu estado." };
  var valido = function (c) { return c[3](cliente[c[0]].trim()); };
  function campo(c) {
    var k = c[0], v = esc(cliente[k]), at = ' data-f="' + k + '" aria-describedby="err-' + k + '" ' + c[2];
    return '<label class="field">' + c[1] + (k === "estado"
      ? "<select" + at + '><option value="">Elige tu estado</option>' + ESTADOS.map(function (e) {
          return "<option" + (e === cliente.estado ? " selected" : "") + ">" + e + "</option>"; }).join("") + "</select>"
      : k === "referencias" ? "<textarea" + at + ">" + v + "</textarea>"
      : "<input" + at + ' value="' + v + '">') + (AYUDA[k] ? '<small class="fine">' + AYUDA[k] + "</small>" : "") + '<span class="err" id="err-' + k + '"></span></label>';
  }
  function totales(r, conEnvio) {
    var f = function (a, b, cl) { return '<div class="total ' + (cl || "") + '"><span>' + a + "</span><span>" + b + "</span></div>"; };
    return f("Productos", r.cotizar ? "Por confirmar" : money(r.sub)) +
      (r.desc ? f("Descuento " + esc(cupon), "−" + money(r.desc), "off") : "") +
      (conEnvio ? f("Envío", money(r.e.costo)) : "") +
      f(conEnvio ? "Total" : "Total sin envío", r.cotizar ? "Por confirmar" : money(conEnvio ? r.total : r.sub - r.desc), "big");
  }
  function vistaProductos(r) {
    return r.ls.map(function (l) {
      var q = function (n, t, a) { return '<button data-q="' + n + '" data-id="' + esc(l.p.id) + '" aria-label="' + a + " " + esc(l.p.nombre) + '">' + t + "</button>"; };
      return '<div class="line"><div><b>' + esc(l.p.nombre) + "</b><span>" + importe(l) + '</span></div><div class="qty" style="justify-content:start">' +
        q(l.n - 1, "−", "Quitar uno de") + "<span>" + l.n + "</span>" + q(l.n + 1, "+", "Agregar uno de") + q(0, "Eliminar", "Eliminar") + "</div>" + notaHtml(l.p) + "</div>";
    }).join("") + "<fieldset><legend>Cupón de descuento</legend>" + (cupon
      ? '<div class="coupon on"><span><b>' + esc(cupon) + "</b> · " + C.cupones[cupon].porcentaje + "% de descuento<small>" + esc(C.cupones[cupon].condicion) + '</small></span><button id="quitarCupon">Quitar</button></div>'
      : '<div class="coupon"><input id="cupon" aria-label="Código del cupón" placeholder="Escribe tu cupón" autocomplete="off" autocapitalize="characters"><button class="btn" id="aplicarCupon">Aplicar</button></div>') +
      '<p class="hint" role="status">' + esc(errorCupon) + "</p></fieldset>" + totales(r, false);
  }
  function vistaEnvio(r) {
    return (aviso(r.ls) ? '<p class="notice wait">' + esc(aviso(r.ls)) + "</p>" : "") + C.envios.map(function (e) {
      return '<label class="ship"><input type="radio" name="envio" value="' + e.id + '"' + (e.id === envio ? " checked" : "") + '><span class="grow"><b>' + esc(e.nombre) + "</b><small>" + esc(e.plazo) +
        (e.detalle ? "<br>" + esc(e.detalle) : "") + (e.conCorte && pasoCorte() ? "<br>Ya pasaron las 2 PM: saldría el siguiente día hábil." : "") + "</small></span><b>" + money(e.costo) + "</b></label>";
    }).join("") + '<p class="fine">*El proveedor de paquetería es asignado por el equipo.</p>';
  }
  function vistaPago() {
    return C.pagos.map(function (m) {
      return '<label class="ship"><input type="radio" name="pago" value="' + m.id + '"' + (m.id === pago ? " checked" : "") + ">" + icoPago(m.id) + "<span><b>" + esc(m.nombre) + "</b><small>" + esc(m.detalle) + "</small></span></label>";
    }).join("") + '<span class="err" id="err-pago"></span>';
  }
  function vistaRevision(r) {
    var b = function (t, n, x) { return '<div class="rev"><div><b>' + t + "</b><p>" + x + '</p></div><button data-editar="' + n + '" aria-label="Editar ' + t.toLowerCase() + '">Editar</button></div>'; };
    var c = {}; Object.keys(cliente).forEach(function (k) { c[k] = esc(cliente[k].trim()); });
    return b("Productos", 0, r.ls.map(function (l) { return l.n + " × " + esc(l.p.nombre); }).join("<br>")) +
      b("Recibe", 1, c.nombre + " " + c.apellido + "<br>" + c.telefono + (c.correo ? "<br>" + c.correo : "")) +
      b("Domicilio", 2, c.calle + ", " + c.colonia + "<br>C.P. " + c.cp + ", " + c.ciudad + ", " + c.estado + (c.referencias ? "<br>" + c.referencias : "")) +
      b("Envío", 3, esc(r.e.nombre) + " · " + esc(r.e.plazo) + (aviso(r.ls) ? "<br>" + esc(aviso(r.ls)) : "")) +
      b("Pago", 4, esc((C.pagos.find(function (m) { return m.id === pago; }) || { nombre: "Sin elegir" }).nombre)) +
      totales(r, true) +
      '<p class="notice last"><b>Último paso: envía el mensaje.</b> Al presionar el botón se abre WhatsApp con tu pedido ya escrito. Tienes que enviarlo para que nuestro equipo tome tu pedido.</p>';
  }
  function renderCart() {
    var r = resumen();
    marcas();
    $("cartCount").textContent = r.ls.reduce(function (s, l) { return s + l.n; }, 0);
    if (!r.ls.length) { paso = 0; editando = false; $("cartBody").innerHTML = "<p>Tu pedido está vacío. Abre un producto para agregarlo.</p>"; return; }
    var P0 = PASOS[paso];
    $("cartBody").innerHTML = (paso ? '<div class="prog"><button data-paso="' + (paso - 1) + '">← Atrás</button><span>Paso ' + paso + " de " + FIN + '</span></div><div class="bar"><i style="width:' + paso / FIN * 100 + '%"></i></div>' : "") +
      '<h3 class="stept" id="stept" tabindex="-1">' + P0[0] + "</h3>" +
      (P0[1] ? CAMPOS.filter(function (c) { return P0[1].indexOf(c[0]) >= 0; }).map(campo).join("")
        : paso === 0 ? vistaProductos(r) : paso === 3 ? vistaEnvio(r) : paso === 4 ? vistaPago() : vistaRevision(r)) +
      (paso < FIN ? '<button class="btn full" id="next">' + (editando ? "Guardar y revisar" : paso ? "Continuar" : "Continuar con el envío") + "</button>"
        : '<button class="btn accent full" id="send">Enviar pedido por WhatsApp</button><p id="falta" class="hint" role="status"></p>');
  }
  function irA(n) {
    paso = n; renderCart(); $("cart").scrollTop = 0;
    if ($("stept")) $("stept").focus({ preventScroll: true });
  }
  // Marca los errores del paso actual; devuelve true si está completo
  function completo() {
    var malos = CAMPOS.filter(function (c) { return (PASOS[paso][1] || []).indexOf(c[0]) >= 0 && !valido(c); });
    malos.forEach(function (c) { $("err-" + c[0]).textContent = ERR[c[0]] || "Completa este dato."; document.querySelector("[data-f=" + c[0] + "]").setAttribute("aria-invalid", "true"); });
    if (malos.length) document.querySelector("[data-f=" + malos[0][0] + "]").focus();
    if (paso === 4 && !pago) { $("err-pago").textContent = "Elige un método de pago."; return false; }
    return !malos.length;
  }
  function siguiente() {
    if (!completo()) return;
    var n = editando ? FIN : paso + 1;
    editando = false; irA(n);
  }
  // Antes de enviar, regresa al primer paso con datos pendientes
  function pendiente() {
    var c = CAMPOS.find(function (x) { return !valido(x); });
    return c ? (PASOS[1][1].indexOf(c[0]) >= 0 ? 1 : 2) : pago ? 0 : 4;
  }
  function mensaje() {
    var r = resumen(), v = {};
    CAMPOS.forEach(function (c) { v[c[0]] = cliente[c[0]].trim(); });
    return ["Hola " + C.negocio + ", quiero hacer este pedido:", ""].concat(
      r.ls.map(function (l) { return "• " + l.n + " x " + l.p.nombre + " - " + importe(l) + (nota(l.p) ? "\n  (" + nota(l.p) + ")" : ""); }),
      [""], cupon ? ["Cupón " + cupon + " (" + C.cupones[cupon].porcentaje + "%): " + (r.cotizar ? "por aplicar" : "-" + money(r.desc)), "(Cupón por verificar: " + C.cupones[cupon].condicion.split(".")[0].toLowerCase() + ")"] : [],
      ["Envío " + r.e.nombre + " (" + r.e.plazo + "): " + money(r.e.costo)].concat(aviso(r.ls) ? ["(El tiempo de envío cuenta desde que estén listos los productos sobre pedido)"] : [], ["*Total: " + (r.cotizar ? "por confirmar" : money(r.total)) + "*", "",
        "Método de pago: " + C.pagos.find(function (m) { return m.id === pago; }).nombre, "", "*Datos de envío*",
        "Nombre: " + v.nombre + " " + v.apellido, "Teléfono: " + v.telefono]).concat(v.correo ? ["Correo: " + v.correo] : [], ["Calle y número: " + v.calle, "Colonia: " + v.colonia,
        "C.P.: " + v.cp, "Municipio/Ciudad: " + v.ciudad, "Estado: " + v.estado]),
      v.referencias ? ["Referencias: " + v.referencias] : []).join("\n");
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("button") || ev.target, d = t.dataset;
    if (d.cat) { filtro = d.cat; renderGrid(); }
    else if (d.quick) {
      setQty(d.quick, (cart[d.quick] || 0) + 1);
      $("aviso").textContent = P.find(function (x) { return x.id === d.quick; }).nombre + " agregado al carrito";
      $("aviso").classList.add("on"); clearTimeout(marcas.t);
      marcas.t = setTimeout(function () { $("aviso").classList.remove("on"); }, 2200);
    }
    else if (d.add) { setQty(d.add, (cart[d.add] || 0) + 1); editando = false; irA(0); $("cart").showModal(); }
    else if (t.id === "next") siguiente();
    else if (d.paso !== undefined) { editando = false; irA(+d.paso); }
    else if (d.editar !== undefined) { editando = true; irA(+d.editar); }
    else if (t.id === "aplicarCupon") ponerCupon($("cupon").value);
    else if (t.id === "quitarCupon") ponerCupon("");
    else if (t.id === "closeBanner") { $("banner").remove(); try { sessionStorage.setItem("banner_cerrado", "1"); } catch (e) {} }
    else if (d.q !== undefined) setQty(d.id, +d.q);
    else if (t.id === "openCart") { renderCart(); $("cart").showModal(); }
    else if (t.id === "closeCart" || t.id === "cart") $("cart").close();
    else if (t.id === "send") {
      if (pendiente()) { irA(pendiente()); completo(); return; }
      window.open(wa(mensaje()), "_blank", "noopener");
      $("falta").textContent = "¿Ya enviaste el mensaje en WhatsApp? Tomamos tu pedido solo cuando recibimos ese mensaje. Si no se abrió, presiona el botón otra vez.";
    }
    else if (d.move) { var rv = $("reviews"); rv.scrollBy({ left: d.move * (rv.firstElementChild.offsetWidth + 20) }); }
  });
  document.addEventListener("change", function (ev) { 
    if (ev.target.name === "envio") envio = ev.target.value;
    else if (ev.target.name === "pago") { pago = ev.target.value; $("err-pago").textContent = ""; }
  });
  document.addEventListener("input", function (ev) { var f = ev.target.dataset.f; if (f) { cliente[f] = ev.target.value; $("err-" + f).textContent = ""; ev.target.removeAttribute("aria-invalid"); } });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target.matches("input[data-f]")) { ev.preventDefault(); siguiente(); }
    if (ev.key === "Enter" && ev.target.id === "cupon") { ev.preventDefault(); ponerCupon(ev.target.value); }
  });

  /* Banner y botón de WhatsApp, en todas las páginas */
  var duda = wa(C.mensajeDuda);
  var cerrado = false;
  try { cerrado = !!sessionStorage.getItem("banner_cerrado"); } catch (e) {}
  if (C.banner && !cerrado) document.body.insertAdjacentHTML("afterbegin",
    '<div class="banner" id="banner"><p>' + esc(C.banner) + '</p><button id="closeBanner" aria-label="Cerrar aviso">&times;</button></div>');
  document.body.insertAdjacentHTML("beforeend", '<a class="wa" href="' + duda + '" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">' +
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41"/></svg></a>');
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = duda; });

  /* Carrusel de la portada: avanza solo hasta que la persona lo usa */
  if ($("slides")) {
    var sl = $("slides"), n = sl.children.length, reloj = null;
    var actual = function () { return Math.round(sl.scrollLeft / sl.clientWidth); };
    var mover = function (d) { sl.scrollTo({ left: ((actual() + d + n) % n) * sl.clientWidth }); };
    var parar = function () { clearInterval(reloj); reloj = null; };
    sl.addEventListener("scroll", function () {
      Array.from($("heroDots").children).forEach(function (x, i) { x.className = i === actual() ? "on" : ""; });
    }, { passive: true });
    document.querySelectorAll("[data-slide]").forEach(function (b) {
      b.addEventListener("click", function () { parar(); mover(+b.dataset.slide); });
    });
    ["pointerenter", "pointerdown", "focusin", "touchstart"].forEach(function (e) { $("hero").addEventListener(e, parar, { passive: true }); });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) reloj = setInterval(function () { if (!document.hidden) mover(1); }, 7000);
  }

  /* Cualidades: puntos del carrusel en celular */
  if ($("trust")) {
    var tr = $("trust"), dots = $("dots");
    dots.innerHTML = Array.from(tr.children).map(function () { return "<i></i>"; }).join("");
    var marca = function () {
      var max = tr.scrollWidth - tr.clientWidth, n = max > 0 ? Math.round(tr.scrollLeft / max * (tr.children.length - 1)) : 0;
      Array.from(dots.children).forEach(function (x, i) { x.className = i === n ? "on" : ""; });
    };
    tr.addEventListener("scroll", marca, { passive: true }); marca();
  }

  /* Ilustraciones del blog. Si la entrada tiene "imagen", se usa esa foto. */
  var pz = function (k, x, y, w) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" viewBox="0 0 200 200">' + A[k] + "</svg>"; };
  var L = 'stroke="#005B6A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  var gota = function (x, y, e) { return '<path transform="translate(' + x + " " + y + ") scale(" + e + ')" d="M0-14C-8-2-11 3-11 9a11 11 0 0 0 22 0C11 3 8-2 0-14z" fill="#FFE600" ' + L + "/>"; };
  var ESC = {
    "como-elegir-filtro": ["#eef5f6", pz("filtro", 40, 18, 140) + pz("carbon", 165, 18, 140)],
    "limpiar-tinaco": ["#fff6b8", '<path d="M96 62c0-14 28-22 54-22s54 8 54 22v84c0 8-108 8-108 0z" fill="#005B6A"/><rect x="128" y="24" width="44" height="18" rx="5" fill="#fff" ' + L + '/><path d="M96 84h108M96 108h108M96 130h108" stroke="#fff" stroke-width="3" opacity=".5"/><path d="M238 34v66" ' + L + '/><rect x="222" y="98" width="32" height="16" rx="3" fill="#fff" ' + L + '/><path d="M226 116v14M234 116v14M242 116v14M250 116v14" ' + L + '/><g fill="#fff" ' + L + '><circle cx="60" cy="120" r="13"/><circle cx="76" cy="92" r="8"/><circle cx="48" cy="84" r="6"/></g>'],
    "que-es-osmosis-inversa": ["#d3e6e9", pz("osmosis", 26, 14, 150) + pz("membrana", 172, 24, 130)],
    "medir-cloro-libre": ["#eef5f6", pz("tiras", 30, 18, 142) + pz("medidor", 165, 18, 142)],
    "que-mide-tds": ["#fff6b8", '<path d="M92 66h136l-12 88a8 8 0 0 1-8 7h-96a8 8 0 0 1-8-7z" fill="#fff" ' + L + '/><path d="M97 98c14-8 26 8 42 0s26 8 42 0 26 6 42 0l-8 56h-110z" fill="#8ec5cd"/>' + pz("tds", 84, 2, 136)],
    "luz-uv-agua": ["#d3e6e9", pz("uv", 86, 14, 150) + gota(56, 66, 1.1) + gota(264, 128, 1.1)],
    "cuando-cambiar-cartucho": ["#eef5f6", pz("portafiltro", 28, 20, 140) + '<rect x="182" y="46" width="98" height="92" rx="8" fill="#fff" ' + L + '/><path d="M182 72h98" ' + L + '/><path d="M206 36v18M256 36v18" ' + L + '/><g fill="#8ec5cd"><rect x="196" y="84" width="14" height="12"/><rect x="220" y="84" width="14" height="12"/><rect x="244" y="84" width="14" height="12"/><rect x="196" y="108" width="14" height="12"/></g><circle cx="239" cy="114" r="13" fill="#FFE600" ' + L + '/><path d="M233 114l5 5 8-9" fill="none" ' + L + "/>"],
    "cuidar-cisterna": ["#d3e6e9", '<path d="M0 74h320v106H0z" fill="#fff6b8"/><path d="M0 74h320" ' + L + '/><rect x="76" y="82" width="150" height="80" rx="6" fill="#fff" ' + L + '/><path d="M78 112c18-8 30 8 50 0s30 8 50 0 30 6 46 0v44a4 4 0 0 1-4 4H82a4 4 0 0 1-4-4z" fill="#8ec5cd"/><rect x="100" y="62" width="44" height="18" rx="4" fill="#005B6A"/><path d="M200 146V46h52" fill="none" ' + L + '/><rect x="250" y="32" width="36" height="30" rx="6" fill="#FFE600" ' + L + "/>"],
    "guardar-insumos": ["#eef5f6", '<rect x="58" y="22" width="204" height="138" rx="8" fill="#fff" ' + L + '/><path d="M58 92h204" ' + L + '/><g ' + L + '><rect x="80" y="50" width="30" height="40" rx="5" fill="#FFE600"/><rect x="122" y="42" width="30" height="48" rx="5" fill="#8ec5cd"/><rect x="80" y="118" width="46" height="40" rx="5" fill="#8ec5cd"/><rect x="138" y="112" width="26" height="46" rx="5" fill="#fff"/><path d="M206 116v-10a14 14 0 0 1 28 0v10" fill="none"/><rect x="196" y="116" width="48" height="36" rx="6" fill="#FFE600"/></g><circle cx="220" cy="134" r="5" fill="#005B6A"/>'],
    "orden-de-tratamiento": ["#fff6b8", pz("filtro", 6, 42, 96) + pz("uv", 112, 42, 96) + pz("medidor", 218, 42, 96) + '<path d="M98 116h18M110 109l7 7-7 7M204 72h18M216 65l7 7-7 7" fill="none" ' + L + "/>"]
  };
  function foto(x) {
    var s = ESC[x.slug] || ["#eef5f6", gota(160, 90, 3)];
    return '<div class="pimg">' + (x.imagen ? '<img src="' + esc(x.imagen) + '" alt="">'
      : '<svg viewBox="0 0 320 180" aria-hidden="true"><path fill="' + s[0] + '" d="M0 0h320v180H0z"/>' + s[1] + "</svg>") + "</div>";
  }

  if ($("mayoreo")) $("mayoreo").href = wa(C.mensajeMayoreo);

  /* Reseñas, preguntas y blog */
  if ($("reviews")) $("reviews").innerHTML = window.RESENAS.map(function (x) {
    return "<figure>" + "<blockquote>" + esc(x.texto) + "</blockquote><figcaption>" + (x.foto ? '<img src="' + esc(x.foto) + '" alt="Foto de ' + esc(x.nombre) + '">'
      : '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="25" r="11"/><path d="M10 60a22 20 0 0 1 44 0z"/></svg>') +
      "<span><b>" + esc(x.nombre) + "</b>" + esc(x.lugar) + "<br>Vía " + esc(x.via) + "</span></figcaption></figure>";
  }).join("");
  if ($("reviews")) {
    var rev = $("reviews"), fl = document.querySelectorAll("[data-move]");
    var topes = function () {
      fl[0].disabled = rev.scrollLeft < 5;
      fl[1].disabled = rev.scrollLeft + rev.clientWidth > rev.scrollWidth - 5;
    };
    rev.addEventListener("scroll", topes, { passive: true });
    window.addEventListener("resize", topes);
    topes();
  }
  if ($("faq")) $("faq").innerHTML = faqs(window.PREGUNTAS);
  if ($("posts")) {
    var max = +$("posts").dataset.max || window.POSTS.length, h = $("posts").dataset.max ? "h3" : "h2";
    $("posts").innerHTML = window.POSTS.slice(0, max).map(function (x) {
      return '<a class="postcard" href="articulo.html?p=' + encodeURIComponent(x.slug) + '">' + foto(x) + "<div><small>" + esc(x.tema) + "</small><" + h + ">" + esc(x.titulo) + "</" + h + "><p>" + esc(x.resumen) + "</p></div></a>";
    }).join("");
  }
  if ($("post")) {
    var art1 = window.POSTS.find(function (x) { return x.slug === new URLSearchParams(location.search).get("p"); });
    if (art1) document.title = art1.titulo + " · " + C.negocio;
    $("post").innerHTML = '<a href="blog.html">← Todas las entradas</a>' + (art1
      ? "<h1>" + esc(art1.titulo) + '</h1><p class="lead">' + esc(art1.resumen) + "</p>" + foto(art1) + art1.cuerpo.map(function (s) { return "<h2>" + esc(s[0]) + "</h2><p>" + esc(s[1]) + "</p>"; }).join("") +
        '<a class="btn" href="index.html#productos">Ver productos</a>'
      : "<h1>Entrada no encontrada</h1>");
  }

  $("year").textContent = new Date().getFullYear();
  $("footWa").href = duda;
  if (C.facebook) $("footFb").href = C.facebook; else $("footFb").hidden = true;
  if ($("grid")) renderGrid();
  if ($("pays")) $("pays").innerHTML = C.pagos.map(function (m) { return "<li>" + icoPago(m.id) + "<b>" + esc(m.nombre) + "</b>" + esc(m.detalle) + "</li>"; }).join("");
  if ($("detail")) renderDetail();
  renderCart();
})();
