/* ============================================================
   CONTENIDO: reseñas, preguntas frecuentes y blog
   ============================================================ */

/* RESEÑAS: llena cada una con la opinión real de un cliente que te dio permiso.
   foto: imagen guardada en la carpeta img. Ejemplo: "img/cliente-1.jpg". Vacía "" muestra una silueta.
   via:  dónde dejó la reseña. En la página aparece como "Vía Facebook". */
window.RESENAS = [
  {
    nombre: "Danielle Aridai",
    lugar: "San Juan del Río, Querétaro",
    via: "Facebook",
    foto: "img/daniellearidai.jpg",
    texto: "¡Excelentes productos detox y servicio!"
  },
  {
    nombre: "Christopher Gapa",
    lugar: "Querétaro",
    via: "Facebook",
    foto: "img/chrisgapa.jpg",
    texto: "Excelente servicio, entregas rápidas."
  },
  {
    nombre: "Berenice Vivanco",
    lugar: "Querétaro",
    via: "Instagram",
    foto: "img/berevivanco.jpg",
    texto: "Excelente calidad y servicio, la asesoría muy buena"
  },
  {
    nombre: "Cristina Del Papa",
    lugar: "Argentina",
    via: "Facebook",
    foto: "img/cristinadelpapa.jpg",
    texto: "Sii es un remedio  excelente , natural que mata, todo lo q es hongos, bacterias y virus !!! Hace 15 años que lo conoci...!!!!"
  },
  {
    nombre: "Jesu Ufam Tobie",
    lugar: "Xalapa, Veracruz",
    via: "Facebook",
    foto: "img/jesuufam.jpg",
    texto: "Excelente servicio y precios adecuados."
  },
  {
    nombre: "Martín Villalobos",
    lugar: "Ciudad de México",
    via: "Google",
    foto: "",
    texto: "Buenos productos, excelente atención"
  }
];

window.PREGUNTAS = [
  ["¿Cómo hago un pedido?", "Agrega los productos al carrito y sigue los pasos: tus datos, domicilio, velocidad de envío y forma de pago. Al final se abre WhatsApp con tu pedido redactado; solo tienes que enviarlo."],
  ["¿Cuánto tarda en llegar?", "Depende de la velocidad que elijas: Estándar tarda de 2 a 4 días hábiles y Exprés de 1 a 2. Prioritario llega al día siguiente si pides antes de las 2 PM. Confirmamos la fecha contigo por WhatsApp."],
  ["¿Qué formas de pago aceptan?", "Transferencia bancaria, efectivo en OXXO, tarjeta de crédito o débito por link de pago, PayPal y Mercado Pago. Te enviamos los datos por WhatsApp después de confirmar existencias."],
  ["¿Cómo sé qué filtro necesito?", "Revisa la medida de tu portafiltro y qué quieres mejorar: el de sedimentos retiene partículas y el de carbón activado reduce cloro, olor y sabor. Si tienes duda, mándanos una foto de tu instalación."],
  ["¿Cómo uso mi cupón?", "Escríbelo en la sección «Cupón de descuento» del carrito y presiona Aplicar. El descuento se calcula sobre los productos, no sobre el envío. El cupón 5DIOXI es válido en tu primer pedido."]
];

/* BLOG: textos de ejemplo. Revísalos antes de publicar.
   imagen: opcional, ej. imagen: "img/blog/tinaco.jpg"; sin ella se usa una ilustración.
   cuerpo: lista de [subtítulo, párrafo] */
