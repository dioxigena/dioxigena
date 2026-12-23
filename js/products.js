/* ============================================================
   CATÁLOGO: aquí cambias tus productos

   CÓMO SE USA
   - Cambia solo lo que está entre comillas " " y el número del precio.
   - No borres las comillas ni las comas del final.
   - Dentro de un texto no uses comillas dobles; usa « ».

   QUÉ ES CADA DATO
   nombre           Nombre del producto.
   categoria        Los filtros del catálogo se crean solos con estos nombres.
                    Escríbela igual en todos los productos de la misma categoría.
   precio           Solo el número, sin $ ni comas. Escribe null para "Precio a cotizar".
   imagen           Foto guardada en la carpeta img. Ejemplo: "img/producto-1.jpg"
                    Si la dejas vacía "", se usa el dibujo de "icono".
   resumen          Frase corta de la tarjeta del catálogo.
   descripcion      Texto de la ficha.
   caracteristicas  Lista. Puedes agregar o quitar líneas.
   uso              Pasos del modo de uso, en orden.
   avisos           Precauciones.
   preguntas        ["Pregunta", "Respuesta"]
   quimico          Escribe true si es un producto químico. No se podrá pedir hasta que
                    llenes "registro" y "fichaSeguridad".
   registro         Número de registro vigente, como aparece en la etiqueta.
   fichaSeguridad   PDF del fabricante, guardado en docs. Ejemplo: "docs/ficha-producto-1.pdf"
   id               Identificador único. No lo repitas.
   ============================================================ */
