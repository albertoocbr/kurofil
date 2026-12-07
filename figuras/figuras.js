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
//                 Ejemplo: ["pato-lucas.jpg", "pato-lucas-perfil.jpg"]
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
    nombre: "Diddy Kong",
    fotos: ["diddy-kong-frente.jpg", "diddy-kong.jpg"],
    categoria: "Videojuegos",
    texto: "Con su gorra, la camiseta con estrella y la cola enroscada.",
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
];
