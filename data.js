/* Catálogo de la demo. Marca, productos, precios y stock son de ejemplo.
   Para sumar un producto: agregá una entrada acá y su foto en images/productos/<id>.webp
   "color" es el material: es lo que se muestra debajo del nombre. */
window.TIENDA = {
  marca: 'Nácar',
  whatsapp: '5491100000000', // número ficticio: los botones muestran el aviso de demo
  envioGratisDesde: 80000,
  cuotasSinInteres: 6,
  descuentoTransferencia: 0.1,

  categorias: [
    { id: 'aros', nombre: 'Aros', bajada: 'Argollas, gotas y abridores', img: 'images/productos/aros-gota.webp' },
    { id: 'collares', nombre: 'Collares', bajada: 'Cadenas y dijes', img: 'images/productos/collar-luna.webp' },
    { id: 'anillos', nombre: 'Anillos', bajada: 'Talles 12 a 20', img: 'images/productos/anillo-trenza.webp' },
    { id: 'pulseras', nombre: 'Pulseras', bajada: 'Eslabones y esclavas', img: 'images/productos/pulsera-eslabon.webp' },
  ],

  productos: [
    {
      id: 'aros-gota', nombre: 'Aros Gota de nácar', categoria: 'aros',
      precio: 38900, badge: 'Más regalado', color: 'Plata 925',
      talles: { Único: 9 },
      descripcion: 'Aros colgantes con una gota de nácar natural: cada una tiene un brillo distinto.',
      detalles: ['Plata 925 con nácar natural', 'Largo: 2,5 cm', 'Cierre de presión'],
    },
    {
      id: 'argollas-mini', nombre: 'Argollas Mini', categoria: 'aros',
      precio: 24900, color: 'Baño de oro 18 k',
      talles: { Único: 14 },
      descripcion: 'Argollas chiquitas para usar todos los días, incluso para dormir.',
      detalles: ['Base de plata 925 con baño de oro 18 k', 'Diámetro: 12 mm', 'Hipoalergénicas'],
    },
    {
      id: 'aros-perla', nombre: 'Abridores Perla', categoria: 'aros',
      precio: 19900, precioAnterior: 24900, color: 'Plata 925',
      talles: { Único: 6 },
      descripcion: 'Abridores con perla cultivada de 6 mm: los primeros aros que nadie se saca.',
      detalles: ['Perla cultivada de 6 mm', 'Plata 925', 'Traba de seguridad'],
    },
    {
      id: 'collar-luna', nombre: 'Collar Luna', categoria: 'collares',
      precio: 52900, badge: 'Más regalado', color: 'Baño de oro 18 k',
      talles: { '40 cm': 5, '45 cm': 7 },
      descripcion: 'Cadena fina con una medialuna martillada a mano que refleja la luz.',
      detalles: ['Base de plata 925 con baño de oro 18 k', 'Dije de 1,5 cm', 'Cadena con regulador'],
    },
    {
      id: 'dije-inicial', nombre: 'Dije con tu inicial', categoria: 'collares',
      precio: 34900, badge: 'Más regalado', color: 'Plata 925, grabado a mano',
      talles: { '40 cm': 8, '45 cm': 8 },
      descripcion: 'Medalla con la inicial que elijas, grabada a mano. Llega en 5 días hábiles.',
      detalles: ['Grabado a mano', 'Medalla de 1 cm', 'Escribí la inicial en el chat o en la nota del pedido'],
    },
    {
      id: 'collar-perlas', nombre: 'Collar Perlas finas', categoria: 'collares',
      precio: 64900, badge: 'Nuevo', color: 'Plata 925 y perlas cultivadas',
      talles: { '40 cm': 2, '45 cm': 3 },
      descripcion: 'Hilo de perlas cultivadas chiquitas, para usar solo o junto a otra cadena.',
      detalles: ['Perlas cultivadas de 3 mm', 'Cierre de plata 925', 'Hilo de seda anudado entre perla y perla'],
    },
    {
      id: 'anillo-trenza', nombre: 'Anillo Trenza', categoria: 'anillos',
      precio: 29900, badge: 'Más regalado', color: 'Plata 925',
      talles: { 12: 2, 14: 4, 16: 6, 18: 3, 20: 0 },
      descripcion: 'Tres hilos de plata trenzados a mano. Se usa solo o combinado con otros.',
      detalles: ['Plata 925', 'Ancho: 3 mm', 'Si no te queda, el cambio de talle es gratis'],
    },
    {
      id: 'anillo-sello', nombre: 'Anillo Sello oval', categoria: 'anillos',
      precio: 44900, color: 'Baño de oro 18 k',
      talles: { 12: 1, 14: 3, 16: 4, 18: 2, 20: 1 },
      descripcion: 'Sello oval liso que se puede grabar con una inicial o una fecha.',
      detalles: ['Base de plata 925 con baño de oro 18 k', 'Grabado opcional sin cargo', 'Cara de 1 x 0,8 cm'],
    },
    {
      id: 'anillo-piedra', nombre: 'Anillo Piedra luna', categoria: 'anillos',
      precio: 49900, precioAnterior: 58900, badge: 'Nuevo', color: 'Plata 925 y piedra luna',
      talles: { 12: 0, 14: 2, 16: 3, 18: 2, 20: 1 },
      descripcion: 'Anillo fino con una piedra luna que cambia de color según la luz.',
      detalles: ['Piedra luna natural de 5 mm', 'Plata 925', 'Engarce hecho a mano'],
    },
    {
      id: 'pulsera-eslabon', nombre: 'Pulsera Eslabón', categoria: 'pulseras',
      precio: 44900, color: 'Plata 925',
      talles: { '16 cm': 3, '18 cm': 5 },
      descripcion: 'Pulsera de eslabones ovalados con un cierre que se abre con una sola mano.',
      detalles: ['Plata 925', 'Eslabones de 6 mm', 'Cierre de mosquetón'],
    },
    {
      id: 'esclava-fina', nombre: 'Esclava fina', categoria: 'pulseras',
      precio: 39900, color: 'Baño de oro 18 k',
      talles: { 'S/M': 4, 'M/L': 4 },
      descripcion: 'Esclava rígida y finita que se abre a los costados para ponerla sola.',
      detalles: ['Base de plata 925 con baño de oro 18 k', 'Se abre a los costados', 'Ancho: 2 mm'],
    },
    {
      id: 'pulsera-hilo', nombre: 'Pulsera de hilo con dije', categoria: 'pulseras',
      precio: 16900, precioAnterior: 19900, color: 'Hilo de seda y plata 925',
      talles: { Único: 12 },
      descripcion: 'Pulsera de hilo de seda con un dije chiquito de plata y nudo corredizo.',
      detalles: ['Hilo de seda encerado', 'Nudo corredizo: se ajusta a cualquier muñeca', 'Colores: arena, rosa o negro'],
    },
  ],
};