window.POSTS = [
  { slug: "como-elegir-filtro", tema: "Filtración", titulo: "Cómo elegir el filtro adecuado para tu casa",
    resumen: "Sedimentos, carbón activado o ambos: empieza por lo que quieres quitar del agua.",
    cuerpo: [["Identifica el problema", "Si ves arena, tierra u óxido, necesitas un filtro de sedimentos. Si lo que molesta es el olor o el sabor a cloro, el indicado es el de carbón activado."],
      ["Revisa la medida", "Los cartuchos tienen distintos largos y diámetros. Mide el que ya tienes o consulta la etiqueta de tu portafiltro antes de comprar."],
      ["Combínalos en orden", "Lo habitual es colocar primero el de sedimentos y después el de carbón. Así las partículas no saturan el carbón antes de tiempo."]] },
  { slug: "limpiar-tinaco", tema: "Mantenimiento", titulo: "Guía para limpiar tu tinaco paso a paso",
    resumen: "Qué preparar, en qué orden trabajar y cada cuánto conviene hacerlo.",
    cuerpo: [["Antes de empezar", "Cierra la entrada de agua y usa la que queda hasta dejar unos centímetros. Trabaja acompañado y con el tinaco bien ventilado."],
      ["Limpieza", "Talla paredes, fondo y tapa con un cepillo de uso exclusivo. Retira el agua sucia sin mandarla a la tubería de la casa y enjuaga."],
      ["Frecuencia", "Una referencia común es hacerlo cada seis meses, o antes si notas sedimento. Aprovecha para revisar el flotador y que la tapa cierre bien."]] },
  { slug: "que-es-osmosis-inversa", tema: "Purificación", titulo: "Qué es la ósmosis inversa y cuándo conviene",
    resumen: "Una membrana que reduce sales y sólidos disueltos, explicada sin tecnicismos.",
    cuerpo: [["Cómo funciona", "La presión empuja el agua a través de una membrana semipermeable. Pasa el agua y la mayor parte de las sales disueltas se va por el drenaje."],
      ["Cuándo conviene", "Es útil cuando el agua tiene muchos sólidos disueltos, algo que los filtros de sedimentos y de carbón no resuelven."],
      ["Qué considerar", "Necesita presión suficiente, una salida al drenaje y cambios periódicos de prefiltros y membrana. Incluye ese mantenimiento en tu presupuesto."]] },
  { slug: "medir-cloro-libre", tema: "Medición", titulo: "Tiras o medidor digital: cómo medir el cloro",
    resumen: "Las dos opciones sirven; la diferencia está en la precisión y el uso que les darás.",
    cuerpo: [["Tiras reactivas", "Dan un valor aproximado comparando colores. Son económicas y suficientes para una revisión rápida en casa."],
      ["Medidor digital", "Muestra un número en pantalla, lo que ayuda a llevar un registro. Requiere calibración y limpieza según su manual."],
      ["Buenas prácticas", "Toma la muestra en un recipiente limpio, mide de inmediato y anota fecha, lugar y resultado."]] },
  { slug: "que-mide-tds", tema: "Medición", titulo: "Qué te dice un medidor de TDS y qué no",
    resumen: "Un número bajo no significa agua desinfectada. Aprende a interpretar la lectura.",
    cuerpo: [["Qué mide", "Estima los sólidos disueltos, como sales y minerales, a partir de la conductividad del agua. El resultado se expresa en partes por millón."],
      ["Qué no mide", "No detecta microorganismos, no mide cloro y no identifica qué sustancia está disuelta."],
      ["Para qué usarlo", "Es práctico para comparar el agua antes y después de un equipo de ósmosis inversa. Si la diferencia se reduce con el tiempo, revisa la membrana."]] },
  { slug: "luz-uv-agua", tema: "Purificación", titulo: "Luz ultravioleta: desinfección sin químicos",
    resumen: "Cómo trabaja un purificador UV y por qué necesita agua clara.",
    cuerpo: [["Cómo trabaja", "El agua circula por una cámara con una lámpara UV, cuya luz inactiva microorganismos durante el paso."],
      ["Por qué filtrar antes", "Las partículas hacen sombra y reducen la eficacia. Por eso el equipo va después de los filtros."],
      ["Sus límites", "No deja desinfectante residual ni funciona sin electricidad. Tampoco retira sales ni sustancias químicas."]] },
  { slug: "cuando-cambiar-cartucho", tema: "Mantenimiento", titulo: "Señales de que toca cambiar el cartucho",
    resumen: "Menos presión, olor a cloro o fecha vencida: no esperes a que falle.",
    cuerpo: [["Baja el flujo", "Si sale menos agua que antes, es probable que el cartucho de sedimentos esté saturado."],
      ["Vuelve el olor", "Cuando reaparece el olor a cloro, el carbón activado ya perdió capacidad."],
      ["Lleva un registro", "Anota la fecha de instalación en el portafiltro. Aunque no notes cambios, respeta el plazo del fabricante."]] },
  { slug: "cuidar-cisterna", tema: "Mantenimiento", titulo: "Cómo mantener tu cisterna en buen estado",
    resumen: "Una revisión breve cada mes evita sedimento, fugas y tapas mal cerradas.",
    cuerpo: [["Revisión mensual", "Comprueba que la tapa selle, que no haya grietas visibles y que el agua se vea clara."],
      ["Protege la bomba", "Un filtro de sedimentos a la salida reduce las partículas que llegan a la instalación."],
      ["Seguridad", "Una cisterna es un espacio confinado. Si hay que entrar para lavarla, contrata personal capacitado y equipado."]] },
  { slug: "guardar-insumos", tema: "Seguridad", titulo: "Cómo guardar tus insumos de tratamiento",
    resumen: "Un buen almacenamiento conserva los productos y evita accidentes.",
    cuerpo: [["Envase original", "Conserva cada producto en su envase con la etiqueta legible. Nunca lo pases a botellas de bebidas."],
      ["Lugar adecuado", "Elige un sitio seco, fresco, ventilado y con llave, fuera del alcance de niños y mascotas."],
      ["No mezcles", "Los desinfectantes con cloro no deben mezclarse con ácidos, amoniaco ni otros limpiadores, porque se liberan gases peligrosos."]] },
  { slug: "orden-de-tratamiento", tema: "Filtración", titulo: "El orden correcto para tratar el agua en casa",
    resumen: "Filtrar, desinfectar y medir: por qué la secuencia importa.",
    cuerpo: [["Primero, partículas", "Retira arena y sedimento. El agua clara facilita cualquier tratamiento posterior."],
      ["Después, desinfección", "Usa el método adecuado para tu instalación y sigue la etiqueta o el manual del equipo."],
      ["Al final, medición", "Comprueba el resultado y regístralo. Si usas carbón activado, recuerda que retira el cloro: colócalo cerca del punto de uso."]] }
];