window.PRODUCTS = [

  /* ---------- PRODUCTO 1 ---------- */
  {
    id: "cds-litro",
    nombre: "Dióxido de Cloro 1 Litro. (Botella de Vidrio)",
    categoria: "CDS",
    precio: 589,
    imagen: "img/cdslitro.png",
    icono: "",
    resumen: "Solución acuosa de dióxido de cloro saturado al 3000 PPM en botella de vidrio de 1 litro.",
    descripcion: "Disolución acuosa de Dióxido de cloro al 0,3% (contenido mínimo a la salida de fábrica), sin excipientes, sin conservantes, sin químicos estabilizantes. Agua destilada csp 100%. De un solo componente (Dióxido de cloro). No es necesaria la activación. Envase de vidrio de color negro óptimo para proteger el producto de la luz ultravioleta.",
    caracteristicas: [
      "Disolución acuosa de Dióxido de cloro al 0,3%",
      "Sin excipientes, sin conservantes ni químicos estabilizantes",
      "De un solo componente: no requiere activación",
      "Envase de vidrio negro de 1000 ml (protege de la luz ultravioleta)"
    ],
    uso: [
      "Diluir en agua a la dosis de 1 ml de producto por cada litro de agua.",
      "Dejar actuar al menos durante 30 minutos.",
      "No consumir el agua tratada hasta que el nivel de cloro activo baje de 1,5 ppm (rango óptimo 0,5 - 1,5 ppm).",
      "Si el nivel de cloro resulta inapreciable, repetir la operación."
    ],
    avisos: [
      "Una vez abierto, mantener refrigerado a temperatura inferior a 10ºC.",
      "Preservar de la luz ultravioleta y fuentes de calor; guardar en lugar fresco, seco y en posición vertical.",
      "No dejar el producto abierto sin el tapón para evitar que el gas se pierda.",
      "En caso de emanación, ventilar muy bien la zona: el Dióxido de cloro es tóxico por inhalación.",
      "Provoca grave irritación ocular (H319).",
      "Fecha de caducidad aproximada: 4 a 6 meses desde la fabricación según conservación."
    ],
    preguntas: [
      ["¿Es lo mismo el CDS que la lejía (Cloro)?", "No. La lejía es hipoclorito sódico (NaClO) y deja residuos potencialmente peligrosos. El CDS (dióxido de cloro, ClO₂) no deja residuos y, en dosis correctas de purificación, se descompone en pequeñas cantidades de sal sin impacto en el sabor ni en la salud. Compararlos es como comparar el Agua Oxigenada del Agua Mineral, uno es tóxico, otro no"],
      ["¿Sabes cómo potabilizan agua en el Lago de Constanza?", "En el Lago de Constanza (Alemania) se utiliza ClO₂ para desinfectar el agua de unos 5 millones de personas, con 17 puntos de captación y unos 165-170 millones de metros cúbicos anuales."],
      ["¿Cómo se usa el CDS para potabilizar agua?", "Añade 1 ml de CDS por cada litro de agua y deja actuar un mínimo de 30 minutos. Antes de consumirla, comprueba que el cloro activo residual esté entre 0,5 y 1,5 ppm. Si el agua está muy turbia o contaminada, aumenta el tiempo de actuación."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 2 ---------- */
  {
    id: "cds2litros",
    nombre: "x2 Dióxido de Cloro 1 Litro (Botellas de Vidrio)",
    categoria: "CDS",
    precio: 999,
    imagen: "img/cdsdoslitros.png",
    icono: "",
    resumen: "Pack de 2 botellas de vidrio de 1 litro de Dióxido de Cloro al 0,3%",
    descripcion: "Disolución acuosa de Dióxido de cloro al 0,3% (contenido mínimo a la salida de fábrica), sin excipientes, sin conservantes, sin químicos estabilizantes. Agua destilada csp 100%. De un solo componente (Dióxido de cloro). No es necesaria la activación. Incluye 2 envases de 1000 ml cada uno, en color negro para proteger el producto de la luz ultravioleta.",
    caracteristicas: [
      "Pack de 2 envases de 1000 ml cada uno",
      "Disolución acuosa de Dióxido de cloro al 0,3%",
      "Sin excipientes, sin conservantes ni químicos estabilizantes",
      "De un solo componente: no requiere activación",
      "Envase negro óptimo para proteger de la luz ultravioleta"
    ],
    uso: [
      "Diluir en agua a la dosis de 1 ml de producto por cada litro de agua.",
      "Dejar actuar al menos durante 30 minutos.",
      "No consumir el agua tratada hasta que el nivel de cloro activo baje de 1,5 ppm (rango óptimo 0,5 - 1,5 ppm).",
      "Si el nivel de cloro resulta inapreciable, repetir la operación."
    ],
    avisos: [
      "Una vez abierto, mantener refrigerado a temperatura inferior a 10ºC.",
      "Preservar de la luz ultravioleta y fuentes de calor; guardar en lugar fresco, seco y en posición vertical.",
      "Al recibir el producto cuando la temperatura ambiente supere 10ºC: no abrir ni desprecintar, refrigerar hasta que baje de 10ºC.",
      "No dejar el producto abierto sin el tapón para evitar que el gas se pierda.",
      "En caso de emanación, ventilar muy bien la zona: el Dióxido de cloro es tóxico por inhalación.",
      "Provoca irritación ocular grave (H319).",
      "Fecha de caducidad aproximada: 4 a 6 meses desde la fabricación según conservación."
    ],
    preguntas: [
      ["¿Qué incluye este producto?", "Incluye 2 botellas de cristal de 1 litro cada una (2000 ml en total) de Dióxido de Cloro al 0,3%."],
      ["¿Necesita activación?", "No. Es de un solo componente (Dióxido de cloro) y no es necesaria la activación."],
      ["¿Cómo se conserva?", "Una vez abierto debe mantenerse refrigerado por debajo de 10ºC, protegido de la luz ultravioleta y fuentes de calor."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 3 ---------- */
  {
    id: "cds-pack-mms",
    nombre: "Pack CDS 1 Litro + MMS en goteros de 35ml",
    categoria: "CDS",
    precio: 720,
    imagen: "",
    icono: "carbon",
    resumen: "Paquete",
    descripcion: "Escribe aquí la descripción completa del producto.",
    caracteristicas: [
      "Característica 1",
      "Característica 2"
    ],
    uso: [
      "Paso 1",
      "Paso 2",
      "Paso 3"
    ],
    avisos: [
      "Precaución 1"
    ],
    preguntas: [
      ["¿Pregunta 1?", "Respuesta 1."],
      ["¿Pregunta 2?", "Respuesta 2."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 4 ---------- */
  {
    id: "mms35ml",
    nombre: "Kit Clorito de Sodio + Activador 35 ml",
    categoria: "MMS",
    precio: 220,
    imagen: "img/cdsdoslitros.jfif",
    icono: "",
    resumen: "Kit de 35 ml de Clorito de Sodio al 25% + Activador HCl 4% para potabilizar agua.",
    descripcion: "Precursor para la obtención in situ de un biocida, de uso exclusivo para la potabilización y desinfección de aguas para consumo humano o animal. Precursor incluido en el art. 95 del Reglamento EU 528/2012 de biocidas. Disolución acuosa de Clorito de sodio NaClO2 al 25%, sustancia precursora de un biocida que se obtiene in situ por acidificación con el Activador HCl 4%. El conjunto consta de dos envases: uno de Clorito Sódico (25%) y un Activador HCl (4%). Envases de 35 ml opacos, manejables para llevar en bolso, mochila o equipaje de mano.",
    caracteristicas: [
      "Kit de 35 ml: Clorito de Sodio al 25% + Activador HCl 4%",
      "Disolución concentrada de muy alta calidad y pureza",
      "El clorito de sodio nunca debe usarse solo: siempre activarse con HCl 4%",
      "La mezcla a partes iguales genera in situ el biocida desinfectante",
      "Envase opaco de 35 ml para preservar calidad y conservación"
    ],
    uso: [
      "Potabilización: mezclar 1 gota de Activador HCl por cada gota de Clorito Sódico (1:1) en recipiente seco y no metálico.",
      "Dosificar 2 gotas de clorito y 2 gotas de activador por cada litro de agua a tratar.",
      "Esperar unos segundos hasta obtener color ámbar dorado y diluir en el agua (>150 ml) lo antes posible.",
      "Dejar actuar al menos 30 minutos y no consumir hasta que el cloro activo baje de 1,5 ppm (rango 0,5-1,5 ppm).",
      "Superficies: mezclar 25 ml de Clorito 25% + 25 ml de Activador HCl 4%, esperar 45-60 seg, diluir en 5-10 L de agua, aplicar y dejar actuar al menos 5 min; aclarar con abundante agua."
    ],
    avisos: [
      "No exponer a la luz solar para evitar su degradación.",
      "Guardar en lugar fresco, seco y en posición vertical.",
      "No es necesario refrigerar a temperaturas razonables cuando la ambiental está por debajo de 22-24ºC.",
      "El clorito de sodio nunca debe utilizarse solo; siempre activarse con un ácido seguro como HCl 4%.",
      "H302 Nocivo en caso de ingestión; H410 Muy tóxico para organismos acuáticos; H318 Provoca lesiones oculares graves; H290 Puede ser corrosivo para metales; H373 Puede dañar órganos tras exposición prolongada; EUH032 En contacto con ácidos libera gases muy tóxicos.",
      "Utilice los biocidas de forma segura. Lea siempre la etiqueta y la información antes de usarlo."
    ],
    preguntas: [
      ["¿Cómo se usa el Kit Potabilizador?", "Mezcla partes iguales de clorito de sodio y activador en un recipiente pequeño; espera 30 segundos hasta que se vuelva amarillento; añade 1 ml de esa mezcla por cada litro de agua; deja actuar al menos 30 minutos y comprueba que el cloro residual esté entre 0,5 y 1,5 ppm. El agua no debe tener olor ni sabor residual a cloro."],
      ["¿Dónde comprar el kit potabilizador de agua?", "Puedes comprarlo directamente en nuestra tienda online dioxigena.mx, donde encontrarás diferentes formatos y combinaciones, con garantías de calidad y aprobación por COFEPRIS para uso en aguas de consumo humano."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 5 ---------- */
  {
    id: "mms500ml",
    nombre: "Kit Clorito de Sodio + Activador 500 ml",
    categoria: "MMS",
    precio: 989,
    imagen: "img/mmsmediolitro.jpeg",
    icono: "",
    resumen: "Kit de 500 ml de Clorito de Sodio al 25% + Activador HCl 4% para potabilizar agua.",
    descripcion: "Precursor para la obtención in situ de un biocida (Dióxido de cloro), de uso exclusivo para la potabilización y desinfección de aguas para consumo humano o animal. Precursor incluido en el art. 95 del Reglamento EU 528/2012 de biocidas. Disolución acuosa de Clorito de sodio NaClO2 al 25%, sustancia precursora de un biocida que se obtiene in situ por acidificación con el Activador HCl 4%. El conjunto consta de dos envases: uno de Clorito Sódico (25%) y un Activador HCl (4%).",
    caracteristicas: [
      "Kit de 500 ml: Clorito de Sodio al 25% + Activador HCl 4%",
      "Disolución concentrada de muy alta calidad y pureza",
      "El clorito de sodio nunca debe usarse solo: siempre activarse con HCl 4%",
      "La mezcla a partes iguales genera in situ el biocida desinfectante",
      "Envase opaco para preservar calidad y óptima conservación"
    ],
    uso: [
      "Potabilización: mezclar 1 gota de Activador HCl por cada gota de Clorito Sódico (1:1) en recipiente seco y no metálico.",
      "Dosificar 2 gotas de clorito y 2 gotas de activador por cada litro de agua a tratar.",
      "Esperar unos segundos hasta obtener color ámbar dorado y diluir en el agua (>150 ml) lo antes posible.",
      "Dejar actuar al menos 30 minutos y no consumir hasta que el cloro activo baje de 1,5 ppm (rango 0,5-1,5 ppm).",
      "Superficies: mezclar 25 ml de Clorito 25% + 25 ml de Activador HCl 4%, esperar 45-60 seg, diluir en 5-10 L de agua, aplicar y dejar actuar al menos 5 min; aclarar con abundante agua."
    ],
    avisos: [
      "No exponer a la luz solar para evitar su degradación.",
      "Guardar en lugar fresco, seco y en posición vertical.",
      "No es necesario refrigerar a temperaturas razonables cuando la ambiental está por debajo de 22-24ºC.",
      "El clorito de sodio nunca debe utilizarse solo; siempre activarse con un ácido seguro como HCl 4%.",
      "H302 Nocivo en caso de ingestión; H410 Muy tóxico para organismos acuáticos; H318 Provoca lesiones oculares graves; H290 Puede ser corrosivo para metales; H373 Puede dañar órganos tras exposición prolongada; EUH032 En contacto con ácidos libera gases muy tóxicos.",
      "Utilice los biocidas de forma segura. Lea siempre la etiqueta y la información antes de usarlo."
    ],
    preguntas: [
      ["¿Cómo se usa el Kit Potabilizador?", "Mezcla partes iguales de clorito de sodio y activador en un recipiente pequeño; espera 30 segundos hasta que se vuelva amarillento; añade 1 ml de esa mezcla por cada litro de agua; deja actuar al menos 30 minutos y comprueba que el cloro residual esté entre 0,5 y 1,5 ppm. El agua no debe tener olor ni sabor residual a cloro."],
      ["¿Dónde comprar el kit potabilizador de agua?", "Puedes comprarlo directamente en nuestra tienda online dioxigena.mx, donde encontrarás diferentes formatos y combinaciones, con garantías de calidad y aprobación por COFEPRIS para uso en aguas de consumo humano."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 6 ---------- */
  {
    id: "dmso250ml",
    nombre: "DMSO - Dimetilsulfóxido 70% (250 ml)",
    categoria: "DMSO",
    precio: 775,
    imagen: "img/dmso.jpeg",
    icono: "",
    resumen: "Dimetilsulfóxido (DMSO) al 70% en envase de vidrio ámbar de 250 ml.",
    descripcion: "Dimetilsulfóxido (DMSO) al 70% de alta pureza, presentado en un envase de vidrio ámbar de 250 ml diseñado para proteger el producto de la luz ultravioleta y preservar sus propiedades. Producto de la línea Dioxigena para uso responsable y bajo indicaciones de un especialista.",
    caracteristicas: [
      "Dimetilsulfóxido (DMSO) al 70%",
      "Presentación de 250 ml",
      "Envase de vidrio ámbar que protege de la luz ultravioleta",
      "Alta pureza y calidad Dioxigena"
    ],
    uso: [
      "Leer atentamente la etiqueta y la información del producto antes de usar.",
      "Utilizar únicamente bajo indicación y supervisión de un profesional de la salud.",
      "Mantener el envase cerrado y en lugar fresco y seco, protegido de la luz."
    ],
    avisos: [
      "Uso externo / bajo indicación profesional; no ingerir sin supervisión.",
      "Mantener fuera del alcance de los niños.",
      "Evitar el contacto con los ojos y la piel no diluido; usar guantes si es necesario.",
      "Conservar en envase original cerrado, protegido de la luz ultravioleta y fuentes de calor."
    ],
    preguntas: [
      ["¿Qué es el DMSO?", "El Dimetilsulfóxido (DMSO) es un compuesto orgánico de uso frecuente como disolvente y en aplicaciones tópicas o de laboratorio; en esta presentación viene al 70% en frasco de 250 ml."],
      ["¿Cómo se conserva?", "Debe mantenerse en su envase original bien cerrado, en lugar fresco y seco, protegido de la luz ultravioleta y lejos del alcance de los niños."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 7 ---------- */
  {
    id: "dmsoneogen",
    nombre: "DMSO - Dimetilsulfóxido 99% (454 ml) Neogen Importado",
    categoria: "DMSO",
    precio: 1350,
    imagen: "img/dmsoheogen.png",
    icono: "membrana",
    resumen: "Dimetilsulfóxido (DMSO) 99% puro de grado importado Neogen, envase de 454 ml.",
    descripcion: "Dimetilsulfóxido (DMSO) líquido al 99% de pureza de la marca Neogen® (importado). Presentación de 454 ml (16 fl oz). Producto químico de alta pureza para uso de laboratorio y aplicaciones técnicas; consultar la etiqueta trasera para información adicional.",
    caracteristicas: [
      "DMSO (Dimetilsulfóxido) líquido al 99% de pureza",
      "Marca Neogen® importado",
      "Presentación de 454 ml (16 fl oz)",
      "Grado de alta pureza para uso técnico / laboratorio"
    ],
    uso: [
      "Leer la etiqueta y la información adicional del envase antes de usar.",
      "Manipular con guantes y en lugar ventilado, evitando el contacto con ojos y piel.",
      "Mantener el envase bien cerrado en lugar fresco y seco, lejos de fuentes de calor."
    ],
    avisos: [
      "CAUTION: EYE IRRITANT – Irritante ocular; evitar el contacto con los ojos.",
      "See Back Label for Additional Information – Consultar la etiqueta trasera para información adicional.",
      "Mantener fuera del alcance de los niños.",
      "No ingerir; uso técnico/laboratorio bajo supervisión de personal capacitado.",
      "Conservar en envase original cerrado y protegido de la luz."
    ],
    preguntas: [
      ["¿Qué pureza y marca tiene este DMSO?", "Es DMSO líquido al 99% de pureza de la marca Neogen®, de importación, en presentación de 454 ml (16 fl oz)."],
      ["¿Para qué tipo de uso es?", "Es un producto químico de alta pureza para uso técnico o de laboratorio. Debe manipularse siguiendo las indicaciones de la etiqueta y bajo supervisión de personal capacitado."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

 /* ---------- PRODUCTO 8 ---------- */
  {
    id: "mms1litro",
    nombre: "Kit Clorito de Sodio + Activador 1000 ml",
    categoria: "MMS",
    precio: 1650,
    imagen: "img/mmslitro.png",
    icono: "medidor",
    resumen: "Kit de 1000 ml de Clorito de Sodio al 25% + Activador HCl 4% para potabilizar agua.",
    descripcion: "Precursor para la obtención in situ de un biocida (Dióxido de cloro), de uso exclusivo para la potabilización y desinfección de aguas para consumo humano o animal. Precursor incluido en el art. 95 del Reglamento EU 528/2012 de biocidas. Disolución acuosa de Clorito de sodio NaClO2 al 25%, sustancia precursora de un biocida que se obtiene in situ por acidificación con el Activador HCl 4%. El conjunto consta de dos envases: uno de Clorito Sódico (25%) y un Activador HCl (4%).",
    caracteristicas: [
      "Kit de 1000 ml: Clorito de Sodio al 25% + Activador HCl 4%",
      "Disolución concentrada de muy alta calidad y pureza",
      "El clorito de sodio nunca debe usarse solo: siempre activarse con HCl 4%",
      "La mezcla a partes iguales genera in situ el biocida desinfectante",
      "Envase opaco para preservar calidad y óptima conservación"
    ],
    uso: [
      "Potabilización: mezclar 1 gota de Activador HCl por cada gota de Clorito Sódico (1:1) en recipiente seco y no metálico.",
      "Dosificar 2 gotas de clorito y 2 gotas de activador por cada litro de agua a tratar.",
      "Esperar unos segundos hasta obtener color ámbar dorado y diluir en el agua (>150 ml) lo antes posible.",
      "Dejar actuar al menos 30 minutos y no consumir hasta que el cloro activo baje de 1,5 ppm (rango 0,5-1,5 ppm).",
      "Superficies: mezclar 25 ml de Clorito 25% + 25 ml de Activador HCl 4%, esperar 45-60 seg, diluir en 5-10 L de agua, aplicar y dejar actuar al menos 5 min; aclarar con abundante agua."
    ],
    avisos: [
      "No exponer a la luz solar para evitar su degradación.",
      "Guardar en lugar fresco, seco y en posición vertical.",
      "No es necesario refrigerar a temperaturas razonables cuando la ambiental está por debajo de 22-24ºC.",
      "El clorito de sodio nunca debe utilizarse solo; siempre activarse con un ácido seguro como HCl 4%.",
      "H302 Nocivo en caso de ingestión; H410 Muy tóxico para organismos acuáticos; H318 Provoca lesiones oculares graves; H290 Puede ser corrosivo para metales; H373 Puede dañar órganos tras exposición prolongada; EUH032 En contacto con ácidos libera gases muy tóxicos.",
      "Utilice los biocidas de forma segura. Lea siempre la etiqueta y la información antes de usarlo."
    ],
    preguntas: [
      ["¿Cómo se usa el Kit Potabilizador?", "Mezcla partes iguales de clorito de sodio y activador en un recipiente pequeño; espera 30 segundos hasta que se vuelva amarillento; añade 1 ml de esa mezcla por cada litro de agua; deja actuar al menos 30 minutos y comprueba que el cloro residual esté entre 0,5 y 1,5 ppm. El agua no debe tener olor ni sabor residual a cloro."],
      ["¿Dónde comprar el kit potabilizador de agua?", "Puedes comprarlo directamente en nuestra tienda online dioxigena.mx, donde encontrarás diferentes formatos y combinaciones, con garantías de calidad y aprobación por COFEPRIS para uso en aguas de consumo humano."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },
/* ---------- PRODUCTO 9 ---------- */
  {
    id: "salud-prohibida",
    nombre: "Libro: Salud Prohibida (Andreas Ludwig Kalcker)",
    categoria: "Libros",
    precio: 850,
    imagen: "img/librosaludprohibida.jpg",
    icono: "tds",
    resumen: "Libro de más de 400 páginas con testimonios reales, protocolos e información científica sobre el dióxido de cloro.",
    descripcion: "Un libro de más de 400 páginas exponiendo, con testimonios reales, las experiencias vividas por los usuarios en el tratamiento de todo tipo de enfermedades. Un listado que abarca patologías ordenadas desde la A a la Z y los protocolos que se han seguido para mejorar el estado de salud de los que participan. Además incluye una gran cantidad de información científica sobre los datos arrojados por la investigación en el uso del dióxido de cloro y otras sustancias no tan conocidas u olvidadas. Autor: Andreas Ludwig Kalcker.",
    caracteristicas: [
      "Libro de más de 400 páginas",
      "Testimonios reales y experiencias de usuarios",
      "Listado de patologías de la A a la Z con protocolos seguidos",
      "Información científica sobre el uso del dióxido de cloro y otras sustancias"
    ],
    uso: [
      "Consultar el listado de patologías de la A a la Z.",
      "Revisar los protocolos descritos y la información científica incluida.",
      "Leer los testimonios reales para conocer las experiencias reportadas."
    ],
    avisos: [
      "La información contenida en el libro es de carácter informativo y no sustituye la opinión de un profesional de la salud.",
      "No se recomienda la automedicación; consulte a un especialista antes de iniciar cualquier tratamiento.",
      "El envío no es gratis; el costo de envío se calcula aparte."
    ],
    preguntas: [
      ["¿De cuántas páginas es el libro y qué incluye?", "Tiene más de 400 páginas e incluye testimonios reales, un listado de patologías ordenadas de la A a la Z con los protocolos seguidos, y abundante información científica sobre el dióxido de cloro y otras sustancias."],
      ["¿Hacen envíos y cuál es el costo?", "Sí, el costo del libro es de $850 MXN. El envío no es gratis; el costo de envío se calcula aparte según el destino."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 10 ---------- */
  {
    id: "libro-lo-esencial",
    nombre: "Libro: Lo Esencial - Guía de Protocolos (Andreas Kalcker)",
    categoria: "Libros",
    precio: 300,
    imagen: "img/loesencial.jpeg",
    icono: "tiras",
    resumen: "Mini guía de protocolos de Andreas Kalcker, extracto de su libro Salud Prohibida. 100% original de Editorial Voedía.",
    descripcion: "Libro de Andreas Kalcker. Esta mini guía es un extracto de su libro \"Salud Prohibida\" con más de 400 páginas de información y va dirigida a las personas que estén interesadas sólo en \"lo esencial y los protocolos\". Espero que le sea útil y que logre mejorar el estado de salud suyo o de las personas que más quiere. Edición 100% original de la editorial Voedía.",
    caracteristicas: [
      "Autor: Andreas Kalcker",
      "100% original de la editorial Voedía",
      "Extracto de \"Salud Prohibida\" (más de 400 páginas de información)",
      "Enfocado en lo esencial y los protocolos",
      "El costo de envío no está incluido"
    ],
    uso: [
      "Consultar los protocolos esenciales recopilados en la guía.",
      "Revisar la información básica como complemento al libro completo.",
      "Leer y aplicar la información bajo criterio y responsabilidad del lector."
    ],
    avisos: [
      "La información contenida en el libro es de carácter informativo y no sustituye la opinión de un profesional de la salud.",
      "No se recomienda la automedicación; consulte a un especialista antes de iniciar cualquier tratamiento.",
      "El envío no es gratis; el costo de envío se calcula aparte."
    ],
    preguntas: [
      ["¿El libro es original?", "Sí, es 100% original de la editorial Voedía."],
      ["¿Qué contiene esta guía?", "Es un extracto del libro \"Salud Prohibida\" de Andreas Kalcker, dirigido a quienes buscan lo esencial y los protocolos de forma resumida y práctica."],
      ["¿Cuál es el costo y cómo es el envío?", "El costo es de $300 MXN. El envío no es gratis; el costo de envío se calcula aparte según el destino."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

  /* ---------- PRODUCTO 11 ---------- */
  {
    id: "libro-guia-dmso",
    nombre: "Libro: La Guía del DMSO (Dr. Hartmut P. A. Fischer)",
    categoria: "Libros",
    precio: 899,
    imagen: "",
    icono: "filtro",
    resumen: "Obra fundamental sobre el DMSO: propiedades, capacidades curativas y aplicaciones terapéuticas.",
    descripcion: "Descubre las propiedades del DMSO, una sustancia natural con capacidades curativas. Descubre todas las aplicaciones terapéuticas que ofrece este principio activo con la nueva obra fundamental sobre el DMSO: \"El conocimiento oculto de la naturaleza para la sanación\". Autor: Dr. en Ciencias Naturales Hartmut P. A. Fischer.",
    caracteristicas: [
      "Autor: Dr. en Ciencias Naturales Hartmut P. A. Fischer",
      "Obra fundamental sobre el DMSO",
      "Aborda propiedades, capacidades curativas y aplicaciones terapéuticas",
      "Subtítulo: El conocimiento oculto de la naturaleza para la sanación",
      "Envío gratis a todo México"
    ],
    uso: [
      "Consultar las propiedades y capacidades curativas del DMSO.",
      "Revisar las aplicaciones terapéuticas descritas en la obra.",
      "Leer y aplicar la información bajo criterio y responsabilidad del lector."
    ],
    avisos: [
      "La información contenida en el libro es de carácter informativo y no sustituye la opinión de un profesional de la salud.",
      "No se recomienda la automedicación; consulte a un especialista antes de iniciar cualquier tratamiento."
    ],
    preguntas: [
      ["¿De qué trata este libro?", "Es una obra fundamental sobre el DMSO que explora sus propiedades, capacidades curativas y todas las aplicaciones terapéuticas de esta sustancia natural."],
      ["¿Quién es el autor?", "El autor es el Dr. en Ciencias Naturales Hartmut P. A. Fischer."],
      ["¿Cuál es el costo y cómo es el envío?", "El costo es de $899 MXN y cuenta con envío gratis a todo México."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },
  /* ---------- PRODUCTO 12 ---------- */
  {
    id: "libro-salud-conseguida",
    nombre: "Libro: Salud Conseguida (Andreas Ludwig Kalcker)",
    categoria: "Libros",
    precio: 910,
    imagen: "",
    icono: "medidor",
    resumen: "Versión ampliada y actualizada de Salud Prohibida: el descubrimiento más importante de la medicina en los últimos 100 años.",
    descripcion: "Después de más de 18 años de rigurosa investigación, el biofísico alemán Dr. h.c. Andreas L. Kalcker presenta Salud Conseguida: el descubrimiento más importante de la medicina en los últimos 100 años. Esta obra es una versión ampliada y actualizada de su exitoso bestseller Salud Prohibida: Incurable era ayer. Incluye instrucciones detalladas para preparar CDS (Solución de Dióxido de Cloro) desde casa, con precauciones y consejos prácticos. Edición 2025 de la editorial Voedia, 634 páginas.",
    caracteristicas: [
      "Autor: Dr. h.c. Andreas Ludwig Kalcker",
      "Versión ampliada y actualizada de Salud Prohibida",
      "634 páginas, edición 2025",
      "Editorial: Voedia",
      "Incluye instrucciones para preparar CDS desde casa"
    ],
    uso: [
      "Consultar la información científica sobre el dióxido de cloro y CDS.",
      "Revisar las instrucciones detalladas para preparar CDS desde casa.",
      "Leer y aplicar la información bajo criterio y responsabilidad del lector."
    ],
    avisos: [
      "La información contenida en el libro es de carácter informativo y no sustituye la opinión de un profesional de la salud.",
      "No se recomienda la automedicación; consulte a un especialista antes de iniciar cualquier tratamiento.",
      "El envío no es gratis; el costo de envío se calcula aparte."
    ],
    preguntas: [
      ["¿El libro es original?", "Sí, es 100% original de la editorial Voedia."],
      ["¿Qué diferencia tiene con Salud Prohibida?", "Es una versión ampliada y actualizada de Salud Prohibida, con más de 18 años de investigación y contenido adicional, incluyendo instrucciones para preparar CDS."],
      ["¿Cuántas páginas tiene?", "La edición tiene 634 páginas."],
      ["¿Cuál es el costo y cómo es el envío?", "El costo es de $810 MXN. El envío no es gratis; el costo de envío se calcula aparte según el destino."]
    ],
    quimico: false,
    registro: "",
    fichaSeguridad: ""
  },

];
