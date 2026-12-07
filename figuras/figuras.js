// =====================================================================
//  CATÁLOGO DE FIGURAS DE KUROFIL
// =====================================================================
//  Para añadir una figura:
//   1. Guarda su foto en la carpeta figuras/fotos/ (mejor .jpg, vertical
//      o cuadrada, y que pese menos de 500 KB).
//   2. Copia uno de los bloques { ... } de abajo y rellénalo.
//
//  Campos:
//   nombre     -> obligatorio. Cómo se llama la figura.
//   fotos      -> obligatorio. Lista de fotos dentro de figuras/fotos/,
//                 entre corchetes. La primera es la que sale en la tarjeta.
//                 Ejemplo: ["crash.jpg", "crash-espalda.jpg"]
//   categoria  -> para los filtros (por ejemplo: "Anime", "Animales",
//                 "Videojuegos", "Decoración", "Llaveros").
//   tamano     -> opcional. Por ejemplo "12 cm".
//   precio     -> opcional. Por ejemplo "15 €". Si lo dejas vacío pone
//                 "Pide precio".
//   texto      -> opcional. Una frase sobre la figura.
//   autor      -> opcional. Quién hizo el diseño (por ejemplo, el usuario
//                 de MakerWorld). Sale como "Diseño de ...".
//   enlace     -> opcional. Enlace al modelo original en MakerWorld.
//
//  El orden de aquí es el orden en que salen en la web.
// =====================================================================

window.FIGURAS = [
  {
    nombre: "Crash Bandicoot",
    fotos: ["crash.jpg", "crash-espalda.jpg"],
    categoria: "Videojuegos",
    texto: "Estilo low poly, impreso en varios colores.",
  },
  {
    nombre: "Donkey Kong",
    fotos: ["donkey-kong-frente.jpg", "donkey-kong.jpg", "donkey-kong-espalda.jpg"],
    categoria: "Videojuegos",
    texto: "Con su corbata roja y las letras DK.",
  },
  {
    nombre: "Diddy Kong",
    fotos: ["diddy-kong-frente.jpg", "diddy-kong.jpg"],
    categoria: "Videojuegos",
    texto: "Con su gorra, la camiseta con estrella y la cola enroscada.",
  },
  {
    nombre: "Hucha Ditto",
    fotos: ["hucha-ditto.jpg", "hucha-ditto-billete.jpg", "hucha-ditto-tapon.jpg"],
    categoria: "Videojuegos",
    texto: "Hucha: las monedas y los billetes entran por la boca y se sacan por el tapón de rosca de abajo.",
  },
  {
    nombre: "Goku Super Saiyan",
    fotos: ["goku-super-saiyan.jpg"],
    categoria: "Anime",
    texto: "Pelo amarillo, pantalón naranja y botas azules.",
  },
  {
    nombre: "Goku pelo blanco",
    fotos: ["goku-pelo-blanco.jpg", "goku-pelo-blanco-espalda.jpg"],
    categoria: "Anime",
    texto: "La misma figura de Goku con el pelo en blanco.",
  },
  {
    nombre: "La Pantera Rosa",
    fotos: ["pantera-rosa.jpg", "pantera-rosa-perfil.jpg"],
    categoria: "Dibujos animados",
  },
  {
    nombre: "Pato Lucas",
    fotos: ["pato-lucas.jpg", "pato-lucas-perfil.jpg"],
    categoria: "Dibujos animados",
  },
  {
    nombre: "Desdentao efecto ganchillo",
    fotos: ["desdentao-ganchillo.jpg"],
    categoria: "Dibujos animados",
    texto: "Con textura de punto, como si fuera de ganchillo, y ojos verdes.",
  },
  {
    nombre: "Figura estilo KAWS sentada",
    fotos: ["kaws-sentado.jpg", "kaws-sentado-lado.jpg"],
    categoria: "Decoración",
    texto: "Sentada con las piernas estiradas, en amarillo.",
  },
  {
    nombre: "Figura estilo KAWS sobre maleta",
    fotos: ["kaws-maleta.jpg", "kaws-maleta-perfil.jpg"],
    categoria: "Decoración",
    texto: "Sentada encima de una maleta con ruedas.",
  },
  {
    nombre: "Llavero Cubone",
    fotos: ["llavero-cubone-colores.jpg", "llavero-cubone.jpg"],
    categoria: "Llaveros",
    texto: "La calavera de Cubone en llavero, con su anilla. En amarillo, blanco o negro.",
  },
  {
    nombre: "Soporte de varitas Reliquias de la Muerte",
    fotos: ["soporte-varitas.jpg", "soporte-varitas-estanteria.jpg"],
    categoria: "Decoración",
    texto: "Expositor para varitas de Harry Potter. Las varitas no se incluyen.",
  },
  {
    nombre: "Oso calado",
    fotos: ["oso-calado.jpg"],
    categoria: "Decoración",
    texto: "Oso con el cuerpo calado, en amarillo.",
  },
  {
    nombre: "Conejo low poly",
    fotos: ["conejo-low-poly.jpg"],
    categoria: "Decoración",
    texto: "Pequeño conejo geométrico.",
  },
];
