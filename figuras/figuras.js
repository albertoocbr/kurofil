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
//   foto       -> obligatorio. Nombre del archivo dentro de figuras/fotos/.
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
  // Ejemplo (bórrale las dos barras // del principio a cada línea para usarlo):
  // {
  //   nombre: "Dragón articulado",
  //   foto: "dragon.jpg",
  //   categoria: "Animales",
  //   tamano: "30 cm",
  //   precio: "12 €",
  //   texto: "Se mueve entero, cada pieza articulada.",
  //   autor: "nombre_del_autor",
  //   enlace: "https://makerworld.com/...",
  // },
];
