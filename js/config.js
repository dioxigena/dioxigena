/* ============================================================
   CONFIGURACIÓN DEL NEGOCIO  — edita solo este archivo
   ============================================================ */
window.CONFIG = {
  negocio: "Dioxigena MX",

  // Número de WhatsApp con lada de país (52), sin + ni espacios
  whatsapp: "524424158505",

  // Enlace de tu página de Facebook, para "Síguenos en Facebook" al pie.
  // Pega aquí la dirección completa. Déjalo en "" para quitar el ícono.
  facebook: "https://www.facebook.com/Dioxigena/",

  zonaHoraria: "America/Mexico_City",
  horaCorteDiaSiguiente: 14, // 2 PM

  // Banner superior. Déjalo en "" para quitarlo.
  banner: "5% DE DESCUENTO EN TU PRIMER PEDIDO DE PRODUCTOS DIOXIGENA CON EL CUPÓN 5DIOXI",

  // Cupones: porcentaje sobre los productos (no incluye envío).
  // La página no puede comprobar la condición: verifícala tú al recibir el pedido.
  cupones: {
    "5DIOXI": { porcentaje: 5, condicion: "Válido en tu primer pedido" },
    "CLIENTEANTIGUO": { porcentaje: 10, condicion: "Solo para clientes que compran con nosotros desde hace un año o más. Lo verificamos al recibir tu pedido." }
  },

  // Métodos de pago que elige el cliente. Los datos de pago se mandan por WhatsApp:
  // no escribas aquí cuentas ni CLABE, porque este archivo es público.
  pagos: [
    { id: "transferencia", nombre: "Transferencia bancaria", detalle: "Te enviamos los datos de la cuenta por WhatsApp." },
    { id: "oxxo", nombre: "Efectivo en OXXO", detalle: "Te enviamos los datos para pagar en tienda." },
    { id: "tarjeta", nombre: "Tarjeta de crédito o débito", detalle: "Te enviamos un link de pago." },
    { id: "paypal", nombre: "PayPal", detalle: "Te enviamos la solicitud de pago." },
    { id: "mercadopago", nombre: "Mercado Pago", detalle: "Te enviamos el link de pago." }
  ],

  // Mensaje que se escribe solo al tocar el botón de WhatsApp
  mensajeDuda: "Hola Dioxigena, tengo una duda sobre...",

  // Notas por categoría: aparecen en las tarjetas, la ficha, el carrito y el pedido.
  // El nombre debe ser igual al de la categoría en products.js. Si renombras una, cámbiala también aquí.
  notasCategoria: {
    "MMS": "Sobre pedido · 2 días hábiles",
    "DMSO": "Sobre pedido · 4 días hábiles"
  },

  // Aviso en el paso de envío cuando el pedido incluye productos con nota
  avisoSobrePedido: "Tu pedido incluye productos sobre pedido. El tiempo de envío empieza a contar cuando estén listos.",

  // Mensaje del botón de mayoreo, en el catálogo
  mensajeMayoreo: "Hola Dioxigena, quiero cotizar precios de mayoreo de...",

  // Velocidades de envío
  envios: [
    { id: "economico", nombre: "Estándar", plazo: "De 2 a 4 días hábiles", costo: 100 },
    { id: "express", nombre: "Exprés", plazo: "De 1 a 2 días hábiles", costo: 135 },
    { id: "dia-siguiente", nombre: "Prioritario", plazo: "Al día siguiente, pidiendo antes de las 2 PM", detalle: "Te reembolsamos $50 si no llega al día siguiente.", costo: 200, conCorte: true }
  ]
};
