const PRODUCTS = [
  {
    id: 1,
    name: "Cinturilla clasica de velcro negra",
    category: "faja",
    price: 35,
    image: "img/1.jpeg",
    gallery: ["img/1.jpeg", "img/2.jpeg", "img/3.jpeg", "img/4.jpeg"],
    description: "Cinturilla clásica de velcro en color negro con bandas de ajuste cruzado para moldear la cintura y definir la silueta con firmeza y comodidad en el uso diario.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Costillero Modaking Negro",
    category: "faja",
    price: 50,
    image: "img/5.jpeg",
    gallery: ["img/5.jpeg", "img/6.jpeg", "img/7.jpeg", "img/8.jpeg", "img/9.jpeg"],
    description: "Costillero en color negro con cierre invisible, 3 niveles de ajuste y 15 varillas de metal flexible para estilizar y moldear la cintura con soporte firme.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 3,
    name: "Cinturilla clasica de velcro color beige",
    category: "faja",
    price: 0,
    image: "img/10.jpeg",
    gallery: ["img/10.jpeg", "img/11.jpeg", "img/12.jpeg"],
    description: "Cinturilla clásica de velcro en color beige con bandas de ajuste cruzado para moldear y definir la cintura con soporte firme y discreto bajo la ropa.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Costillero Modaking Beige",
    category: "faja",
    price: 0,
    image: "img/13.jpeg",
    gallery: ["img/13.jpeg", "img/14.jpeg", "img/15.jpeg", "img/16.jpeg", "img/17.jpeg"],
    description: "Costillero en color beige con cierre invisible, 3 niveles de ajuste y 15 varillas de metal flexible para moldear y estilizar la cintura con soporte firme.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Cinturilla premium negra",
    category: "faja",
    price: 0,
    image: "img/18.jpeg",
    gallery: ["img/18.jpeg", "img/19.jpeg", "img/20.jpeg", "img/21.jpeg", "img/22.jpeg"],
    description: "Cinturilla premium en color negro con broche frontal de ajuste, diseño estilizado y compresión firme para moldear la cintura con comodidad.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Corset moldeador alto",
    category: "faja",
    price: 30,
    image: "img/23.jpeg",
    gallery: ["img/23.jpeg", "img/24.jpeg", "img/25.jpeg", "img/26.jpeg"],
    description: "Corset moldeador alto con paneles estructurados y broche frontal para definir la cintura y estilizar el torso con ajuste adaptable.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 7,
    name: "Body corset",
    category: "body",
    price: 25,
    image: "img/27.jpeg",
    gallery: ["img/27.jpeg", "img/28.jpeg", "img/29.jpeg", "img/30.jpeg", "img/31.jpeg"],
    description: "Body corset en color negro con copas moldeadoras, tirantes ajustables, ajuste tipo cordón en la espalda y 4 varillas de acero para estilizar y moldear la cintura.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "Cinturilla premium beige",
    category: "faja",
    price: 40,
    image: "img/32.jpeg",
    gallery: ["img/32.jpeg", "img/33.jpeg", "img/34.jpeg", "img/35.jpeg", "img/36.jpeg"],
    description: "Cinturilla premium en color beige con broche frontal de ajuste, diseño estilizado y compresión firme para moldear y definir la cintura con comodidad.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 9,
    name: "Body Elegance",
    category: "body",
    price: 0,
    image: "img/37.jpeg",
    gallery: ["img/37.jpeg", "img/38.jpeg", "img/39.jpeg", "img/40.jpeg"],
    description: "Body Elegance en color negro con mangas fluidas tipo capa translúcida y torso fruncido de ajuste cómodo, ideal para un estilo sofisticado y versátil.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 10,
    name: "Bra corrector de postura beige",
    category: "bra",
    price: 15,
    image: "img/42.jpeg",
    gallery: ["img/42.jpeg", "img/43.jpeg", "img/44.jpeg", "img/45.jpeg"],
    description: "Bra corrector de postura en color beige con diseño envolvente y soporte firme para realzar el busto, moldear de forma natural y dar apoyo postural durante todo el día.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 11,
    name: "Bra corrector de postura color negro",
    category: "bra",
    price: 15,
    image: "img/46.jpeg",
    gallery: ["img/46.jpeg", "img/47.jpeg", "img/48.jpeg", "img/49.jpeg"],
    description: "Bra corrector de postura en color negro con ajuste firme y diseño anatómico que ayuda a alinear la espalda, dar soporte diario y estilizar la figura con comodidad.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 12,
    name: "Short moldeador negro",
    category: "short",
    price: 20,
    image: "img/50.jpeg",
    gallery: ["img/50.jpeg", "img/51.jpeg", "img/52.jpeg", "img/53.jpeg", "img/54.jpeg"],
    description: "Short moldeador de tiro alto en color negro con tela de malla transpirable y bordes cómodos en las piernas para controlar el abdomen y estilizar la silueta.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 13,
    name: "Short moldeador beige",
    category: "short",
    price: 20,
    image: "img/55.jpeg",
    gallery: ["img/55.jpeg", "img/56.jpeg", "img/57.jpeg", "img/58.jpeg"],
    description: "Short moldeador de cintura alta en color beige con malla transpirable, control abdominal y bordes cómodos en las piernas para dar un ajuste firme y natural.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
];
