/* =========================================================================
   MULTI-PRODUCT CONFIG  —  mx-ttshop
   Para agregar un producto nuevo: añade una entrada aquí con su "slug",
   crea la carpeta /<ruta>/ con el shell del landing (copia otro y cambia
   PRODUCT_SLUG). El checkout, el pago, los upsells y la verificación se
   reutilizan tal cual — solo cambia la slug.
   ========================================================================= */
(function () {
  var IMG = {
    negro:   '/images/patinete/negro.webp',
    azul:    '/images/patinete/azul.webp',
    rosa:    '/images/patinete/rosa.webp',
    blanco:  '/images/patinete/blanco.webp',
    naranja: '/images/patinete/naranja.webp',
    features:'/images/patinete/features.webp',
    g1: '/images/patinete/g1.webp',
    g2: '/images/patinete/g2.webp',
    g3: '/images/patinete/g3.webp',
    rev1: '/images/patinete/rev1.webp',
    rev2: '/images/patinete/rev2.webp',
    rev3: '/images/patinete/rev3.webp',
    rev4: '/images/patinete/rev4.webp'
  };
  var A = '/images/armario/';
  var SF = '/images/sofa/';
  var C = '/images/panelas/';
  var G = '/images/gazebo/';
  var ME = '/images/mesa/';
  var AD = '/images/adirondack/';
  var ADC = { 'Azul marino': AD + 'g-azul.webp?v=2', 'Blanco': AD + 'g-blanco.webp?v=2', 'Turquesa': AD + 'g-turquesa.webp?v=2', 'Negro': AD + 'g-negro.webp?v=2', 'Marrón': AD + 'g-marron.webp?v=2' };
  var NEV = '/images/nevera/';
  var NIN = '/images/ninja/', SUN = '/images/sunfield/', MON = '/images/monaco/', PIA = '/images/piave/', ASA = '/images/asador/';
  var GLU = '/images/glucotrack/';

    var FB = '/images/freshbox/', AC = '/images/aircomfort/', FL = '/images/foldylux/', GZ = '/images/girazap/', MO = '/images/maxorganize/', SC = '/images/sofacama/';
  var ES = '/images/escurridor/';
  var FUT = '/images/futon/', PAP = '/images/papasan/', SCN = '/images/sofacama-nube/';
  var GOS = '/images/gosuhi-sofacama/', KUL = '/images/kullavik-mecedora/', ZZW = '/images/zzwhom-reposeras/', SWC = '/images/sweetcrispy-silla/';
  var OUT = '/images/outvita-mesa/';
  var BAM = '/images/dispensadores-bambu/';
  var TEN = '/images/tenis/';
  var CP = '/images/casa-perro/';
  var AL = '/images/alfajor-rasta/';
window.PRODUCTS = {
    'cooler-mkt-cw001g': {
      slug: 'cooler-mkt-cw001g',
      url: '/cooler-mkt-frio-calor/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'MKT', shopInitials: 'MK', shopName: 'MKT',
      title: 'Cooler Inalámbrico MKT Frío/Calor -18°C a 60°C — Heladera Portátil Híbrida 20L con Ruedas y Pantalla LCD',
      shortName: 'Cooler MKT Frío/Calor 20L con Ruedas',
      variant: 'Turquesa', variantFull: 'Híbrido Frío/Calor 20L · Turquesa', pickLabel: 'Color',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '174', sold: '1,320 vendidos', stock: 5,
      metaTitle: 'Cooler Inalámbrico MKT Frío/Calor -18°C a 60°C — Heladera Portátil 20L | Envío Gratis Argentina',
      metaDesc: 'Heladera y calentador portátil MKT CW001G: enfría hasta -18°C y calienta hasta 60°C, 20L de capacidad, sistema por compresor. Funciona enchufada a los 12V/24V del auto o a los 220V, o de forma inalámbrica con batería. Con ruedas, manija, pantalla LCD, salida USB y resistencia al agua IPX4. 4.9★. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/cooler-mkt-cw001g/hero.webp', alt: 'Cooler portátil MKT 20L — Cyber Monday $29.900 ARS, ruedas integradas y control digital' },
        { src: '/images/cooler-mkt-cw001g/g1.webp', alt: 'Cooler MKT frío y calor al aire libre, 20L de capacidad, ideal para camping y viajes' },
        { src: '/images/cooler-mkt-cw001g/g2.webp', alt: 'Cooler portátil MKT fácil de transportar con asas laterales, ruedas integradas y abridor incorporado' },
        { src: '/images/cooler-mkt-cw001g/g3.webp', alt: 'Cooler MKT diseñado para disfrutar más: portavasos integrados, control digital de temperatura y abridor incorporado' }
      ],
      colors: [ { name: 'Turquesa', img: '/images/cooler-mkt-cw001g/hero.webp' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Unidad 100% nueva, en su empaque original y con garantía completa. Una vez agotado el stock, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Una heladera y calentador portátil todo en uno, ideal para la ruta, el camping, la playa, la pesca o el laburo. Enfría de verdad: tiene un sistema de refrigeración por compresor (no las típicas conservadoras eléctricas que apenas bajan la temperatura) que llega hasta -18°C para mantener todo congelado, y también calienta hasta 60°C para llevar la comida lista. Elegís la temperatura exacta en la pantalla LCD: 7 niveles de frío (-18° a 10°C) y varios de calor hasta 60°C. Sus 20L de capacidad entran hasta 20 botellas de 500ml o 4 botellas de 2L. Funciona enchufada a los 12V/24V del encendedor del auto o a los 220V de tu casa, y también de forma inalámbrica con batería recargable compatible, así la usás en cualquier lado. Trae ruedas grandes, manija y correa para el hombro para llevarla sin esfuerzo, salida USB para cargar el celular, abridor de botellas y resistencia al agua IPX4. La tapa tiene posavasos integrados para apoyar los vasos mientras disfrutás.',
      specs: [ ['Marca','MKT'],['Modelo','CW001G'],['Tipo','Heladera + calentador portátil'],['Capacidad','20 L (hasta 20 botellas de 500 ml)'],['Rango de frío','-18°C a 10°C (7 niveles)'],['Rango de calor','hasta 60°C'],['Sistema','Refrigeración por compresor'],['Alimentación','12V-24V del auto / 220V / batería compatible'],['Pantalla','LCD con temperatura y nivel de batería'],['Extras','Salida USB · abridor · posavasos'],['Resistencia al agua','IPX4 (con batería)'],['Movilidad','Ruedas + manija + correa de hombro'],['Medidas','70 × 34 × 37 cm'],['Peso','14 kg'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [
        { src: '/images/cooler-mkt-cw001g/g1.webp', alt: 'Cooler MKT frío y calor al aire libre — 20L de capacidad, enfría y mantiene caliente, ideal para camping y viajes' },
        { src: '/images/cooler-mkt-cw001g/g2.webp', alt: 'Cooler portátil MKT fácil de transportar — asas laterales, ruedas integradas y abridor incorporado' },
        { src: '/images/cooler-mkt-cw001g/g3.webp', alt: 'Cooler MKT diseñado para disfrutar más — portavasos integrados, control digital de temperatura y abridor incorporado' }
      ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl:'5★', w:'92%', pct:'92%' }, { lbl:'4★', w:'6%', pct:'6%' }, { lbl:'3★', w:'1%', pct:'1%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Leandro F.', stars:5, date:'26 de octubre de 2026', text:'Una locura lo que enfría. La llevé a la costa y a los 40 minutos ya tenía todo bien frío, no como las conservadoras que apenas refrescan. La enchufé al auto en la ruta y llegamos con las bebidas heladas. Las rueditas y la manija son un golazo para arrastrarla por la arena.' },
        { nm:'Mariana T.', stars:5, date:'18 de octubre de 2026', text:'La compramos para los asados y escapadas. Que enfríe Y caliente es comodísimo: llevamos las bebidas frías y la comida caliente al mismo tiempo. La pantalla para elegir la temperatura es re fácil de usar. Llegó en 3 días a Rosario impecable.' },
        { nm:'Sergio D.', stars:5, date:'9 de octubre de 2026', text:'Soy camionero y la uso todos los días enchufada a los 24V. Mantiene la comida y las bebidas sin drama durante todo el viaje. Es robusta, la tapa cierra bien y tiene buena capacidad. Por lejos la mejor compra del año para la ruta.' },
        { nm:'Paula V.', stars:4, date:'30 de septiembre de 2026', text:'Excelente heladerita, enfría muchísimo y la terminación es de primera. Le saco una estrella porque pesa bastante, pero con las ruedas y la manija se traslada sin problema. Para camping y pesca es ideal.' }
      ],
      reviewPool: [
        { nm:'Hernán R.', stars:5, date:'22 de septiembre de 2026', text:'Tal cual la descripción. La uso para pescar todo el fin de semana y aguanta un montón. Que sea de compresor hace toda la diferencia, enfría como una heladera de casa.' },
        { nm:'Gisela M.', stars:5, date:'14 de septiembre de 2026', text:'La mejor inversión para las vacaciones. La enchufás al auto y listo, bebidas heladas toda la ruta. La función calor la usamos para mantener la vianda de los chicos calentita. Recomendadísima.' },
        { nm:'Diego A.', stars:5, date:'5 de septiembre de 2026', text:'Impecable. Capacidad de sobra para una familia, los 20L rinden. La pantalla LCD muestra la temperatura justa y la salida USB me salvó para cargar el celu en el camping.' },
        { nm:'Romina C.', stars:4, date:'28 de agosto de 2026', text:'Muy buena, enfría rapidísimo y es súper práctica con las ruedas. Le doy 4 solo porque me hubiera gustado que venga con la batería incluida, pero la enchufo al auto y al toma de casa sin problema.' }
      ],

      cartBumps: [
        {
          slug: 'jbl-partybox-110', offer: '1', color: 'Negro',
          name: 'JBL PartyBox 110',
          variant: '160W RMS · Bluetooth · Luces LED',
          img: '/images/jbl-partybox/hero.webp', price: 27990, was: 89990,
          tag: '🎵 Añade a tu pedido', hint: '', badge: '-69%',
          ttl: 'JBL PartyBox 110 — Parlante Bluetooth',
          benef: '160W RMS · Batería 12h · Luces LED · IPX4 resistente al agua'
        },
        {
          slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco',
          name: 'Mesa Plegable FoldEase 180 cm',
          variant: 'Blanco · 180 cm',
          img: '/images/mesa/gal2.jpg', price: 17900, was: 79900,
          tag: '🎁 Añade a tu pedido', hint: '', badge: '-78%',
          ttl: 'Mesa Plegable FoldEase 180 cm',
          benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín'
        },
        {
          slug: 'gazebo-shademax-3x3', offer: '1', color: 'Azul',
          name: 'Gazebo Plegable 3×3 m',
          variant: 'Azul · 3×3 m · Impermeable',
          img: '/images/gazebo/main.webp', price: 29900, was: 74900,
          tag: '⛺ Añade a tu pedido', hint: '', badge: '-60%',
          ttl: 'Gazebo Plegable Portátil 3×3 m',
          benef: 'Pop-up sin herramientas · Impermeable UPF 50+ · 3 paredes incluidas'
        }
      ]
    },
    'combo-jyd-bazar': {
      slug: 'combo-jyd-bazar', hidden: true, url: '/combo/jyd-bazar/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'JyD Bazar', shopInitials: 'JD', shopName: 'JyD Bazar',
      title: 'Combo JyD Bazar 3 en 1 — Licuadora 1.8L + Cafetera Expreso 20 Bar + Airfryer 8L (Apertura Nuevo Local · 3 Productos)',
      shortName: 'Combo 3 en 1 — Licuadora + Cafetera + Airfryer', variant: 'Combo 3 productos', variantFull: 'Licuadora 1.8L + Cafetera Expreso + Airfryer 8L',
      price: 59900, was: 119900, discount: '-50%', currency: 'ARS',
      rating: '4.9', reviewsCount: '2,140', sold: '5,980 vendidos', stock: 8, descExpanded: true,
      metaTitle: 'Combo 3 en 1 Licuadora + Cafetera Expreso + Airfryer 8L — Super Oferta | Envío Gratis Argentina',
      metaDesc: 'Combo JyD Bazar: Licuadora 1.8L + Cafetera Expreso 20 Bar + Airfryer 8L, los 3 por un solo precio. Envío gratis y 3 cuotas sin interés. Apertura nuevo local, promo por tiempo limitado.',
      gallery: [
        { src: '/images/combo-jyd-bazar/g1.webp', alt: 'Combo 3 productos: Licuadora, Cafetera Expreso y Airfryer por 59.900' },
        { src: '/images/combo-jyd-bazar/g2.webp', alt: 'Licuadora 1.8L de acero inoxidable con función pulse' },
        { src: '/images/combo-jyd-bazar/g3.webp', alt: 'Cafetera Expreso 20 bar 1350W con pantalla táctil y espumador' },
        { src: '/images/combo-jyd-bazar/g4.webp', alt: 'Airfryer 8L con pantalla digital y temperatura ajustable' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Combo 3 Productos — Licuadora + Cafetera + Airfryer', price: 59900, was: 119900, discount: '-50%', badge: '3 PRODUCTOS · ENVÍO GRATIS', img: '/images/combo-jyd-bazar/g1.webp' } ],
      whyCheap: 'Promo de apertura de nuestro nuevo local: liquidamos los 3 productos juntos a un precio imbatible. Todo 100% nuevo, en su empaque y con garantía. Promo por tiempo muy limitado.',
      description: 'Combo 3 en 1 de JyD Bazar: te llevás una Licuadora de 1.8L, una Cafetera Expreso de 20 bar y una Airfryer de 8L, los tres por un solo precio. La licuadora tiene vaso de 1.8L, cuchillas de acero inoxidable y función pulse; la cafetera expreso es de 20 bar / 1350W con pantalla táctil, espumador integrado y 7 bebidas predefinidas; y la airfryer de 8L cocina con poco o nada de aceite, con temperatura ajustable de 80° a 200°C. Envío gratis a todo el país y 3 cuotas sin interés.',
      specs: [
        ['Incluye', '3 productos: Licuadora + Cafetera + Airfryer'],
        ['Licuadora', '1.8 L · acero inox · 2 velocidades + pulse'],
        ['Cafetera Expreso', '20 bar · 1350 W · pantalla táctil · espumador · 7 bebidas'],
        ['Airfryer', '8 L · 80–200 °C · cocción sin aceite'],
        ['Envío', 'Gratis a todo el país'], ['Cuotas', '3 cuotas sin interés'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: '/images/combo-jyd-bazar/desc-kit.webp', alt: 'Kit 3 en 1 para tu cocina — Licuadora 1.8L, Cafetera Expresso y Airfryer 8L con sus características' } ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '93%', pct: '93%' }, { lbl: '4★', w: '5%', pct: '5%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Carolina M.', stars: 5, date: '19 de julio de 2026', variant: 'Combo 3 productos', text: 'Llegaron los 3 y andan bárbaro. La airfryer es enorme, la cafetera hace un café espectacular y la licuadora es potente. Por el precio de uno me llevé los tres.' },
        { nm: 'Gabriel S.', stars: 5, date: '9 de julio de 2026', variant: 'Combo 3 productos', text: 'Equipé la cocina de una. Todo nuevo y bien embalado. La cafetera de 20 bar es la que más me sorprendió, la espuma de leche sale perfecta.' },
        { nm: 'Natalia R.', stars: 4, date: '30 de junio de 2026', variant: 'Combo 3 productos', text: 'Muy buen combo y llegó rápido. Le doy 4 porque la licuadora es básica, pero para el precio de los 3 juntos vale muchísimo la pena.' }
      ]
    },
    'silla-plegable-morrison': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'silla-plegable-morrison', url: '/sillas/morrison/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Morrison', shopInitials: 'MO', shopName: 'Morrison',
      defaultOffer: '2',
      title: 'Set x2 Sillas Plegables Morrison — Compra 1, Lleva 2',
      shortName: 'Set x2 Sillas Plegables Morrison', variant: 'Negro', pickLabel: 'Color', variantFull: 'Aluminio liviano · apoyabrazos de madera · funda impermeable · plegable (2 sillas)',
      price: 19990, was: 39990, discount: '-50%', currency: 'ARS',
      rating: '4.9', reviewsCount: '1,480', sold: '3,760 vendidos', stock: 9, descExpanded: true,
      metaTitle: 'Set x2 Sillas Plegables Morrison — Camping Portátil | Compra 1 Lleva 2 · Envío Gratis Argentina',
      metaDesc: 'Set de 2 sillas plegables Morrison: estructura de aluminio liviana, apoyabrazos de madera y funda impermeable fácil de limpiar. Portátiles y minimalistas, para hogar, jardín y camping. Compra 1, Lleva 2. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/silla-plegable-morrison/g1.jpg?v=2', alt: 'Set de 2 sillas plegables Morrison negras portátiles' },
        { src: '/images/silla-plegable-morrison/g2.jpg', alt: 'Silla plegable Morrison negra con apoyabrazos de madera en el patio' },
        { src: '/images/silla-plegable-morrison/g3.webp', alt: 'Sillas plegables Morrison negras con mesa en el jardín' }
      ],
      colors: [ { name: 'Negro', img: '/images/silla-plegable-morrison/g1.jpg?v=2' }, { name: 'Beige', img: '/images/silla-plegable-morrison/g-beige.webp' } ],
      offers: [ { id: '1', name: 'x2 Sillas - Compra 1 Lleve 2', price: 19990, was: 39990, discount: '-50%', img: '/images/silla-plegable-morrison/of-x2-negro.jpg', imgs: { 'Negro': '/images/silla-plegable-morrison/of-x2-negro.jpg', 'Beige': '/images/silla-plegable-morrison/of-x2-beige.jpg' } }, { id: '2', name: 'x4 Sillas - Compra 2 Lleve 4', price: 29900, was: 69900, discount: '-57%', badge: 'MÁS ELEGIDO', img: '/images/silla-plegable-morrison/of-x4-negro.jpg', imgs: { 'Negro': '/images/silla-plegable-morrison/of-x4-negro.jpg', 'Beige': '/images/silla-plegable-morrison/of-x4-beige.jpg' } }, { id: '3', name: 'x6 Sillas + 1x Mesa Plegable 180cm (GRATIS)', price: 49900, was: 119900, discount: '-58%', badge: 'MEJOR PRECIO', img: '/images/silla-plegable-morrison/of-x6-negro.jpg', imgs: { 'Negro': '/images/silla-plegable-morrison/of-x6-negro.jpg', 'Beige': '/images/silla-plegable-morrison/of-x6-beige.jpg' } } ],
      whyCheap: 'Liquidamos stock para renovar catálogo. Cada silla es 100% nueva, en su empaque y con garantía. Cuando se agote, el precio vuelve a <b>$49.900 ARS</b>.',
      description: 'Set de 2 sillas plegables Morrison de estilo minimalista y monocromo, que se adaptan a cualquier ambiente: desde el hogar hasta actividades al aire libre. Estructura de aleación de aluminio liviana y resistente, apoyabrazos de madera y funda de piel sintética impermeable, fácil de limpiar. Se pliegan en un segundo y son ultra portátiles. Llevás 2 sillas al precio de una.',
      specs: [
        ['Marca', 'Morrison'], ['Incluye', '2 sillas plegables (set x2)'], ['Estructura', 'Aleación de aluminio'],
        ['Apoyabrazos', 'Madera'], ['Funda', 'Piel sintética impermeable'], ['Plegable', 'Sí — compacta y portátil'],
        ['Estilo', 'Minimalista monocromo'], ['Uso', 'Hogar, jardín, camping y exterior'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: '/images/silla-plegable-morrison/desc-1.webp', alt: 'Diseño minimalista de la silla plegable Morrison' },
        { src: '/images/silla-plegable-morrison/desc-2.webp', alt: 'Funda de piel sintética impermeable, resistente al agua' },
        { src: '/images/silla-plegable-morrison/desc-3.webp', alt: 'Set de 2 sillas plegables Morrison' },
        { src: '/images/silla-plegable-morrison/desc-4.webp', alt: 'Diseño minimalista que se adapta a cualquier ambiente' },
        { src: '/images/silla-plegable-morrison/desc-5.webp', alt: 'Silla Morrison ligera y portátil, aleación de aluminio' }
      ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '92%', pct: '92%' }, { lbl: '4★', w: '6%', pct: '6%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviewPhotos: ['/images/silla-plegable-morrison/rev-1.webp', '/images/silla-plegable-morrison/rev-2.webp', '/images/silla-plegable-morrison/rev-3.webp', '/images/silla-plegable-morrison/rev-4.webp', '/images/silla-plegable-morrison/rev-5.webp'],
      reviews: [
        { nm: 'Lucía P.', stars: 5, date: '18 de julio de 2026', variant: 'Set x2 · Negro', text: 'Vinieron las 2 sillas y son hermosas. Livianas pero firmes, el apoyabrazos de madera les da un toque. Las uso en el balcón y se pliegan en nada.' },
        { nm: 'Facundo R.', stars: 5, date: '7 de julio de 2026', variant: 'Set x2 · Negro', text: 'Compré 1 y llegaron 2, tal cual. Las llevé de camping y aguantaron bárbaro. La funda se limpia pasando un trapo húmedo.' },
        { nm: 'Romina S.', stars: 4, date: '28 de junio de 2026', variant: 'Set x2 · Negro', text: 'Muy cómodas y quedan lindas en el jardín. Le doy 4 porque son bajitas, pero por el precio y que son 2, valen muchísimo la pena.' }
      ]
    },
    'bateria-ollas-hudson': {
      slug: 'bateria-ollas-hudson',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' }
      ],
      url: '/bateria-ollas-hudson/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Hudson', shopInitials: 'HU', shopName: 'Hudson',
      title: 'Batería de Ollas y Sartenes Hudson — Antiadherente Doble Capa, Apta Todas las Hornallas (incluye inducción)',
      shortName: 'Batería de Ollas Hudson',
      variant: 'Negra', variantFull: 'Batería de Ollas Hudson', pickLabel: 'Color',
      price: 22000, was: 52900, discount: '-58%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1.740', sold: '6.120+ vendidos', stock: 9,
      metaTitle: 'Batería de Ollas Hudson — Antiadherente, Apta Inducción | 10, 22 o 40 piezas · Envío Gratis Argentina',
      metaDesc: 'Batería de ollas y sartenes Hudson de aluminio esmaltado con antiadherente de doble capa. Tapas de vidrio con válvula de vapor, asas de silicona y base apta para todas las hornallas (incluye inducción). Elegí tu combo: 10 piezas, 18+4 o 28+12. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/bateria-ollas-hudson/g1.webp', alt: 'Batería de ollas y sartenes Hudson completa sobre mesada de cocina' },
        { src: '/images/bateria-ollas-hudson/g2.jpg', alt: 'Set Hudson de ollas y sartenes antiadherentes sobre madera con especias' },
        { src: '/images/bateria-ollas-hudson/g3.jpg', alt: 'Ollas y sartén Hudson vistas desde arriba, interior antiadherente' },
        { src: '/images/bateria-ollas-hudson/g4.webp', alt: 'Características Hudson: válvula de vapor, asas y bordes de silicona' },
        { src: '/images/bateria-ollas-hudson/g5.webp', alt: 'Set Hudson con su caja y todas las piezas incluidas' }
      ],
      colors: [
        { name: 'Negra', img: '/images/bateria-ollas-hudson/g1.webp' },
        { name: 'Oliva', img: '/images/bateria-ollas-hudson/oliva.webp' },
        { name: 'Gris', img: '/images/bateria-ollas-hudson/gris.webp' }
      ],
      offers: [
        { id: '1', name: 'Batería 10 piezas', price: 22000, was: 52900, discount: '-58%', badge: 'MÁS ELEGIDO', img: '/images/bateria-ollas-hudson/g1.webp' },
        { id: '2', name: '18 piezas + 4 de REGALO (22 en total)', price: 49990, was: 89900, discount: '-44%', badge: 'MEJOR VALOR', badgeColor: 'green', img: '/images/bateria-ollas-hudson/g2.jpg' },
        { id: '3', name: '28 piezas + 12 de REGALO (40 en total)', price: 79990, was: 149900, discount: '-47%', badge: 'MÁXIMO AHORRO', img: '/images/bateria-ollas-hudson/g5.webp' }
      ],
      whyCheap: 'Compra directa al importador por combos: cuantas más piezas llevás, más baja el precio por pieza. Producto 100% nuevo, en caja y con garantía. Oferta por tiempo limitado mientras haya stock.',
      description: 'Batería de ollas y sartenes Hudson fabricada en aluminio esmaltado con recubrimiento antiadherente de doble capa: cocinás con poco aceite, la comida no se pega y la limpieza es un segundo. Incluye tapas de vidrio templado con válvula de vapor, asas y bordes de silicona que no se calientan, y un difusor de calor en la base que distribuye la temperatura de forma pareja. La base es apta para todas las hornallas: gas, eléctrica, vitrocerámica e inducción. Elegí el combo que más te conviene: 10 piezas, 18+4 de regalo o 28+12 de regalo.',
      descExpanded: true,
      descImages: [ { src: '/images/bateria-ollas-hudson/info.jpg', alt: 'Doble capa antiadherente, aluminio esmaltado y difusor de calor' } ],
      specs: [ ['Marca','Hudson'], ['Material','Aluminio esmaltado'], ['Antiadherente','Doble capa'], ['Tapas','Vidrio templado con válvula de vapor'], ['Asas','Silicona (no se calientan)'], ['Base','Apta todas las hornallas (incluye inducción)'], ['Combos','10 piezas · 18+4 regalo · 28+12 regalo'], ['Envío','Gratis a toda Argentina'], ['Garantía','Cambio o devolución en 30 días'] ],
      reviewsRecommend: '97%',
      ratingBars: [ {lbl:'5★',w:'88%',pct:'88%'}, {lbl:'4★',w:'9%',pct:'9%'}, {lbl:'3★',w:'2%',pct:'2%'}, {lbl:'2★',w:'0.5%',pct:'0.5%'}, {lbl:'1★',w:'0.5%',pct:'0.5%'} ],
      faq: [
        { q:'¿Sirve para cocina de inducción?', a:'Sí. La base es apta para todas las hornallas: gas, eléctrica, vitrocerámica e inducción.' },
        { q:'¿Qué incluye cada combo?', a:'10 piezas (combo base), 18 piezas + 4 de regalo (22 en total) o 28 piezas + 12 de regalo (40 en total). Elegí el tuyo antes de comprar.' },
        { q:'¿El antiadherente es resistente?', a:'Sí, es de doble capa. Te recomendamos usar utensilios de madera o silicona y lavar a mano para que dure más.' },
        { q:'¿Hacen envíos a todo el país?', a:'Sí, enviamos a toda Argentina con envío gratis. Al comprar completás tus datos para coordinar la entrega.' }
      ],
      reviews: [
        { nm:'Carla V.', stars:5, date:'16 de octubre de 2026', variant:'28 piezas + 12 regalo', text:'Compré el combo grande y vinieron todas impecables. No se pega nada y lavarlas es un lujo. Las asas no se calientan, un golazo.' },
        { nm:'Débora S.', stars:5, date:'7 de octubre de 2026', variant:'18 piezas + 4 regalo', text:'Las uso en vitro y calientan parejo, no se pega ni un huevo frito. La relación precio-calidad es increíble.' },
        { nm:'Marcelo A.', stars:4, date:'29 de septiembre de 2026', variant:'Batería 10 piezas', text:'Muy buenas, livianas y prolijas. Le saco una estrella porque tardó un par de días el envío, pero el producto cumple de sobra.' },
        { nm:'Lucía R.', stars:5, date:'20 de septiembre de 2026', variant:'28 piezas + 12 regalo', text:'Renové toda la cocina con este set. Las tapas con válvula son muy prácticas y la base va perfecto en mi anafe de inducción.' }
      ]
    },
    /* Producto externo (funnel tenis-recovery) — OCULTO del grid (hidden), sólo se usa vía checkout.html?p=tenis-recovery. Tallas EU como "colors" para capturar el talle. */
    'tenis-recovery': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'tenis-recovery',
      hidden: true,
      url: '/',
      title: 'Tenis Recovery — Pack 3 Pares (Blanco, Azul Marino y Negro) · Tecnología de Recuperación Muscular',
      shortName: 'Tenis Recovery — Pack 3 Pares',
      price: 29900,
      was: 89700,
      currency: 'ARS',
      discount: '-67%',
      gallery: [
        { src: TEN + 'white.jpg', alt: 'Tenis Recovery — Blanco' },
        { src: TEN + 'navy.jpg',  alt: 'Tenis Recovery — Azul Marino' },
        { src: TEN + 'black.jpg', alt: 'Tenis Recovery — Negro' }
      ],
      colors: [
        { name: 'Talla EU 36' }, { name: 'Talla EU 37' }, { name: 'Talla EU 38' }, { name: 'Talla EU 39' },
        { name: 'Talla EU 40' }, { name: 'Talla EU 41' }, { name: 'Talla EU 42' }, { name: 'Talla EU 43' }
      ]
    },
    'set-taladro-228-piezas-20v': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'set-taladro-228-piezas-20v',
      giftBonus: 'Escalera Telescópica Plegable', giftBonusImg: '/images/regalos/escalera-telescopica.jpg',      url: '/set-taladro-228-piezas/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Total', shopInitials: 'TO', shopName: 'Total',
      title: 'Set Taladro Total 20V Brushless + Kit de Herramientas — 228 Piezas con Maletín de Aluminio',
      shortName: 'Set Taladro + Kit 228 Piezas 20V Brushless',
      variant: 'Combo 228 piezas', variantFull: 'Combo 228 piezas / 2 Baterías 20V 2.0Ah', pickLabel: 'Kit',
      price: 39900, was: 99900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '208', sold: '1,560 vendidos', stock: 6,
      metaTitle: 'Set Taladro Total 20V Brushless + Kit 228 Piezas con Maletín de Aluminio | Envío Gratis Argentina',
      metaDesc: 'Combo 2 en 1: taladro atornillador inalámbrico 20V con motor Brushless + 2 baterías de litio 2.0Ah, cargador rápido y maletín de aluminio con ruedas y manija telescópica con 228 piezas (dados, llaves de vaso, alicates, destornilladores, nivel, mechas y puntas). 4.9★. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/set-taladro-228-piezas-20v/g1.webp', alt: 'Combo Total: taladro inalámbrico 20V Brushless, 2 baterías, cargador y maletín de aluminio con 228 piezas' },
        { src: '/images/set-taladro-228-piezas-20v/g2.webp', alt: 'Maletín de herramientas de aluminio con ruedas y manija telescópica para transporte' }
      ],
      colors: [ { name: 'Combo 228 piezas', img: '/images/set-taladro-228-piezas-20v/g1.webp' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Combo 100% nuevo, en su empaque original y con garantía completa. Una vez agotado el inventario, el precio vuelve a <b>$99.900 ARS</b>.',
      description: 'Un combo 2 en 1 que resuelve todo: taladro inalámbrico + maletín de herramientas de 228 piezas, listo para cualquier trabajo. El taladro atornillador es de 20V con motor sin escobillas (Brushless): más torque, menos calentamiento y mayor vida útil que los motores con carbones. Trae selector de torque para ajustar la fuerza según el material sin dañarlo, mandril sin llave, luz LED en la zona de trabajo y —lo mejor— 2 baterías de litio 2.0Ah 20V más cargador rápido, para no frenar nunca: mientras una carga, usás la otra. El maletín es de aluminio reforzado, con ruedas y manija telescópica para llevarlo a cualquier lado sin esfuerzo, y adentro trae un juego completo de dados y llaves de vaso con criquet, destornilladores, alicates, nivel, cinta métrica, mechas para mampostería, madera y metal, puntas, tornillos y tacos: todo organizado pieza por pieza. Ideal para carpintería, electricidad, mecánica, reparaciones del hogar y uso profesional.',
      specs: [ ['Marca','Total'],['Taladro','Inalámbrico 20V Brushless'],['Motor','Brushless (sin escobillas)'],['Mandril','Sin llave'],['Control de torque','Ajustable + percutor'],['Baterías','2 × Litio 2.0 Ah 20V (incluidas)'],['Cargador','Rápido (incluido)'],['Funciones','Atornillador / Taladro'],['Piezas totales','228'],['Maletín','Aluminio con ruedas y manija telescópica'],['Incluye','Dados, llaves de vaso, alicates, destornilladores, nivel, mechas, puntas, tornillos y tacos'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [ { src: '/images/set-taladro-228-piezas-20v/desc-1.webp', alt: 'Combo Total 2 en 1: maletín completo de dados, taladro inalámbrico 20V, 2 baterías, cargador rápido y set de brocas y accesorios' }, { src: '/images/set-taladro-228-piezas-20v/desc-2.webp', alt: 'Combo Total — taladro inalámbrico 20V + maletín de aluminio con 228 piezas, 2 baterías y cargador rápido' } ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl:'5★', w:'91%', pct:'91%' }, { lbl:'4★', w:'7%', pct:'7%' }, { lbl:'3★', w:'1%', pct:'1%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Gastón P.', stars:5, date:'24 de octubre de 2026', text:'Impresionante lo completo que viene. El maletín de aluminio es una masa, re resistente, y con las rueditas lo llevo a las obras sin romperme la espalda. El taladro brushless tiene mucha fuerza y traer 2 baterías es clave: mientras una se carga uso la otra y no paro nunca.' },
        { nm:'Yesica R.', stars:5, date:'18 de octubre de 2026', text:'Compré para mi marido que es electricista y quedó chocho. Dice que los dados y las llaves de vaso son de buena calidad, no se pasan de rosca. El taladro no se calienta ni en trabajos largos. Las 228 piezas no son relleno, se usan casi todas.' },
        { nm:'Maximiliano T.', stars:5, date:'9 de octubre de 2026', text:'Por lo que salen las herramientas sueltas, este combo es un regalo. El taladro tiene torque de sobra para hormigón y madera dura, y el maletín de aluminio con manija telescópica es comodísimo. Llegó en 3 días a Córdoba, impecable.' },
        { nm:'Carolina V.', stars:4, date:'30 de septiembre de 2026', text:'Muy buen kit, completísimo y bien presentado. Armé todos los muebles de la casa nueva con esto. Le saco una estrella porque esperaba una batería un poco más grande, pero vienen dos así que se compensa. Recomendado.' }
      ],
      reviewPool: [
        { nm:'Rodrigo A.', stars:5, date:'22 de septiembre de 2026', text:'Llegó tal cual la foto, con todas las piezas organizadas pieza por pieza. El taladro brushless anda bárbaro y las 2 baterías rinden un montón. El maletín de aluminio con ruedas es lo mejor, lo llevo a todos lados.' },
        { nm:'Daniela S.', stars:5, date:'14 de septiembre de 2026', text:'Lo compré para la casa y terminé usándolo para todo. Las mechas y puntas son de buena calidad. El selector de torque es ideal para no pasarte con los tornillos. Súper recomendable por el precio.' },
        { nm:'Hernán L.', stars:5, date:'6 de septiembre de 2026', text:'Trabajo en mantenimiento y lo uso todos los días. Aguanta de sobra, el motor brushless no se calienta y con las dos baterías no freno nunca. El maletín de aluminio es de otro nivel comparado con los de plástico.' },
        { nm:'Paola M.', stars:4, date:'29 de agosto de 2026', text:'Muy buen combo, completísimo. Le doy 4 estrellas solo porque me costó encontrar lugar para guardar el maletín de lo grande que es, pero eso habla de todo lo que trae. La calidad de las piezas me sorprendió.' }
      ]
    },
    'set-taladro-166-piezas-20v': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'set-taladro-166-piezas-20v',
      giftBonus: 'Escalera Telescópica Plegable', giftBonusImg: '/images/regalos/escalera-telescopica.jpg',      url: '/set-taladro-166-piezas/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Total', shopInitials: 'TO', shopName: 'Total',
      title: 'Set Taladro Percutor 20V 66Nm Brushless + Herramientas Manuales — 166 Piezas con Maletín',
      shortName: 'Set Taladro 166 Piezas 20V Brushless',
      variant: 'Set 166 piezas', variantFull: 'Set 166 piezas / Batería 20V 2.0Ah', pickLabel: 'Kit',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '312', sold: '2,840 vendidos', stock: 8,
      metaTitle: 'Set Taladro Percutor 20V Brushless + Herramientas — 166 Piezas con Maletín | Envío Gratis Argentina',
      metaDesc: 'Set de 166 piezas: taladro percutor atornillador 20V 66Nm con motor Brushless, batería de litio 2.0Ah, cargador y herramientas manuales (llaves, alicates, mechas, puntas y más) en maletín rígido. 4.8★. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/set-taladro-166-piezas-20v/g1.jpg', alt: 'Set completo de 166 piezas: taladro percutor 20V, batería, cargador y herramientas manuales' },
        { src: '/images/set-taladro-166-piezas-20v/g2.jpg', alt: 'Set de herramientas organizado en maletín rígido abierto' },
        { src: '/images/set-taladro-166-piezas-20v/g3.jpg', alt: 'Taladro percutor Total 20V y accesorios sobre mesa de trabajo' },
        { src: '/images/set-taladro-166-piezas-20v/g4.jpg', alt: 'Detalle del taladro percutor 66Nm con motor Brushless' },
        { src: '/images/set-taladro-166-piezas-20v/g5.jpg', alt: 'Taladro percutor Total 20V en uso perforando madera' }
      ],
      colors: [ { name: 'Set 166 piezas', img: '/images/set-taladro-166-piezas-20v/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Set 100% nuevo, en su empaque original y con garantía completa. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Un set completo de 166 piezas que resuelve desde el montaje de muebles hasta reparaciones exigentes. En el centro, un taladro percutor atornillador de 20V con motor sin escobillas (Brushless): más torque (66 Nm), menos calentamiento y mayor vida útil que los motores con carbones. Tiene 3 funciones en 1 —atornillador, taladro y percutor—, 2 velocidades mecánicas (0-500 / 0-2000 RPM) con hasta 30.000 impactos/min, mandril de 13 mm sin llave y selector de torque 22+1+1 para ajustar la fuerza según el material sin dañarlo. Incluye luz LED en la zona de trabajo e indicador de carga en la batería de litio 2.0Ah 20V. Además del taladro, el maletín trae martillo, alicates, llaves, destornilladores, cinta métrica, brocas para mampostería, madera y metal, puntas, dados, tornillos y tacos: todo organizado y listo para usar. Ideal para carpintería, electricidad, reparaciones del hogar y bricolaje.',
      specs: [ ['Marca','Total'],['Modelo','THKTHP41667'],['Voltaje','20 V'],['Torque máx.','66 Nm'],['Motor','Brushless (sin escobillas)'],['Velocidades','2 (0-500 / 0-2000 RPM)'],['Impactos máx.','30.000 /min'],['Mandril','13 mm sin llave'],['Control de torque','22 + 1 + 1'],['Batería','Litio 2.0 Ah 20V (incluida)'],['Funciones','Atornillador / Taladro / Percutor'],['Piezas totales','166'],['Empaque','Maletín plástico rígido'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [ { src: '/images/set-taladro-166-piezas-20v/total-taladro-cyber-monday.webp', alt: 'Set Taladro Percutor Total 20V 66Nm Brushless + maletín con 166 herramientas — qué incluye y por qué elegirlo' } ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl:'5★', w:'88%', pct:'88%' }, { lbl:'4★', w:'9%', pct:'9%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Sebastián C.', stars:5, date:'22 de agosto de 2026', text:'El set más completo que compré en años. Tengo otro taladro de marca conocida que costó el doble y este lo supera en torque y duración de batería. El motor brushless se nota: sin vibración excesiva ni calentamiento. Las 166 piezas no son relleno — las mechas cortan bien y el maletín tiene lugar para cada cosa.', thumb:'/images/set-taladro-166-piezas-20v/rev-1.jpg' },
        { nm:'Yumiko A.', stars:5, date:'17 de agosto de 2026', text:'Compra inteligente para taller propio. Los 66Nm hacen diferencia con maderas duras. El selector de torque 22+1+1 es preciso: a nivel bajo no quema la madera y en percutor perfora mampostería sin esfuerzo. El indicador de batería evita cortes molestos a mitad de trabajo.', thumb:'/images/set-taladro-166-piezas-20v/rev-2.jpg' },
        { nm:'Marcelo I.', stars:5, date:'9 de agosto de 2026', text:'El motor brushless hace toda la diferencia. Pensé que a este precio meterían piezas de descarte y me equivoqué: los alicates agarran bien, las llaves están templadas y el taladro tiene potencia real. Lo usé en hormigón armado y no perdió velocidad.', thumb:'/images/set-taladro-166-piezas-20v/rev-3.jpg' },
        { nm:'Daniela F.', stars:4, date:'30 de julio de 2026', text:'Muy completo. Monté una cocina en kit con esto —tornillos, tacos, perforaciones en cerámico y madera— y las piezas aguantaron sin problemas. Le saco una estrella porque con uso intensivo la batería 2.0Ah se agota en una hora, pero para el hogar alcanza bien.', thumb:'/images/set-taladro-166-piezas-20v/rev-4.jpg' }
      ],
      reviewPool: [
        { nm:'Ramiro E.', stars:5, date:'24 de julio de 2026', text:'Llegó tal cual la publicación, el maletín viene con absolutamente todo organizado. El taladro tiene una fuerza impresionante para el precio y la batería dura un montón. Ya lo usé para colgar repisas y armar un placard.', thumb:'/images/set-taladro-166-piezas-20v/rev-5.jpg' },
        { nm:'Carla V.', stars:5, date:'16 de julio de 2026', text:'Lo compré para la casa y terminé usándolo para todo. Las puntas y mechas vienen de buena calidad, no se gastan al toque. El selector de torque es ideal para no pasarte con los tornillos. Súper recomendable.', thumb:'/images/set-taladro-166-piezas-20v/rev-6.jpg' },
        { nm:'Hernán D.', stars:5, date:'8 de julio de 2026', text:'Trabajo en mantenimiento y lo uso todos los días hace un mes. Aguanta de sobra, el motor brushless no se calienta y la carga rinde. Por lo que salen las herramientas sueltas, este set es un regalo.', thumb:'/images/set-taladro-166-piezas-20v/rev-7.jpg' },
        { nm:'Paola M.', stars:4, date:'1 de julio de 2026', text:'Muy buen set, completísimo y bien presentado. Le doy 4 estrellas solo porque me hubiera gustado una segunda batería, pero con la que trae alcanza para trabajos del hogar. La calidad de las piezas me sorprendió.', thumb:'/images/set-taladro-166-piezas-20v/rev-8.jpg' }
      ]
    },
    'taladro-makita-166-piezas': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'taladro-makita-166-piezas',
      giftBonus: 'Escalera Telescópica Plegable', giftBonusImg: '/images/regalos/escalera-telescopica.jpg',      url: '/taladro-mkt-166-piezas/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Makita', shopInitials: 'MK', shopName: 'Makita', shopLogo: '/images/makita-logo.webp',
      title: 'Taladro Makita + Maletín con 166 Piezas',
      shortName: 'Taladro MKT con Maletín — 166 Piezas',
      variant: 'Set 166 piezas', variantFull: 'Set 166 piezas / Maletín de aluminio', pickLabel: 'Kit',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '312', sold: '2,840 vendidos', stock: 8,
      metaTitle: 'Taladro Makita + Maletín con 166 Piezas — Set con Herramientas 20V Brushless | Envío Gratis Argentina',
      metaDesc: 'Set Taladro Makita con maletín y 166 piezas: taladro percutor atornillador 20V Brushless con herramientas manuales, brocas, puntas, dados y accesorios en maletín de aluminio. 4.8★. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/taladro-makita-166-piezas/g1v2.jpg', alt: 'Set Taladro Makita 18V con maletín de aluminio, cargador y 2 baterías de litio' },
        { src: '/images/taladro-makita-166-piezas/g2v2.jpg', alt: 'Set Taladro Makita con maletín abierto y cajón de accesorios sobre banco de trabajo' },
        { src: '/images/taladro-makita-166-piezas/g3v2.jpg', alt: 'Taladro Makita 18V en uso perforando madera' },
        { src: '/images/taladro-makita-166-piezas/g4v2.jpg', alt: 'Taladro Makita 18V brushless con maletín de aluminio, cargador y 2 baterías' },
        { src: '/images/taladro-makita-166-piezas/g5v2.jpg', alt: 'Maletín Makita abierto: taladro, cargador, baterías y set de puntas (vista superior)' }
      ],
      colors: [ { name: 'Set 166 piezas', img: '/images/taladro-makita-166-piezas/g1v2.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Set 100% nuevo, en su empaque original y con garantía completa. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: '',
      specs: [ ['Marca','Makita'],['Modelo','Kit 166 piezas con maletín'],['Voltaje','20 V'],['Torque máx.','66 Nm'],['Motor','Brushless (sin escobillas)'],['Velocidades','2 (0-500 / 0-2000 RPM)'],['Impactos máx.','30.000 /min'],['Mandril','13 mm sin llave'],['Control de torque','22 + 1 + 1'],['Batería','Litio 2.0 Ah (incluida)'],['Funciones','Atornillador / Taladro / Percutor'],['Piezas totales','166'],['Empaque','Maletín de aluminio rígido'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [
        { src: '/images/taladro-makita-166-piezas/desc-1.webp', alt: 'Taladro Makita 18V + maletín con 166 piezas: taladro inalámbrico, cargador rápido, 2 baterías 18V 3.0Ah y set completo de accesorios' }
      ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl:'5★', w:'88%', pct:'88%' }, { lbl:'4★', w:'9%', pct:'9%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: ['/images/taladro-makita-166-piezas/rev-1.webp', '/images/taladro-makita-166-piezas/rev-2.webp', '/images/taladro-makita-166-piezas/rev-3.jpg', '/images/taladro-makita-166-piezas/rev-4.webp', '/images/taladro-makita-166-piezas/rev-5.webp', '/images/taladro-makita-166-piezas/rev-6.webp'],
      reviews: [
        { nm:'Sebastián C.', stars:5, date:'22 de agosto de 2026', text:'El set más completo que compré en años. Tengo otro taladro de marca conocida que costó el doble y este lo supera en torque y duración de batería. El motor brushless se nota: sin vibración excesiva ni calentamiento. Las 166 piezas no son relleno — las mechas cortan bien y el maletín tiene lugar para cada cosa.' },
        { nm:'Yumiko A.', stars:5, date:'17 de agosto de 2026', text:'Compra inteligente para taller propio. El torque hace diferencia con maderas duras. El selector de torque 22+1+1 es preciso: a nivel bajo no quema la madera y en percutor perfora mampostería sin esfuerzo. El indicador de batería evita cortes molestos a mitad de trabajo.' },
        { nm:'Marcelo I.', stars:5, date:'9 de agosto de 2026', text:'El motor brushless hace toda la diferencia. Pensé que a este precio meterían piezas de descarte y me equivoqué: los alicates agarran bien, las llaves están templadas y el taladro tiene potencia real. Lo usé en hormigón armado y no perdió velocidad.' },
        { nm:'Daniela F.', stars:4, date:'30 de julio de 2026', text:'Muy completo. Monté una cocina en kit con esto —tornillos, tacos, perforaciones en cerámico y madera— y las piezas aguantaron sin problemas. Le saco una estrella porque con uso intensivo la batería se agota en una hora, pero para el hogar alcanza bien.' }
      ]
    },
    'taladro-makita-166-piezas-2': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'taladro-makita-166-piezas-2',
      hidden: true,
      giftBonus: 'Escalera Telescópica Plegable', giftBonusImg: '/images/regalos/escalera-telescopica.jpg',      url: '/taladro-mkt-166-piezas-2/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Makita', shopInitials: 'MK', shopName: 'Makita',
      title: 'Taladro Makita + Maletín con 166 Piezas',
      shortName: 'Taladro MKT con Maletín — 166 Piezas',
      variant: 'Set 166 piezas', variantFull: 'Set 166 piezas / Maletín de aluminio', pickLabel: 'Kit',
      price: 39990, was: 74900, discount: '-47%', currency: 'ARS',
      rating: '4.8', reviewsCount: '312', sold: '2,840 vendidos', stock: 8,
      metaTitle: 'Taladro Makita + Maletín con 166 Piezas — Set con Herramientas 20V Brushless | Envío Gratis Argentina',
      metaDesc: 'Set Taladro Makita con maletín y 166 piezas: taladro percutor atornillador 20V Brushless con herramientas manuales, brocas, puntas, dados y accesorios en maletín de aluminio. 4.8★. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/taladro-makita-166-piezas/g1v2.jpg', alt: 'Set Taladro Makita 18V con maletín de aluminio, cargador y 2 baterías de litio' },
        { src: '/images/taladro-makita-166-piezas/g2v2.jpg', alt: 'Set Taladro Makita con maletín abierto y cajón de accesorios sobre banco de trabajo' },
        { src: '/images/taladro-makita-166-piezas/g3v2.jpg', alt: 'Taladro Makita 18V en uso perforando madera' },
        { src: '/images/taladro-makita-166-piezas/g4v2.jpg', alt: 'Taladro Makita 18V brushless con maletín de aluminio, cargador y 2 baterías' },
        { src: '/images/taladro-makita-166-piezas/g5v2.jpg', alt: 'Maletín Makita abierto: taladro, cargador, baterías y set de puntas (vista superior)' }
      ],
      colors: [ { name: 'Set 166 piezas', img: '/images/taladro-makita-166-piezas/g1v2.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Set 100% nuevo, en su empaque original y con garantía completa. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: '',
      specs: [ ['Marca','Makita'],['Modelo','Kit 166 piezas con maletín'],['Voltaje','20 V'],['Torque máx.','66 Nm'],['Motor','Brushless (sin escobillas)'],['Velocidades','2 (0-500 / 0-2000 RPM)'],['Impactos máx.','30.000 /min'],['Mandril','13 mm sin llave'],['Control de torque','22 + 1 + 1'],['Batería','Litio 2.0 Ah (incluida)'],['Funciones','Atornillador / Taladro / Percutor'],['Piezas totales','166'],['Empaque','Maletín de aluminio rígido'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [
        { src: '/images/taladro-makita-166-piezas/desc-1.webp', alt: 'Taladro Makita 18V + maletín con 166 piezas: taladro inalámbrico, cargador rápido, 2 baterías 18V 3.0Ah y set completo de accesorios' }
      ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl:'5★', w:'88%', pct:'88%' }, { lbl:'4★', w:'9%', pct:'9%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: ['/images/taladro-makita-166-piezas/rev-1.webp', '/images/taladro-makita-166-piezas/rev-2.webp', '/images/taladro-makita-166-piezas/rev-3.jpg', '/images/taladro-makita-166-piezas/rev-4.webp', '/images/taladro-makita-166-piezas/rev-5.webp', '/images/taladro-makita-166-piezas/rev-6.webp'],
      reviews: [
        { nm:'Sebastián C.', stars:5, date:'22 de agosto de 2026', text:'El set más completo que compré en años. Tengo otro taladro de marca conocida que costó el doble y este lo supera en torque y duración de batería. El motor brushless se nota: sin vibración excesiva ni calentamiento. Las 166 piezas no son relleno — las mechas cortan bien y el maletín tiene lugar para cada cosa.' },
        { nm:'Yumiko A.', stars:5, date:'17 de agosto de 2026', text:'Compra inteligente para taller propio. El torque hace diferencia con maderas duras. El selector de torque 22+1+1 es preciso: a nivel bajo no quema la madera y en percutor perfora mampostería sin esfuerzo. El indicador de batería evita cortes molestos a mitad de trabajo.' },
        { nm:'Marcelo I.', stars:5, date:'9 de agosto de 2026', text:'El motor brushless hace toda la diferencia. Pensé que a este precio meterían piezas de descarte y me equivoqué: los alicates agarran bien, las llaves están templadas y el taladro tiene potencia real. Lo usé en hormigón armado y no perdió velocidad.' },
        { nm:'Daniela F.', stars:4, date:'30 de julio de 2026', text:'Muy completo. Monté una cocina en kit con esto —tornillos, tacos, perforaciones en cerámico y madera— y las piezas aguantaron sin problemas. Le saco una estrella porque con uso intensivo la batería se agota en una hora, pero para el hogar alcanza bien.' }
      ]
    },
    'motosierra-nexpow-24v': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'motosierra-nexpow-24v',
      giftBonus: 'Escalera Telescópica Plegable', giftBonusImg: '/images/regalos/escalera-telescopica.jpg',      url: '/herramientas/motosierra-nexpow/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'NEXPOW', shopInitials: 'NX', shopName: 'NEXPOW',
      title: 'Motosierra Eléctrica Portátil NEXPOW 24V — Barra 16 cm, 2 Baterías de Litio, 2 Cadenas de Repuesto y Estuche',
      shortName: 'Motosierra Eléctrica NEXPOW 24V',
      variant: 'Kit 2 baterías', variantFull: 'Kit 2 baterías / Barra 16 cm', pickLabel: 'Kit',
      price: 27900, was: 69900, discount: '-60%', currency: 'ARS',
      rating: '4.5', reviewsCount: '198', sold: '1,640 vendidos', stock: 9,
      metaTitle: 'Motosierra Eléctrica Portátil NEXPOW 24V — 16 cm, 2 Baterías y 2 Cadenas | Envío Gratis Argentina',
      metaDesc: 'Motosierra eléctrica inalámbrica NEXPOW 24V con barra de 16 cm, 2 baterías de litio, 2 cadenas de repuesto, cargador y estuche rígido. Ligera (0.7 kg), con protección térmica. Ideal para podar ramas de hasta 12 cm. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/motosierra-nexpow-24v/g1.jpg', alt: 'Kit completo motosierra NEXPOW 24V con 2 baterías, 2 cadenas, cargador y estuche' },
        { src: '/images/motosierra-nexpow-24v/g2.jpg', alt: 'Contenido del paquete: cadenas, baterías, cargador, guante, aceite y estuche' },
        { src: '/images/motosierra-nexpow-24v/g3.jpg', alt: 'Motosierra NEXPOW 24V en uso con los accesorios incluidos' }
      ],
      colors: [ { name: 'Kit 2 baterías', img: '/images/motosierra-nexpow-24v/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Producto 100% nuevo, en su empaque original y con garantía completa. Una vez agotado el inventario, el precio vuelve a <b>$69.900 ARS</b>.',
      description: 'Una motosierra eléctrica inalámbrica pensada para la poda y el mantenimiento del jardín sin la fatiga de las herramientas grandes. Pesa apenas 0.7 kg y se maneja con una sola mano, con barra de 16 cm ideal para ramas de hasta 12 cm de diámetro. Funciona con batería de litio de 24V —sin cables ni enchufes— e incluye 2 baterías para trabajar más tiempo sin pausas, además de 2 cadenas de repuesto para no interrumpir la tarea. La velocidad de cadena de 5 m/s con protección térmica automática y la pantalla antisalpicaduras cuidan tanto el equipo como al operador. Incluye cargador, destornillador, depósito de aceite, guante de protección y un estuche rígido de transporte que mantiene todo organizado.',
      specs: [ ['Marca','NEXPOW'],['Modelo','DL04'],['Voltaje','24 V'],['Batería','24V 1500 mAh × 2 (incluidas)'],['Velocidad de cadena','5 m/s'],['Largo de barra','16 cm'],['Peso','0.7 kg'],['Dimensiones','44.5 × 14.5 × 22 cm'],['Incluye','2 cadenas de repuesto + estuche rígido'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '94%',
      ratingBars: [ { lbl:'5★', w:'74%', pct:'74%' }, { lbl:'4★', w:'18%', pct:'18%' }, { lbl:'3★', w:'5%', pct:'5%' }, { lbl:'2★', w:'2%', pct:'2%' }, { lbl:'1★', w:'1%', pct:'1%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Sebastián Q.', stars:5, date:'12 de agosto de 2026', text:'Perfecta para el jardín. Corté todas las ramas secas en menos de dos horas y las dos baterías alcanzaron sin pausas. Es mucho más potente de lo que esperaba para su tamaño.' },
        { nm:'Romina F.', stars:5, date:'3 de agosto de 2026', text:'Liviana y efectiva. Pesa casi nada y la manejo con una sola mano. Corté ramas de casi 12 cm sin esfuerzo. Que venga con dos cadenas de repuesto marca una diferencia real.' },
        { nm:'Diego A.', stars:4, date:'28 de julio de 2026', text:'Buena relación precio-prestación. Para uso doméstico es más que suficiente, las baterías cargan rápido y el estuche le da terminación profesional. Le saco una estrella porque la cadena se afloja levemente con uso intensivo.' },
        { nm:'Luciana E.', stars:5, date:'15 de julio de 2026', text:'Un descubrimiento. Nunca pensé que iba a usar una motosierra pero esta cambió todo: el jardín quedó impecable. Sin cable y con protección térmica, es la herramienta que faltaba.' }
      ]
    },
    'motosierra-makita-duc101z': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'motosierra-makita-duc101z',
      giftBonus: 'Escalera Telescópica Plegable', giftBonusImg: '/images/regalos/escalera-telescopica.jpg',      url: '/herramientas/motosierra-mkt/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Makita', shopInitials: 'MK', shopName: 'Makita', shopLogo: '/images/makita-logo.webp',
      title: 'Motosierra de Mano Makita DUC101Z 18V — Compacta Brushless, Espada 4" (100 mm), para Poda (sin batería)',
      shortName: 'Motosierra de Mano MKT DUC101Z 18V',
      variant: 'Sin batería', variantFull: 'Herramienta sola (sin batería ni cargador)', pickLabel: 'Modelo',
      price: 29500, was: 69900, discount: '-58%', currency: 'ARS',
      rating: '4.7', reviewsCount: '164', sold: '1,120 vendidos', stock: 7,
      metaTitle: 'Motosierra de Mano Makita DUC101Z 18V — Compacta Brushless, Espada 4" para Poda (sin batería) | Envío Gratis Argentina',
      metaDesc: 'Motosierra de mano inalámbrica Makita DUC101Z 18V: motor Brushless, espada de 4" (100 mm), velocidad de cadena 8 m/s, lubricación automática y protección XPT. Compacta y liviana (1,6–2,0 kg), ideal para poda de ramas de hasta 8 cm. Herramienta sola (batería no incluida). Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/motosierra-makita-duc101z/g1.jpg', alt: 'Motosierra de mano Makita DUC101Z 18V compacta con espada de 4 pulgadas' },
        { src: '/images/motosierra-makita-duc101z/g2.webp', alt: 'Makita DUC101Z cortando una rama pequeña con una sola mano' },
        { src: '/images/motosierra-makita-duc101z/g3.webp', alt: 'Makita DUC101Z podando una rama de un árbol en el jardín' },
        { src: '/images/motosierra-makita-duc101z/g4.webp', alt: 'Makita DUC101Z cortando ramas apoyadas en el suelo' }
      ],
      colors: [ { name: 'Sin batería', img: '/images/motosierra-makita-duc101z/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Herramienta 100% nueva, original Makita y con garantía. Una vez agotado el inventario, el precio vuelve a <b>$69.900 ARS</b>. <b>Importante:</b> se vende la herramienta sola — la batería y el cargador 18V no están incluidos.',
      description: 'La Makita DUC101Z es una motosierra de mano inalámbrica, compacta y ergonómica, diseñada para tareas de poda en jardines y trabajos livianos en el hogar. Equipada con motor sin escobillas (Brushless) para mayor durabilidad y menor mantenimiento, es ideal para cortar ramas de hasta 8 cm de diámetro. Gracias a su tecnología de protección extrema (XPT), resiste el polvo y la humedad en entornos difíciles. Además, su lubricación automática, su diseño liviano y la protección electrónica de la batería garantizan un uso eficiente, cómodo y seguro. Perfecta para poda, mantenimiento del jardín y cortes de madera en el hogar, con una ligereza y portabilidad que la hacen excelente para uso doméstico o profesional ligero. <b>Nota: es la herramienta sola, sin batería ni cargador (compatible con baterías Makita 18V LXT).</b>',
      specs: [ ['Marca','Makita'],['Modelo','DUC101Z'],['Tensión nominal','18V (batería no incluida)'],['Motor','Brushless (sin escobillas)'],['Espada','4" (100 mm)'],['Cadena','0,325" / 1,1 mm / 26 eslabones'],['Velocidad de cadena','8,0 m/s'],['Depósito de aceite','0,055 L (lubricación automática)'],['Nivel sonoro','87 dB(A)'],['Peso con batería','1,6 – 2,0 kg'],['Autonomía','330 cortes por carga (madera verde 1"×2")'],['Corte máx.','Ramas de hasta 8 cm de diámetro'],['Protección','XPT (polvo/humedad) + sobrecarga, sobredescarga y sobrecalentamiento'],['Dimensiones','408 × 90 × 249 mm (ultracompacta)'],['Incluye','Espada 4", cadena, funda, aceite 100 cc (sin batería ni cargador)'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [
        { src: '/images/motosierra-makita-duc101z/desc-1.webp', alt: 'Mini Motosierra Makita inalámbrica 48V — potente, segura y eficiente' },
        { src: '/images/motosierra-makita-duc101z/desc-2.webp', alt: 'Mini Motosierra Makita 48V — motor potente, batería de larga duración, liviana y portátil' },
        { src: '/images/motosierra-makita-duc101z/desc-3.webp', alt: 'Diseñada para rendimiento y seguridad: protector superior, botón de bloqueo y mango ergonómico antideslizante' },
        { src: '/images/motosierra-makita-duc101z/desc-4.webp', alt: 'Kit completo incluido: mini motosierra 48V, batería de litio, cargador, cadena de repuesto, espada, aceite, guantes y gafas' }
      ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl:'5★', w:'82%', pct:'82%' }, { lbl:'4★', w:'13%', pct:'13%' }, { lbl:'3★', w:'3%', pct:'3%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'1%', pct:'1%' } ],
      reviewPhotos: ['/images/motosierra-makita-duc101z/rev-1.webp', '/images/motosierra-makita-duc101z/rev-2.webp', '/images/motosierra-makita-duc101z/rev-3.webp', '/images/motosierra-makita-duc101z/rev-4.webp'],
      reviews: [
        { nm:'Gustavo R.', stars:5, date:'20 de agosto de 2026', text:'Calidad Makita de verdad. Ya tenía baterías 18V de otras herramientas, así que compré solo la máquina y fue la mejor decisión. Liviana, el motor brushless no te deja a pie y poda ramas gruesas sin forzar. La uso con una mano tranquilo.' },
        { nm:'Patricia L.', stars:5, date:'11 de agosto de 2026', text:'Compacta y muy cómoda. La lubricación automática de la cadena es un golazo, no tengo que estar aceitando a cada rato. Para el mantenimiento del jardín es ideal, corta parejo y hace poco ruido para ser motosierra.' },
        { nm:'Hernán D.', stars:4, date:'2 de agosto de 2026', text:'Excelente herramienta, muy bien terminada. Le saco una estrella solo porque hay que aclarar más que viene SIN batería ni cargador, yo ya sabía pero puede confundir. La máquina en sí, impecable.' },
        { nm:'Valeria M.', stars:5, date:'24 de julio de 2026', text:'Me sorprendió lo potente que es siendo tan chica. Podé todo el fondo en una tarde con una batería de 5Ah. Resiste bien el polvo y la humedad, la dejé a la intemperie un rato y siguió como nueva. Recomendada.' }
      ]
    },
    'sierra-circular-bosch-gks150': {
      slug: 'sierra-circular-bosch-gks150',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/sierra-bosch-gks150/',
      backUrl: '/herramientas/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Bosch', shopInitials: 'BO', shopName: 'Bosch',
      title: 'Sierra Circular Bosch GKS 150 Professional — 1500W, Disco 184mm, con Disco de 24 Dientes y Guía Paralela Incluidos',
      shortName: 'Sierra Circular BCH GKS 150 1500W',
      variant: 'Kit disco + guía', variantFull: 'Disco 24 dientes + guía paralela', pickLabel: 'Kit',
      price: 28900, was: 72900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '276', sold: '2,310 vendidos', stock: 7,
      metaTitle: 'Sierra Circular Bosch GKS 150 Professional 1500W — Disco 184mm, con Disco y Guía | Envío Gratis Argentina',
      metaDesc: 'Sierra circular Bosch GKS 150 Professional de 1500W con disco de 184mm, 6.000 rpm y profundidad de corte de 64mm. Incluye disco de 24 dientes, guía paralela y adaptador para aspiración de polvo. Bloqueo de disco y empuñadura auxiliar para cortes seguros y precisos. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/sierra-circular-bosch-gks150/g1.jpg', alt: 'Sierra Circular Bosch GKS 150 Professional con disco de 24 dientes incluido' },
        { src: '/images/sierra-circular-bosch-gks150/g2.jpg', alt: 'Sierra circular Bosch GKS 150 en detalle: base, empuñadura auxiliar y protección' },
        { src: '/images/sierra-circular-bosch-gks150/g3.jpg', alt: 'Sierra Bosch GKS 150 realizando corte profundo en madera' }
      ],
      colors: [ { name: 'Kit disco + guía', img: '/images/sierra-circular-bosch-gks150/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Producto 100% nuevo, original Bosch y con garantía oficial de 12 meses. Una vez agotado el inventario, el precio vuelve a <b>$72.900 ARS</b>.',
      description: 'La Sierra Circular Bosch GKS 150 Professional combina la fuerza de su motor de 1500W con la robustez que Bosch pone en su línea profesional, lista para trabajos pesados en obra o taller. Su disco de 184mm gira a 6.000 rpm y alcanza una profundidad de corte de 64mm a 90° y 45mm a 45°, ideal para cortes profundos y madera dura. Incluye recurso contra bloqueo y empuñadura auxiliar para mayor estabilidad y seguridad en cada corte, además de una salida de polvo eficiente que mantiene la zona de trabajo limpia. Las escobillas de carbón son de fácil acceso para un recambio simple. Viene completa con disco de sierra de 24 dientes, guía paralela y adaptador para aspiración de polvo, para empezar a trabajar apenas la recibís.',
      specs: [ ['Marca','Bosch'],['Línea','Professional'],['Modelo','GKS 150'],['Potencia','1500 W'],['Voltaje','220 V'],['Diámetro del disco','184 mm'],['Velocidad en vacío','6.000 rpm'],['Profundidad de corte (90°)','64 mm'],['Profundidad de corte (45°)','45 mm'],['Motor','Con escobillas'],['Bloqueo de disco','Sí'],['Peso','3,7 kg'],['Incluye','Disco 24 dientes + guía paralela + adaptador de aspiración'],['Garantía','Garantía oficial Bosch 12 meses'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl:'5★', w:'80%', pct:'80%' }, { lbl:'4★', w:'15%', pct:'15%' }, { lbl:'3★', w:'3%', pct:'3%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'1%', pct:'1%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Marcelo A.', stars:5, date:'14 de agosto de 2026', text:'Una Bosch es una Bosch. Potente y bien equilibrada, corté tablones de pino y hasta un poco de MDF sin que pierda fuerza. Que venga con el disco y la guía ya puesta te ahorra la primera compra. Impecable.' },
        { nm:'Daniela S.', stars:5, date:'5 de agosto de 2026', text:'La compré para la obra de casa y superó lo que esperaba. El corte sale derecho con la guía paralela y la salida de polvo realmente ayuda a no llenar todo de aserrín. Muy segura la traba del disco.' },
        { nm:'Fabián R.', stars:4, date:'27 de julio de 2026', text:'Excelente herramienta por lo que pagué. Tiene fuerza de sobra para uso de carpintería en casa. Le saco una estrella porque pesa un poco para trabajos largos arriba de la cabeza, pero es lo normal en esta potencia.' },
        { nm:'Luis M.', stars:5, date:'18 de julio de 2026', text:'La uso todos los días en el taller y no me falla. Las escobillas se cambian en dos minutos y el motor sigue como el primer día. Por este precio es un regalo, aproveché la liquidación sin dudar.' }
      ]
    },
    'compresor-maneko-50l': {
      slug: 'compresor-maneko-50l',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/compresor-maneko-50l/',
      backUrl: '/herramientas/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Lüsqtoff', shopInitials: 'LU', shopName: 'Lüsqtoff',
      title: 'Compresor de Aire Lüsqtoff 50 Litros — 2.5 HP, 220V Monofásico, con Kit de Accesorios y Manguera de 10 m',
      shortName: 'Compresor de Aire 50L 2.5 HP + Kit',
      variant: 'Kit completo', variantFull: 'Kit accesorios + manguera 10 m', pickLabel: 'Kit',
      price: 28900, was: 72900, discount: '-60%', currency: 'ARS',
      rating: '4.7', reviewsCount: '154', sold: '1,180 vendidos', stock: 6,
      metaTitle: 'Compresor de Aire Lüsqtoff 50 Litros 2.5 HP — 220V Monofásico, Kit + Manguera 10m | Envío Gratis Argentina',
      metaDesc: 'Compresor de aire Lüsqtoff de 50 litros y 2.5 HP, 220V monofásico. Caudal de 206 l/min y presión máxima de 116 psi. Incluye kit completo de accesorios (pistola de pintar, inflar, soplar y lavar) y manguera de 10 metros. Portátil con ruedas, manómetro y regulador de presión. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/compresor-maneko-50l/g1.jpg', alt: 'Compresor de aire Lüsqtoff 50 litros naranja con kit de accesorios y manguera' },
        { src: '/images/compresor-maneko-50l/g2.jpg', alt: 'Compresor Lüsqtoff 50L en detalle: motor 2.5 HP, manómetro y regulador' },
        { src: '/images/compresor-maneko-50l/g3.jpg', alt: 'Compresor de aire 50 litros con ruedas para traslado y kit neumático' }
      ],
      colors: [ { name: 'Kit completo', img: '/images/compresor-maneko-50l/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Producto 100% nuevo, en su empaque original y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$72.900 ARS</b>.',
      description: 'El compresor de aire Lüsqtoff de 50 litros está pensado para brindar potencia y autonomía tanto en el taller como en el mantenimiento del hogar. Su motor de 2.5 HP entrega un caudal constante de 206 litros por minuto y alcanza una presión máxima de 116 psi, suficiente para alimentar herramientas neumáticas exigentes. Funciona a 220V monofásico, así que se enchufa en cualquier instalación eléctrica común. El tanque horizontal de 50 litros montado sobre ruedas y con manija lo hace fácil de trasladar por todo el espacio de trabajo, y sus 28 kg de estructura están hechos para resistir el uso continuo. Incluye regulador de presión y manómetro para ajustar el flujo con precisión, y viene con un kit completo de accesorios —pistola para pintar, inflar, sopletear y lavar, más una manguera de 10 metros— para empezar a usarlo apenas lo recibís.',
      specs: [ ['Marca','Lüsqtoff'],['Modelo','LC25508KITMANEKO'],['Capacidad del tanque','50 L'],['Potencia','2,5 HP'],['Voltaje','220 V'],['Frecuencia','50 Hz'],['Fase eléctrica','Monofásica'],['Caudal de aire','206 l/min'],['Presión máxima','116 psi'],['Velocidad de rotación','2.850 rpm'],['Sistema','Pistón con lubricación por aceite'],['Peso','28 kg'],['Con ruedas','Sí'],['Incluye','Kit de accesorios + manguera de 10 m'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '93%',
      ratingBars: [ { lbl:'5★', w:'76%', pct:'76%' }, { lbl:'4★', w:'17%', pct:'17%' }, { lbl:'3★', w:'4%', pct:'4%' }, { lbl:'2★', w:'2%', pct:'2%' }, { lbl:'1★', w:'1%', pct:'1%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Ariel P.', stars:5, date:'16 de agosto de 2026', text:'Un fierro. Lo uso para inflar gomas, soplar y pintar unos muebles y no afloja nunca. Carga rápido el tanque y la manguera de 10 metros te da una libertad bárbara para moverte. Vino todo el kit como decía.' },
        { nm:'Sandra G.', stars:5, date:'7 de agosto de 2026', text:'Compra total. Para el taller de casa es más que suficiente, las ruedas ayudan un montón para moverlo porque pesa. El regulador y el manómetro andan perfecto. A este precio no lo dudé.' },
        { nm:'Rubén C.', stars:4, date:'29 de julio de 2026', text:'Muy buen compresor por la plata. Potente y completo con todos los accesorios. Le saco una estrella porque hace algo de ruido, pero es normal en los de pistón. Cumple de sobra para lo que lo necesito.' },
        { nm:'Noelia F.', stars:5, date:'20 de julio de 2026', text:'Llegó rápido y embalado impecable. Mi marido lo usa para la mecánica del auto y quedó chocho con la presión que tiene. El kit que trae te ahorra tener que comprar nada más. Recomendadísimo.' }
      ]
    },
    'kit-total-3en1': {
      slug: 'kit-total-3en1',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/kit-total-3en1/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Total', shopInitials: 'TO', shopName: 'Total',
      title: 'Kit de Herramientas Inalámbricas Total 3 en 1 — Taladro Percutor + Rotomartillo SDS-plus + Amoladora Angular 20V, 2 Baterías, Cargador y Maletín',
      shortName: 'Kit TT 3 en 1 — Taladro + Rotomartillo + Amoladora 20V',
      variant: 'Kit 3 en 1', variantFull: 'Taladro + Rotomartillo + Amoladora + 2 baterías', pickLabel: 'Kit',
      price: 49900, was: 124900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '337', sold: '1,420 vendidos', stock: 5,
      metaTitle: 'Kit Total 3 en 1 Inalámbrico 20V — Taladro Percutor + Rotomartillo SDS + Amoladora, 2 Baterías y Maletín | Envío Gratis Argentina',
      metaDesc: 'Kit de herramientas inalámbricas Total 3 en 1 con motor brushless: taladro percutor 66 Nm, rotomartillo SDS-plus (hormigón 26mm) y amoladora angular 115mm. Incluye 2 baterías 20V de 4 Ah, cargador, 47 accesorios, 3 brocas, 10 discos y maletín rígido. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/kit-total-3en1/g1.jpg', alt: 'Kit Total 3 en 1: taladro percutor, rotomartillo, amoladora, 2 baterías, cargador y maletín' },
        { src: '/images/kit-total-3en1/g2.jpg', alt: 'Herramientas inalámbricas Total 20V con accesorios incluidos' },
        { src: '/images/kit-total-3en1/g3.jpg', alt: 'Taladro percutor Total brushless 66 Nm con brocas y discos de corte' }
      ],
      colors: [ { name: 'Kit 3 en 1', img: '/images/kit-total-3en1/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Kit 100% nuevo, en su empaque original y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$124.900 ARS</b>.',
      description: 'Un set profesional inalámbrico Total con todo lo necesario para arrancar cualquier proyecto: taladro percutor, rotomartillo y amoladora angular, los tres con motor brushless para más potencia y vida útil. El taladro percutor de 20V entrega 66 Nm de torque con mandril metálico de 13mm y cambio mecánico de 2 velocidades. El rotomartillo con sistema SDS-plus perfora hasta 26mm en hormigón con 2,5 J de impacto, ideal para mampostería. La amoladora angular de 115mm alcanza 9.000 rpm para cortar y desbastar. Todo funciona con la misma plataforma de baterías de 20V —incluye 2 baterías de 4 Ah y cargador— y viene con 47 accesorios, 3 brocas, 10 discos de corte y un maletín rígido para tenerlo todo ordenado.',
      specs: [ ['Marca','Total'],['Modelo','TOSLI241198'],['Motor','Brushless (sin escobillas)'],['Voltaje','20 V'],['Taladro percutor','66 Nm · mandril 13mm · 2 velocidades'],['Rotomartillo','SDS-plus · impacto 2,5 J · hormigón 26mm'],['Amoladora angular','115 mm · hasta 9.000 rpm'],['Baterías','2 × 20V 4,0 Ah (incluidas)'],['Accesorios','47 piezas + 3 brocas + 10 discos de corte'],['Incluye','Cargador + maletín rígido'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl:'5★', w:'86%', pct:'86%' }, { lbl:'4★', w:'11%', pct:'11%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [ '/images/kit-total-3en1/rev-1.jpg', '/images/kit-total-3en1/rev-2.jpg', '/images/kit-total-3en1/rev-3.jpg', '/images/kit-total-3en1/rev-4.jpg' ],
      reviews: [
        { nm:'Hernán P.', stars:5, date:'15 de agosto de 2026', text:'Un fierro de kit. Las tres herramientas son brushless y se nota la potencia, el rotomartillo con SDS atravesó una pared de hormigón sin drama. Que vengan 2 baterías de 4Ah te deja laburar todo el día. Impecable el maletín.' },
        { nm:'Carla M.', stars:5, date:'6 de agosto de 2026', text:'Compré para la obra de casa y no me arrepiento. El taladro percutor tiene muchísima fuerza y la amoladora corta parejo. Todo con la misma batería, así que no estás cambiando cargadores. Llegó completo con los 47 accesorios.' },
        { nm:'Rodrigo S.', stars:4, date:'28 de julio de 2026', text:'Excelente relación precio-calidad. Para uso doméstico e incluso semiprofesional rinde un montón. Le saco una estrella porque la amoladora calienta un poco en uso prolongado, pero nada grave. Muy recomendable.' },
        { nm:'Natalia B.', stars:5, date:'19 de julio de 2026', text:'No soy experta pero me animé y quedé fascinada. Colgué estantes, corté caños y lijé una reja con un solo kit. Las baterías duran muchísimo y el maletín mantiene todo ordenado. Por este precio es un regalo.' }
      ]
    },
    'minisierra-sopladora-total': {
      slug: 'minisierra-sopladora-total',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/minisierra-sopladora/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Total', shopInitials: 'TO', shopName: 'Total', category: 'herramientas',
      title: 'Kit Total Minisierra Portátil + Sopladora Inalámbrica 20V — Motosierra de Poda 6", Soplador 2 Velocidades, 2 Baterías y Cargador',
      shortName: 'Kit TT Minisierra Portátil + Sopladora 20V',
      variant: 'Kit 2 en 1', variantFull: 'Minisierra de poda 6" + Sopladora + 2 baterías', pickLabel: 'Kit',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '96', sold: '720 vendidos', stock: 7,
      metaTitle: 'Kit Total Minisierra Portátil + Sopladora Inalámbrica 20V — Corte, Poda y Limpieza, 2 Baterías y Cargador | Envío Gratis Argentina',
      metaDesc: 'Kit Total inalámbrico 20V para corte, poda y limpieza: minisierra de poda portátil (espada 6", cadena 11 m/s, motor brushless, freno de seguridad y autolubricación) + sopladora compacta (18.000 rpm, 2 velocidades) para hojas, aserrín y polvo. Incluye 2 baterías 20V 2.0 Ah, cargador rápido y maletín. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/minisierra-sopladora-total/kit2.jpg', alt: 'Kit completo Total: minisierra portátil + sopladora con maletín, cargador y 2 baterías 20V' },
        { src: '/images/minisierra-sopladora-total/g1.jpg', alt: 'Minisierra de poda Total 20V con espada de 6 pulgadas' },
        { src: '/images/minisierra-sopladora-total/g2.jpg', alt: 'Sopladora inalámbrica Total 20V con batería y cargador' },
        { src: '/images/minisierra-sopladora-total/g3.jpg', alt: 'Minisierra Total 20V con batería de 2.0 Ah y cargador rápido' }
      ],
      colors: [ { name: 'Kit 2 en 1', img: '/images/minisierra-sopladora-total/kit2.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Kit 100% nuevo, en su empaque original y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Un kit inalámbrico Total 2 en 1 que resuelve el corte, la poda y la limpieza del jardín con una sola plataforma de baterías de 20V. La minisierra/motosierra portátil tiene espada de 6" (150 mm), cadena a 11 m/s y motor brushless (sin escobillas) para más potencia y autonomía; suma freno de cadena de seguridad, lubricación automática y un diseño compacto de una mano, ideal para podar ramas, cortar leña fina y trabajos de altura sin el peso de una motosierra tradicional. La sopladora compacta alcanza 18.000 rpm con 2 velocidades para juntar hojas, barrer el aserrín del corte o soplar el polvo del taller, garaje y vereda. Ambas herramientas comparten las baterías: el kit incluye 2 baterías de 20V 2.0 Ah, cargador rápido y maletín para transportar todo.',
      specs: [ ['Marca','Total'],['Modelo','TGSLI2066 (sierra) + TABLI2078 (soplador)'],['Voltaje','20 V'],['Minisierra','Espada 6" (150 mm) · cadena 11 m/s · motor brushless'],['Seguridad','Freno de cadena + lubricación automática'],['Sopladora','18.000 rpm · 2 velocidades · 2,7 m³/min'],['Baterías','2 × 20V 2,0 Ah (incluidas)'],['Cargador','Carga rápida (incluido)'],['Incluye','Maletín de transporte'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '94%',
      ratingBars: [ { lbl:'5★', w:'85%', pct:'85%' }, { lbl:'4★', w:'11%', pct:'11%' }, { lbl:'3★', w:'3%', pct:'3%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Hernán P.', stars:5, date:'15 de agosto de 2026', text:'La minisierra es una maravilla para podar. Corté ramas gruesas del limonero con una mano y sin esfuerzo. Que comparta batería con el soplador es un golazo, y vinieron las 2 baterías como decía.' },
        { nm:'Carla M.', stars:5, date:'6 de agosto de 2026', text:'Compré pensando en la poda y el soplador terminó siendo lo que más uso. Junto las hojas del patio en dos minutos y soplo el aserrín después de cortar. Livianos los dos, sin cables, una comodidad.' },
        { nm:'Diego A.', stars:4, date:'28 de julio de 2026', text:'Muy buen kit por el precio. La sierra corta genial y el maletín viene bien para guardar todo. Le saco una estrella porque para ramas muy gruesas la batería de 2Ah rinde justo, pero son dos así que voy rotando.' },
        { nm:'Romina T.', stars:5, date:'19 de julio de 2026', text:'Llegó rápido y bien embalado. La motosierra chica es ideal para mí que no quería algo pesado, y el soplador lo uso hasta para limpiar el auto. El freno de cadena me dio seguridad. Recontra recomendable.' }
      ]
    },
    'hidrolavadora-bosch-ghp180': {
      slug: 'hidrolavadora-bosch-ghp180',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/hidrolavadora-bosch/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Bosch', shopInitials: 'BO', shopName: 'Bosch', category: 'herramientas',
      title: 'Hidrolavadora Bosch GHP 180 Professional — Lavadora de Alta Presión 1800 W, 140 Bar y 400 L/h con Lanza, Boquillas y Botella de Detergente',
      shortName: 'Hidrolavadora BCH GHP 180 Professional — Alta Presión',
      variant: 'GHP 180 Professional', variantFull: '1800 W · 140 bar · 400 L/h', pickLabel: 'Modelo',
      price: 29900, was: 89900, discount: '-66%', currency: 'ARS',
      rating: '4.8', reviewsCount: '174', sold: '1,320 vendidos', stock: 6,
      metaTitle: 'Hidrolavadora Bosch GHP 180 Professional — Alta Presión 1800W · 140 Bar · 400 L/h | Envío Gratis Argentina',
      metaDesc: 'Hidrolavadora Bosch GHP 180 Professional de alta presión: 1800 W, 140 bar de presión máxima y 400 L/h de caudal. Incluye pistola, lanza, manguera, boquilla variable, boquilla rotativa (turbo), filtro de agua, conector rápido y botella de detergente. Ideal para auto, vereda, patio y fachadas. Garantía 1 año. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/hidrolavadora-bosch-ghp180/g1.jpg', alt: 'Hidrolavadora Bosch GHP 180 Professional de alta presión, color azul' },
        { src: '/images/hidrolavadora-bosch-ghp180/g2.jpg', alt: 'Kit Bosch GHP 180: pistola, lanza, manguera, boquillas, filtro y botella de detergente' },
        { src: '/images/hidrolavadora-bosch-ghp180/g3.jpg', alt: 'Hidrolavadora Bosch GHP 180 Professional vista de perfil' },
        { src: '/images/hidrolavadora-bosch-ghp180/ad.jpg', alt: 'Hidrolavadora Bosch GHP 180 Professional 1800W 140 bar con accesorios' }
      ],
      colors: [ { name: 'GHP 180 Professional', img: '/images/hidrolavadora-bosch-ghp180/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Hidrolavadora 100% nueva, original Bosch Professional y con garantía de 1 año. Una vez agotado el inventario, el precio vuelve a <b>$89.900 ARS</b>.',
      description: 'La Bosch GHP 180 Professional es una hidrolavadora de alta presión de la línea azul profesional de Bosch, pensada para los trabajos de limpieza más exigentes del hogar y el taller. Con 1800 W de potencia alcanza hasta 140 bar de presión y un caudal de 400 L/h, suficiente para sacar la mugre más incrustada del auto, la moto, la vereda, el patio, las rejas y las fachadas. Su boquilla variable permite pasar de chorro concentrado a abanico, y la boquilla rotativa (turbo) ataca la suciedad más difícil. Incluye un sistema de filtro de agua que protege la bomba, conector rápido y una botella aplicadora de detergente/espuma para el lavado del auto. Cuerpo compacto con mango plegable y ruedas para moverla con facilidad, respaldada por la calidad y la garantía Bosch Professional.',
      specs: [ ['Marca','Bosch Professional'],['Modelo','GHP 180'],['Potencia','1800 W'],['Presión máxima','140 bar'],['Caudal','400 L/h'],['Temp. máx. de entrada','40 °C'],['Manguera','5 m'],['Boquillas','Variable + rotativa (turbo)'],['Incluye','Filtro de agua + conector rápido + botella de detergente'],['Garantía','1 año Bosch Professional'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl:'5★', w:'83%', pct:'83%' }, { lbl:'4★', w:'13%', pct:'13%' }, { lbl:'3★', w:'3%', pct:'3%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Ariel S.', stars:5, date:'14 de agosto de 2026', text:'Es una Bosch, no hay con qué darle. Le pasé al auto que hacía meses no lavaba y quedó impecable, la boquilla turbo saca la tierra pegada de las llantas al toque. La botella de detergente viene joya para la espuma.' },
        { nm:'Noelia F.', stars:5, date:'5 de agosto de 2026', text:'Compré para lavar la vereda y el frente de casa y superó lo que esperaba. Tiene mucha presión y es compacta, la muevo sola con las rueditas. El filtro de agua tranquiliza porque cuido la bomba. A este precio fue un regalo.' },
        { nm:'Gustavo M.', stars:4, date:'27 de julio de 2026', text:'Muy buena máquina, presión de sobra para uso en casa. La uso para el auto, la moto y el patio. Le saco una estrella porque la manguera de 5m a veces me queda corta, pero es un detalle. Calidad Bosch de verdad.' },
        { nm:'Daniela R.', stars:5, date:'18 de julio de 2026', text:'Llegó rápido y con todos los accesorios que figuraban: las dos boquillas, el filtro, el conector y la botella. Anda perfecto, sopla con una fuerza bárbara. La garantía de 1 año de Bosch te deja tranquila.' }
      ]
    },
    'combo-hidrolavadora-aspiradora-trent': {
      slug: 'combo-hidrolavadora-aspiradora-trent',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/combo-trent/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Trent', shopInitials: 'TR', shopName: 'Trent', category: 'herramientas',
      title: 'Combo Hidrolavadora + Aspiradora Eléctrica de Alta Presión Trent HLT307 + VC19K 10L — Amarillo, 50 Hz',
      shortName: 'Combo Hidrolavadora + Aspiradora Trent — Alta Presión',
      variant: 'Combo HLT307 + VC19K', variantFull: 'Hidrolavadora 110 bar + Aspiradora 1200W 10L (seco/mojado)', pickLabel: 'Combo',
      price: 32900, was: 74900, discount: '-56%', currency: 'ARS',
      rating: '4.9', reviewsCount: '1367', sold: '2,180 vendidos', stock: 5,
      metaTitle: 'Combo Hidrolavadora + Aspiradora Trent HLT307 + VC19K — Alta Presión 110 Bar · Aspiradora 1200W 10L | Envío Gratis Argentina',
      metaDesc: 'Combo de limpieza Trent: hidrolavadora de alta presión HLT307 (110 bar / 1600 psi, 6,5 L/min, 3 pistones de acero, apagado automático y dosificador de detergente) + aspiradora VC19K 1200W de 10L seco/mojado con función soplado (19 kPa). Ideal para auto, patio, veredas, pisos y alfombras. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/combo-hidrolavadora-aspiradora-trent/g1.jpg', alt: 'Combo de limpieza Trent: aspiradora VC19K-10L e hidrolavadora HLT307 amarillas' },
        { src: '/images/combo-hidrolavadora-aspiradora-trent/g2.jpg', alt: 'Hidrolavadora y aspiradora Trent en uso: lavado de vereda y aspirado del interior del auto' },
        { src: '/images/combo-hidrolavadora-aspiradora-trent/g3.jpg', alt: 'Aspiradora Trent VC19K 1200W 10L: succión 19 kPa, manguera 1,5 m y cable 4 m' },
        { src: '/images/combo-hidrolavadora-aspiradora-trent/g4.jpg', alt: 'Accesorios incluidos en el combo Trent: lanzas, pistola, manguera, botella de detergente y más' }
      ],
      colors: [ { name: 'Combo HLT307 + VC19K', img: '/images/combo-hidrolavadora-aspiradora-trent/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Combo 100% nuevo, original Trent y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Combo de limpieza Trent que une dos máquinas en una sola compra: la hidrolavadora de alta presión HLT307 y la aspiradora seco/mojado VC19K de 10 litros. La hidrolavadora entrega hasta 110 bar (1600 psi) de presión con un caudal de 6,5 L/min y 3 pistones de acero, suficiente para despegar la mugre más incrustada del auto, la moto, la vereda, el patio, las rejas y las paredes. Trae lanza ajustable, dosificador de detergente, apagado automático al soltar el gatillo, protector térmico, manguera de 3 m y cable de 5 m. La aspiradora VC19K de 1200W aspira en seco y en mojado con 19 kPa de succión y depósito de 10 L, además de función soplado para juntar hojas y polvo; incluye manguera de 1,5 m, cable de 4 m, 4 ruedas para moverla con facilidad, boquillas para rincones y alfombras, y filtros de tela y espuma. Dos herramientas que se complementan para dejar impecable el interior y el exterior de tu casa y tu auto.',
      specs: [ ['Marca','Trent'],['Modelo','HLT307 + VC19K-10L'],['Color','Amarillo'],['Alimentación','220V · 50 Hz'],['Hidrolavadora — presión','110 bar (1600 psi)'],['Hidrolavadora — caudal','6,5 L/min'],['Hidrolavadora — pistones','3 de acero'],['Hidrolavadora — manguera / cable','3 m / 5 m'],['Aspiradora — potencia','1200 W'],['Aspiradora — capacidad','10 L (seco/mojado)'],['Aspiradora — succión','19 kPa + función soplado'],['Incluye','Lanza ajustable, pistola, botella de detergente, boquillas, filtros, 4 ruedas y accesorios'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl:'5★', w:'90%', pct:'90%' }, { lbl:'4★', w:'7%', pct:'7%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Carolina M.', stars:5, date:'15 de agosto de 2026', text:'Increíble su potencia para lavar y para aspirar. No se arrepentirán de la compra. Se lo regalé a mi novio y quedó enamorado.' },
        { nm:'Luciana P.', stars:5, date:'6 de agosto de 2026', text:'Amé este combo. La aspiradora es muy potente, trae todos los accesorios y el cable es bien largo, súper útil. La hidro también es muy potente; limpié la pared y con el chorro fino pude sacar las manchas de humedad.' },
        { nm:'Diego A.', stars:5, date:'29 de julio de 2026', text:'Muy buena relación precio/calidad para el uso que le voy a dar, particular en casa. Llegó rápido y bien embalado.' },
        { nm:'Hernán T.', stars:5, date:'20 de julio de 2026', text:'Lo usamos en casa para limpiar paredes, pisos y autos. Excelente relación de peso y funcionamiento, buena potencia y presión. Las terminaciones son de muy buena calidad.' },
        { nm:'Rodrigo S.', stars:4, date:'11 de julio de 2026', text:'Por ahora solo lo usé para el auto y anda bien, vas intercambiando las boquillas para que quede mejor. Se bancó bastante bien 40 minutos seguidos.' }
      ]
    },
    'kit-pintar-hidro-aspiradora': {
      slug: 'kit-pintar-hidro-aspiradora',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/kit-pintar-hidro-aspiradora/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Total', shopInitials: 'TO', shopName: 'Total',
      title: 'Kit Total 3 en 1 — Pistola para Pintar + Hidrolavadora + Aspiradora Inalámbrica 20V, 2 Baterías y Cargador',
      shortName: 'Kit TT — Pistola + Hidrolavadora + Aspiradora 20V',
      variant: 'Kit 3 en 1', variantFull: 'Pistola + Hidrolavadora + Aspiradora + 2 baterías', pickLabel: 'Kit',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '128', sold: '840 vendidos', stock: 6,
      metaTitle: 'Kit Total 3 en 1 20V — Pistola para Pintar + Hidrolavadora + Aspiradora Inalámbrica, 2 Baterías | Envío Gratis Argentina',
      metaDesc: 'Kit Total 3 en 1 inalámbrico 20V: pistola para pintar (800 ml/min), hidrolavadora portátil (24,8 bar con parada automática) y aspiradora de mano (9 kPa). Incluye 2 baterías de 2.0 Ah, cargador rápido, boquillas, manguera de 6m, generador de espuma y bolsa. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/kit-pintar-hidro-aspiradora/g1.jpg', alt: 'Kit Total 20V: pistola para pintar, hidrolavadora y aspiradora con 2 baterías y cargador' },
        { src: '/images/kit-pintar-hidro-aspiradora/g2.jpg', alt: 'Accesorios del kit Total 3 en 1: boquillas, manguera, generador de espuma y bolsa' }
      ],
      colors: [ { name: 'Kit 3 en 1', img: '/images/kit-pintar-hidro-aspiradora/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Kit 100% nuevo, en su empaque original y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Un kit inalámbrico Total 3 en 1 para la limpieza y el mantenimiento del hogar, todo con batería de 20V. Incluye una pistola para pintar con flujo de hasta 800 ml/min, recipiente de 1000 ml y amplitud de pulverización ajustable —ideal para portones, muebles y paredes—; una hidrolavadora portátil que alcanza 24,8 bar de presión con parada automática y manguera de 6 metros, perfecta para el auto, la vereda o el jardín; y una aspiradora de mano para polvo fino con 9 kPa de succión. Los tres comparten la misma plataforma de baterías de 20V: incluye 2 baterías de 2.0 Ah y cargador rápido, más un juego completo de boquillas, generador de espuma de 300 ml, conector de autosucción y bolsa de transporte.',
      specs: [ ['Marca','Total'],['Modelo','TOSLI230522'],['Voltaje','20 V'],['Pistola de pintar','800 ml/min · recipiente 1000 ml · 2 boquillas'],['Hidrolavadora','24,8 bar · 2,8 l/min · parada automática'],['Aspiradora','9 kPa · depósito 0,5 L'],['Baterías','2 × 20V 2,0 Ah (incluidas)'],['Incluye','Cargador rápido + manguera 6m + generador de espuma + bolsa'],['Piezas','Kit de 6 componentes'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '95%',
      ratingBars: [ { lbl:'5★', w:'84%', pct:'84%' }, { lbl:'4★', w:'12%', pct:'12%' }, { lbl:'3★', w:'3%', pct:'3%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Gabriel R.', stars:5, date:'13 de agosto de 2026', text:'Tres herramientas en uno y todas cumplen. Pinté el portón con la pistola y quedó parejo sin marcas, y la hidrolavadora le saca la mugre al auto sin problema. Que compartan batería es comodísimo.' },
        { nm:'Vanesa L.', stars:5, date:'4 de agosto de 2026', text:'Lo mejor es la practicidad. La aspiradora de mano la uso para el auto y las migas, la hidro para la vereda y la pistola para muebles. Livianas y sin cables. Vinieron las 2 baterías y el cargador rápido como figuraba.' },
        { nm:'Marcos D.', stars:4, date:'26 de julio de 2026', text:'Muy buen kit para la casa. La pistola de pintar anda genial y la hidrolavadora tiene buena presión para su tamaño (no esperes una industrial). Le saco una estrella porque la batería de 2Ah se descarga rápido si usás la hidro mucho rato.' },
        { nm:'Sofía A.', stars:5, date:'17 de julio de 2026', text:'Me sorprendió todo lo que trae por el precio. Boquillas, manguera, generador de espuma, bolsa… no tuve que comprar nada más. Ideal para el mantenimiento del hogar. Llegó rapidísimo y bien embalado.' }
      ]
    },
    'combo-bosch-18v': {
      slug: 'combo-bosch-18v',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/combo-bosch-18v/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Bosch', shopInitials: 'BO', shopName: 'Bosch',
      title: 'Combo Bosch 18V — Taladro Percutor GSB 18V-50 + Llave de Impacto GDX 18V-200 Brushless, 2 Baterías y Maletín',
      shortName: 'Combo BCH 18V — Taladro Percutor + Llave de Impacto',
      variant: 'Combo 2 herramientas', variantFull: 'Taladro GSB 18V-50 + Llave GDX 18V-200 + 2 baterías', pickLabel: 'Combo',
      price: 33900, was: 99900, discount: '-66%', currency: 'ARS',
      rating: '4.9', reviewsCount: '214', sold: '1,180 vendidos', stock: 5,
      metaTitle: 'Combo Bosch 18V Brushless — Taladro Percutor GSB 18V-50 + Llave de Impacto GDX 18V-200, 2 Baterías y Maletín | Envío Gratis Argentina',
      metaDesc: 'Combo Bosch 18V con motor Brushless: taladro percutor GSB 18V-50 (mandril metálico 13mm, 70 Nm) + llave de impacto GDX 18V-200 (mandril 2 en 1, 200 Nm). Incluye 2 baterías GBA 18V 2,0 Ah, cargador GAL 18V-20 y maletín. Garantía 2 años. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/combo-bosch-18v/g1.jpg', alt: 'Combo Bosch 18V: taladro percutor GSB 18V-50, llave de impacto GDX 18V-200, 2 baterías, cargador y maletín' },
        { src: '/images/combo-bosch-18v/g2.jpg', alt: 'Llave de impacto Bosch GDX 18V-200 Brushless en uso con batería ProCORE 18V' }
      ],
      colors: [ { name: 'Combo 2 herramientas', img: '/images/combo-bosch-18v/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Combo 100% nuevo, original Bosch y con garantía de 2 años. Una vez agotado el inventario, el precio vuelve a <b>$99.900 ARS</b>.',
      description: 'El combo Bosch 18V es la combinación ideal para quienes buscan versatilidad y productividad: una herramienta para perforar y otra para atornillar, las dos con motor Brushless (sin escobillas) que aporta más durabilidad y un 30% más de autonomía. El taladro percutor GSB 18V-50 tiene mandril metálico de apriete rápido de hasta 13mm y 70 Nm de torque. La llave de impacto GDX 18V-200 suma el exclusivo sistema Bosch con mandril 2 en 1 —1/4" hexagonal y 1/2" cuadrado— y 200 Nm de torque para los bulones más trabados. Ambas cuentan con protección de la batería contra sobrecalentamiento y protección electrónica del motor para una vida útil más larga. El combo se completa con 2 baterías GBA 18V de 2,0 Ah, un cargador GAL 18V-20 y un maletín plástico para transportar todo.',
      specs: [ ['Marca','Bosch'],['Modelo','GSB 18V-50 + GDX 18V-200'],['Motor','Brushless (sin escobillas) · +30% autonomía'],['Voltaje','18 V'],['Taladro percutor GSB 18V-50','Mandril metálico 13mm · 70 Nm'],['Llave de impacto GDX 18V-200','Mandril 2 en 1: 1/4" hex + 1/2" cuadrado · 200 Nm'],['Baterías','2 × GBA 18V 2,0 Ah (incluidas)'],['Cargador','GAL 18V-20'],['Protección','Batería (sobrecalentamiento) + electrónica del motor'],['Incluye','Maletín plástico + manual'],['Garantía','2 años'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl:'5★', w:'87%', pct:'87%' }, { lbl:'4★', w:'10%', pct:'10%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Matías G.', stars:5, date:'16 de agosto de 2026', text:'Calidad Bosch de punta. El taladro percutor tiene una fuerza impresionante y la llave de impacto con 200Nm saca cualquier bulón trabado. Que las dos sean brushless se nota en la autonomía, las baterías rinden muchísimo.' },
        { nm:'Lucía V.', stars:5, date:'7 de agosto de 2026', text:'Combo redondo para el laburo. Uso el taladro para perforar y la llave para armar estructuras, y con las 2 baterías no paro en todo el día. El maletín Bosch es resistente y ordena todo. La garantía de 2 años tranquiliza.' },
        { nm:'Esteban R.', stars:4, date:'29 de julio de 2026', text:'Herramientas de primera. La llave de impacto es una bestia y el taladro cumple de sobra. Le saco una estrella porque las baterías son de 2Ah y para uso intensivo me quedo corto, pero son intercambiables así que sumo otra más grande.' },
        { nm:'Paula C.', stars:5, date:'20 de julio de 2026', text:'Invertí en calidad y no me arrepiento. Son profesionales de verdad, livianas para lo potentes que son. El sistema brushless y la protección del motor dan la seguridad de que duran. A este precio fue una oportunidad única.' }
      ]
    },
    'escalera-telescopica-aluminio': {
      slug: 'escalera-telescopica-aluminio',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/escalera-telescopica/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'StepMax', shopInitials: 'SM', shopName: 'StepMax',
      title: 'Escalera Telescópica de Aluminio con Marco en A — Extensible 2,0 + 2,3 m, Plegable, 13 Escalones y 150 kg de Capacidad',
      shortName: 'Escalera Telescópica de Aluminio en A — 13 Escalones',
      variant: 'Marco en A 6+7', variantFull: 'Extensible 2,0 + 2,3 m · 13 escalones', pickLabel: 'Modelo',
      price: 28900, was: 72900, discount: '-60%', currency: 'ARS',
      rating: '4.7', reviewsCount: '186', sold: '2,440 vendidos', stock: 8,
      metaTitle: 'Escalera Telescópica de Aluminio con Marco en A — Extensible 2,0+2,3m, Plegable, 150 kg | Envío Gratis Argentina',
      metaDesc: 'Escalera telescópica de aluminio 2 en 1 con marco en A: se usa como escalera de tijera (2,0 m) o extendida contra la pared (2,3 m). 13 escalones, soporta 150 kg (330 lb), pestillos de seguridad y patas antideslizantes. Plegada mide 72 cm y pesa 11,4 kg. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/escalera-telescopica-aluminio/g1.jpg', alt: 'Escalera telescópica de aluminio con marco en A: en tijera, plegada y extendida' },
        { src: '/images/escalera-telescopica-aluminio/g2.jpg', alt: 'Escalera telescópica en A: medidas 2,0 m / 2,3 m, plegada 72 cm y capacidad 150 kg' },
        { src: '/images/escalera-telescopica-aluminio/g3.jpg', alt: 'Detalles de la escalera: tubos de aluminio, pestillos de bloqueo y pies antideslizantes' }
      ],
      colors: [ { name: 'Marco en A 6+7', img: '/images/escalera-telescopica-aluminio/g1.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Producto 100% nuevo, en su empaque original y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$72.900 ARS</b>.',
      description: 'Una escalera telescópica de aluminio 2 en 1 que se transforma según lo que necesites: usala con marco en A como escalera de tijera independiente, o extendida contra la pared como escalera recta. Está fabricada en aleación de aluminio de alta resistencia con tubo de 1,5 mm de espesor, soporta hasta 150 kg (330 libras) y tiene 13 escalones (6+7) que alcanzan 2,0 m en A y 2,3 m extendida. Sus pestillos de bloqueo de grado industrial, con marcas de abierto y cerrado, permiten ajustar la altura escalón por escalón de forma segura. Las patas de goma gruesas y antideslizantes aumentan el agarre en cualquier piso. Plegada mide apenas 72 cm de alto por 44 cm de ancho y pesa 11,4 kg, así que se guarda bajo la cama, en un placard o en el baúl del auto. Ideal para la limpieza del hogar, pintura, mantenimiento y todo trabajo en altura.',
      specs: [ ['Material','Aleación de aluminio (tubo 1,5 mm) + ABS + goma'],['Tipo','Marco en A / recta · telescópica · plegable'],['Escalones','13 (6 + 7)'],['Altura extendida','2,0 m (en A) · 2,3 m (recta)'],['Altura plegada','72 cm'],['Ancho','44 cm'],['Capacidad de carga','150 kg (330 lb)'],['Peso','11,4 kg'],['Bloqueo','Pestillos de seguridad grado industrial'],['Antideslizante','Patas de goma corrugadas'],['Color','Plateado'],['Garantía','Devolución gratis en 30 días'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '95%',
      ratingBars: [ { lbl:'5★', w:'80%', pct:'80%' }, { lbl:'4★', w:'14%', pct:'14%' }, { lbl:'3★', w:'4%', pct:'4%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'1%', pct:'1%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Diego M.', stars:5, date:'14 de agosto de 2026', text:'Una escalera que vale por tres. La uso en A para pintar el techo y extendida para limpiar las canaletas. El aluminio es firme, no se siente endeble ni con mi peso. Plegada no ocupa nada, la guardo atrás del placard.' },
        { nm:'Carolina T.', stars:5, date:'5 de agosto de 2026', text:'Práctica y segura. Los pestillos hacen un clic firme al trabar cada tramo, te da mucha tranquilidad. Es liviana para lo alta que llega. La traje en el baúl del auto sin problema. Excelente compra.' },
        { nm:'Fernando A.', stars:4, date:'27 de julio de 2026', text:'Muy buena relación precio-calidad. Resistente y bien terminada, las patas de goma agarran bien. Le saco una estrella porque al plegarla hay que acompañar los tramos con cuidado para no pellizcarse los dedos, pero es cuestión de maña.' },
        { nm:'Marina S.', stars:5, date:'18 de julio de 2026', text:'No puedo creer lo compacta que queda. Vivo en departamento y no tenía dónde guardar una escalera; esta se pliega a 72 cm y listo. Aguanta perfecto, subí a cambiar lámparas y arreglar cortinas sin que se mueva nada.' }
      ]
    },
    'taladro-dewalt-dcd7781d2': {
      slug: 'taladro-dewalt-dcd7781d2',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/herramientas/taladro-dewalt/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'DeWalt', shopInitials: 'DW', shopName: 'DeWalt',
      title: 'Taladro Percutor Atornillador DeWalt DCD7781D2 20V MAX Brushless — 65 Nm, 2 Baterías 2.0Ah, Cargador y Maletín',
      shortName: 'Taladro Percutor DWT DCD7781D2 20V Brushless',
      variant: 'Kit 2 baterías', variantFull: 'DCD7781D2 + 2 baterías 2.0Ah + cargador + maletín', pickLabel: 'Kit',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '318', sold: '2,760 vendidos', stock: 6,
      metaTitle: 'Taladro Percutor DeWalt DCD7781D2 20V MAX Brushless — 65 Nm, 2 Baterías, Cargador y Maletín | Envío Gratis Argentina',
      metaDesc: 'Taladro percutor atornillador DeWalt DCD7781D2 20V MAX con motor Brushless, 65 Nm de torque, mandril de 13mm, 2 velocidades y 15 posiciones de torque. Incluye 2 baterías de litio 2.0Ah, cargador rápido (1h) y maletín. Luz LED y velocidad variable. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/taladro-dewalt-dcd7781d2/g1-kit.jpg', alt: 'Kit completo Taladro DeWalt 20V MAX con maletín de aluminio, 2 baterías 2.0Ah, cargador y juego de brocas, puntas y herramientas de mano' },
        { src: '/images/taladro-dewalt-dcd7781d2/g1.jpg', alt: 'Kit Taladro Percutor DeWalt DCD7781D2 20V MAX con maletín, cargador y 2 baterías 2.0Ah' },
        { src: '/images/taladro-dewalt-dcd7781d2/g2.jpg', alt: 'Qué incluye el kit DeWalt: taladro atornillador compacto, 2 baterías 2Ah, cargador y caja plástica' },
        { src: '/images/taladro-dewalt-dcd7781d2/g3.jpg', alt: 'Taladro percutor DeWalt 20V MAX Brushless perforando madera en banco de trabajo' },
        { src: '/images/taladro-dewalt-dcd7781d2/g4.jpg', alt: 'Taladro DeWalt DCD7781D2 20V con cargador rápido y 2 baterías de litio 2.0Ah' }
      ],
      colors: [ { name: 'Kit 2 baterías', img: '/images/taladro-dewalt-dcd7781d2/g1-kit.jpg' } ],
      whyCheap: 'Liquidación por renovación de catálogo. Producto 100% nuevo, original DeWalt y con garantía del fabricante. Una vez agotado el inventario, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'El taladro percutor atornillador DeWalt DCD7781D2 es una herramienta profesional inalámbrica de 20V MAX con motor Brushless (sin escobillas), un 17% más eficiente, con más autonomía y menos mantenimiento. Entrega 65 Nm de torque y hasta 8.500 golpes por minuto para perforar madera (38mm), metal (13mm) y hormigón (13mm). Su mandril metálico de ajuste rápido de 13mm permite cambiar accesorios al instante, y suma 2 velocidades mecánicas, 15 posiciones de torque, interruptor de velocidad variable, función reversa y luz LED para trabajar en espacios oscuros. De diseño compacto y liviano (2 kg) con empuñadura soft grip. El kit incluye 2 baterías de litio de 2.0Ah con indicador de carga, un cargador rápido (1 hora) y un maletín de transporte.',
      specs: [ ['Marca','DeWalt'],['Modelo','DCD7781D2-B2'],['Línea','20V MAX Li-ION'],['Motor','Brushless (sin escobillas)'],['Voltaje','20 V'],['Torque máximo','65 Nm'],['Mandril','13 mm de ajuste rápido'],['Velocidades','2 mecánicas · 15 posiciones de torque'],['Golpes por minuto','8.500'],['Perforación','Madera 38mm · Metal 13mm · Hormigón 13mm'],['Baterías','2 × 20V 2,0 Ah de litio (incluidas)'],['Cargador','Carga rápida (1 h)'],['Peso','2 kg'],['Incluye','Maletín de transporte + luz LED'],['Garantía','Garantía oficial DeWalt'] ],
      descExpanded: true, descImages: [],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl:'5★', w:'90%', pct:'90%' }, { lbl:'4★', w:'7%', pct:'7%' }, { lbl:'3★', w:'2%', pct:'2%' }, { lbl:'2★', w:'1%', pct:'1%' }, { lbl:'1★', w:'0%', pct:'0%' } ],
      reviewPhotos: [],
      reviews: [
        { nm:'Gonzalo P.', stars:5, date:'18 de agosto de 2026', text:'DeWalt no decepciona. El motor brushless tiene una fuerza impresionante, atravesó pared de hormigón sin esfuerzo. Las 2 baterías rinden muchísimo y cargan en una hora. El maletín viene bárbaro para guardar todo.', thumb:'/images/taladro-dewalt-dcd7781d2/rev-1.jpg' },
        { nm:'Analía R.', stars:5, date:'9 de agosto de 2026', text:'Herramienta profesional de verdad. Liviana y compacta, la manejo cómoda todo el día. Las 15 posiciones de torque son ideales para atornillar sin pasarte. Calidad DeWalt, llegó impecable.', thumb:'/images/taladro-dewalt-dcd7781d2/rev-2.jpg' },
        { nm:'Cristian V.', stars:4, date:'30 de julio de 2026', text:'Excelente taladro, cumple de sobra para uso profesional y doméstico. Le saco una estrella solo porque me hubiera gustado que las baterías fueran de más amperaje, pero 2.0Ah rinde bien. La luz LED ayuda un montón.', thumb:'/images/taladro-dewalt-dcd7781d2/rev-3.jpg' },
        { nm:'Daiana M.', stars:5, date:'21 de julio de 2026', text:'La mejor compra para el taller. Potente, precisa y con doble batería no parás nunca. El mandril de ajuste rápido es comodísimo para cambiar puntas. A este precio fue una oportunidad única.', thumb:'/images/taladro-dewalt-dcd7781d2/rev-4.jpg' },
        { nm:'Matías L.', stars:5, date:'13 de julio de 2026', text:'Llegó en 3 días y tal cual la publicación: el taladro, las 2 baterías, el cargador y el maletín. Lo probé en madera y en pared y anda impecable. Por el precio que pagué es un lujo.', thumb:'/images/taladro-dewalt-dcd7781d2/rev-5.jpg' },
        { nm:'Flor B.', stars:5, date:'5 de julio de 2026', text:'Se lo regalé a mi marido y está feliz. Muy bien embalado, original y con las dos baterías. La uso yo también porque es liviana y fácil de manejar. Recomendadísimo.', thumb:'/images/taladro-dewalt-dcd7781d2/rev-6.jpg' }
      ]
    },
    'casa-perro-qperron': {
      slug: 'casa-perro-qperron', hidden: true,
      url: '/casa-perro/',
      brand: 'Q Perrón',
      shopInitials: 'QP',
      shopName: 'Q Perrón',
      title: 'Casa para Perro Q Perrón — Raza Chica · Resistente al Exterior, Fácil de Ensamblar y Limpiar (63 × 54 × 59 cm)',
      shortName: 'Casa para Perro Q Perrón — Raza Chica',
      variant: 'Techo Azul',
      variantFull: 'Techo Azul',
      price: 19990,
      was: 39990,
      discount: '-50%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '1,342',
      sold: '3,120 vendidos',
      stock: 11,
      metaTitle: 'Casa para Perro Q Perrón Raza Chica — Resistente al Exterior | Envío Gratis Argentina',
      metaDesc: 'Casa para perro raza chica de polipropileno con protección UV. Resistente a la intemperie, 100% lavable y fácil de armar. Medidas 63 × 54 × 59 cm. Envío gratis a toda Argentina.',
      gallery: [
        { src: CP + 'casa-1.jpg', alt: 'Casa para perro Q Perrón con techo azul' },
        { src: CP + 'casa-9.jpg', alt: 'Casa para perro en el jardín' },
        { src: CP + 'casa-5.jpg', alt: 'Medidas: 63 × 54 × 59 cm' },
        { src: CP + 'casa-6.jpg', alt: 'Materiales premium, fácil de limpiar' },
        { src: CP + 'casa-8.jpg', alt: 'Casa para perro resistente a la intemperie' },
        { src: CP + 'casa-7.jpg', alt: 'Puerta amplia y techo con borde extendido' }
      ],
      colors: [
        { name: 'Azul',  img: CP + 'casa-1.jpg' },
        { name: 'Gris',  img: CP + 'casa-2.jpg' },
        { name: 'Verde', img: CP + 'casa-3.jpg' },
        { name: 'Rojo',  img: CP + 'casa-4.jpg' }
      ],
      whyCheap: 'Estamos renovando el catálogo de temporada y liquidando el stock restante. Cada unidad es 100% nueva, en su empaque original. Cuando repongamos inventario, el precio vuelve a su valor habitual.',
      description: 'Dale a tu mascota un refugio cómodo y seguro para adentro o afuera. La Casa para Perro Q Perrón (raza chica) está fabricada en plástico de polipropileno con protección UV, resistente a la intemperie, libre de óxido y muy fácil de limpiar. Su techo tiene un borde extendido sobre la puerta que desvía la lluvia, y el diseño ventilado mantiene a tu perro fresco en climas cálidos. Es 100% lavable: podés usar agua, detergente, cepillo o hidrolavadora sin problema. No es tóxica, no se astilla, no acumula moho ni hongos y no se descarapela. Se arma en minutos, sin herramientas. Medidas: 63 cm de largo × 54 cm de frente × 59 cm de alto.',
      specs: [
        ['Marca', 'Q Perrón'],
        ['Tamaño', 'Raza chica'],
        ['Medidas', '63 cm largo × 54 cm frente × 59 cm alto'],
        ['Material', 'Polipropileno con protección UV'],
        ['Uso', 'Interior y exterior'],
        ['Limpieza', '100% lavable (agua, detergente, cepillo o hidrolavadora)'],
        ['Techo', 'Borde extendido sobre la puerta (desvía la lluvia)'],
        ['Ventilación', 'Diseño ventilado, mantiene fresco al perro'],
        ['Resistencia', 'A la intemperie · libre de óxido · no tóxica'],
        ['Armado', 'Fácil de ensamblar, sin herramientas'],
        ['Colores', 'Azul, Gris, Verde y Rojo']
      ],
      descImages: [
        { src: CP + 'casa-5.jpg', alt: 'Medidas de la casa para perro' },
        { src: CP + 'casa-6.jpg', alt: 'Materiales premium y fácil de limpiar' },
        { src: CP + 'casa-7.jpg', alt: 'La casa ideal para tu perrijo' },
        { src: CP + 'casa-9.jpg', alt: 'Casa para perro en el jardín' }
      ],
      reviews: [
        { nm: 'Rocío A.', stars: 5, date: '20 de septiembre de 2026', variant: 'Techo Azul', text: 'Mi perrita la amó desde el primer día. Es súper resistente y la armé sola en 10 minutos. La dejé en el patio y aguantó la lluvia perfecto.' },
        { nm: 'Diego F.', stars: 5, date: '12 de septiembre de 2026', variant: 'Techo Rojo', text: 'Excelente calidad para el precio. El plástico es grueso y no se mueve con el viento. Fácil de lavar con la manguera.' },
        { nm: 'Carla V.', stars: 4, date: '3 de septiembre de 2026', variant: 'Techo Verde', text: 'Muy linda y cómoda para mi caniche. Le saco una estrella porque llegó un día tarde, pero el producto es tal cual la foto.' },
        { nm: 'Nahuel P.', stars: 5, date: '27 de agosto de 2026', variant: 'Techo Gris', text: 'La compré para el jardín y quedó bárbara. Ventilada, no junta calor y se limpia en dos minutos. Recomendadísima.' }
      ]
    },
    'alfajor-rasta-negro': {
      slug: 'alfajor-rasta-negro', hidden: true,
      url: '/alfajor-rasta/',
      brand: 'Rasta',
      shopInitials: 'RA',
      shopName: 'Rasta',
      title: 'Alfajor Rasta Negro — Chocolate Negro con Dulce de Leche, 70 g · Pack x40 o x80 unidades',
      shortName: 'Alfajores Rasta Negro',
      variant: 'Pack x40 unidades',
      variantFull: 'Pack x40 unidades',
      price: 19999,
      was: 33999,
      discount: '-41%',
      currency: 'ARS',
      rating: '4.9',
      reviewsCount: '2,180',
      sold: '9,340 vendidos',
      stock: 15,
      metaTitle: 'Alfajor Rasta Negro — Pack x40 o x80 | Chocolate Negro y Dulce de Leche | Envío Gratis Argentina',
      metaDesc: 'Alfajores Rasta Negro: galleta de chocolate, relleno generoso de dulce de leche y baño de repostería. 70 g c/u. Elegí pack x40 o x80. Envío gratis a toda Argentina.',
      gallery: [
        { src: AL + 'alfajor-main.webp', alt: 'Alfajor Rasta Negro — envase y producto' },
        { src: AL + 'alfajor-1.webp', alt: 'Alfajores Rasta Negro con dulce de leche' },
        { src: AL + 'alfajor-4.webp', alt: 'Alfajor Rasta Negro y su envoltorio' },
        { src: AL + 'alfajor-6.webp', alt: 'Alfajor Rasta cortado: relleno de dulce de leche' },
        { src: AL + 'alfajor-2.webp', alt: 'Rasta Negro — chocolate negro' },
        { src: AL + 'alfajor-3.webp', alt: 'Rasta: metenos 20 minutos en el freezer' }
      ],
      offers: [
        { id: 'x40', name: 'Pack x40 unidades', price: 19999, was: 33999, discount: '-41%', badge: 'MÁS ELEGIDO', img: AL + 'alfajor-main.webp' },
        { id: 'x80', name: 'Pack x80 unidades', price: 34999, was: 63999, discount: '-45%', badge: 'MEJOR VALOR', badgeColor: 'green', img: AL + 'alfajor-4.webp' }
      ],
      whyCheap: 'Compra directa a fábrica y venta por pack mayorista: bajamos el precio por unidad para que te lleves más. Producto siempre fresco, con fecha de vencimiento vigente.',
      description: 'Los Alfajores Rasta Negro son puro bajón: dos galletas de chocolate con un relleno generoso de auténtico dulce de leche argentino y un baño de repostería de chocolate negro. Cada unidad trae 70 g de sabor intenso, ideal para la merienda, el mate o para tener siempre a mano "en caso de bajón". Vienen por pack mayorista para que no te quedes sin: elegí x40 o x80 unidades. Tip: metelos 20 minutos en el freezer y el dulce de leche queda espectacular. Industria Argentina.',
      specs: [
        ['Marca', 'Rasta'],
        ['Sabor', 'Chocolate negro'],
        ['Relleno', 'Dulce de leche'],
        ['Baño', 'Repostería (chocolate negro)'],
        ['Peso por unidad', '70 g'],
        ['Presentaciones', 'Pack x40 o x80 unidades'],
        ['Origen', 'Industria Argentina'],
        ['Conservación', 'Lugar fresco y seco']
      ],
      descImages: [
        { src: AL + 'alfajor-6.webp', alt: 'Relleno de dulce de leche del alfajor Rasta' },
        { src: AL + 'alfajor-2.webp', alt: 'Alfajor Rasta Negro' },
        { src: AL + 'alfajor-3.webp', alt: 'Metenos 20 minutos en el freezer' }
      ],
      reviews: [
        { nm: 'Sofía L.', stars: 5, date: '22 de septiembre de 2026', variant: 'Pack x80 unidades', text: 'Un vicio. El dulce de leche es abundante y el chocolate negro no es empalagoso. Compré el x80 y volaron en casa en una semana.' },
        { nm: 'Matías R.', stars: 5, date: '14 de septiembre de 2026', variant: 'Pack x40 unidades', text: 'Llegaron fresquísimos y bien embalados. Con el mate son un golazo. El pack x40 me rindió un montón.' },
        { nm: 'Julieta A.', stars: 5, date: '5 de septiembre de 2026', variant: 'Pack x80 unidades', text: 'Los del freezer quedan increíbles como dice la promo. Precio imbatible por unidad comprando el pack grande.' },
        { nm: 'Franco D.', stars: 4, date: '29 de agosto de 2026', variant: 'Pack x40 unidades', text: 'Muy ricos y tal cual la foto. Le saco una estrella porque uno venía un poco aplastado, pero el resto perfecto.' }
      ]
    },
    'patinete-youin-xl3': {
      slug: 'patinete-youin-xl3',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/patinete/youin-xl3/',
      brand: 'Youin',
      shopInitials: 'YO',
      shopName: 'Youin',
      title: 'Patinete Eléctrico Youin XL3 SUV — Motor 800W, Ruedas 10" Tubeless, Batería 48V, Autonomía hasta 45 km, Velocidad 25 km/h, Doble Suspensión y Freno de Disco (Soporta 120 kg)',
      shortName: 'Patinete Eléctrico Youin XL3',
      variant: 'Negro',
      variantFull: 'Negro / 10"',
      price: 27900,
      was: 55900,
      discount: '-50%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '1,927',
      sold: '6,540 vendidos',
      stock: 8,
      metaTitle: 'Patinete Eléctrico Youin XL3 — 800W, ruedas 10", autonomía 45 km',
      metaDesc: 'Patinete eléctrico Youin XL3 SUV: motor 800W, ruedas 10" tubeless, doble suspensión, freno de disco, batería 48V con hasta 45 km de autonomía y 25 km/h. Plegable.',
      gallery: [
        { src: '/images/patinete-youin/p1.jpg', alt: 'Patinete eléctrico Youin XL3 negro con detalles verdes' },
        { src: '/images/patinete-youin/p2.jpg', alt: 'Perfil lateral del patinete Youin XL3' },
        { src: '/images/patinete-youin/p3.jpg', alt: 'Pantalla LED y manillar del Youin XL3' },
        { src: '/images/patinete-youin/p4.jpg', alt: 'Patinete Youin XL3 plegado y portátil' },
        { src: '/images/patinete-youin/p5.jpg', alt: 'Suspensión y freno de disco del Youin XL3' },
        { src: '/images/patinete-youin/p6.jpg', alt: 'Rueda de 10 pulgadas tubeless con freno de disco' }
      ],
      whyCheap: 'Estamos renovando el catálogo de temporada y liquidando el stock restante en lugar de almacenarlo. Cada unidad es 100% nueva, en su empaque original y con garantía. Cuando repongamos inventario, el precio vuelve a su valor habitual.',
      description: 'El patinete eléctrico Youin XL3 SUV está pensado para moverte por la ciudad con potencia y comodidad. Su motor de 800W sube pendientes sin esfuerzo y la batería de 48V ofrece hasta 45 km de autonomía para llegar lejos con una sola carga. Las ruedas neumáticas de 10" tubeless junto con la doble suspensión absorben los baches para un andar suave y estable. Frena con seguridad gracias al doble freno de disco, controla velocidad y batería en la pantalla LED, y guárdalo en segundos con su sistema plegable. Soporta hasta 120 kg.',
      specs: [
        ['Marca', 'Youin'],
        ['Modelo', 'XL3 SUV'],
        ['Motor', '800W'],
        ['Velocidad máxima', '25 km/h'],
        ['Autonomía', 'Hasta 45 km'],
        ['Batería', '48V 12,5Ah Litio'],
        ['Ruedas', '10" tubeless (neumáticas)'],
        ['Frenos', 'Disco delantero y trasero'],
        ['Suspensión', 'Doble (delantera y trasera)'],
        ['Pantalla', 'LED (velocidad y batería)'],
        ['Plegable', 'Sí'],
        ['Carga máxima', 'Hasta 120 kg']
      ],
      descImages: [
        { src: '/images/patinete-youin/p3.jpg', alt: 'Pantalla LED con velocidad y batería' },
        { src: '/images/patinete-youin/p5.jpg', alt: 'Doble suspensión y freno de disco' }
      ],
      reviews: [
        { nm: 'Martín G.', stars: 5, date: '12 de agosto de 2026', variant: 'Negro / 10"', text: 'Sube las cuestas de mi barrio sin problema. La batería rinde muchísimo, hago toda la semana con una sola carga.' },
        { nm: 'Carla R.', stars: 5, date: '8 de agosto de 2026', variant: 'Negro / 10"', text: 'Las ruedas grandes y la suspensión hacen que no sientas los pozos. Muy cómodo y estable.' },
        { nm: 'Diego_urbano', stars: 5, date: '3 de agosto de 2026', variant: 'Negro / 10"', text: 'Potente de verdad. Lo pliego y entra en el baúl del auto sin drama.' },
        { nm: 'Sofía M.', stars: 5, date: '29 de julio de 2026', variant: 'Negro / 10"', text: 'Llegó nuevo y en su caja. Anda perfecto y frena muy bien con los dos discos.' },
        { nm: 'Nicolás P.', stars: 4, date: '25 de julio de 2026', variant: 'Negro / 10"', text: 'Muy buen patín por lo que sale. Le doy 4 estrellas solo porque tardó un par de días de más el envío.' }
      ]
    },

    /* producto FANTASMA (hidden, sin url): solo lo usa el order bump "lleva otro a mitad de precio" */
    'glucotrack-extra': {
      slug: 'glucotrack-extra', hidden: true,
      shortName: '1 GlucoTrack adicional', title: '1 GlucoTrack adicional',
      brand: 'GLUCOTRACK', shopInitials: 'GT', shopName: 'GlucoTrack',
      price: 9900, was: 19900, currency: 'ARS', discount: '-50%',
      gallery: [{ src: GLU + 'pack1.jpg', alt: '1 GlucoTrack adicional' }]
    },

    /* producto FANTASMA (hidden, sin url): solo lo usa el order bump de los taladros (set-taladro + taladro-makita) */
    'kit-profesional-herramientas': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'kit-profesional-herramientas', hidden: true,
      shortName: 'Kit Profesional de Herramientas', title: 'Kit Profesional de Herramientas — 7 Componentes',
      brand: 'Total', shopInitials: 'TO', shopName: 'Total',
      price: 19990, was: 49990, currency: 'ARS', discount: '-60%',
      gallery: [{ src: '/images/kit-profesional-herramientas/g1.jpg', alt: 'Kit Profesional de Herramientas: 7 componentes para complementar tu kit de 166 piezas' }]
    },
    'glucotrack-glucometro': {
      slug: 'glucotrack-glucometro', hidden: true,
      url: '/glucometro/glucotrack/',
      cartBump: { slug: 'glucotrack-extra', offer: '', name: '1 GlucoTrack adicional', img: GLU + 'pack1.jpg', price: 9900, was: 19900, hint: 'Solo en este pedido', badge: '-50%', ttl: 'Lleva otro a mitad de precio', benef: 'Suma otra unidad del GlucoTrack con 50% OFF' },
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'GLUCOTRACK', shopInitials: 'GT', shopName: 'GlucoTrack',
      title: 'Glucómetro No Invasivo GLUCOTRACK™ — Medí tu Glucosa Sin Agujas ni Pinchazos, Pantalla Digital con Historial, Sensor de Frecuencia Cardíaca y Oxígeno, Conexión Bluetooth (100% Indoloro)',
      shortName: 'Glucómetro No Invasivo GLUCOTRACK',
      variant: 'Digital', variantFull: 'Glucómetro no invasivo · sin agujas',
      price: 19900, was: 44900, discount: '-56%', currency: 'ARS',
      rating: '4.8', reviewsCount: '12,374', sold: '18,900 vendidos', stock: 9, descExpanded: true,
      metaTitle: 'Glucómetro No Invasivo GLUCOTRACK™ — Sin Agujas ni Pinchazos | Envío Gratis Argentina',
      metaDesc: 'Medí tu glucosa sin agujas ni dolor con el glucómetro no invasivo GLUCOTRACK™. Lectura digital en segundos, sensor de frecuencia cardíaca y oxígeno, conexión Bluetooth. 100% indoloro. Envío gratis a toda Argentina.',
      gallery: [
        { src: GLU + 'n1.webp', alt: 'GLUCOTRACK glucómetro no invasivo — 50% de descuento' },
        { src: GLU + 'n2.webp', alt: 'Método sin extracción de sangre: mide azúcar, oxígeno y presión' },
        { src: GLU + 'n3.webp', alt: 'Área de detección del sensor — 100% sin agujas' },
        { src: GLU + 'n4.webp', alt: 'Glucómetro GLUCOTRACK en uso, lectura en segundos' },
        { src: GLU + 'g7.jpg', alt: 'Glucómetro no invasivo GLUCOTRACK en el dedo con lectura digital' },
        { src: GLU + 'g2.jpg', alt: 'Midiendo la glucosa en familia, sin agujas ni dolor' },
        { src: GLU + 'g3.jpg', alt: 'Glucómetro GLUCOTRACK midiendo en segundos sobre la mesa' },
        { src: GLU + 'g4.jpg', alt: 'Chequeo de glucosa portátil, en cualquier lugar' }
      ],
      colors: [],
      offers: [
        { id: '1', name: '1 GlucoTrack', price: 19900, was: 44900, discount: '-56%', badge: 'ENVÍO GRATIS', img: GLU + 'pack1.jpg' },
        { id: '2', name: '2 GlucoTrack / Kit Pareja', price: 29900, was: 89800, discount: '-67%', badge: 'MÁS ELEGIDO', badgeColor: 'green', img: GLU + 'pack2.jpg' },
        { id: '3', name: '3 GlucoTrack / +1 GRATIS', price: 39900, was: 179600, discount: '-78%', badge: 'MÁS AHORRO', badgeColor: 'green', img: GLU + 'pack3.jpg' }
      ],
      whyCheap: 'Liquidamos este lote promocional para dar a conocer la tecnología de medición no invasiva. Cada equipo es 100% nuevo, sellado y con garantía. Cuando se agote, el precio vuelve a <b>$44.900 ARS</b>.',
      description: 'Olvidate de las agujas y los pinchazos: el glucómetro no invasivo GLUCOTRACK™ mide tu nivel de azúcar en sangre en segundos, de forma rápida, precisa y 100% indolora. Solo colocá tu dedo y obtené la lectura en la pantalla digital, junto con tu frecuencia cardíaca y oxigenación. Con conexión Bluetooth podés llevar el registro de tus mediciones en el celular. Diseño ergonómico y portátil para medir en casa, en el trabajo o donde estés. Ideal para diabéticos y para quienes quieren controlar su salud sin métodos invasivos.',
      specs: [
        ['Tipo', 'Glucómetro no invasivo (sin agujas)'],
        ['Mide', 'Glucosa, frecuencia cardíaca y oxígeno en sangre'],
        ['Pantalla', 'Digital con historial de mediciones'],
        ['Conectividad', 'Bluetooth con smartphone'],
        ['Uso', '100% indoloro · resultado en segundos'],
        ['Alimentación', 'Recargable y portátil'],
        ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: GLU + 'g5.jpg', alt: 'Medición sin dolor: solo colocá el dedo' },
        { src: GLU + 'g6.jpg', alt: 'Portátil: controlá tu glucosa donde estés' }
      ],
      storyBlocks: [
        {
          title: '¡El glucómetro más preciso y menos invasivo del mundo! 🚀',
          text: 'Decile chau a los pinchazos en los dedos cada vez que te medís la glucosa. Con GLUCOTRACK™ controlás tus niveles de azúcar en sangre de forma rápida, precisa y totalmente indolora. Gracias a su tecnología alemana de última generación, es hasta 3 veces más preciso que las pruebas tradicionales con tiras reactivas. Sin agujas, sin dolor… solo precisión absoluta.',
          image: GLU + 'g2.jpg'
        },
        {
          title: '¿Por qué GLUCOTRACK™ está cambiando las reglas del juego?',
          text: 'Tecnología pensada para que controles tu salud sin dolor, en segundos y donde estés.',
      bullets: [
        { title: 'Monitoreo inteligente', content: 'Alertas en tiempo real sobre tu salud.' },
        { title: 'Tecnología alemana avanzada', content: 'Usada en los mejores hospitales del mundo.' },
        { title: 'Diseño ergonómico y portátil', content: 'Se adapta a cualquier tamaño de dedo.' },
        { title: 'Precisión del 99,9%', content: 'Sin necesidad de pincharte ni extraer sangre.' },
        { title: 'Conexión Bluetooth', content: 'Con tu celular para informes detallados.' },
        { title: '100% indoloro', content: 'Sin heridas, sin infecciones ni molestias.' }
      ]
        }
      ],

      reviewsRecommend: '97%',
      ratingBars: [ { lbl: '5★', w: '92%', pct: '92%' }, { lbl: '4★', w: '6%', pct: '6%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Carlos H.', stars: 5, date: '12 de agosto de 2026', variant: 'Digital', text: 'Muy fácil de usar y sin dolor. Me dio mucha más tranquilidad para revisar mi glucosa todos los días.' },
        { nm: 'Diogo M.', stars: 5, date: '5 de agosto de 2026', variant: 'Digital', text: 'Hace años que tengo diabetes y jamás pensé medir mi glucosa sin pincharme. Llegó sellado y funciona perfecto.' },
        { nm: 'María F.', stars: 5, date: '29 de julio de 2026', variant: 'Digital', text: 'Se lo compré a mi mamá y le encantó. La lectura sale en segundos y también marca el pulso. Recomendadísimo.' }
      ]
    },

    'outvita-mesa-picnic': {
      slug: 'outvita-mesa-picnic', hidden: true, url: '/mesa-picnic/outvita/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Outvita', shopInitials: 'OV', shopName: 'Outvita',
      title: 'Mesa de Picnic Plegable Portátil Outvita 4 Pies con 4 Asientos — Set Tipo Valija con Agujero para Sombrilla, Estructura de Aluminio y Tapa de Plástico, Soporta 100 kg, para Camping, Jardín, Playa y Viajes',
      shortName: 'Mesa de Picnic Plegable con 4 Asientos', variant: 'Azul', variantFull: 'Mesa + 4 asientos · plegable tipo valija · aluminio',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,560', sold: '4,180 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Mesa de Picnic Plegable Portátil Outvita con 4 Asientos y Agujero para Sombrilla | Envío Gratis Argentina',
      metaDesc: 'Mesa de picnic plegable Outvita 4 pies con 4 asientos integrados, agujero para sombrilla y diseño tipo valija. Estructura de aluminio, tapa de plástico resistente, soporta hasta 100 kg. Ideal para camping, jardín y playa. Envío gratis a toda Argentina.',
      gallery: [
        { src: OUT + 'g-1.jpg', alt: 'Mesa de picnic plegable Outvita azul con 4 asientos y plegada tipo valija' },
        { src: OUT + 'g-2.jpg', alt: 'Mesa de picnic Outvita con sombrilla junto a la piscina' },
        { src: OUT + 'g-3.jpg', alt: 'Detalles de la mesa Outvita: agujero para sombrilla, manija y plegado' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Mesa de Picnic Plegable Outvita + 4 Asientos', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: OUT + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos stock de temporada para renovar catálogo. Cada mesa es 100% nueva, en su valija original y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Mesa de picnic plegable y portátil con 4 asientos integrados: todo el conjunto se pliega en una valija compacta con manija para llevarla a cualquier lado. La tapa tiene un agujero central para colocar una sombrilla y hacer sombra donde estés. La estructura es de aluminio liviano pero firme, con tapa y asientos de plástico resistente fáciles de limpiar. Aguanta hasta 100 kg y se arma en segundos, sin herramientas: la abrís y los asientos se despliegan solos. Ideal para camping, playa, jardín, quinchos, pesca, food trucks, ferias o para el baúl del auto en cualquier salida. Liviana, práctica y lista para usar.',
      specs: [
        ['Marca', 'Outvita'], ['Tipo', 'Mesa de picnic plegable + 4 asientos'], ['Tamaño', '4 pies (aprox. 120 cm) de largo'],
        ['Estructura', 'Aluminio + tapa y asientos de plástico'], ['Extra', 'Agujero central para sombrilla'],
        ['Plegado', 'Tipo valija, con manija'], ['Capacidad', 'Hasta 100 kg (220 lb)'], ['Uso', 'Camping, playa, jardín, viajes'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: OUT + 'g-2.jpg', alt: 'Mesa de picnic Outvita con sombrilla, lista para usar al aire libre' } ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Hernán C.', stars: 5, date: '15 de julio de 2026', variant: 'Azul', text: 'Espectacular para el camping. Se pliega como un maletín y entra en el baúl sin problema. La armás en segundos y los asientos ya vienen. El agujero para la sombrilla es un golazo.' },
        { nm: 'Vanesa L.', stars: 5, date: '6 de julio de 2026', variant: 'Azul', text: 'La usamos en la playa y en el patio. Liviana pero firme, aguanta bien. Se limpia pasando un trapo. Muy práctica y por el precio no se consigue algo así.' },
        { nm: 'Rubén M.', stars: 4, date: '27 de junio de 2026', variant: 'Azul', text: 'Muy buena y cómoda para 4. Ideal para las salidas de pesca. Le doy 4 porque los asientos son algo justos para adultos grandes, pero cumple perfecto. La recomiendo.' }
      ]
    },
    'gosuhi-sofa-cama': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'gosuhi-sofa-cama', url: '/sofa-cama/gosuhi/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'GOSUHI', shopInitials: 'GO', shopName: 'GOSUHI',
      title: 'Sofá Cama Convertible GOSUHI 52" — Loveseat 2 Plazas de Lino que se Transforma en Cama Individual, Respaldo Ajustable en 3 Posiciones, Estructura Reforzada, Diseño Moderno para Living, Monoambiente y Cuarto de Huéspedes',
      shortName: 'Sofá Cama Convertible GOSUHI 52"', variant: 'Gris oscuro', variantFull: 'Loveseat 2 plazas · convertible en cama · lino gris',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,610', sold: '4,320 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Sofá Cama Convertible GOSUHI 52" Loveseat de Lino 2 en 1 | Envío Gratis Argentina',
      metaDesc: 'Sofá cama GOSUHI 52": loveseat de 2 plazas en lino gris que se transforma en cama individual. Respaldo ajustable, estructura reforzada, diseño moderno. Ideal para living y monoambientes. Envío gratis a toda Argentina.',
      gallery: [
        { src: GOS + 'g-1.jpg', alt: 'Sofá cama GOSUHI convertible en cama, tapizado gris oscuro' },
        { src: GOS + 'g-2.jpg', alt: 'Loveseat GOSUHI de 2 plazas en lino gris para el living' },
        { src: GOS + 'g-3.jpg', alt: 'Persona descansando en el sofá cama GOSUHI convertible' },
        { src: GOS + 'g-4.jpg', alt: 'Medidas del sofá cama GOSUHI 52 pulgadas' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Sofá Cama Convertible GOSUHI 52"', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: GOS + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos stock para renovar catálogo. Cada sofá cama es 100% nuevo, en su empaque original y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Sofá cama loveseat de 2 plazas con un diseño moderno y compacto que resuelve dos cosas en un solo mueble: de día es un sillón cómodo para el living y, cuando lo necesitás, se transforma en cama individual bajando el respaldo. El respaldo se ajusta en 3 posiciones (sentado, lounge y cama), así que también sirve para leer o mirar series bien reclinado. La tela de lino es suave y de trama tupida, sobre una estructura de madera y metal reforzada que aguanta el uso diario. Mide 52" (132 cm) de ancho, ideal para monoambientes, oficinas, cuartos de huéspedes o para sumar un lugar extra donde recibir y dormir. Se arma fácil y rápido.',
      specs: [
        ['Marca', 'GOSUHI'], ['Tipo', 'Sofá cama loveseat 2 en 1'], ['Capacidad', '2 personas (sentado)'],
        ['Tela', 'Lino suave gris oscuro'], ['Respaldo', 'Ajustable en 3 posiciones'],
        ['Ancho', '52" (aprox. 132 cm)'], ['Estructura', 'Madera + metal reforzado'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: GOS + 'g-2.jpg', alt: 'Loveseat GOSUHI de lino gris en el living' } ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '89%', pct: '89%' }, { lbl: '4★', w: '8%', pct: '8%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Camila R.', stars: 5, date: '15 de julio de 2026', variant: 'Gris oscuro', text: 'Divino y comodísimo. De día lo tengo de sillón y cuando viene mi hermana bajo el respaldo y queda cama. La tela gris combina con todo. Ideal para mi departamento chico.' },
        { nm: 'Nicolás F.', stars: 5, date: '5 de julio de 2026', variant: 'Gris oscuro', text: 'Muy buena calidad para el precio. Se arma en 10 minutos y es firme, no se hunde. Lo uso en la oficina para las siestas. Tal cual las fotos.' },
        { nm: 'Valeria M.', stars: 4, date: '26 de junio de 2026', variant: 'Gris oscuro', text: 'Lindo y práctico, el respaldo reclinable está muy bueno. Le doy 4 porque para dormir toda la noche es más para una persona, pero para lo que buscaba es perfecto.' }
      ]
    },
    'kullavik-mecedora': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'kullavik-mecedora', url: '/mecedora/kullavik/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Kullavik', shopInitials: 'KV', shopName: 'Kullavik',
      title: 'Set 3 piezas — Mecedora Giratoria Kullavik para Exterior — 2 Sillones Reclinables con Giro 360° — Cojín Acolchado, para Patio, Jardín y Balcón + Mesita.',
      shortName: 'Mecedora Giratoria de Aluminio Kullavik', variant: 'Azul', variantFull: 'Azul · Aluminio fundido · giratoria y mecedora · exterior',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '1,280', sold: '3,540 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Set 3 Piezas Mecedora Giratoria Kullavik para Exterior con Giro 360° | Envío Gratis Argentina',
      metaDesc: 'Set de 2 mecedoras giratorias Kullavik de aluminio fundido + mesita, para exterior: giro 360°, balanceo suave, resistente a la intemperie y cojín acolchado. Para patio, jardín y balcón. Envío gratis a toda Argentina.',
      gallery: [
        { src: KUL + 'g-1.jpg', alt: 'Set de 2 mecedoras giratorias Kullavik con mesa, color azul' },
        { src: KUL + 'g-2.jpg', alt: 'Set de 2 mecedoras giratorias Kullavik con mesa, color beige' },
        { src: KUL + 'g-3.jpg', alt: 'Set de 2 mecedoras giratorias Kullavik con mesa, color gris' }
      ],
      colors: [
        { name: 'Azul', sw: '#3d5a80', img: KUL + 'color-azul.jpg', galImg: KUL + 'color-azul.jpg' },
        { name: 'Beige', sw: '#c9b79c', img: KUL + 'color-beige.jpg', galImg: KUL + 'color-beige.jpg' },
        { name: 'Gris', sw: '#6b6b6b', img: KUL + 'color-gris.jpg', galImg: KUL + 'color-gris.jpg' }
      ],
      offers: [ { id: '1', name: 'Set 3 Piezas Mecedora Giratoria Kullavik', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: KUL + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos temporada para renovar modelos. Cada set es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Set de 3 piezas pensado para el exterior: 2 sillones mecedores giratorios + 1 mesita. Cada sillón gira 360° y se balancea suave para que te acomodes hacia donde quieras. La estructura es de aluminio fundido, un material liviano pero muy resistente que no se oxida, así que aguanta el sol, la lluvia y la humedad sin problema. Trae cojines acolchados cómodos para pasar horas al aire libre leyendo, tomando mate o charlando. Disponible en azul, beige y gris — combina con cualquier patio, jardín, balcón, galería o quincho. Estable y firme, es ese lugar cómodo que siempre falta afuera.',
      specs: [
        ['Marca', 'Kullavik'], ['Tipo', 'Set 3 piezas: 2 sillones mecedores giratorios + mesita'], ['Material', 'Aluminio fundido (no se oxida)'],
        ['Movimiento', 'Giro 360° + balanceo'], ['Cojín', 'Acolchado, incluido'],
        ['Uso', 'Exterior — resistente a la intemperie'], ['Color', 'Azul, Beige o Gris'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: KUL + 'd-1.jpg', alt: 'Diseño ergonómico con respaldo inclinado y base giratoria de aluminio' },
        { src: KUL + 'd-2.jpg', alt: 'Mecedora giratoria Kullavik en jardín, de día' },
        { src: KUL + 'd-3.jpg', alt: 'Mecanismo de giro 360° y balanceo suave' },
        { src: KUL + 'd-4.jpg', alt: 'Detalle de la mesa auxiliar, estructura reforzada' },
        { src: KUL + 'd-5.jpg', alt: 'Mecedoras Kullavik con mesa en terraza, de noche' }
      ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '92%', pct: '92%' }, { lbl: '4★', w: '6%', pct: '6%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviewPhotos: [ KUL + 'rc1.jpg', KUL + 'rc2.jpg', KUL + 'rc3.jpg', KUL + 'rc4.jpg' ],
      reviews: [
        { nm: 'Gabriela P.', stars: 5, date: '16 de julio de 2026', variant: 'Gris', text: 'Comodísima y muy firme. Gira para todos lados, la puse en la galería y ya es mi lugar del mate. El aluminio no le hace nada al sol ni a la lluvia. Espectacular.' },
        { nm: 'Martín S.', stars: 5, date: '6 de julio de 2026', variant: 'Azul', text: 'Es livianísima pero re resistente. El balanceo es suave y el giro 360° está buenísimo. Se ve mucho más cara de lo que salió. Muy conforme.' },
        { nm: 'Rocío A.', stars: 5, date: '27 de junio de 2026', variant: 'Gris', text: 'La tenemos en el patio hace un mes, aguanta la intemperie perfecto. El cojín es cómodo y la estructura no se mueve. La compraría de nuevo.' },
        { nm: 'Federico L.', stars: 5, date: '14 de junio de 2026', variant: 'Beige', text: 'Elegimos el beige y quedó espectacular en la terraza. Combina con todo. El giro de 360° es muy suave y la base es súper firme, no se tambalea nada.' },
        { nm: 'Paula V.', stars: 5, date: '2 de junio de 2026', variant: 'Azul', text: 'Compramos el set con la mesa y quedó divino el rincón del patio. El color azul le da otra onda. Llegó todo bien empacado y fue fácil de armar.' }
      ]
    },
    'zzwhom-reposeras': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'zzwhom-reposeras', url: '/reposeras/zzwhom/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'ZZWHOM', shopInitials: 'ZW', shopName: 'ZZWHOM',
      title: 'Set de 2 Reposeras Chaise Lounge ZZWHOM + Mesa Auxiliar — Sillones Reclinables de Ratán Sintético PE para Exterior, Sin Brazos, Todo Clima, con Cojines, para Pileta, Patio, Jardín y Terraza',
      shortName: 'Set 2 Reposeras Chaise Lounge + Mesa', variant: 'Set 3 piezas', variantFull: '2 reposeras reclinables + mesa · ratán PE · exterior',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,470', sold: '3,980 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Set de 2 Reposeras Chaise Lounge ZZWHOM + Mesa · Ratán PE Exterior | Envío Gratis Argentina',
      metaDesc: 'Set ZZWHOM de 2 reposeras chaise lounge reclinables + mesa auxiliar, en ratán sintético PE todo clima, con cojines. Ideal para pileta, patio y jardín. Envío gratis a toda Argentina.',
      gallery: [
        { src: ZZW + 'g-1.jpg', alt: 'Set de 2 reposeras chaise lounge ZZWHOM junto a la pileta' },
        { src: ZZW + 'g-2.jpg', alt: 'Reposeras reclinables de ratán sintético en el patio' },
        { src: ZZW + 'g-3.jpg', alt: 'Detalle del ratán sintético PE todo clima de las reposeras' },
        { src: ZZW + 'g-4.jpg', alt: 'Medidas de las reposeras chaise lounge ZZWHOM' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Set 2 Reposeras Chaise Lounge + Mesa', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: ZZW + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos inventario de temporada para renovar modelos. Cada set es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Set completo para disfrutar el aire libre: incluye 2 reposeras chaise lounge reclinables sin brazos y una mesa auxiliar a juego. Están tejidas en ratán sintético PE de alta resistencia sobre estructura de acero, un material pensado para el exterior que soporta sol, lluvia y humedad sin decolorarse. El respaldo es reclinable en varias posiciones para tomar sol, leer o dormir la siesta, y vienen con cojines incluidos para más comodidad. El diseño sin brazos es moderno y permite acomodarlas pegadas o separadas. Ideales para el borde de la pileta, el patio, el jardín, la terraza o el balcón. Livianas y fáciles de mover.',
      specs: [
        ['Marca', 'ZZWHOM'], ['Incluye', '2 reposeras reclinables + 1 mesa auxiliar'], ['Material', 'Ratán sintético PE + estructura de acero'],
        ['Respaldo', 'Reclinable en varias posiciones'], ['Cojines', 'Incluidos'],
        ['Capacidad', 'Hasta 150 kg por reposera'], ['Uso', 'Exterior — todo clima'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: ZZW + 'g-2.jpg', alt: 'Reposeras reclinables de ratán sintético en el patio' } ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Florencia D.', stars: 5, date: '15 de julio de 2026', variant: 'Set 3 piezas', text: 'Hermosas y comodísimas. Las puse al lado de la pileta y quedaron de revista. El ratán es resistente, ya aguantaron sol y tormenta sin problema. La mesita viene genial para el vaso.' },
        { nm: 'Sebastián L.', stars: 5, date: '5 de julio de 2026', variant: 'Set 3 piezas', text: 'Muy buena compra, vienen las dos más la mesa. Se reclinan en varias posiciones y el cojín es cómodo. Livianas para mover. Por el precio no se consigue algo así.' },
        { nm: 'Paula G.', stars: 4, date: '26 de junio de 2026', variant: 'Set 3 piezas', text: 'Muy lindas y prácticas. El armado es simple. Le doy 4 solo porque me hubiese gustado un color más. La calidad del ratán es muy buena para exterior.' }
      ]
    },
    'sweetcrispy-silla': {
      hidden: true,
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'sweetcrispy-silla', url: '/sillas/sweetcrispy/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Sweetcrispy', shopInitials: 'SC', shopName: 'Sweetcrispy',
      title: 'Silla Plegable Reforzada Sweetcrispy de Plástico Resistente — Silla Portátil Heavy-Duty que Soporta hasta 158 kg, Base Antideslizante, para Comedor, Eventos, Jardín, Fiestas y Camping (Interior y Exterior)',
      shortName: 'Silla Plegable Reforzada Sweetcrispy', variant: 'Blanca', variantFull: 'Plástico reforzado heavy-duty · plegable · interior y exterior',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,920', sold: '5,240 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Silla Plegable Reforzada Sweetcrispy de Plástico Heavy-Duty | Envío Gratis Argentina',
      metaDesc: 'Silla plegable Sweetcrispy de plástico reforzado heavy-duty: soporta hasta 158 kg, base antideslizante, plegado compacto. Para comedor, eventos, jardín y camping. Interior y exterior. Envío gratis a toda Argentina.',
      gallery: [
        { src: SWC + 'g-1.jpg', alt: 'Silla plegable Sweetcrispy blanca de plástico en el jardín' },
        { src: SWC + 'g-2.jpg', alt: 'Sillas plegables Sweetcrispy blancas apilables de plástico reforzado' },
        { src: SWC + 'g-3.jpg', alt: 'Medidas de la silla plegable Sweetcrispy' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Silla Plegable Reforzada Sweetcrispy', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: SWC + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos stock para renovar catálogo. Cada silla es 100% nueva, en su empaque y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Silla plegable reforzada de plástico resistente (HDPE), pensada para el uso intensivo: soporta hasta 158 kg gracias a su estructura heavy-duty. Se pliega de forma compacta para guardarla en cualquier rincón y apilarla, y se abre en segundos cuando aparece la visita. La base tiene tacos antideslizantes que no rayan el piso y le dan estabilidad. El plástico es fácil de limpiar (se pasa un trapo húmedo y listo) y resiste el exterior sin decolorarse, así que sirve tanto adentro como afuera. Ideal para el comedor diario, eventos, fiestas, cumpleaños, jardín, patio o camping. Liviana, práctica y muy durable.',
      specs: [
        ['Marca', 'Sweetcrispy'], ['Material', 'Plástico HDPE reforzado'], ['Capacidad de carga', 'Hasta 158 kg (350 lb)'],
        ['Plegado', 'Sí — compacta y apilable'], ['Base', 'Tacos antideslizantes'],
        ['Color', 'Blanco'], ['Uso', 'Interior y exterior'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: SWC + 'g-2.jpg', alt: 'Sillas plegables Sweetcrispy apilables de plástico reforzado' } ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Marcela V.', stars: 5, date: '15 de julio de 2026', variant: 'Blanca', text: 'Muy resistentes, se sienta mi marido que es grandote y aguanta perfecto. Se pliegan y las guardo detrás de la puerta. Las uso para cuando viene la familia. Excelentes.' },
        { nm: 'Diego H.', stars: 5, date: '5 de julio de 2026', variant: 'Blanca', text: 'Prácticas y fuertes. Las tengo en el patio y no les pasa nada con el sol. Se limpian pasando un trapo. Por el precio son un golazo, compré varias.' },
        { nm: 'Analía T.', stars: 4, date: '26 de junio de 2026', variant: 'Blanca', text: 'Muy buenas y livianas, se apilan re bien. Le doy 4 porque son básicas, pero cumplen perfecto para eventos y el uso diario. Firmes y cómodas.' }
      ]
    },
    'futon-couch-onbrill': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'futon-couch-onbrill', url: '/futon/onbrill/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'ONBRILL', shopInitials: 'OB', shopName: 'ONBRILL',
      title: 'Sillón Plegable Convertible 4 en 1 de Espuma — Se Transforma en Cojín, Sofá, Sillón Lounge y Cama, Sin Armado y Portátil.',
      shortName: 'Futón Convertible 4 en 1 de Espuma', variant: 'Gris', variantFull: 'Gris · Cojín / sofá / lounge / cama · espuma viscoelástica',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,930', sold: '5,120 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Sillón Futón Convertible 4 en 1 de Espuma Viscoelástica ONBRILL | Envío Gratis Argentina',
      metaDesc: 'Sillón futón ONBRILL 4 en 1: cojín, sofá, sillón lounge y cama. Relleno de espuma viscoelástica de alta densidad, sin armado y portátil. Ideal para espacios chicos. Envío gratis a toda Argentina.',
      gallery: [
        { src: FUT + 'g-1.jpg', alt: 'Sillón futón convertible ONBRILL en sus 3 posiciones: plegado, sillón y cama' },
        { src: FUT + 'g-2.jpg', alt: 'Futón convertible en color crema, ideal para relajarse' },
        { src: FUT + 'g-3.jpg', alt: 'Sillón futón como lounge para leer cómodamente' },
        { src: FUT + 'g-4.jpg', alt: 'Futón convertido en cama individual para dormir' },
        { src: FUT + 'g-5.jpg', alt: 'Detalle de la tela pana, tufting y correas con hebilla' },
        { src: FUT + 'g-6.jpg', alt: 'Dimensiones del sillón futón convertible ONBRILL' }
      ],
      colors: [
        { name: 'Gris', sw: '#6b6b6b', img: FUT + 'color-gris.jpg', galImg: FUT + 'color-gris.jpg' },
        { name: 'Negro', sw: '#1c1c1c', img: FUT + 'color-negro.jpg', galImg: FUT + 'color-negro.jpg' },
        { name: 'Blanco', sw: '#f2efe9', img: FUT + 'color-blanco.jpg', galImg: FUT + 'color-blanco.jpg' }
      ],
      offers: [ { id: '1', name: 'Sillón Futón — Compra 1 Lleva 2', price: 29900, was: 74900, discount: '-60%', badge: 'COMPRA 1 LLEVA 2', img: FUT + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos stock para renovar catálogo. Cada futón es 100% nuevo, en su empaque original y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Sillón futón con diseño 4 en 1 que se adapta a lo que necesites: cojín de piso, sofá individual, sillón lounge reclinado o cama para dormir. El relleno es de espuma viscoelástica (memory foam) de alta densidad que se amolda al cuerpo y recupera la forma, para un descanso realmente cómodo. Disponible en gris, negro y blanco. Viene <b>completamente armado</b>: solo lo desplegás y listo. Liviano y portátil, se pliega para guardar y ocupa poco espacio. Ideal para dormitorios chicos, monoambientes o para sumar un lugar extra donde recostarte.',
      specs: [
        ['Marca', 'ONBRILL'], ['Diseño', '4 en 1 convertible (cojín / sofá / lounge / cama)'],
        ['Relleno', 'Espuma viscoelástica de alta densidad'], ['Tela', 'Pana (corduroy) suave'],
        ['Capacidad', '1 persona'], ['Medidas', 'Aprox. 85 x 85 x 40 cm (33.5" x 33.5" x 15.7")'],
        ['Armado', 'No requiere — viene listo'], ['Color', 'Gris, Negro o Blanco'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: FUT + 'g-4.jpg', alt: 'Futón convertido en cama para dormir' },
        { src: FUT + 'g-5.jpg', alt: 'Detalle de la tela pana y el tufting' },
        { src: FUT + 'g-6.jpg', alt: 'Dimensiones del sillón futón convertible' }
      ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Brenda M.', stars: 5, date: '15 de julio de 2026', variant: 'Gris', text: 'Comodísimo, la espuma es de verdad tipo memory foam. Lo uso de sillón para leer y a la noche lo abro como camita. Perfecto para mi monoambiente y no ocupa nada.' },
        { nm: 'Leandro P.', stars: 5, date: '6 de julio de 2026', variant: 'Negro', text: 'Elegí el negro y se ve buenísimo. Viene armado, lo desplegás y ya está. Lo mueve cualquiera de lo liviano que es. Muy buena compra por el precio.' },
        { nm: 'Micaela A.', stars: 4, date: '28 de junio de 2026', variant: 'Blanco', text: 'Me encanta lo versátil que es, paso de sillón a cama en segundos. Le doy 4 porque es para una persona, pero para lo que buscaba es ideal.' }
      ]
    },
    'papasan-mecedora': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'papasan-mecedora', url: '/mecedora/papasan/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'ONBRILL', shopInitials: 'OB', shopName: 'ONBRILL',
      title: 'Mecedora Papasan Oversized ONBRILL de Doble Tela — Sillón Mecedor Acolchado con Cojín Papasan, Estructura de Ratán y Metal, Respaldo Reclinable, para Balcón, Jardín, Living o Dormitorio (Interior y Exterior)',
      shortName: 'Mecedora Papasan Oversized Acolchada', variant: 'Oversized', variantFull: 'Mecedora papasan · doble tela · ratán y metal',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '2,180', sold: '5,890 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Mecedora Papasan Oversized ONBRILL de Doble Tela con Cojín Acolchado | Envío Gratis Argentina',
      metaDesc: 'Sillón mecedor papasan oversized ONBRILL con cojín acolchado de doble tela, estructura de ratán y metal, respaldo reclinable. Soporta hasta 200 kg, interior y exterior. Envío gratis a toda Argentina.',
      gallery: [
        { src: PAP + 'g-1.jpg', alt: 'Mecedora papasan oversized acolchada color blanco con base de metal' },
        { src: PAP + 'g-2.jpg', alt: 'Sillón mecedor papasan acolchado en living, cómodo para leer' },
        { src: PAP + 'g-3.jpg', alt: 'Mecedora papasan al aire libre junto a la piscina' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Mecedora Papasan Oversized Acolchada', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: PAP + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos temporada para renovar modelos. Cada mecedora es 100% nueva, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Sillón mecedor papasan en tamaño oversized, con un cojín bien acolchado de doble tela (lino de un lado y teddy velvet del otro) para usar cómodo en verano y en invierno. La estructura combina ratán tejido con una base de metal firme que balancea suave y aguanta hasta 200 kg. El respaldo es reclinable para que encuentres tu posición ideal de descanso o lectura. La tela es repelente al agua, así que sirve tanto adentro como afuera: balcón, jardín, patio, living o dormitorio. Un sillón cómodo y con mucho estilo que se convierte en tu lugar favorito de la casa.',
      specs: [
        ['Marca', 'ONBRILL'], ['Tipo', 'Sillón mecedor papasan (oversized)'], ['Estructura', 'Ratán tejido + base de metal'],
        ['Cojín', 'Doble tela: lino / teddy velvet — repelente al agua'], ['Respaldo', 'Reclinable'],
        ['Capacidad de carga', 'Hasta 200 kg (450 lb)'], ['Uso', 'Interior y exterior'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: PAP + 'g-2.jpg', alt: 'Mecedora papasan acolchada, cómoda para descansar' } ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '93%', pct: '93%' }, { lbl: '4★', w: '5%', pct: '5%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Sofía D.', stars: 5, date: '16 de julio de 2026', variant: 'Oversized', text: 'Es enorme y comodísima, me hundo en el cojín y no me quiero levantar. La uso en el balcón y no le pasa nada con el sol ni el rocío. Se balancea suavecito.' },
        { nm: 'Andrés G.', stars: 5, date: '7 de julio de 2026', variant: 'Oversized', text: 'Muy firme, la base de metal aguanta perfecto. El cojín tiene un lado más peludito para el invierno, ideal. Se ve carísima y la deco quedó espectacular.' },
        { nm: 'Lorena B.', stars: 5, date: '30 de junio de 2026', variant: 'Oversized', text: 'La mejor silla de lectura que tuve. Grande, mullida y el respaldo se acomoda. Vale cada peso, mis visitas siempre se la pelean.' }
      ]
    },
    'sofa-cama-nube': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'sofa-cama-nube', url: '/sofa-cama/nube/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Black Friday Arg', shopInitials: 'DA', shopName: 'Black Friday Arg',
      title: 'Sofá Cama Convertible Nube con Almacenaje — Sofá Acolchado Tipo Nube que se Transforma en Cama con Sistema Extraíble, Baúl de Guardado Interno, Diseño Moderno para Living y Monoambientes',
      shortName: 'Sofá Cama Convertible Nube c/ Baúl', variant: 'Convertible 2 en 1', variantFull: 'Sofá + cama · con almacenaje · tela acolchada tipo nube',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,740', sold: '4,610 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Sofá Cama Convertible Nube con Almacenaje y Baúl | Envío Gratis Argentina',
      metaDesc: 'Sofá cama convertible tipo nube: se transforma en cama con sistema extraíble y tiene baúl de guardado interno. Tela acolchada suave, diseño moderno para living y monoambientes. Envío gratis a toda Argentina.',
      gallery: [
        { src: SCN + 'g-1.jpg', alt: 'Sofá cama convertible tipo nube en color crema, extraíble' },
        { src: SCN + 'g-2.jpg', alt: 'Sofá que se transforma en cama con sistema extraíble' },
        { src: SCN + 'g-3.jpg', alt: 'Sofá cama modular acolchado con almacenaje para el living' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Sofá Cama Convertible Nube c/ Almacenaje', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: SCN + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos inventario para dar entrada al nuevo modelo. Cada sofá cama es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Sofá cama convertible con estética tipo "nube": mullido, acolchado y muy cómodo. De día es un sofá para el living y, cuando lo necesitás, se transforma en cama con un sistema extraíble simple, sin tener que desarmar nada. Además suma un baúl de guardado interno donde escondés sábanas, frazadas o lo que quieras, aprovechando cada centímetro. La tela acolchada es suave y resistente, con costuras tipo capitoné que le dan un look moderno y elegante. Ideal para monoambientes, cuartos de huéspedes o para sumar un lugar extra donde dormir sin resignar estilo.',
      specs: [
        ['Tipo', 'Sofá cama convertible 2 en 1'], ['Transformación', 'Sistema extraíble sofá ↔ cama'],
        ['Almacenaje', 'Baúl de guardado interno'], ['Tela', 'Acolchada tipo nube (capitoné), suave y resistente'],
        ['Estilo', 'Moderno'], ['Uso', 'Living, monoambiente, cuarto de huéspedes'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: SCN + 'g-2.jpg', alt: 'Sistema extraíble que convierte el sofá en cama' } ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '89%', pct: '89%' }, { lbl: '4★', w: '8%', pct: '8%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Julián R.', stars: 5, date: '14 de julio de 2026', variant: 'Convertible 2 en 1', text: 'Hermoso y comodísimo, parece una nube de verdad. Se hace cama en un momento y el baúl de abajo me sirve para guardar las sábanas. Ideal para el monoambiente.' },
        { nm: 'Daniela S.', stars: 5, date: '5 de julio de 2026', variant: 'Convertible 2 en 1', text: 'La tela es suave y el capitoné se ve elegante. Lo usan mis suegros cuando se quedan y duermen perfecto. Muy buena calidad para el precio.' },
        { nm: 'Franco T.', stars: 4, date: '27 de junio de 2026', variant: 'Convertible 2 en 1', text: 'Muy lindo y práctico, el sistema para abrirlo es fácil. Le doy 4 porque tardó unos días en llegar, pero el producto es tal cual las fotos.' }
      ]
    },

    'escurridor-organizador': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'escurridor-organizador', url: '/escurridor/organizador/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Black Friday Arg', shopInitials: 'DA', shopName: 'Black Friday Arg',
      title: 'Escurridor y Organizador de Platos Sobre el Fregadero con Doble Tapa de Vidrio — Estante de Acero Inoxidable 2 Niveles, Portacubiertos, Colgadores y Bandeja Escurridora, Ahorra Espacio en la Cocina',
      shortName: 'Escurridor y Organizador Doble Tapa', variant: 'Doble tapa · 2 niveles', variantFull: 'Sobre fregadero · doble tapa de vidrio · acero inoxidable',
      price: 19900, was: 74900, discount: '-73%', currency: 'ARS',
      rating: '4.9', reviewsCount: '2,360', sold: '6,940 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Escurridor y Organizador de Platos Sobre el Fregadero con Doble Tapa | Envío Gratis Argentina',
      metaDesc: 'Escurridor y organizador de platos sobre el fregadero con doble tapa de vidrio, 2 niveles en acero inoxidable. Incluye portacubiertos, colgadores y bandeja escurridora. Ahorra espacio y mantiene la cocina ordenada. Envío gratis a toda Argentina.',
      gallery: [
        { src: ES + 'g-1.jpg', alt: 'Escurridor y organizador de platos sobre el fregadero con doble tapa de vidrio' },
        { src: ES + 'g-2.jpg', alt: 'Organizador de cocina sobre el fregadero instalado, vista completa' },
        { src: ES + 'g-3.jpg', alt: 'Persona usando el escurridor y organizador en su cocina' },
        { src: ES + 'g-4.jpg', alt: 'Detalles de diseño: puerta abatible, drenaje y patas antideslizantes' },
        { src: ES + 'g-5.jpg', alt: 'Organización que transforma tu cocina: gran capacidad y fácil instalación' },
        { src: ES + 'g-6.jpg', alt: 'Todo en su lugar: platos, tazones, vasos, ollas y utensilios' },
        { src: ES + 'g-7.jpg', alt: 'Material de alta calidad, resistente y anticorrosión' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Escurridor y Organizador Doble Tapa', price: 19900, was: 74900, discount: '-73%', badge: 'ENVÍO GRATIS', img: ES + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos inventario de esta línea para renovar modelos. Cada organizador es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Organizador y escurridor de platos que se coloca sobre el fregadero y aprovecha el espacio que normalmente se desperdicia. Tiene dos niveles con doble tapa de vidrio abatible que protege los platos del polvo y salpicaduras, más una bandeja escurridora que drena el agua directo a la pileta. Incluye portacubiertos, cesta lateral y colgadores para utensilios, repasadores y tablas. Toda la estructura es de acero inoxidable con recubrimiento resistente a la humedad y al óxido, y soporta bastante peso sin doblarse. Se arma fácil y deja la mesada libre y ordenada. Ideal para cocinas chicas o para tener todo a mano.',
      specs: [
        ['Material', 'Acero inoxidable con recubrimiento antióxido'], ['Niveles', '2 con doble tapa de vidrio abatible'],
        ['Ubicación', 'Sobre el fregadero (ahorra espacio de mesada)'],
        ['Incluye', 'Bandeja escurridora, portacubiertos, cesta y colgadores'],
        ['Resistencia', 'Soporta gran peso — estructura reforzada'],
        ['Uso', 'Escurrir, guardar y organizar platos y utensilios'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: ES + 'g-5.jpg', alt: 'Beneficios: gran capacidad, puertas abatibles y fácil instalación' },
        { src: ES + 'g-6.jpg', alt: 'Organiza platos, tazones, ollas, condimentos y utensilios' }
      ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '92%', pct: '92%' }, { lbl: '4★', w: '6%', pct: '6%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Vanesa C.', stars: 5, date: '16 de julio de 2026', variant: 'Doble tapa · 2 niveles', text: 'Me cambió la cocina. Los platos quedan tapados y sin polvo, y el agua escurre solita a la pileta. Ganás un montón de mesada. Súper resistente el acero.' },
        { nm: 'Ramiro D.', stars: 5, date: '7 de julio de 2026', variant: 'Doble tapa · 2 niveles', text: 'Muy bien hecho, aguanta un montón de peso. Los colgadores para los utensilios y el portacubiertos vienen genial. Se arma rápido y queda firme sobre la bacha.' },
        { nm: 'Noelia P.', stars: 4, date: '29 de junio de 2026', variant: 'Doble tapa · 2 niveles', text: 'Me encantó lo práctico que es y las tapas de vidrio se ven elegantes. Le doy 4 porque tuve que medir bien el ancho de mi bacha, pero una vez puesto es espectacular.' }
      ]
    },

    'freshbox-recipientes': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'freshbox-recipientes', url: '/recipientes/freshbox/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Cookify', shopInitials: 'CK', shopName: 'Cookify',
      title: 'Set 12 Recipientes de Vidrio Cookify, Tapa Hermética — Refractarios Contenedores Resistentes Sin BPA, Aptos para Horno, Congelador',
      shortName: 'Set 12 Recipientes de Vidrio Cookify', variant: 'Set 12 piezas', variantFull: 'Set 12 recipientes · 320-1040 ml',
      price: 17900, was: 69900, discount: '-74%', currency: 'ARS',
      rating: '4.9', reviewsCount: '2,914', sold: '7,820 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Set 12 Recipientes de Vidrio Herméticos Cookify Sin BPA | Envío Gratis Argentina',
      metaDesc: 'Set de 12 recipientes de vidrio Cookify con tapa hermética y válvula de silicona. Aptos para horno, microondas, congelador y heladera. Sin BPA. Envío gratis a toda Argentina.',
      gallery: [
        { src: FB + 'g-1.jpg', alt: 'Set 12 recipientes de vidrio Cookify con tapa hermética, en su caja' },
        { src: FB + 'g-2.jpg', alt: 'Recipientes de vidrio Cookify con distintas comidas, sobre la mesada' },
        { src: FB + 'g-3.jpg', alt: 'Recipientes Cookify apilados, almacenaje apilable' },
        { src: FB + 'g-4.jpg', alt: 'Tu set incluye: capacidades de 320 ml, 370 ml, 640 ml, 800 ml y 1040 ml' },
        { src: FB + 'g-5.jpg', alt: 'Detalle de la válvula de silicona y el cierre hermético' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Set 12 Recipientes de Vidrio Cookify', price: 17900, was: 69900, discount: '-74%', badge: 'ENVÍO GRATIS', img: FB + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos el lote de esta línea para renovar stock. Cada set es 100% nuevo, en su empaque original y con garantía. Cuando se agote, el precio vuelve a <b>$69.900 ARS</b>.',
      description: 'Recipientes de vidrio herméticos Cookify: hornea, congela, calienta, almacena y transporta sin derrames. Disponibles en juegos de varios tamaños con válvula de escape en tapa; incluyen un juego de tarros pequeños perfectos para papillas de bebé, salsas y especias. Los modelos con válvula permiten calentar con tapa puesta, liberando presión y conservando la frescura por más tiempo. Fabricados en vidrio de borosilicato premium de grado alimenticio: 100% libre de BPA, plomo y cadmio. 25% más grueso que recipientes comunes, no poroso, resistente a temperaturas extremas. No absorbe olores ni manchas. La opción más saludable para tu meal prep diario, hecha para durar.<br><br><b>El set de 12 recipientes incluye:</b> 12 contenedores de vidrio + 12 tapas herméticas con diseño de válvula de silicona patentada (P.I. CN306137203S). En capacidades de 320 ml (10.8 oz), 370 ml (12.5 oz), 640 ml (21.6 oz), 800 ml (27.1 oz) y 1040 ml (35.2 oz). Para almacenar desde snacks hasta comidas completas.<br><br><b>Limpieza:</b> Lava el recipiente, tapa y válvula con agua tibia y jabón antes de usar. El vidrio es apto para lavavajillas; lava la tapa y válvula a mano. Seca bien cada pieza antes de guardar.<br><br><b>Uso adecuado:</b> El vidrio es apto para horno, microondas y congelador; la tapa y válvula para microondas, congelador y heladera. Abre o retira la válvula en el microondas para liberar vapor. Dejá que el vidrio enfríe antes de refrigerar o congelar. No uses la tapa en el horno.',
      specs: [
        ['Marca', 'Cookify'], ['Cantidad', '12 recipientes + 12 tapas herméticas'],
        ['Capacidades', '320 ml, 370 ml, 640 ml, 800 ml y 1040 ml'],
        ['Material', 'Vidrio de borosilicato premium grado alimenticio, sin BPA, plomo ni cadmio'],
        ['Apto para', 'Vidrio: horno, microondas y congelador · Tapa y válvula: microondas, congelador y heladera'],
        ['Cierre', 'Hermético con válvula de silicona patentada (libera vapor en microondas)'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: FB + 'g-4.jpg', alt: 'Capacidades del set: 320 ml, 370 ml, 640 ml, 800 ml y 1040 ml' },
        { src: FB + 'g-5.jpg', alt: 'Válvula de silicona y cierre hermético' }
      ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '92%', pct: '92%' }, { lbl: '4★', w: '6%', pct: '6%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Carolina B.', stars: 5, date: '16 de julio de 2026', variant: 'Set 12 piezas', text: 'Excelentes, el cierre es súper hermético y no se derrama nada en la mochila. Los uso para la vianda del trabajo y van del freezer al microondas sin problema.' },
        { nm: 'Diego M.', stars: 5, date: '8 de julio de 2026', variant: 'Set 12 piezas', text: 'El vidrio se siente de buena calidad, no como el plástico que se mancha. Me llegaron los 12 completos y bien embalados. Muy buena compra.' },
        { nm: 'Rocío P.', stars: 5, date: '1 de julio de 2026', variant: 'Set 12 piezas', text: 'Me ordenaron toda la alacena. Se apilan perfecto y las tapas encajan entre sí. Recomendados para el meal prep de la semana.' }
      ]
    },
    'aircomfort-colchon': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'aircomfort-colchon', url: '/colchon/aircomfort/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'AirComfort', shopInitials: 'AC', shopName: 'AirComfort',
      title: 'Colchón Inflable Doble AirComfort con Bomba Eléctrica Integrada y Respaldo — Superficie Aterciopelada, Altura Elevada tipo Cama, Inflado y Desinflado Automático en 3 Minutos',
      shortName: 'Colchón Inflable Doble c/ bomba', variant: 'Doble c/ respaldo', variantFull: 'Colchón doble · bomba integrada · con respaldo',
      price: 27000, was: 69900, discount: '-61%', currency: 'ARS',
      rating: '4.8', reviewsCount: '2,140', sold: '6,310 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Colchón Inflable Doble AirComfort con Bomba Integrada y Respaldo | Envío Gratis Argentina',
      metaDesc: 'Colchón inflable doble con bomba eléctrica integrada y respaldo/cabecera. Se infla solo en 3 minutos, superficie aterciopelada y altura tipo cama. Ideal para huéspedes o camping. Envío gratis a toda Argentina.',
      gallery: [
        { src: AC + 'g-1.jpg', alt: 'Colchón inflable doble con respaldo y bomba integrada' },
        { src: AC + 'g-2.jpg', alt: 'Colchón inflable AirComfort altura elevada tipo cama' },
        { src: AC + 'g-3.jpg', alt: 'AirComfort colchón inflable doble con bomba' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Colchón Inflable Doble c/ Bomba', price: 27000, was: 69900, discount: '-61%', badge: 'ENVÍO GRATIS', img: AC + 'g-1.jpg' } ],
      whyCheap: 'Cerramos temporada y liquidamos el stock restante. Cada colchón es 100% nuevo, sellado y con garantía. Al reponer inventario, el precio vuelve a <b>$69.900 ARS</b>.',
      description: 'Colchón inflable doble con bomba eléctrica integrada: se infla y desinfla solo en unos 3 minutos, sin bombas externas. La altura elevada (tipo cama) facilita levantarse y acostarse, y el respaldo/cabecera te da apoyo para leer o mirar la tele. La superficie aterciopelada es suave al tacto y antideslizante, con canales internos que reparten el peso y evitan que se hunda. Ideal para recibir huéspedes, camping o uso diario. Incluye bolso para guardarlo y transportarlo fácil.',
      specs: [
        ['Marca', 'AirComfort'], ['Tamaño', 'Doble (matrimonial)'], ['Bomba', 'Eléctrica integrada — inflado/desinflado automático'],
        ['Tiempo de inflado', '~3 minutos'], ['Superficie', 'Aterciopelada, antideslizante, con respaldo'],
        ['Incluye', 'Colchón + bolso de transporte'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: AC + 'g-2.jpg', alt: 'Colchón inflable con respaldo y altura elevada' } ],
      reviewsRecommend: '97%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Martín A.', stars: 5, date: '15 de julio de 2026', variant: 'Doble c/ respaldo', text: 'Se infla solo en un toque y queda firme, no se hunde en el medio. Lo usamos cuando vienen mis suegros y duermen mejor que en la cama de invitados vieja.' },
        { nm: 'Julieta S.', stars: 5, date: '6 de julio de 2026', variant: 'Doble c/ respaldo', text: 'La altura es lo mejor, te levantás como de una cama normal. El respaldo viene bárbaro para leer. Súper cómodo y la felpa es suave.' },
        { nm: 'Fernando C.', stars: 4, date: '28 de junio de 2026', variant: 'Doble c/ respaldo', text: 'Muy bueno para camping, la bomba integrada es una genialidad. Le doy 4 porque el bolso es un poco justo, pero el colchón cumple perfecto.' }
      ]
    },
    'foldylux-closet': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'foldylux-closet', url: '/closet/foldylux/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'FoldyLux', shopInitials: 'FL', shopName: 'FoldyLux',
      title: 'Closet Modular Plegable FoldyLux — Armario Organizador Armable sin Herramientas, Puertas Magnéticas Transparentes, Barra para Colgar y Estructura Reforzada Resistente a la Humedad',
      shortName: 'Closet Modular Plegable', variant: 'Modular plegable', variantFull: 'Closet modular · armable sin herramientas',
      price: 29000, was: 74900, discount: '-61%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,980', sold: '5,470 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Closet Modular Plegable FoldyLux — Armario Armable sin Herramientas | Envío Gratis Argentina',
      metaDesc: 'Armario organizador modular y plegable con puertas magnéticas transparentes y barra para colgar. Se arma en minutos sin herramientas, resistente a la humedad. Ideal para ropa y cuartos chicos. Envío gratis a toda Argentina.',
      gallery: [
        { src: FL + 'g-1.jpg', alt: 'Closet modular plegable con estantes y organización de ropa' },
        { src: FL + 'g-2.jpg', alt: 'Closet modular FoldyLux medidas y barra para colgar' },
        { src: FL + 'g-3.jpg', alt: 'Puertas magnéticas transparentes con ropa colgada' },
        { src: FL + 'g-4.jpg', alt: 'FoldyLux closet modular inteligente y plegable' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Closet Modular Plegable FoldyLux', price: 29000, was: 74900, discount: '-61%', badge: 'ENVÍO GRATIS', img: FL + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos inventario para dar entrada al nuevo modelo. Cada closet es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Armario organizador modular que se arma en minutos, sin herramientas ni tornillos: sólo encajás los paneles. Combina cubos con estantes y un sector con barra para colgar prendas largas. Las puertas magnéticas transparentes dejan ver el contenido y protegen del polvo y la humedad. La estructura reforzada de resina soporta buen peso por nivel y es resistente al agua, ideal para dormitorios, entradas o cuartos chicos. Se puede reconfigurar como quieras y guardar plegado cuando no lo usás.',
      specs: [
        ['Marca', 'FoldyLux'], ['Tipo', 'Armario modular plegable'], ['Armado', 'Sin herramientas — paneles encastrables'],
        ['Puertas', 'Magnéticas transparentes'], ['Incluye', 'Estantes + barra para colgar'],
        ['Material', 'Resina reforzada resistente a la humedad'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: FL + 'g-3.jpg', alt: 'Sector para colgar prendas con puertas transparentes' } ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '89%', pct: '89%' }, { lbl: '4★', w: '8%', pct: '8%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Agustina V.', stars: 5, date: '14 de julio de 2026', variant: 'Modular plegable', text: 'Lo armé sola en 20 minutos, sin un solo tornillo. Las puertas magnéticas cierran perfecto y no entra polvo. Me salvó el cuarto que no tenía placard.' },
        { nm: 'Nicolás R.', stars: 5, date: '5 de julio de 2026', variant: 'Modular plegable', text: 'Aguanta bien el peso de la ropa y la barra para colgar es cómoda. Se ve prolijo y moderno. Lo pude acomodar a la medida de mi ambiente.' },
        { nm: 'Paula G.', stars: 4, date: '27 de junio de 2026', variant: 'Modular plegable', text: 'Muy práctico y lindo. Le pongo 4 porque tardé un poco en entender el encastre, pero una vez armado quedó firme y espacioso.' }
      ]
    },
    'girazap-zapatera': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'girazap-zapatera', url: '/zapatera/girazap/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'GiraZap', shopInitials: 'GZ', shopName: 'GiraZap',
      title: 'Zapatera Banco GiraZap con Asiento Acolchado y Zapatero Abatible — Mueble Organizador de Entrada, Guarda hasta 12 Pares, Tapa tipo Banco con Almacenaje Extra',
      shortName: 'Zapatera Banco Acolchado', variant: 'Banco + zapatero', variantFull: 'Zapatera banco · asiento acolchado · zapatero abatible',
      price: 29000, was: 74900, discount: '-61%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,760', sold: '4,930 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Zapatera Banco GiraZap con Asiento Acolchado y Zapatero Abatible | Envío Gratis Argentina',
      metaDesc: 'Mueble zapatera para la entrada con asiento acolchado y zapatero abatible. Guarda hasta 12 pares, sirve de banco para calzarte y tiene almacenaje extra. Envío gratis a toda Argentina.',
      gallery: [
        { src: GZ + 'g-1.jpg', alt: 'Zapatera banco con asiento acolchado y zapatero abatible' },
        { src: GZ + 'g-2.jpg', alt: 'Zapatera banco GiraZap para la entrada' },
        { src: GZ + 'g-3.jpg', alt: 'Banco zapatera blanco con compartimento abatible' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Zapatera Banco con Asiento Acolchado', price: 29000, was: 74900, discount: '-61%', badge: 'ENVÍO GRATIS', img: GZ + 'g-1.jpg' } ],
      whyCheap: 'Renovamos catálogo y liquidamos las unidades restantes. Cada mueble es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Mueble 3 en 1 para la entrada: banco, zapatera y almacenaje. La tapa superior tiene un asiento acolchado para calzarte cómodo y esconde un compartimento extra para guardar cosas. El zapatero abatible frontal ordena hasta 12 pares en poco espacio, y los estantes laterales suman lugar para carteras o accesorios. Estructura firme con acabado tipo madera que combina con cualquier ambiente. Ideal para recibidores, dormitorios o placares.',
      specs: [
        ['Marca', 'GiraZap'], ['Tipo', 'Zapatera / banco de entrada'], ['Capacidad', 'Hasta 12 pares'],
        ['Asiento', 'Acolchado, con almacenaje interno'], ['Zapatero', 'Abatible frontal + estantes laterales'],
        ['Uso', 'Recibidor, dormitorio, placar'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: GZ + 'g-3.jpg', alt: 'Compartimento abatible con capacidad para varios pares' } ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Lucía F.', stars: 5, date: '13 de julio de 2026', variant: 'Banco + zapatero', text: 'Me encantó, quedó perfecto en la entrada. Me siento a atarme las zapatillas y guardo un montón de pares abajo. El almohadón es cómodo y se ve caro.' },
        { nm: 'Gonzalo P.', stars: 5, date: '4 de julio de 2026', variant: 'Banco + zapatero', text: 'Firme y bien terminado. Entran muchísimos pares y arriba guardo bufandas. Lo armé rápido y quedó impecable con la deco.' },
        { nm: 'Sabrina L.', stars: 4, date: '26 de junio de 2026', variant: 'Banco + zapatero', text: 'Muy útil para el poco espacio que tengo. Le doy 4 porque me hubiese gustado un pelín más alto, pero cumple genial como banco y zapatera.' }
      ]
    },
    'maxorganize-estanteria': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'maxorganize-estanteria', url: '/estanteria/maxorganize/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'MaxOrganize', shopInitials: 'MX', shopName: 'MaxOrganize',
      title: 'Estantería Plegable MaxOrganize 5 Niveles con Ruedas — Estante Multiuso de Metal Reforzado, Se Pliega sin Herramientas, Ruedas con Freno, para Cocina, Baño, Garage o Depósito',
      shortName: 'Estantería Plegable 5 Niveles', variant: 'Comprá 1 Llevá 2', variantFull: '2 estanterías · 5 niveles · con ruedas',
      price: 29000, was: 74900, discount: '-61%', currency: 'ARS',
      rating: '4.9', reviewsCount: '2,540', sold: '8,120 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Estantería Plegable MaxOrganize 5 Niveles con Ruedas — Comprá 1 Llevá 2 | Envío Gratis Argentina',
      metaDesc: 'Estantería plegable de 5 niveles con ruedas y freno, metal reforzado. Se pliega sin herramientas para guardar o mover. Promo Comprá 1 Llevá 2. Ideal para cocina, garage o depósito. Envío gratis a toda Argentina.',
      gallery: [
        { src: MO + 'g-1.jpg', alt: 'Estantería plegable de 5 niveles con ruedas, blanca' },
        { src: MO + 'g-2.jpg', alt: 'Estantería plegable de 5 niveles con ruedas, negra' },
        { src: MO + 'g-3.jpg', alt: 'Estantería MaxOrganize 5 niveles cargada con productos' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Comprá 1 Llevá 2 · 2 Estanterías 5 Niveles', price: 29000, was: 74900, discount: '-61%', badge: '🎁 2x1', img: MO + 'g-1.jpg' } ],
      whyCheap: 'Promo de lanzamiento por apertura de temporada: Comprá 1 y Llevá 2. Cada estantería es 100% nueva, en caja y con garantía. Al terminar la promo, cada una vuelve a <b>$74.900 ARS</b>.',
      description: 'Estantería multiuso de 5 niveles en metal reforzado que se pliega en segundos, sin herramientas: la abrís, la cargás y lista. Las ruedas con freno te dejan moverla llena y fijarla donde la necesites. Soporta buen peso por estante y sirve para cocina, baño, lavadero, garage o depósito. Cuando no la usás, se pliega plana y ocupa mínimo espacio. <b>Promo Comprá 1 Llevá 2</b>: te llevás dos por el precio de una.',
      specs: [
        ['Marca', 'MaxOrganize'], ['Niveles', '5'], ['Plegado', 'Sin herramientas, plegado plano'],
        ['Ruedas', 'Con freno — móvil y fija'], ['Medidas', 'Aprox. 165 cm alto x 71 cm ancho x 34 cm fondo'],
        ['Material', 'Metal reforzado con recubrimiento'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: MO + 'g-3.jpg', alt: 'Estantería de 5 niveles con gran capacidad de carga' } ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '93%', pct: '93%' }, { lbl: '4★', w: '5%', pct: '5%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Marcela D.', stars: 5, date: '17 de julio de 2026', variant: 'Comprá 1 Llevá 2', text: 'Vinieron las dos y me organizaron la cocina y el lavadero. Se despliegan al toque y las ruedas con freno son comodísimas. La mejor relación precio-calidad.' },
        { nm: 'Hernán T.', stars: 5, date: '9 de julio de 2026', variant: 'Comprá 1 Llevá 2', text: 'Metal resistente, aguanta un montón de peso. Una la puse en el garage con herramientas y la otra en el depósito. Plegadas no ocupan nada.' },
        { nm: 'Valeria M.', stars: 5, date: '2 de julio de 2026', variant: 'Comprá 1 Llevá 2', text: 'Llevé una blanca y una negra, quedaron divinas. Súper firmes y prácticas para mover. Recomiendo aprovechar la promo de 2x1.' }
      ]
    },
    'sofa-cama-convertible': {
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      slug: 'sofa-cama-convertible', url: '/sofa-cama/convertible/', reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Black Friday Arg', shopInitials: 'DA', shopName: 'Black Friday Arg',
      title: 'Sofá Cama Convertible 3 en 1 con Respaldo Ajustable y Diseño Plegable — Sillón Individual que se Transforma en Chaise Longue y Cama, Tapizado Suave, Sin Ensamblaje',
      shortName: 'Sofá Cama Convertible 3 en 1', variant: '3 en 1', variantFull: 'Sillón · chaise longue · cama individual',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,610', sold: '4,280 vendidos', stock: 10, descExpanded: true,
      metaTitle: 'Sofá Cama Convertible 3 en 1 con Respaldo Ajustable y Diseño Plegable | Envío Gratis Argentina',
      metaDesc: 'Sillón convertible 3 en 1: se transforma en chaise longue y cama individual con respaldo ajustable. Tapizado suave, plegable y sin ensamblaje. Ideal para monoambientes y huéspedes. Envío gratis a toda Argentina.',
      gallery: [
        { src: SC + 'g-1.jpg', alt: 'Sillón sofá cama convertible tapizado gris' },
        { src: SC + 'g-2.jpg', alt: 'Sofá cama en sus 3 posiciones: sillón, chaise y cama' },
        { src: SC + 'g-3.jpg', alt: 'Diseño 3 en 1 del sofá cama convertible plegable' }
      ],
      colors: [],
      offers: [ { id: '1', name: 'Sofá Cama Convertible 3 en 1', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: SC + 'g-1.jpg' } ],
      whyCheap: 'Liquidamos temporada para renovar modelos. Cada sofá cama es 100% nuevo, en caja y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Sillón convertible 3 en 1 que se adapta a tu día: lo usás como sillón individual, lo reclinás en chaise longue para descansar las piernas o lo abrís del todo como cama individual para dormir. El respaldo tiene varias posiciones ajustables y el diseño es plegable, así que no necesita armado y se guarda fácil. Tapizado suave y resistente, con base firme y apoyabrazos. Ideal para monoambientes, oficinas, cuartos de huéspedes o para sumar un lugar extra donde recostarte.',
      specs: [
        ['Modelo', 'Convertible 3 en 1'], ['Posiciones', 'Sillón / chaise longue / cama individual'],
        ['Respaldo', 'Ajustable en varios ángulos'], ['Armado', 'Sin ensamblaje — plegable'],
        ['Tapizado', 'Tela suave y resistente'], ['Uso', 'Monoambiente, oficina, huéspedes'], ['Garantía', '30 días de satisfacción']
      ],
      descImages: [ { src: SC + 'g-2.jpg', alt: 'Las tres posiciones del sofá cama convertible' } ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '89%', pct: '89%' }, { lbl: '4★', w: '8%', pct: '8%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Camila R.', stars: 5, date: '12 de julio de 2026', variant: '3 en 1', text: 'Perfecto para mi monoambiente. De día es mi sillón de lectura y de noche lo abro como cama para las visitas. Se recuesta al toque y la tela es suave.' },
        { nm: 'Tomás B.', stars: 5, date: '3 de julio de 2026', variant: '3 en 1', text: 'Muy cómodo y no ocupa lugar. Me gusta que no hay que armar nada, viene listo. Lo uso en la oficina para las siestas, calidad muy buena.' },
        { nm: 'Florencia G.', stars: 4, date: '25 de junio de 2026', variant: '3 en 1', text: 'Lindo y práctico, cumple las 3 funciones. Le doy 4 porque es individual (para una persona), pero para lo que buscaba está genial.' }
      ]
    },


    'sofa-plegable-kivenjaja': {
          "slug": "sofa-plegable-kivenjaja",
          "giftBonus": "Juego de Sábanas Ajustables",
          "cartBumps": [
                {
                      "slug": "bateria-cocina-ceramica",
                      "offer": "1",
                      "color": "Crema",
                      "name": "Set de 10 Ollas de Cerámica",
                      "variant": "Antiadherente · 10 piezas",
                      "img": "/images/panelas/hero.webp",
                      "price": 16900,
                      "was": 112900,
                      "tag": "🎁 Completa tu cocina",
                      "hint": "",
                      "badge": "-85%",
                      "ttl": "Set de 10 Ollas de Cerámica",
                      "benef": "Antiadherente · Apta para toda estufa · 10 piezas incluidas"
                },
                {
                      "slug": "mesa-plegable-fold",
                      "offer": "1",
                      "color": "Blanco",
                      "name": "Mesa Plegable FoldEase 180 cm",
                      "variant": "Blanco · 180 cm",
                      "img": "/images/mesa/gal2.jpg",
                      "price": 19900,
                      "was": 79900,
                      "tag": "🎁 Añade a tu pedido",
                      "hint": "",
                      "badge": "-75%",
                      "ttl": "Mesa Plegable FoldEase 180 cm",
                      "benef": "Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín"
                }
          ],
          "url": "/sofa/kivenjaja/",
          "reviewSource": "Comprado en Black Friday Arg",
          "brand": "KIVENJAJA",
          "shopInitials": "KV",
          "shopName": "KIVENJAJA",
          "title": "Sillón Cama Plegable 2 en 1 de 200 cm – 2 Plazas, Chenille Premium, Espuma de Alta Densidad, Incluye 2 Almohadones y No Requiere Armado – Gris",
          "shortName": "Sillón Cama Plegable 2 en 1",
          "variant": "Gris",
          "variantFull": "Gris / 200 × 98 × 60.5 cm",
          "price": 25900,
          "was": 97000,
          "discount": "-73%",
          "currency": "ARS",
          "rating": "4.9",
          "reviewsCount": "8,641",
          "sold": "8,641 vendidos",
          "stock": 12,
          "metaTitle": "Sofá Cama Plegable KIVENJAJA 200 cm | Envío Gratis Argentina",
          "metaDesc": "Sofá KIVENJAJA sin marco de 200 cm: se convierte en cama doble, chenille suave, espuma de alta densidad y 2 cojines. Hoy $17.900 (antes $97.000).",
          "gallery": [
                {
                      "src": "/images/sofa/hero.webp",
                      "alt": "Sofá cama plegable Pre Black Friday 2 en 1 — $25.900"
                },
                {
                      "src": "/images/sofa/hero.jpg",
                      "alt": "Sofá plegable KIVENJAJA: se despliega de sofá a cama doble en un solo movimiento"
                },
                {
                      "src": "/images/sofa/g2.jpg",
                      "alt": "Dimensiones del sofá KIVENJAJA: 200 cm, se convierte en cama doble"
                },
                {
                      "src": "/images/sofa/g3.jpg",
                      "alt": "Uso multipropósito: sofá, cama doble, lounge y espacio de yoga"
                },
                {
                      "src": "/images/sofa/g4.jpg",
                      "alt": "Reposabrazos ensanchado y relleno completo de espuma de alta densidad"
                },
                {
                      "src": "/images/sofa/g5.jpg",
                      "alt": "No requiere ensamblaje: llega comprimido en caja y se despliega"
                },
                {
                      "src": "/images/sofa/g6.jpg",
                      "alt": "Sofá de 2 plazas ideal para espacios compactos"
                }
          ],
          "colors": [
                {
                      "name": "Gris",
                      "img": "/images/sofa/color-gris.webp"
                },
                {
                      "name": "Gris Claro",
                      "img": "/images/sofa/color-lightgrey.webp"
                },
                {
                      "name": "Marrón",
                      "img": "/images/sofa/color-marrn.webp"
                },
                {
                      "name": "Verde",
                      "img": "/images/sofa/color-verde.webp"
                },
                {
                      "name": "Taupe",
                      "img": "/images/sofa/color-warmtaupe.webp"
                }
          ],
          "offers": [
                {
                      "id": "1",
                      "name": "1 Sofá Plegable",
                      "price": 25900,
                      "was": 97000,
                      "discount": "-73%",
                      "imgs": {
                            "Gris": "/images/sofa/color-gris.webp",
                            "Gris Claro": "/images/sofa/color-lightgrey.webp",
                            "Marrón": "/images/sofa/color-marrn.webp",
                            "Verde": "/images/sofa/color-verde.webp",
                            "Taupe": "/images/sofa/color-warmtaupe.webp"
                      }
                },
                {
                      "id": "2",
                      "name": "2 Sofás Plegables",
                      "price": 35900,
                      "was": 194000,
                      "discount": "-81%",
                      "badge": "MÁS POPULAR",
                      "imgs": {
                            "Gris": "/images/sofa/color-gris.webp",
                            "Gris Claro": "/images/sofa/color-lightgrey.webp",
                            "Marrón": "/images/sofa/color-marrn.webp",
                            "Verde": "/images/sofa/color-verde.webp",
                            "Taupe": "/images/sofa/color-warmtaupe.webp"
                      }
                },
                {
                      "id": "3",
                      "name": "3 Sofás Plegables",
                      "price": 45900,
                      "was": 291000,
                      "discount": "-84%",
                      "badge": "MEJOR VALOR",
                      "badgeColor": "green",
                      "imgs": {
                            "Gris": "/images/sofa/color-gris.webp",
                            "Gris Claro": "/images/sofa/color-lightgrey.webp",
                            "Marrón": "/images/sofa/color-marrn.webp",
                            "Verde": "/images/sofa/color-verde.webp",
                            "Taupe": "/images/sofa/color-warmtaupe.webp"
                      }
                }
          ],
          "whyCheap": "Liquidamos stock de temporada de nuestro depósito. Cada sofá plegable KIVENJAJA es 100% nuevo, en su empaque original y con garantía. Cuando repongamos, vuelve a $97.000 ARS.",
          "description": "Un sofá que de noche se convierte en cama doble, sin marco rígido y sin armar absolutamente nada: así es el KIVENJAJA de 200 × 98 × 60.5 cm. La tela chenille es suave al tacto y el relleno de espuma flexible de alta densidad acompaña el cuerpo, ya sea que lo uses de sofá en el living o desplegado como cama para dos. Incluye 2 cojines y viene en gris, un color que combina con cualquier ambiente. Al no requerir ensamblaje, lo apoyás donde quieras y listo. Comodidad grande para espacios que no lo son tanto.",
          "specs": [
                [
                      "Marca",
                      "KIVENJAJA"
                ],
                [
                      "Tipo",
                      "Sofá convertible (sofá-cama)"
                ],
                [
                      "Dimensiones",
                      "200 × 98 × 60.5 cm (78.7\" de largo)"
                ],
                [
                      "Estructura",
                      "Sin marco"
                ],
                [
                      "Tela",
                      "Chenille suave"
                ],
                [
                      "Relleno",
                      "Espuma flexible de alta densidad"
                ],
                [
                      "Incluye",
                      "2 cojines"
                ],
                [
                      "Ensamblaje",
                      "No requiere"
                ],
                [
                      "Color",
                      "Gris"
                ],
                [
                      "Garantía",
                      "Devolución gratis en 30 días"
                ]
          ],
          "descExpanded": true,
          "descImages": [
                {
                      "src": "/images/sofa/g2.jpg",
                      "alt": "Dimensiones del sofá KIVENJAJA: 200 cm, se convierte en cama doble"
                },
                {
                      "src": "/images/sofa/g3.jpg",
                      "alt": "Uso multipropósito: sofá, cama doble, lounge y espacio de yoga"
                },
                {
                      "src": "/images/sofa/g5.jpg",
                      "alt": "No requiere ensamblaje: llega comprimido en caja y se despliega"
                }
          ],
          "reviewsRecommend": "98%",
          "ratingBars": [
                {
                      "lbl": "5★",
                      "pct": "93%",
                      "w": "93%"
                },
                {
                      "lbl": "4★",
                      "pct": "5%",
                      "w": "5%"
                },
                {
                      "lbl": "3★",
                      "pct": "1%",
                      "w": "1%"
                },
                {
                      "lbl": "2★",
                      "pct": "1%",
                      "w": "1%"
                },
                {
                      "lbl": "1★",
                      "pct": "0%",
                      "w": "0%"
                }
          ],
          "reviewPhotos": [
                "/images/sofa/rev-1.webp"
          ],
          "reviews": [
                {
                      "nm": "Julieta M.",
                      "date": "16 de junio de 2026",
                      "stars": 5,
                      "text": "Superó lo que esperaba por el precio. Lo usamos de sofá en el living y cuando se quedan amigos lo abrimos como cama doble y duermen bárbaro. La tela es muy suave.",
                      "thumb": "/images/sofa/rev-1.webp"
                },
                {
                      "nm": "Ezequiel D.",
                      "date": "24 de julio de 2026",
                      "stars": 5,
                      "text": "Lo saqué del empaque, lo desplegué y listo, cero armado. Es amplio de verdad y la espuma se siente firme. Muy conforme."
                },
                {
                      "nm": "Mariana T.",
                      "date": "7 de agosto de 2026",
                      "stars": 4,
                      "text": "Muy cómodo y el gris quedó perfecto en mi monoambiente. Le doy 4 estrellas porque es más bajito que un sofá tradicional, lógico al no tener marco. Como cama es excelente."
                }
          ],
          "faq": [
                {
                      "q": "¿Qué medidas tiene?",
                      "a": "Mide 200 cm de largo (78.7 pulgadas), 98 cm de profundidad y 60.5 cm de alto. Al no tener marco, lo acomodás contra la pared o en el medio del living sin complicarte."
                },
                {
                      "q": "¿Cómo se convierte en cama?",
                      "a": "Lo desplegás y pasa de sofá a cama doble en un solo movimiento, aprovechando sus 200 cm de largo. Sin herramientas ni piezas sueltas."
                },
                {
                      "q": "¿Qué significa que es \"sin marco\"?",
                      "a": "No tiene estructura rígida interna: el cuerpo es de espuma flexible de alta densidad, por eso se pliega y despliega fácil y no hay caños ni tornillos que armar."
                },
                {
                      "q": "¿De qué material es la tela?",
                      "a": "Es chenille, una tela de trama suave y agradable al tacto, en color gris que combina fácil con el resto del living."
                },
                {
                      "q": "¿Viene con almohadones?",
                      "a": "Sí, incluye 2 cojines para que lo uses cómodo desde el primer día, tanto en modo sofá como en modo cama."
                },
                {
                      "q": "¿Hay que armarlo?",
                      "a": "No requiere ensamblaje: lo sacás del empaque, lo desplegás y ya podés usarlo como sofá o como cama doble."
                },
                {
                      "q": "¿Qué pasa si no me convence?",
                      "a": "Tenés devolución gratis dentro de los 30 días: lo devolvés y recuperás tu plata, sin vueltas."
                }
          ],
          "reviewPool": [
                {
                      "nm": "Tomás A.",
                      "date": "22 de junio de 2026",
                      "stars": 5,
                      "text": "Lo compré para el depto de la costa. Se convierte en cama en un movimiento y los cojines que trae son un plus."
                },
                {
                      "nm": "Brenda L.",
                      "date": "11 de julio de 2026",
                      "stars": 5,
                      "text": "La espuma mantiene la forma con el uso diario. Mis hijos lo usan para ver la tele y de noche es la cama de las pijamadas."
                },
                {
                      "nm": "Leandro G.",
                      "date": "9 de agosto de 2026",
                      "stars": 5,
                      "text": "Precio increíble por lo que es. Chenille suave, gris que va con todo y nada para armar. Recomendado al 100%."
                }
          ]
    },

    'sofa-plegable-oferta': {
      "slug": "sofa-plegable-oferta",
      "hidden": true,
      "giftBonus": "Juego de Sábanas Ajustables",
      "cartBumps": [
        {
          "slug": "bateria-cocina-ceramica",
          "offer": "1",
          "color": "Crema",
          "name": "Set de 10 Ollas de Cerámica",
          "variant": "Antiadherente · 10 piezas",
          "img": "/images/panelas/hero.webp",
          "price": 16900,
          "was": 112900,
          "tag": "🎁 Completa tu cocina",
          "hint": "",
          "badge": "-85%",
          "ttl": "Set de 10 Ollas de Cerámica",
          "benef": "Antiadherente · Apta para toda estufa · 10 piezas incluidas"
        },
        {
          "slug": "mesa-plegable-fold",
          "offer": "1",
          "color": "Blanco",
          "name": "Mesa Plegable FoldEase 180 cm",
          "variant": "Blanco · 180 cm",
          "img": "/images/mesa/gal2.jpg",
          "price": 19900,
          "was": 79900,
          "tag": "🎁 Añade a tu pedido",
          "hint": "",
          "badge": "-75%",
          "ttl": "Mesa Plegable FoldEase 180 cm",
          "benef": "Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín"
        }
      ],
      "url": "/sofa/oferta/",
      "reviewSource": "Comprado en Black Friday Arg",
      "brand": "KIVENJAJA",
      "shopInitials": "KV",
      "shopName": "KIVENJAJA",
      "title": "Sillón Cama Plegable 2 en 1 de 200 cm – 2 Plazas, Chenille Premium, Espuma de Alta Densidad, Incluye 2 Almohadones y No Requiere Armado – Gris",
      "shortName": "Sillón Cama Plegable 2 en 1",
      "variant": "Gris",
      "variantFull": "Gris / 200 × 98 × 60.5 cm",
      "price": 17990,
      "was": 97000,
      "discount": "-81%",
      "currency": "ARS",
      "rating": "4.9",
      "reviewsCount": "8,641",
      "sold": "8,641 vendidos",
      "stock": 12,
      "metaTitle": "Sofá Cama Plegable KIVENJAJA 200 cm | Envío Gratis Argentina",
      "metaDesc": "Sofá KIVENJAJA sin marco de 200 cm: se convierte en cama doble, chenille suave, espuma de alta densidad y 2 cojines. Hoy $17.990 (antes $97.000).",
      "gallery": [
        {
          "src": "/images/sofa/hero.jpg",
          "alt": "Sofá plegable KIVENJAJA: se despliega de sofá a cama doble en un solo movimiento"
        },
        {
          "src": "/images/sofa/g2.jpg",
          "alt": "Dimensiones del sofá KIVENJAJA: 200 cm, se convierte en cama doble"
        },
        {
          "src": "/images/sofa/g3.jpg",
          "alt": "Uso multipropósito: sofá, cama doble, lounge y espacio de yoga"
        },
        {
          "src": "/images/sofa/g4.jpg",
          "alt": "Reposabrazos ensanchado y relleno completo de espuma de alta densidad"
        },
        {
          "src": "/images/sofa/g5.jpg",
          "alt": "No requiere ensamblaje: llega comprimido en caja y se despliega"
        },
        {
          "src": "/images/sofa/g6.jpg",
          "alt": "Sofá de 2 plazas ideal para espacios compactos"
        }
      ],
      "colors": [
        {
          "name": "Gris",
          "img": "/images/sofa/color-gris.webp"
        },
        {
          "name": "Gris Claro",
          "img": "/images/sofa/color-lightgrey.webp"
        },
        {
          "name": "Marrón",
          "img": "/images/sofa/color-marrn.webp"
        },
        {
          "name": "Verde",
          "img": "/images/sofa/color-verde.webp"
        },
        {
          "name": "Taupe",
          "img": "/images/sofa/color-warmtaupe.webp"
        }
      ],
      "offers": [
        {
          "id": "1",
          "name": "1 Sofá Plegable",
          "price": 17990,
          "was": 97000,
          "discount": "-81%",
          "imgs": {
            "Gris": "/images/sofa/color-gris.webp",
            "Gris Claro": "/images/sofa/color-lightgrey.webp",
            "Marrón": "/images/sofa/color-marrn.webp",
            "Verde": "/images/sofa/color-verde.webp",
            "Taupe": "/images/sofa/color-warmtaupe.webp"
          }
        },
        {
          "id": "2",
          "name": "2 Sofás Plegables",
          "price": 27990,
          "was": 194000,
          "discount": "-86%",
          "badge": "MÁS POPULAR",
          "imgs": {
            "Gris": "/images/sofa/color-gris.webp",
            "Gris Claro": "/images/sofa/color-lightgrey.webp",
            "Marrón": "/images/sofa/color-marrn.webp",
            "Verde": "/images/sofa/color-verde.webp",
            "Taupe": "/images/sofa/color-warmtaupe.webp"
          }
        },
        {
          "id": "3",
          "name": "3 Sofás Plegables",
          "price": 37990,
          "was": 291000,
          "discount": "-87%",
          "badge": "MEJOR VALOR",
          "badgeColor": "green",
          "imgs": {
            "Gris": "/images/sofa/color-gris.webp",
            "Gris Claro": "/images/sofa/color-lightgrey.webp",
            "Marrón": "/images/sofa/color-marrn.webp",
            "Verde": "/images/sofa/color-verde.webp",
            "Taupe": "/images/sofa/color-warmtaupe.webp"
          }
        }
      ],
      "whyCheap": "Liquidamos stock de temporada de nuestro depósito. Cada sofá plegable KIVENJAJA es 100% nuevo, en su empaque original y con garantía. Cuando repongamos, vuelve a $97.000 ARS.",
      "description": "Un sofá que de noche se convierte en cama doble, sin marco rígido y sin armar absolutamente nada: así es el KIVENJAJA de 200 × 98 × 60.5 cm. La tela chenille es suave al tacto y el relleno de espuma flexible de alta densidad acompaña el cuerpo, ya sea que lo uses de sofá en el living o desplegado como cama para dos. Incluye 2 cojines y viene en gris, un color que combina con cualquier ambiente. Al no requerir ensamblaje, lo apoyás donde quieras y listo. Comodidad grande para espacios que no lo son tanto.",
      "specs": [
        [
          "Marca",
          "KIVENJAJA"
        ],
        [
          "Tipo",
          "Sofá convertible (sofá-cama)"
        ],
        [
          "Dimensiones",
          "200 × 98 × 60.5 cm (78.7\" de largo)"
        ],
        [
          "Estructura",
          "Sin marco"
        ],
        [
          "Tela",
          "Chenille suave"
        ],
        [
          "Relleno",
          "Espuma flexible de alta densidad"
        ],
        [
          "Incluye",
          "2 cojines"
        ],
        [
          "Ensamblaje",
          "No requiere"
        ],
        [
          "Color",
          "Gris"
        ],
        [
          "Garantía",
          "Devolución gratis en 30 días"
        ]
      ],
      "descExpanded": true,
      "descImages": [
        {
          "src": "/images/sofa/g2.jpg",
          "alt": "Dimensiones del sofá KIVENJAJA: 200 cm, se convierte en cama doble"
        },
        {
          "src": "/images/sofa/g3.jpg",
          "alt": "Uso multipropósito: sofá, cama doble, lounge y espacio de yoga"
        },
        {
          "src": "/images/sofa/g5.jpg",
          "alt": "No requiere ensamblaje: llega comprimido en caja y se despliega"
        }
      ],
      "reviewsRecommend": "98%",
      "ratingBars": [
        {
          "lbl": "5★",
          "pct": "93%",
          "w": "93%"
        },
        {
          "lbl": "4★",
          "pct": "5%",
          "w": "5%"
        },
        {
          "lbl": "3★",
          "pct": "1%",
          "w": "1%"
        },
        {
          "lbl": "2★",
          "pct": "1%",
          "w": "1%"
        },
        {
          "lbl": "1★",
          "pct": "0%",
          "w": "0%"
        }
      ],
      "reviewPhotos": [
        "/images/sofa/rev-1.webp"
      ],
      "reviews": [
        {
          "nm": "Julieta M.",
          "date": "16 de junio de 2026",
          "stars": 5,
          "text": "Superó lo que esperaba por el precio. Lo usamos de sofá en el living y cuando se quedan amigos lo abrimos como cama doble y duermen bárbaro. La tela es muy suave.",
          "thumb": "/images/sofa/rev-1.webp"
        },
        {
          "nm": "Ezequiel D.",
          "date": "24 de julio de 2026",
          "stars": 5,
          "text": "Lo saqué del empaque, lo desplegué y listo, cero armado. Es amplio de verdad y la espuma se siente firme. Muy conforme."
        },
        {
          "nm": "Mariana T.",
          "date": "7 de agosto de 2026",
          "stars": 4,
          "text": "Muy cómodo y el gris quedó perfecto en mi monoambiente. Le doy 4 estrellas porque es más bajito que un sofá tradicional, lógico al no tener marco. Como cama es excelente."
        }
      ],
      "faq": [
        {
          "q": "¿Qué medidas tiene?",
          "a": "Mide 200 cm de largo (78.7 pulgadas), 98 cm de profundidad y 60.5 cm de alto. Al no tener marco, lo acomodás contra la pared o en el medio del living sin complicarte."
        },
        {
          "q": "¿Cómo se convierte en cama?",
          "a": "Lo desplegás y pasa de sofá a cama doble en un solo movimiento, aprovechando sus 200 cm de largo. Sin herramientas ni piezas sueltas."
        },
        {
          "q": "¿Qué significa que es \"sin marco\"?",
          "a": "No tiene estructura rígida interna: el cuerpo es de espuma flexible de alta densidad, por eso se pliega y despliega fácil y no hay caños ni tornillos que armar."
        },
        {
          "q": "¿De qué material es la tela?",
          "a": "Es chenille, una tela de trama suave y agradable al tacto, en color gris que combina fácil con el resto del living."
        },
        {
          "q": "¿Viene con almohadones?",
          "a": "Sí, incluye 2 cojines para que lo uses cómodo desde el primer día, tanto en modo sofá como en modo cama."
        },
        {
          "q": "¿Hay que armarlo?",
          "a": "No requiere ensamblaje: lo sacás del empaque, lo desplegás y ya podés usarlo como sofá o como cama doble."
        },
        {
          "q": "¿Qué pasa si no me convence?",
          "a": "Tenés devolución gratis dentro de los 30 días: lo devolvés y recuperás tu plata, sin vueltas."
        }
      ],
      "reviewPool": [
        {
          "nm": "Tomás A.",
          "date": "22 de junio de 2026",
          "stars": 5,
          "text": "Lo compré para el depto de la costa. Se convierte en cama en un movimiento y los cojines que trae son un plus."
        },
        {
          "nm": "Brenda L.",
          "date": "11 de julio de 2026",
          "stars": 5,
          "text": "La espuma mantiene la forma con el uso diario. Mis hijos lo usan para ver la tele y de noche es la cama de las pijamadas."
        },
        {
          "nm": "Leandro G.",
          "date": "9 de agosto de 2026",
          "stars": 5,
          "text": "Precio increíble por lo que es. Chenille suave, gris que va con todo y nada para armar. Recomendado al 100%."
        }
      ]
    },

    'ninja-licuadora': {
      slug: 'ninja-licuadora',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/licuadora/ninja/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Ninja', shopInitials: 'NJ', shopName: 'Ninja',
      title: 'Licuadora y Procesador de Alimentos Ninja 3 en 1 — Sistema de Cocina de 1400 W con Vaso de 2.1 L, Tazón Procesador y Vasos Portátiles (BN801)',
      shortName: 'Licuadora Ninja 3 en 1',
      variant: 'Sistema 3 en 1', variantFull: 'Sistema de cocina 3 en 1 · 1400 W',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.9', reviewsCount: '3,187', sold: '9,540 vendidos', stock: 10,
      descExpanded: true,
      metaTitle: 'Licuadora y Procesador Ninja 3 en 1 1400 W (BN801) | Envío Gratis Argentina',
      metaDesc: 'Sistema de cocina Ninja 3 en 1 de 1400 W: licúa, procesa y prepara bebidas para llevar. Vaso de 2.1 L, tazón procesador y vasos portátiles. Envío gratis a toda Argentina.',
      gallery: [
        { src: NIN + 'g-system.webp',  alt: 'Sistema de cocina Ninja 3 en 1 completo' },
        { src: NIN + 'g-blender.webp', alt: 'Licuadora Ninja de alta potencia con frutas' },
        { src: NIN + 'g-combo.webp',   alt: 'Sistema Ninja 3 en 1: licuadora, procesador y vasos portátiles' }
      ],
      colors: [],
      offers: [
        { id: '1', name: 'Sistema Ninja 3 en 1 (1400 W)', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: NIN + 'g-combo.webp' }
      ],
      whyCheap: 'Liquidamos el inventario de esta línea para dar entrada al nuevo modelo. Cada equipo es 100% nuevo, sellado y con garantía. Cuando se agote, el precio vuelve a <b>$74.900 ARS</b>.',
      description: 'Sistema de cocina Ninja 3 en 1 con motor de 1400 W que licúa, pica y procesa sin ocupar espacio de más. Incluye vaso de 2.1 L para smoothies y bebidas frías, tazón procesador para picar, moler y hacer masa, y vasos portátiles para llevar tu bebida a donde vayas. Las cuchillas de acero inoxidable trituran hielo y frutas congeladas en segundos, y todas las piezas son aptas para lavavajillas. Diseño moderno y compacto, ideal para cualquier cocina.',
      specs: [
        ['Marca', 'Ninja'],
        ['Modelo', 'BN801'],
        ['Potencia', '1400 W'],
        ['Incluye', 'Base, vaso de 2.1 L, tazón procesador y vasos portátiles con tapa'],
        ['Cuchillas', 'Acero inoxidable — tritura hielo y congelados'],
        ['Limpieza', 'Piezas aptas para lavavajillas'],
        ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: NIN + 'd-potencia.webp', alt: 'Potencia de 1400 W para resultados perfectos' },
        { src: NIN + 'd-system.webp',   alt: 'Sistema de cocina 3 en 1: licúa, procesa y mezcla' }
      ],
      reviewsRecommend: '98%',
      ratingBars: [ { lbl: '5★', w: '93%', pct: '93%' }, { lbl: '4★', w: '5%', pct: '5%' }, { lbl: '3★', w: '1%', pct: '1%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Mariana R.', stars: 5, date: '18 de julio de 2026', variant: 'Sistema 3 en 1', text: 'Increíble potencia, tritura el hielo y la fruta congelada como si nada. Uso el vaso grande para los licuados de la familia y los vasitos para llevar al trabajo. La mejor compra para la cocina.' },
        { nm: 'Carlos E.', stars: 5, date: '10 de julio de 2026', variant: 'Sistema 3 en 1', text: 'El procesador me sirve para picar verdura y hasta para la masa. Se lava fácil porque todo va al lavavajillas. Llegó bien empacado y sellado, 100% nuevo.' },
        { nm: 'Sofía L.', stars: 5, date: '2 de julio de 2026', variant: 'Sistema 3 en 1', text: 'Vale cada peso. Es rapidísima y no hace tanto ruido como esperaba. El diseño se ve elegante en la barra de la cocina. Totalmente recomendada.' }
      ]
    },

    'silla-sunfield': {
      hidden: true,
      slug: 'silla-sunfield',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/silla/sunfield/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Sunfield', shopInitials: 'SF', shopName: 'Sunfield',
      title: 'Silla Plegable Reposera Sunfield — Acero Resistente y Tela Oxford Transpirable, Apoyabrazos de Madera, Ultra Liviana para Playa, Camping y Jardín (Soporta 110 kg)',
      shortName: 'Silla Plegable Sunfield',
      variant: 'Negro', variantFull: 'Negro / Silla plegable',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '1,564', sold: '6,320 vendidos', stock: 14,
      metaTitle: 'Silla Plegable Reposera Sunfield — Acero y Tela Oxford | Envío Gratis Argentina',
      metaDesc: 'Silla plegable Sunfield de acero resistente y tela Oxford transpirable, con apoyabrazos de madera. Ultra liviana y portátil para playa, camping y jardín. Soporta 110 kg. Envío gratis a toda Argentina.',
      gallery: [
        { src: SUN + 'g-negro.webp',  alt: 'Silla plegable Sunfield color negro en el jardín' },
        { src: SUN + 'g-beige.webp',  alt: 'Silla plegable Sunfield color beige' },
        { src: SUN + 'g-negro2.webp', alt: 'Silla plegable Sunfield negra, vista de detalle' }
      ],
      colors: [
        { name: 'Negro', img: SUN + 'g-negro.webp' },
        { name: 'Beige', img: SUN + 'g-beige.webp' }
      ],
      offers: [
        { id: '1', name: '1 Silla Plegable Sunfield', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: SUN + 'g-negro.webp' }
      ],
      whyCheap: 'Cerramos temporada de camping y liquidamos el stock restante. Cada silla es 100% nueva, en su empaque original y con garantía. Cuando repongamos inventario, el precio volverá a <b>$74.900 ARS</b>.',
      description: 'Silla plegable estilo reposera Sunfield con estructura de acero reforzado y asiento de tela Oxford transpirable de alta resistencia. Los apoyabrazos son de madera MDF, cómodos y elegantes, y las bisagras reforzadas garantizan estabilidad y durabilidad. Es ultra liviana y se pliega en segundos para transportarla o guardarla en cualquier espacio. Ideal para la playa, el camping, la pesca, el jardín o la terraza. Soporta hasta 110 kg.',
      specs: [
        ['Marca', 'Sunfield'],
        ['Estructura', 'Acero reforzado con bisagras reforzadas'],
        ['Asiento', 'Tela Oxford transpirable de alta resistencia'],
        ['Apoyabrazos', 'Madera MDF'],
        ['Capacidad de carga', 'Hasta 110 kg'],
        ['Plegado', 'Se pliega en segundos, ultra liviana'],
        ['Uso', 'Playa, camping, pesca, jardín y terraza'],
        ['Colores', 'Negro / Beige'],
        ['Garantía', '30 días de satisfacción']
      ],
      descImages: [],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Ernesto M.', stars: 5, date: '17 de julio de 2026', variant: 'Negro', text: 'Súper cómoda y resistente. La llevo a pescar y aguanta bien mi peso sin tambalearse. Se pliega chiquita y cabe en la cajuela sin problema. Los apoyabrazos de madera se sienten premium.' },
        { nm: 'Lucía F.', stars: 5, date: '9 de julio de 2026', variant: 'Beige', text: 'La tela es fresca y no se calienta al sol. Me encantó el color beige para el jardín. Muy ligera para cargar y firme al sentarse. Compraré otra.' },
        { nm: 'Andrés P.', stars: 4, date: '30 de junio de 2026', variant: 'Negro', text: 'Buena calidad por el precio. Ideal para el camping. Le doy 4 estrellas porque el armado toma un momento, pero una vez abierta queda muy estable.' }
      ]
    },

    'muebles-monaco': {
      hidden: true,
      slug: 'muebles-monaco',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/muebles/monaco/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'RattanHome', shopInitials: 'RH', shopName: 'RattanHome',
      title: 'Conjunto de Exterior Mónaco 4 Piezas — Sofá, 2 Sillones y Mesa de Centro en Ratán Sintético con Cojines, para Jardín, Patio y Terraza',
      shortName: 'Conjunto Exterior Mónaco',
      variant: 'Ratán / 4 piezas', variantFull: 'Ratán sintético · 4 piezas',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '842', sold: '2,140 vendidos', stock: 8,
      metaTitle: 'Conjunto de Exterior Mónaco 4 Piezas en Ratán con Cojines | Envío Gratis Argentina',
      metaDesc: 'Conjunto de exterior Mónaco de 4 piezas en ratán sintético: sofá, 2 sillones y mesa de centro con cojines. Resistente e ideal para jardín, patio y terraza. Envío gratis a toda Argentina.',
      gallery: [
        { src: MON + 'g-hero.webp', alt: 'Conjunto de exterior Mónaco 4 piezas en ratán con cojines blancos' }
      ],
      colors: [],
      offers: [
        { id: '1', name: 'Conjunto Mónaco 4 Piezas', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: MON + 'g-hero.webp' }
      ],
      whyCheap: 'Liquidamos el inventario de temporada de jardín para renovar catálogo. Cada conjunto es 100% nuevo, en su empaque original y con garantía. Cuando se agote, el precio volverá a <b>$74.900 ARS</b>.',
      description: 'Conjunto de exterior Mónaco de 4 piezas que incluye un sofá de dos plazas, dos sillones individuales y una mesa de centro, elaborados en ratán sintético resistente a la intemperie y a los rayos UV. Los cómodos cojines incluidos hacen de este set el lugar perfecto para relajarte o recibir visitas en el jardín, patio o terraza. La estructura de acero le da estabilidad y larga vida, y el ratán sintético se limpia fácilmente con un paño húmedo, sin mantenimiento.',
      specs: [
        ['Marca', 'RattanHome'],
        ['El conjunto incluye', 'Sofá de 2 plazas, 2 sillones y mesa de centro'],
        ['Material', 'Ratán sintético resistente a la intemperie y a los rayos UV'],
        ['Estructura', 'Acero resistente'],
        ['Cojines', 'Incluidos, de asiento y respaldo'],
        ['Uso', 'Jardín, patio y terraza'],
        ['Garantía', '30 días de satisfacción']
      ],
      descImages: [],
      reviewsRecommend: '95%',
      ratingBars: [ { lbl: '5★', w: '88%', pct: '88%' }, { lbl: '4★', w: '9%', pct: '9%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Regina C.', stars: 5, date: '16 de julio de 2026', variant: 'Ratán / 4 piezas', text: 'Se ve elegantísimo en mi terraza. Los cojines son muy cómodos y el ratán se siente resistente, no como otros que parecen frágiles. Por el precio de la oferta fue un regalo.' },
        { nm: 'Emilio G.', stars: 5, date: '7 de julio de 2026', variant: 'Ratán / 4 piezas', text: 'Buen tamaño para el patio. Lo dejo afuera y no le afecta el sol. Fácil de armar y limpiar. Mis visitas siempre preguntan dónde lo compré.' },
        { nm: 'Fabiola S.', stars: 4, date: '28 de junio de 2026', variant: 'Ratán / 4 piezas', text: 'Muy bonito y cómodo. Le doy 4 estrellas solo porque la mesa es un poco más chica de lo que imaginé, pero en general encantada con el conjunto.' }
      ]
    },

    'comedor-piave': {
      hidden: true,
      slug: 'comedor-piave',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/comedor/piave/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'JardínMax', shopInitials: 'JM', shopName: 'JardínMax',
      title: 'Conjunto de Comedor de Exterior Piave 4 Lugares — Mesa de Vidrio, 4 Sillas Plegables Acolchadas y Sombrilla, para Jardín, Patio y Terraza',
      shortName: 'Comedor Exterior Piave',
      variant: '4 lugares', variantFull: 'Mesa + 4 sillas + sombrilla',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.7', reviewsCount: '1,203', sold: '3,870 vendidos', stock: 9,
      descExpanded: true,
      metaTitle: 'Conjunto de Comedor de Exterior Piave 4 Lugares con Sombrilla | Envío Gratis Argentina',
      metaDesc: 'Conjunto de comedor de exterior Piave 4 lugares: mesa de vidrio, 4 sillas plegables acolchadas y sombrilla. Ideal para jardín, patio y terraza. Envío gratis a toda Argentina.',
      gallery: [
        { src: PIA + 'g-hero.webp', alt: 'Conjunto de comedor de exterior Piave con mesa de vidrio, 4 sillas y sombrilla' },
        { src: PIA + 'g-alt.webp',  alt: 'Conjunto de comedor Piave con sillas acolchadas a rayas' }
      ],
      colors: [],
      offers: [
        { id: '1', name: 'Comedor Piave 4 Lugares + Sombrilla', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: PIA + 'g-hero.webp' }
      ],
      whyCheap: 'Cerramos temporada de jardín y liquidamos el stock restante. Cada conjunto es 100% nuevo, en su empaque original y con garantía. Cuando repongamos inventario, el precio volverá a <b>$74.900 ARS</b>.',
      description: 'Conjunto de comedor de exterior Piave para 4 personas, ideal para disfrutar de comidas al aire libre en el jardín, patio o terraza. Incluye una mesa con cubierta de vidrio templado, 4 sillas plegables con cojines acolchados y una sombrilla que te protege del sol. La estructura de acero con recubrimiento resistente a la intemperie soporta el uso diario, y las sillas se pliegan para guardarse fácilmente cuando no las necesitas. Un set completo y elegante para tus reuniones.',
      specs: [
        ['Marca', 'JardínMax'],
        ['El conjunto incluye', 'Mesa con cubierta de vidrio, 4 sillas plegables y sombrilla'],
        ['Estructura', 'Acero con recubrimiento resistente a la intemperie'],
        ['Sillas', 'Plegables con cojines acolchados'],
        ['Mesa', 'Cubierta de vidrio templado con orificio para sombrilla'],
        ['Uso', 'Jardín, patio y terraza'],
        ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: PIA + 'd-terraza.webp',  alt: 'Conjunto de comedor Piave en una terraza con vista' },
        { src: PIA + 'd-pool.webp',     alt: 'Conjunto de comedor Piave junto a la alberca' },
        { src: PIA + 'd-people.webp',   alt: 'Familia disfrutando del conjunto de comedor Piave' },
        { src: PIA + 'd-umbrella.webp', alt: 'Conjunto de comedor Piave con sombrilla abierta' }
      ],
      reviewsRecommend: '95%',
      ratingBars: [ { lbl: '5★', w: '86%', pct: '86%' }, { lbl: '4★', w: '10%', pct: '10%' }, { lbl: '3★', w: '3%', pct: '3%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Patricia H.', stars: 5, date: '15 de julio de 2026', variant: '4 lugares', text: 'Perfecto para las comidas del domingo en el jardín. La sombrilla ayuda muchísimo con el sol y las sillas son muy cómodas. El vidrio de la mesa se limpia en segundos. Encantada.' },
        { nm: 'Gerardo V.', stars: 5, date: '6 de julio de 2026', variant: '4 lugares', text: 'Buen conjunto, se ve mucho más caro de lo que costó. Las sillas se pliegan y las guardo cuando llueve. Resistente y elegante para la terraza.' },
        { nm: 'Norma L.', stars: 4, date: '27 de junio de 2026', variant: '4 lugares', text: 'Muy bonito y completo. El armado toma un rato pero no es complicado. Le doy 4 estrellas porque llegó un día tarde, pero la calidad está muy bien.' }
      ]
    },

    'asador-carbon': {
      slug: 'asador-carbon',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/asador/carbon/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'GrillMaster', shopInitials: 'GM', shopName: 'GrillMaster',
      title: 'Asador Ahumador de Carbón — Parrilla de Acero Resistente con Ruedas y Repisa, para Carne y BBQ, Color Negro',
      shortName: 'Asador Ahumador de Carbón',
      variant: 'Negro', variantFull: 'Carbón / Acero — Negro',
      price: 29900, was: 74900, discount: '-60%', currency: 'ARS',
      rating: '4.8', reviewsCount: '2,015', sold: '7,430 vendidos', stock: 11,
      metaTitle: 'Asador Ahumador de Carbón — Parrilla de Acero con Ruedas | Envío Gratis Argentina',
      metaDesc: 'Asador ahumador de carbón con parrilla de acero resistente, ruedas y repisa. Ideal para carne y BBQ en el jardín. Color negro. Envío gratis a toda Argentina.',
      gallery: [
        { src: ASA + 'g-hero.webp',   alt: 'Asador ahumador de carbón negro con carne en la parrilla' },
        { src: ASA + 'g-jardin.webp', alt: 'Asador de carbón ideal para el jardín' }
      ],
      colors: [],
      offers: [
        { id: '1', name: 'Asador Ahumador de Carbón', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: ASA + 'g-hero.webp' }
      ],
      whyCheap: 'Liquidamos el inventario de temporada para renovar catálogo. Cada asador es 100% nuevo, en su empaque original y con garantía. Cuando se agote, el precio volverá a <b>$74.900 ARS</b>.',
      description: 'Asador ahumador de carbón con cámara y parrilla de acero resistente, perfecto para preparar carnes, cortes y BBQ con ese sabor ahumado inconfundible. Cuenta con tapa para ahumado, ruedas para moverlo con facilidad y una repisa inferior para tener a la mano tus utensilios y ingredientes. El sistema permite una eliminación cómoda de las cenizas y un buen control del carbón. Ideal para reuniones en el jardín, patio o terraza.',
      specs: [
        ['Marca', 'GrillMaster'],
        ['Material', 'Acero resistente con recubrimiento'],
        ['Combustible', 'Carbón'],
        ['Funciones', 'Asador y ahumador con tapa'],
        ['Movilidad', 'Ruedas para traslado fácil'],
        ['Extra', 'Repisa inferior y bandeja para cenizas'],
        ['Uso', 'Jardín, patio y terraza'],
        ['Garantía', '30 días de satisfacción']
      ],
      descImages: [
        { src: ASA + 'd-carbon.webp', alt: 'Asador de carbón con eliminación cómoda de las cenizas' }
      ],
      reviewsRecommend: '96%',
      ratingBars: [ { lbl: '5★', w: '90%', pct: '90%' }, { lbl: '4★', w: '7%', pct: '7%' }, { lbl: '3★', w: '2%', pct: '2%' }, { lbl: '2★', w: '1%', pct: '1%' }, { lbl: '1★', w: '0%', pct: '0%' } ],
      reviews: [
        { nm: 'Rubén A.', stars: 5, date: '19 de julio de 2026', variant: 'Negro', text: 'Quedé feliz con el asador. La carne agarra un sabor ahumado buenísimo con la tapa cerrada. Las ruedas ayudan a moverlo y la repisa de abajo es súper práctica. Muy resistente.' },
        { nm: 'Iván T.', stars: 5, date: '11 de julio de 2026', variant: 'Negro', text: 'Buen tamaño para reuniones familiares. El acero se siente firme y calienta parejo. Lo de sacar las cenizas es muy fácil. Por el precio no encuentras algo mejor.' },
        { nm: 'Mónica D.', stars: 4, date: '3 de julio de 2026', variant: 'Negro', text: 'A mi esposo le encantó. Cumple muy bien para las carnes asadas del fin de semana. Le doy 4 estrellas porque el armado toma su tiempo, pero vale la pena.' }
      ]
    },

    'nevera-mini': {
      slug: 'nevera-mini',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/nevera/mini/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'FrostLine',
      shopInitials: 'FL',
      shopName: 'FrostLine',
      title: 'Mini Refrigerador 2 Puertas con Congelador — Compacto de 3.2 pies³, Termostato Ajustable de 5 Niveles, Estante Removible y Puerta Reversible para Recámara, Oficina y Dormitorio',
      shortName: 'Mini Refrigerador 2 Puertas',
      variant: 'Negro',
      variantFull: 'Negro / 3.2 pies³',
      price: 29900,
      was: 74900,
      discount: '-60%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '1,932',
      sold: '8,750 vendidos',
      stock: 12,
      metaTitle: 'Mini Refrigerador 2 Puertas con Congelador 3.2 pies³ | Envío Gratis Argentina',
      metaDesc: 'Mini refrigerador compacto de 2 puertas con congelador, 3.2 pies³. Termostato ajustable de 5 niveles, estante de vidrio removible y puerta reversible. Ideal para recámara, oficina y dormitorio. Silencioso y de bajo consumo. Envío gratis a toda Argentina.',

      gallery: [
        { src: NEV + 'g-negro.webp',      alt: 'Mini refrigerador negro de 2 puertas con congelador, puertas cerradas' },
        { src: NEV + 'g-negro-open.webp', alt: 'Mini refrigerador negro abierto: congelador arriba y refrigerador abajo, llenos de alimentos' }
      ],

      colors: [
        { name: 'Negro', img: NEV + 'g-negro.webp' }
      ],

      offers: [
        { id: '1', name: '1 Unidad — Mini Refrigerador 3.2 pies³', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: NEV + 'g-negro.webp' }
      ],

      whyCheap: 'Renovamos el modelo de temporada y liquidamos el inventario restante en lugar de almacenarlo. Cada refrigerador es 100% nuevo, en su empaque original y con garantía completa. Cuando repongamos stock, el precio volverá a <b>$74.900 ARS</b>.',

      description: 'Mini refrigerador de 2 puertas con congelador independiente y 3.2 pies³ de capacidad total, perfecto para recámara, oficina, dormitorio o sala de juegos. El congelador de 0.95 pies³ mantiene tus helados y congelados, mientras el refrigerador de 2.26 pies³ conserva frescas frutas, verduras y bebidas. Cuenta con termostato ajustable de 5 niveles, estante de vidrio removible, cajón crisper, luz interior y compartimentos en la puerta. Su puerta es reversible (se abre a la izquierda o a la derecha) para adaptarse a cualquier espacio, y las patas ajustables lo mantienen estable en pisos irregulares. Compresor silencioso de bajo consumo energético que enfría rápido sin disparar tu recibo de luz.',

      specs: [
        ['Marca', 'FrostLine'],
        ['Capacidad total', '3.2 pies³ (≈ 90 L)'],
        ['Congelador', '0.95 pies³ — hielo, carne y congelados'],
        ['Refrigerador', '2.26 pies³ — frutas, verduras y bebidas'],
        ['Control de temperatura', 'Termostato ajustable de 5 niveles'],
        ['Puerta', 'Reversible, apertura hasta 180°'],
        ['Interior', 'Estante de vidrio ajustable, cajón crisper, luz LED y estantes en la puerta'],
        ['Dimensiones', '45.7 cm ancho × 50.2 cm fondo × 86.4 cm alto'],
        ['Consumo', 'Compresor silencioso de bajo consumo energético'],
        ['Ideal para', 'Recámara, oficina, dormitorio y sala de juegos'],
        ['Garantía', '30 días de satisfacción']
      ],

      descImages: [
        { src: NEV + 'd-reversible-negro.webp', alt: 'Puerta reversible: elige el lado de apertura' }
      ],

      reviewsRecommend: '96%',
      ratingBars: [
        { lbl: '5★', w: '89%', pct: '89%' },
        { lbl: '4★', w: '8%',  pct: '8%' },
        { lbl: '3★', w: '2%',  pct: '2%' },
        { lbl: '2★', w: '1%',  pct: '1%' },
        { lbl: '1★', w: '0%',  pct: '0%' }
      ],

      reviews: [
        { nm: 'Ricardo H.', stars: 5, date: '20 de julio de 2026', variant: 'Negro / 3.2 pies³', text: 'Lo compré para la recámara y quedé encantado. Enfría rapidísimo y es súper silencioso, ni se escucha de noche. El tamaño es perfecto, cabe bien sin estorbar y se ve muy elegante en negro.' },
        { nm: 'Fernanda G.', stars: 5, date: '13 de julio de 2026', variant: 'Negro / 3.2 pies³', text: 'Ideal para mi oficina. Le caben mis aguas, refrescos y el lunch sin problema. Me sirvió que la puerta sea reversible porque la pude abrir del lado que me acomodaba. Muy buena compra por el precio.' },
        { nm: 'Jorge L.', stars: 5, date: '6 de julio de 2026', variant: 'Negro / 3.2 pies³', text: 'El congelador de arriba hace hielo sin problema y mantiene bien los congelados. Lo tengo en el cuarto de mi hijo en la universidad y no subió el recibo de luz. Llegó bien empacado y sin golpes.' },
        { nm: 'Alejandra M.', stars: 4, date: '29 de junio de 2026', variant: 'Negro / 3.2 pies³', text: 'Muy bueno y del tamaño exacto que buscaba. Enfría parejo y el estante se ajusta para meter botellas altas. Le doy 4 estrellas solo porque me hubiera gustado el congelador un poquito más grande, pero cumple perfecto.' },
        { nm: 'Miguel A.', stars: 5, date: '22 de junio de 2026', variant: 'Negro / 3.2 pies³', text: 'Calidad excelente para lo que costó. El compresor es muy silencioso y el acabado negro se ve moderno. Las patas se ajustan y quedó firme aunque mi piso está un poco disparejo. Recomendado.' }
      ],

      reviewPool: [
        { nm: 'Carmen V.', stars: 5, date: '15 de junio de 2026', variant: 'Negro / 3.2 pies³', text: 'Lo puse en la sala de juegos para tener las bebidas frías a la mano. Mantiene todo bien frío y los cajones ayudan a organizar. Encantada con la compra.' },
        { nm: 'Óscar R.', stars: 5, date: '8 de junio de 2026', variant: 'Negro / 3.2 pies³', text: 'Lo uso como segundo refri solo para bebidas. El compresor casi no se siente y enfría muy rápido. Buen tamaño, no ocupa nada de espacio.' },
        { nm: 'Daniela P.', stars: 4, date: '1 de junio de 2026', variant: 'Negro / 3.2 pies³', text: 'Bonito y funcional. Tardó un día más de lo estimado en llegar, pero valió la pena. La luz interior es un detalle muy práctico.' },
        { nm: 'Raúl T.', stars: 5, date: '25 de mayo de 2026', variant: 'Negro / 3.2 pies³', text: 'Mini refri para la recámara y a los niños les fascina. Fácil de limpiar y el termostato deja regular bien la temperatura. Muy contento.' },
        { nm: 'Patricia N.', stars: 5, date: '19 de mayo de 2026', variant: 'Negro / 3.2 pies³', text: 'El tamaño compacto es justo lo que necesitaba para el cuarto. El estante ajustable me dejó acomodar botellas de 2 litros paradas. Súper recomendable.' }
      ]
    },

    'silla-adirondack': {
      slug: 'silla-adirondack',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/silla/adirondack/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'RelaxLine',
      shopInitials: 'RL',
      shopLogo: '/images/relaxline-logo.webp',
      shopName: 'RelaxLine',
      title: 'Silla Plegable Adirondack con Portavasos — Reclinable, de Plástico HDPE Resistente e Impermeable para Patio, Jardín y Playa',
      shortName: 'Silla Adirondack',
      variant: 'Azul marino',
      variantFull: 'Azul marino',
      price: 19900,
      was: 53900,
      discount: '-63%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '2,341',
      sold: '11,204 vendidos',
      stock: 15,
      descExpanded: true,
      hideStore: true,
      giftBonus: 'Mesa Plegable de regalo',
      giftBonusImg: AD + 'regalo-mesa.jpg',
      metaTitle: 'Silla Plegable Adirondack con Portavasos — HDPE resistente | Envío Gratis Argentina',
      metaDesc: 'Silla Adirondack plegable con portavasos, de plástico HDPE resistente para todo clima. Reclinable, cómoda y fácil de guardar. Envío gratis a toda Argentina.',

      gallery: [
        { src: AD + 'g-azul.webp?v=2',      alt: 'Set de 2 sillas Adirondack plegables azul marino con portavasos' },
        { src: AD + 'g-blanco.webp?v=2',    alt: 'Sillas Adirondack plegables color blanco con portavasos' },
        { src: AD + 'g-turquesa.webp?v=2',  alt: 'Sillas Adirondack plegables color turquesa' },
        { src: AD + 'g-negro.webp?v=2',     alt: 'Sillas Adirondack plegables color negro' },
        { src: AD + 'g-marron.webp?v=2',    alt: 'Sillas Adirondack plegables color marrón tipo madera' }
      ],

      colors: [
        { name: 'Azul marino', img: AD + 'g-azul.webp?v=2' },
        { name: 'Blanco',      img: AD + 'g-blanco.webp?v=2' },
        { name: 'Turquesa',    img: AD + 'g-turquesa.webp?v=2' },
        { name: 'Negro',       img: AD + 'g-negro.webp?v=2' },
        { name: 'Marrón',      img: AD + 'g-marron.webp?v=2' }
      ],

      offers: [
        { id: '1', name: '1 Set (2 Sillas)', price: 19900, was: 53900,  discount: '-63%', badge: 'COMPRE 1 LLEVE 2', imgs: ADC },
        { id: '2', name: '2 Sets (4 Sillas)', price: 29900, was: 79900, discount: '-63%', badge: 'MÁS POPULAR', imgs: ADC },
        { id: '3', name: '3 Sets (6 Sillas) + Mesa Plegable GRATIS', price: 39900, was: 107900, discount: '-63%', badge: 'MEJOR VALOR', badgeColor: 'green', imgs: ADC }
      ],

      whyCheap: 'Por la temporada de invierno, estamos liquidando el stock restante para hacer lugar a la nueva colección de primavera, que llega el mes que viene. Por eso esta es una verdadera quema de stock: cada silla es 100% nueva, viene en su empaque original y cuenta con garantía completa. Cuando se agote esta liquidación y lancemos la nueva colección, el precio volverá a <b>$53.900 ARS</b>.',

      description: 'Silla Adirondack plegable con portavasos, fabricada en plástico HDPE de alta resistencia, impermeable y resistente a los rayos UV. El respaldo reclinado y los reposabrazos anchos ofrecen una comodidad excepcional para relajarte en el patio, jardín, playa o alberca. Se pliega en segundos para guardarse en poco espacio y no requiere mantenimiento: no se astilla, no se decolora y se limpia con un paño húmedo. Soporta hasta 150 kg.',

      specs: [
        ['Marca', 'RelaxLine'],
        ['Incluye', 'Silla Adirondack plegable con portavasos'],
        ['Material', 'Plástico HDPE de alta resistencia, resistente a los rayos UV'],
        ['Capacidad de carga', 'Hasta 150 kg por silla'],
        ['Respaldo', 'Reclinado ergonómico, estilo Adirondack'],
        ['Uso', 'Interior y exterior — apto para todo clima'],
        ['Plegado', 'Se pliega en segundos, sin herramientas'],
        ['Colores', 'Azul marino / Blanco / Turquesa / Negro / Marrón'],
        ['Garantía', '30 días de satisfacción']
      ],

      descImages: [
        { src: AD + 'd-life-teal.webp',  alt: 'Sillas Adirondack turquesa en el jardín con sombrilla' },
        { src: AD + 'd-lifestyle.webp',  alt: 'Sillas Adirondack blancas junto a la alberca con sombrilla' },
        { src: AD + 'g-lifestyle.webp',  alt: 'Sillas Adirondack azul marino en el jardín con sombrilla y luces' },
        { src: AD + 'd-comodidad.webp',  alt: 'Comodidad excepcional para cualquier posición de asiento' },
        { src: AD + 'd-portavasos.webp', alt: 'Reposabrazos ensanchado y portavasos oculto' },
        { src: AD + 'd-ajustable.webp',  alt: 'Reposabrazos más ancho y asiento con ángulo ergonómico' },
        { src: AD + 'd-plegable.webp',   alt: 'Silla Adirondack plegable con portavasos, se pliega en pocos pasos' },
        { src: AD + 'd-materiales.webp', alt: 'Todo clima, fácil de mantener y materiales ecológicos' }
      ],

      reviewsRecommend: '97%',
      ratingBars: [
        { lbl: '5★', w: '91%', pct: '91%' },
        { lbl: '4★', w: '6%',  pct: '6%' },
        { lbl: '3★', w: '2%',  pct: '2%' },
        { lbl: '2★', w: '1%',  pct: '1%' },
        { lbl: '1★', w: '0%',  pct: '0%' }
      ],

      reviewPhotos: Array.from({ length: 11 }, function (_, i) { return AD + 'reviews/rev' + (i + 1) + '.jpg'; }),

      reviews: [
        { nm: 'Rodrigo M.', stars: 5, date: '19 de julio de 2026', variant: 'Azul marino / Set de 2', text: 'Compré el set y llegaron dos, tal cual la promoción. Son súper cómodas, el respaldo reclinado se siente increíble para el café de la tarde en el patio. El portavasos es un detalle que se agradece muchísimo.' },
        { nm: 'Diana L.', stars: 5, date: '12 de julio de 2026', variant: 'Turquesa / Set de 2', text: 'El color turquesa se ve precioso en el jardín. El plástico es grueso y resistente, no se sienten frágiles para nada. Y que se plieguen es lo mejor porque las guardo en invierno sin que estorben.' },
        { nm: 'Arturo P.', stars: 5, date: '5 de julio de 2026', variant: 'Negro / Set de 2', text: 'Excelente relación calidad-precio. Aguantan bien mi peso (100 kg) sin crujir. Las dejo afuera y no les afecta el sol ni la lluvia.' },
        { nm: 'Verónica S.', stars: 4, date: '28 de junio de 2026', variant: 'Blanco / Set de 2', text: 'Muy cómodas y bonitas. Le doy 4 estrellas solo porque el armado inicial me costó un poco entender, pero una vez abiertas quedan bien firmes. Volvería a comprar.' },
        { nm: 'Luis Fernando', stars: 5, date: '21 de junio de 2026', variant: 'Azul marino / Set de 2', text: 'Las puse frente a la alberca y se ven de revista. El material no se calienta tanto como pensé y limpiarlas es facilísimo. Llegaron rápido y bien empacadas.' }
      ],

      reviewPool: [
        { nm: 'Gabriela T.', stars: 5, date: '15 de junio de 2026', variant: 'Marrón / Set de 2', text: 'El color marrón parece madera de verdad pero sin el mantenimiento. Súper cómodas para leer en el jardín. El set de 2 por ese precio es un regalo.' },
        { nm: 'Héctor N.', stars: 5, date: '9 de junio de 2026', variant: 'Negro / Set de 2', text: 'Resistentes y estables. Me gustó que se pliegan planas y no estorban. La mesa que venía en el combo fue un buen extra.' },
        { nm: 'Paola R.', stars: 4, date: '2 de junio de 2026', variant: 'Turquesa / Set de 2', text: 'Bonitas y cómodas. Tardaron un día más de lo estimado en llegar, pero valieron la espera. El portavasos es perfecto para la bebida.' },
        { nm: 'Mario A.', stars: 5, date: '26 de mayo de 2026', variant: 'Blanco / Set de 2', text: 'Compré el combo de 4 sets para la terraza del restaurante. Excelente calidad, los clientes las aman. Repetiré la compra sin duda.' },
        { nm: 'Sandra', stars: 5, date: '20 de mayo de 2026', variant: 'Azul marino / Set de 2', text: 'Muy buena compra. Ligeras para mover pero firmes al sentarse. El diseño Adirondack es clásico y elegante. Recomendadas totalmente.' }
      ],

      cartBump: {
        slug: 'gazebo-plegable-bump', offer: 'bump',
        name: 'Gazebo Plegable Portátil 3×3 m',
        variant: 'Azul · 3×3 m',
        img: G + 'main.webp', price: 14900, was: 44900,
        tag: '🎁 Completa tu patio', hint: '', badge: '-67%',
        ttl: 'Gazebo Plegable Portátil 3×3 m',
        benef: 'Estructura de acero · Lona Oxford impermeable UPF 50+ · Pop-up sin herramientas'
      }
    },
    'silla-adirondack-promo': {
          "slug": "silla-adirondack-promo",
          cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
          "url": "/silla/adirondack-promo/",
          "reviewSource": "Comprado en Black Friday Arg",
          "brand": "RelaxLine",
          "shopInitials": "RL",
          "shopLogo": "/images/relaxline-logo.webp",
          "shopName": "RelaxLine",
          "title": "Silla Plegable Adirondack con Portavasos — Reclinable, de Plástico HDPE Resistente e Impermeable para Patio, Jardín y Playa",
          "shortName": "Silla Adirondack",
          "variant": "Azul marino",
          "variantFull": "Azul marino",
          "price": 29900,
          "was": 79900,
          "discount": "-63%",
          "currency": "ARS",
          "rating": "4.8",
          "reviewsCount": "2,341",
          "sold": "11,204 vendidos",
          "stock": 15,
          "descExpanded": true,
          "hideStore": true,
          "giftBonus": "Mesa Plegable de regalo",
          "giftBonusImg": "/images/adirondack/regalo-mesa.jpg",
          "metaTitle": "Silla Plegable Adirondack con Portavasos — Oferta 2×1 · HDPE resistente | Envío Gratis Argentina",
          "metaDesc": "Silla Adirondack plegable con portavasos, de plástico HDPE resistente para todo clima. Reclinable, cómoda y fácil de guardar. Envío gratis a toda Argentina.",
          "gallery": [
                {
                      "src": "/images/adirondack/g-azul.webp?v=2",
                      "alt": "Set de 2 sillas Adirondack plegables azul marino con portavasos"
                },
                {
                      "src": "/images/adirondack/g-blanco.webp?v=2",
                      "alt": "Sillas Adirondack plegables color blanco con portavasos"
                },
                {
                      "src": "/images/adirondack/g-turquesa.webp?v=2",
                      "alt": "Sillas Adirondack plegables color turquesa"
                },
                {
                      "src": "/images/adirondack/g-negro.webp?v=2",
                      "alt": "Sillas Adirondack plegables color negro"
                },
                {
                      "src": "/images/adirondack/g-marron.webp?v=2",
                      "alt": "Sillas Adirondack plegables color marrón tipo madera"
                }
          ],
          "colors": [
                {
                      "name": "Azul marino",
                      "img": "/images/adirondack/g-azul.webp?v=2"
                },
                {
                      "name": "Blanco",
                      "img": "/images/adirondack/g-blanco.webp?v=2"
                },
                {
                      "name": "Turquesa",
                      "img": "/images/adirondack/g-turquesa.webp?v=2"
                },
                {
                      "name": "Negro",
                      "img": "/images/adirondack/g-negro.webp?v=2"
                },
                {
                      "name": "Marrón",
                      "img": "/images/adirondack/g-marron.webp?v=2"
                }
          ],
          "offers": [
                {
                      "id": "1",
                      "name": "1 Set (2 Sillas)",
                      "price": 29900,
                      "was": 79900,
                      "discount": "-63%",
                      "badge": "COMPRE 1 LLEVE 2",
                      "imgs": {
                            "Azul marino": "/images/adirondack/g-azul.webp?v=2",
                            "Blanco": "/images/adirondack/g-blanco.webp?v=2",
                            "Turquesa": "/images/adirondack/g-turquesa.webp?v=2",
                            "Negro": "/images/adirondack/g-negro.webp?v=2",
                            "Marrón": "/images/adirondack/g-marron.webp?v=2"
                      }
                },
                {
                      "id": "2",
                      "name": "2 Sets (4 Sillas)",
                      "price": 49900,
                      "was": 134900,
                      "discount": "-63%",
                      "badge": "MÁS POPULAR",
                      "imgs": {
                            "Azul marino": "/images/adirondack/g-azul.webp?v=2",
                            "Blanco": "/images/adirondack/g-blanco.webp?v=2",
                            "Turquesa": "/images/adirondack/g-turquesa.webp?v=2",
                            "Negro": "/images/adirondack/g-negro.webp?v=2",
                            "Marrón": "/images/adirondack/g-marron.webp?v=2"
                      }
                },
                {
                      "id": "3",
                      "name": "3 Sets (6 Sillas) + Mesa Plegable GRATIS",
                      "price": 69900,
                      "was": 189900,
                      "discount": "-63%",
                      "badge": "MEJOR VALOR",
                      "badgeColor": "green",
                      "imgs": {
                            "Azul marino": "/images/adirondack/g-azul.webp?v=2",
                            "Blanco": "/images/adirondack/g-blanco.webp?v=2",
                            "Turquesa": "/images/adirondack/g-turquesa.webp?v=2",
                            "Negro": "/images/adirondack/g-negro.webp?v=2",
                            "Marrón": "/images/adirondack/g-marron.webp?v=2"
                      }
                }
          ],
          "whyCheap": "Por la temporada de invierno, estamos liquidando el stock restante para hacer lugar a la nueva colección de primavera, que llega el mes que viene. Por eso esta es una verdadera quema de stock: cada silla es 100% nueva, viene en su empaque original y cuenta con garantía completa. Cuando se agote esta liquidación y lancemos la nueva colección, el precio volverá a <b>$53.900 ARS</b>.",
          "description": "Silla Adirondack plegable con portavasos, fabricada en plástico HDPE de alta resistencia, impermeable y resistente a los rayos UV. El respaldo reclinado y los reposabrazos anchos ofrecen una comodidad excepcional para relajarte en el patio, jardín, playa o alberca. Se pliega en segundos para guardarse en poco espacio y no requiere mantenimiento: no se astilla, no se decolora y se limpia con un paño húmedo. Soporta hasta 150 kg.",
          "specs": [
                [
                      "Marca",
                      "RelaxLine"
                ],
                [
                      "Incluye",
                      "Silla Adirondack plegable con portavasos"
                ],
                [
                      "Material",
                      "Plástico HDPE de alta resistencia, resistente a los rayos UV"
                ],
                [
                      "Capacidad de carga",
                      "Hasta 150 kg por silla"
                ],
                [
                      "Respaldo",
                      "Reclinado ergonómico, estilo Adirondack"
                ],
                [
                      "Uso",
                      "Interior y exterior — apto para todo clima"
                ],
                [
                      "Plegado",
                      "Se pliega en segundos, sin herramientas"
                ],
                [
                      "Colores",
                      "Azul marino / Blanco / Turquesa / Negro / Marrón"
                ],
                [
                      "Garantía",
                      "30 días de satisfacción"
                ]
          ],
          "descImages": [
                {
                      "src": "/images/adirondack/d-life-teal.webp",
                      "alt": "Sillas Adirondack turquesa en el jardín con sombrilla"
                },
                {
                      "src": "/images/adirondack/d-lifestyle.webp",
                      "alt": "Sillas Adirondack blancas junto a la alberca con sombrilla"
                },
                {
                      "src": "/images/adirondack/g-lifestyle.webp",
                      "alt": "Sillas Adirondack azul marino en el jardín con sombrilla y luces"
                },
                {
                      "src": "/images/adirondack/d-comodidad.webp",
                      "alt": "Comodidad excepcional para cualquier posición de asiento"
                },
                {
                      "src": "/images/adirondack/d-portavasos.webp",
                      "alt": "Reposabrazos ensanchado y portavasos oculto"
                },
                {
                      "src": "/images/adirondack/d-ajustable.webp",
                      "alt": "Reposabrazos más ancho y asiento con ángulo ergonómico"
                },
                {
                      "src": "/images/adirondack/d-plegable.webp",
                      "alt": "Silla Adirondack plegable con portavasos, se pliega en pocos pasos"
                },
                {
                      "src": "/images/adirondack/d-materiales.webp",
                      "alt": "Todo clima, fácil de mantener y materiales ecológicos"
                }
          ],
          "reviewsRecommend": "97%",
          "ratingBars": [
                {
                      "lbl": "5★",
                      "w": "91%",
                      "pct": "91%"
                },
                {
                      "lbl": "4★",
                      "w": "6%",
                      "pct": "6%"
                },
                {
                      "lbl": "3★",
                      "w": "2%",
                      "pct": "2%"
                },
                {
                      "lbl": "2★",
                      "w": "1%",
                      "pct": "1%"
                },
                {
                      "lbl": "1★",
                      "w": "0%",
                      "pct": "0%"
                }
          ],
          "reviewPhotos": [
                "/images/adirondack/reviews/rev1.jpg",
                "/images/adirondack/reviews/rev2.jpg",
                "/images/adirondack/reviews/rev3.jpg",
                "/images/adirondack/reviews/rev4.jpg",
                "/images/adirondack/reviews/rev5.jpg",
                "/images/adirondack/reviews/rev6.jpg",
                "/images/adirondack/reviews/rev7.jpg",
                "/images/adirondack/reviews/rev8.jpg",
                "/images/adirondack/reviews/rev9.jpg",
                "/images/adirondack/reviews/rev10.jpg",
                "/images/adirondack/reviews/rev11.jpg"
          ],
          "reviews": [
                {
                      "nm": "Rodrigo M.",
                      "stars": 5,
                      "date": "19 de julio de 2026",
                      "variant": "Azul marino / Set de 2",
                      "text": "Compré el set y llegaron dos, tal cual la promoción. Son súper cómodas, el respaldo reclinado se siente increíble para el café de la tarde en el patio. El portavasos es un detalle que se agradece muchísimo."
                },
                {
                      "nm": "Diana L.",
                      "stars": 5,
                      "date": "12 de julio de 2026",
                      "variant": "Turquesa / Set de 2",
                      "text": "El color turquesa se ve precioso en el jardín. El plástico es grueso y resistente, no se sienten frágiles para nada. Y que se plieguen es lo mejor porque las guardo en invierno sin que estorben."
                },
                {
                      "nm": "Arturo P.",
                      "stars": 5,
                      "date": "5 de julio de 2026",
                      "variant": "Negro / Set de 2",
                      "text": "Excelente relación calidad-precio. Aguantan bien mi peso (100 kg) sin crujir. Las dejo afuera y no les afecta el sol ni la lluvia."
                },
                {
                      "nm": "Verónica S.",
                      "stars": 4,
                      "date": "28 de junio de 2026",
                      "variant": "Blanco / Set de 2",
                      "text": "Muy cómodas y bonitas. Le doy 4 estrellas solo porque el armado inicial me costó un poco entender, pero una vez abiertas quedan bien firmes. Volvería a comprar."
                },
                {
                      "nm": "Luis Fernando",
                      "stars": 5,
                      "date": "21 de junio de 2026",
                      "variant": "Azul marino / Set de 2",
                      "text": "Las puse frente a la alberca y se ven de revista. El material no se calienta tanto como pensé y limpiarlas es facilísimo. Llegaron rápido y bien empacadas."
                }
          ],
          "reviewPool": [
                {
                      "nm": "Gabriela T.",
                      "stars": 5,
                      "date": "15 de junio de 2026",
                      "variant": "Marrón / Set de 2",
                      "text": "El color marrón parece madera de verdad pero sin el mantenimiento. Súper cómodas para leer en el jardín. El set de 2 por ese precio es un regalo."
                },
                {
                      "nm": "Héctor N.",
                      "stars": 5,
                      "date": "9 de junio de 2026",
                      "variant": "Negro / Set de 2",
                      "text": "Resistentes y estables. Me gustó que se pliegan planas y no estorban. La mesa que venía en el combo fue un buen extra."
                },
                {
                      "nm": "Paola R.",
                      "stars": 4,
                      "date": "2 de junio de 2026",
                      "variant": "Turquesa / Set de 2",
                      "text": "Bonitas y cómodas. Tardaron un día más de lo estimado en llegar, pero valieron la espera. El portavasos es perfecto para la bebida."
                },
                {
                      "nm": "Mario A.",
                      "stars": 5,
                      "date": "26 de mayo de 2026",
                      "variant": "Blanco / Set de 2",
                      "text": "Compré el combo de 4 sets para la terraza del restaurante. Excelente calidad, los clientes las aman. Repetiré la compra sin duda."
                },
                {
                      "nm": "Sandra",
                      "stars": 5,
                      "date": "20 de mayo de 2026",
                      "variant": "Azul marino / Set de 2",
                      "text": "Muy buena compra. Ligeras para mover pero firmes al sentarse. El diseño Adirondack es clásico y elegante. Recomendadas totalmente."
                }
          ],
          "cartBump": {
                "slug": "gazebo-plegable-bump",
                "offer": "bump",
                "name": "Gazebo Plegable Portátil 3×3 m",
                "variant": "Azul · 3×3 m",
                "img": "/images/gazebo/main.webp",
                "price": 14900,
                "was": 44900,
                "tag": "🎁 Completa tu patio",
                "hint": "",
                "badge": "-67%",
                "ttl": "Gazebo Plegable Portátil 3×3 m",
                "benef": "Estructura de acero · Lona Oxford impermeable UPF 50+ · Pop-up sin herramientas"
          }
    },


    'mesa-bancos-set': {
      slug: 'mesa-bancos-set',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/mesa-bancos/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'FoldEase',
      shopInitials: 'FE',
      shopName: 'FoldEase',
      title: 'Set Mesa Plegable 180cm + Bancos a Juego — para Jardín, Camping y Fiestas, se Pliega como Maletín con Asa de Transporte (Soporta 120 kg)',
      shortName: 'Set Mesa Plegable + Bancos',
      variant: 'Negro',
      variantFull: 'Negro / Mesa 180 cm + 2 Bancos',
      price: 39900,
      was: 119900,
      discount: '-67%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '1,127',
      sold: '9,284 vendidos',
      stock: 12,
      metaTitle: 'Set Mesa Plegable + Bancos FoldEase — Mesa 180 cm + bancos a juego, se pliega como maletín | Envío Gratis Argentina',
      metaDesc: 'Set mesa plegable 180 cm + bancos a juego: cubierta HDPE, estructura de acero, plegado tipo maletín. Combos: 1 mesa + 2 bancos ($39.900), 2 mesas + 4 bancos ($59.900), 3 mesas + 6 bancos ($79.900). Envío gratis a toda Argentina.',

      gallery: [
        { src: '/images/mesa-bancos/negro.jpg',   alt: 'Set mesa plegable + bancos color negro, abierto y plegado como maletín' },
        { src: '/images/mesa-bancos/blanco.webp', alt: 'Set mesa plegable + bancos color blanco' },
        { src: ME + 'gal4.jpg',  alt: 'Se pliega como maletín y soporta hasta 120 kg' },
        { src: ME + 'gal5.webp', alt: 'Cubierta de HDPE resistente e impermeable' },
        { src: ME + 'gal6.png',  alt: 'Medidas de la mesa: 180 × 74 × 70 cm abierta' }
      ],

      colors: [
        { name: 'Negro',  img: '/images/mesa-bancos/negro.jpg' },
        { name: 'Blanco', img: '/images/mesa-bancos/blanco.webp' }
      ],

      offers: [
        { id: '1', name: '1 Mesa Plegable + 2 Bancos',  price: 39900, was: 119900, discount: '-67%', badge: 'MÁS ELEGIDO',  badgeColor: 'green', imgs: { 'Negro': '/images/mesa-bancos/negro.jpg', 'Blanco': '/images/mesa-bancos/blanco.webp' } },
        { id: '2', name: '2 Mesas Plegables + 4 Bancos', price: 59900, was: 179900, discount: '-67%', badge: 'MÁS POPULAR', imgs: { 'Negro': '/images/mesa-bancos/negro.jpg', 'Blanco': '/images/mesa-bancos/blanco.webp' } },
        { id: '3', name: '3 Mesas Plegables + 6 Bancos', price: 79900, was: 239900, discount: '-67%', badge: 'MEJOR VALOR',  badgeColor: 'green', imgs: { 'Negro': '/images/mesa-bancos/negro.jpg', 'Blanco': '/images/mesa-bancos/blanco.webp' } }
      ],

      whyCheap: 'Cerramos temporada y liquidamos el stock restante de los sets <b>mesa + bancos</b>. Cada set es 100% nuevo, en su empaque y con garantía. Cuando repongamos inventario, la promo termina y el precio vuelve a subir.',

      description: 'Set de <b>mesa plegable + bancos a juego</b>, ideal para jardín, camping, fiestas, catering, ferias o como comedor extra. La mesa de 180 cm tiene cubierta de HDPE de alta resistencia y estructura de acero pintado; los bancos combinan en el mismo material y acabado. Todo se pliega en forma de maletín con asa de transporte — liviano, sin armado y listo para usar en segundos. Elegí tu combo (1 mesa + 2 bancos, 2 mesas + 4 bancos o 3 mesas + 6 bancos) en color negro o blanco.',

      specs: [
        ['Marca', 'FoldEase'],
        ['Incluye', 'Mesa plegable 180 cm + bancos a juego (según combo elegido)'],
        ['Material', 'Cubierta de resina HDPE, estructura de acero pintado'],
        ['Tamaño mesa (abierta)', '180 × 70 cm'],
        ['Tamaño (plegada)', 'Tipo maletín, 90 × 70 × 8 cm aprox.'],
        ['Capacidad de carga', 'Hasta 120 kg la mesa'],
        ['Colores', 'Negro · Blanco'],
        ['Transporte', 'Plegado tipo maletín con asa'],
        ['Garantía', '30 días de satisfacción']
      ],

      descImages: [
        { src: ME + 'g_capacity.jpg',   alt: 'Se pliega como maletín y soporta hasta 120 kg' },
        { src: ME + 'fr3.jpg',          alt: 'Mesa plegable FoldEase resistente y multiusos' },
        { src: ME + 'desc-caract.jpg',  alt: 'Asa de transporte, materiales impermeables y plegado tipo maletín' },
        { src: ME + 'desc-fiesta.jpg',  alt: 'Estructura resistente, goma antideslizante y seguro antiaccidentes' },
        { src: ME + 'desc-medidas.png', alt: 'Medidas: 180 × 74 × 70 cm abierta y plegada tipo maletín' },
        { src: ME + 'desc-liviana.png', alt: 'Ligera y fácil de cargar con una sola mano' }
      ],

      reviewsRecommend: '96%',
      ratingBars: [
        { lbl: '5★', w: '90%', pct: '90%' },
        { lbl: '4★', w: '7%',  pct: '7%' },
        { lbl: '3★', w: '2%',  pct: '2%' },
        { lbl: '2★', w: '1%',  pct: '1%' },
        { lbl: '1★', w: '1%',  pct: '0%' }
      ],
      reviewPhotos: Array.from({ length: 22 }, function (_, i) { return ME + 'reviews/rc' + (i + 1) + '.webp'; }),

      reviews: [
        { nm: 'Verónica G.', stars: 5, thumb: ME + 'reviews/rc1.webp', date: '18 de julio de 2026', text: 'El set completo es una ganga. La mesa firme y los bancos aguantan bien el peso de los adultos. Lo usamos en el asado del domingo y entró toda la familia. Llegó rápido y bien empacado.' },
        { nm: 'Luis Ángel R.', stars: 5, thumb: ME + 'reviews/rc3.webp', date: '11 de julio de 2026', text: 'Lo compré para el patio y fue la mejor decisión. Todo se pliega como maletín y lo guardo detrás de la puerta. Mesa + bancos por este precio no se consigue, ya me preguntaron dónde lo compré.' },
        { nm: 'Mariana T.', stars: 5, thumb: ME + 'reviews/rc5.webp', date: '4 de julio de 2026', text: 'Perfecto para las fiestas en casa. Se sientan varios y después se guarda todo plegado. La calidad está increíble para lo que cuesta, súper recomendado.' },
        { nm: 'José Ramón', stars: 4, thumb: ME + 'reviews/rc2.webp', date: '27 de junio de 2026', text: 'Buen set, cumple muy bien. Le doy 4 porque uno de los seguros venía algo duro, con el uso se soltó. Por lo demás resistente y práctico para cargar.' },
        { nm: 'Gaby M.', stars: 5, thumb: ME + 'reviews/rc4.webp', date: '21 de junio de 2026', text: 'Vivo en un depto chico y este set me salvó. Mesa y bancos se doblan y casi no ocupan espacio. Los saco cuando tengo visitas y listo. Livianos pero firmes.' }
      ],

      reviewPool: [
        { nm: 'Alejandra V.', stars: 5, thumb: ME + 'reviews/rc6.webp', date: '15 de junio de 2026', text: 'Lo compré para el cumple de mi hija y quedó perfecto para el buffet. La mesa aguantó todo y los bancos comodísimos. Fácil de limpiar. Volvería a comprar.' },
        { nm: 'Carlos M.', stars: 5, thumb: ME + 'reviews/rc7.webp', date: '9 de junio de 2026', text: 'Lo uso para mi negocio de comida y funciona de maravilla. Resistente, estable y se transporta fácil. Ya llevo meses usándolo a diario y sigue como nuevo.' },
        { nm: 'Paty', stars: 5, date: '3 de junio de 2026', text: 'Me encantó, tal cual la descripción. Llegó en pocos días con envío gratis. Muy contenta con el set completo.' },
        { nm: 'Ricardo H.', stars: 5, thumb: ME + 'reviews/rc9.webp', date: '28 de mayo de 2026', text: 'Ideal para acampar. Mesa y bancos entraron en el baúl sin problema y se arman en segundos. Aguantó bien el terreno disparejo gracias a las gomitas de las patas.' },
        { nm: 'Fernanda L.', stars: 4, thumb: ME + 'reviews/rc10.webp', date: '22 de mayo de 2026', text: 'Llegó rápido y bien protegido. Le quito una estrella porque me gustaría una correa para el hombro, pero las asas son cómodas igual.' },
        { nm: 'Miguel Á.', stars: 5, thumb: ME + 'reviews/rc11.webp', date: '16 de mayo de 2026', text: 'Aguanta muchísimo peso, cargué la mesa con cajas pesadas y no se pandeó. Para lo que cuesta está increíble, muy resistente el material.' }
      ]
    },

    'mesa-plegable-fold': {
      slug: 'mesa-plegable-fold',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 19999, was: 89990, tag: '', hint: '', badge: '-78%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 19999, was: 52900, tag: '', hint: '', badge: '-62%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/mesa/plegable/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'FoldEase',
      shopInitials: 'FE',
      shopName: 'FoldEase',
      title: 'Mesa Plegable 180cm — COMPRA 1 LLEVA 2 · para Jardín y Fiestas, se Pliega por la Mitad como Maletín con Asa de Transporte (Soporta 120 kg)',
      shortName: 'Mesa Plegable — Compra 1 Lleva 2',
      variant: '2 Blancas',
      variantFull: '2 Blancas / 180 × 70 cm',
      price: 29900,
      was: 179900,
      discount: '-83%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '1,127',
      sold: '18,640 vendidos',
      stock: 12,
      giftBonus: '2 Sillas Plegables',
      metaTitle: 'Mesa Plegable FoldEase — Compra 1 Lleva 2 · 2 Mesas 180×70 cm, soporta 120 kg | Envío Gratis Argentina',
      metaDesc: 'Compra 1 Lleva 2: llevate 2 mesas plegables FoldEase por $29.900. Cubierta de HDPE, soporta 120 kg, se pliegan como maletín. Combos con sillas disponibles. Envío gratis a toda Argentina.',

      gallery: [
        { src: ME + 'hero.webp',  alt: 'Mesa plegable 180 cm Pre Black Friday — Compre 1, Lleve 2' },
        { src: ME + 'gal2-fit.jpg',  alt: 'Mesa plegable FoldEase abierta y plegada como maletín' },
        { src: ME + 'gal3.png',  alt: 'Mesa plegable multifuncional FoldEase 180×70 cm' },
        { src: ME + 'gal4.jpg',  alt: 'Se pliega como maletín y soporta hasta 120 kg' },
        { src: ME + 'gal5.webp', alt: 'Cubierta de HDPE resistente e impermeable' },
        { src: ME + 'gal6.png',  alt: 'Medidas: 180 × 74 × 70 cm abierta y 74 × 90 × 7 cm plegada' },
        { src: ME + 'gal7.webp', alt: 'Estructura de acero con patas antideslizantes' }
      ],

      colors: [
        { name: '2 Blancas',        img: ME + 'mesa-2blancas.jpg' },
        { name: '2 Negras',         img: ME + 'mesa-2negras.jpg' },
        { name: '1 de cada color',  img: ME + 'mesa-1cada.jpg' }
      ],

      offers: [
        { id: '1', name: '2 Mesas Plegables · Compra 1 Lleva 2', price: 29900, was: 179900, discount: '-83%', badge: 'COMPRA 1 LLEVA 2', badgeColor: 'green', imgs: { '2 Blancas': ME + 'mesa-2blancas.jpg', '2 Negras': ME + 'mesa-2negras.jpg', '1 de cada color': ME + 'mesa-1cada.jpg' } },
        { id: '2', name: '2 Mesas + 8 Sillas (4 c/u)', price: 49900, was: 299900, discount: '-83%', badge: 'MÁS POPULAR', imgs: { '2 Blancas': ME + 'kit1-blanco.jpg', '2 Negras': ME + 'kit1-negro.jpg', '1 de cada color': ME + 'kit1-blanco.jpg' } },
        { id: '3', name: '3 Mesas + 12 Sillas Plegables', price: 74900, was: 449900, discount: '-83%', badge: 'MEJOR VALOR', badgeColor: 'green', imgs: { '2 Blancas': ME + 'kit2-blanco.jpg', '2 Negras': ME + 'kit2-negro.jpg', '1 de cada color': ME + 'kit2-blanco.jpg' } },
      ],

      whyCheap: 'Cerramos temporada y liquidamos el stock restante con una promo <b>Compra 1 Lleva 2</b>: te llevás 2 mesas al precio de una. Cada mesa es 100% nueva, en su empaque y con garantía. Cuando repongamos inventario, la promo termina y el precio vuelve a subir.',

      description: '',

      specs: [
        ['Marca', 'FoldEase'],
        ['Promo', 'Compra 1 Lleva 2 (te llevás 2 mesas)'],
        ['Material', 'Cubierta de resina HDPE, estructura de acero pintado'],
        ['Tamaño (abierta)', '180 × 70 cm cada mesa'],
        ['Tamaño (plegada)', '90 × 70 × 8 cm'],
        ['Capacidad de carga', 'Hasta 120 kg por mesa'],
        ['Colores', '2 Blancas · 2 Negras · 1 de cada color'],
        ['Incluye', '2 × Mesa plegable con asa de transporte'],
        ['Garantía', '30 días de satisfacción']
      ],

      descExpanded: true, descImages: [
        { src: ME + 'desc1.webp', alt: 'Mesa Plegable FoldEase Black Friday 2×1 — 180 cm, acero pintado, cubierta de resina, hasta 120 kg, sin armado, uso versátil' },
        { src: ME + 'desc2.webp', alt: 'Mesa Plegable FoldEase — se pliega como maletín, asa de transporte, para jardín, fiestas y eventos, elegí tu combo de colores' }
      ],

      reviewsRecommend: '96%',
      ratingBars: [
        { lbl: '5★', w: '90%', pct: '90%' },
        { lbl: '4★', w: '7%',  pct: '7%' },
        { lbl: '3★', w: '2%',  pct: '2%' },
        { lbl: '2★', w: '1%',  pct: '1%' },
        { lbl: '1★', w: '1%',  pct: '0%' }
      ],
      reviewPhotos: Array.from({ length: 22 }, function (_, i) { return ME + 'reviews/rc' + (i + 1) + '.webp'; }),

      reviews: [
        { nm: 'Verónica G.', stars: 5, thumb: ME + 'reviews/rc1.webp', date: '18 de julio de 2026', text: 'La verdad no esperaba tanto por lo que cuesta, pero me sorprendió. Muy firme cuando está abierta y no se tambalea nada. La usamos en la carne asada del domingo y aguantó todo sin problema. Llegó bien empacada y rápido.' },
        { nm: 'Luis Ángel R.', stars: 5, thumb: ME + 'reviews/rc3.webp', date: '11 de julio de 2026', text: 'La ocupo para mi puesto en el tianguis y ha sido lo mejor. Se abre en segundos, aguanta bastante peso y me la llevo como maletín con una sola mano. Ya me preguntaron dónde la compré varias veces.' },
        { nm: 'Mariana T.', stars: 5, thumb: ME + 'reviews/rc5.webp', date: '4 de julio de 2026', text: 'Perfecta para las fiestas en casa. Cabe muchísima comida y después se guarda plegada detrás de la puerta. La calidad está increíble para el precio, muy recomendada.' },
        { nm: 'José Ramón', stars: 4, thumb: ME + 'reviews/rc2.webp', date: '27 de junio de 2026', text: 'Buena mesa, cumple bien. Le doy 4 estrellas porque uno de los seguros venía algo duro, pero con el uso se soltó. Por lo demás resistente y muy práctica para cargar.' },
        { nm: 'Gaby M.', stars: 5, thumb: ME + 'reviews/rc4.webp', date: '21 de junio de 2026', text: 'Vivo en un depa chico y esta mesa me salvó. Se dobla a la mitad y casi no ocupa espacio. La saco cuando tengo visitas y listo. Ligerita pero bien firme.' }
      ],

      reviewPool: [
        { nm: 'Alejandra V.', stars: 5, thumb: ME + 'reviews/rc6.webp', date: '15 de junio de 2026', text: 'La compré para la fiesta de mi hija y quedó perfecta para el buffet. Aguantó el pastel, las bebidas y todo. Fácil de limpiar con un trapo húmedo. Volvería a comprar.' },
        { nm: 'Carlos M.', stars: 5, thumb: ME + 'reviews/rc7.webp', date: '9 de junio de 2026', text: 'La uso para mi negocio de comida y me ha funcionado de maravilla. Resistente, estable y se transporta fácil. Ya llevo meses usándola diario y sigue como nueva.' },
        { nm: 'Paty', stars: 5, date: '3 de junio de 2026', text: 'Me encantó, tal cual la descripción. Llegó en tres días con envío gratis y sin costo extra al recibir. Muy contenta con la compra.' },
        { nm: 'Ricardo H.', stars: 5, thumb: ME + 'reviews/rc9.webp', date: '28 de mayo de 2026', text: 'Ideal para acampar. La metí en la cajuela sin batallar y se arma en lo que dices campamento. Aguantó bien el terreno disparejo gracias a las gomitas de las patas.' },
        { nm: 'Fernanda L.', stars: 4, thumb: ME + 'reviews/rc10.webp', date: '22 de mayo de 2026', text: 'Llegó rápido y bien protegida. Le quito una estrella porque me gustaría que trajera una correa para colgarla al hombro, pero el asa es cómoda igual.' },
        { nm: 'Miguel Á.', stars: 5, thumb: ME + 'reviews/rc11.webp', date: '16 de mayo de 2026', text: 'Aguanta muchísimo peso, la cargué con cajas pesadas y no se pandeó ni tantito. Para lo que cuesta está increíble, muy resistente el material.' },
        { nm: 'Diana G.', stars: 5, thumb: ME + 'reviews/rc8.webp', date: '10 de mayo de 2026', text: 'La ocupo para vender en bazares y es justo lo que necesitaba. Amplia para acomodar mi mercancía y cabe en mi coche chico. Se ve muy limpia con un mantel encima.' },
        { nm: 'Toño', stars: 5, date: '4 de mayo de 2026', text: 'Excelente para las parrilladas con la familia. Firme, práctica y se guarda en nada. Ya varios compadres me pidieron el link jaja.' },
        { nm: 'Rosa María', stars: 5, thumb: ME + 'reviews/rc14.webp', date: '28 de abril de 2026', text: 'Muy buena calidad, la superficie se limpia solita con un paño. La uso de mesa extra en la cocina y también para las reuniones. Cien por ciento recomendada.' },
        { nm: 'Emmanuel S.', stars: 5, thumb: ME + 'reviews/rc15.webp', date: '22 de abril de 2026', text: 'Para mi puesto está perfecta. Rápida de montar y desmontar, aguanta el trajín diario del tianguis. Buen producto y buen precio.' },
        { nm: 'Karla P.', stars: 5, thumb: ME + 'reviews/rc16.webp', date: '16 de abril de 2026', text: 'La compré para los cumpleaños de los niños y ha sido un exitazo. Se limpia rápido después del desastre de pastel y jugo, y se guarda para recuperar la sala.' },
        { nm: 'Jorge L.', stars: 4, date: '10 de abril de 2026', text: 'Está bien por el precio. Pensé que era un poco más grande, pero para uso normal cumple perfecto. Resistente y fácil de transportar.' },
        { nm: 'Adriana', stars: 5, thumb: ME + 'reviews/rc18.webp', date: '4 de abril de 2026', text: 'Súper práctica para departamento. Se pliega delgadita y la guardo en cualquier rincón. La saco para trabajar desde casa o cuando llegan visitas.' },
        { nm: 'Sergio N.', stars: 5, thumb: ME + 'reviews/rc19.webp', date: '29 de marzo de 2026', text: 'La dejo en el jardín y aguanta el sol y la lluvia sin echarse a perder. El material es muy noble, se limpia al instante. Muy satisfecho con la compra.' },
        { nm: 'Lupita', stars: 5, thumb: ME + 'reviews/rc20.webp', date: '23 de marzo de 2026', text: 'La usé de mesa de buffet en la cena navideña y quedó espectacular. Nos acomodamos todos y luego se guardó al instante como maletín. Vale cada peso.' },
        { nm: 'Beto', stars: 5, thumb: ME + 'reviews/rc21.webp', date: '17 de marzo de 2026', text: 'Se carga tal cual un maletín, con una mano y sin batallar. La llevo del coche a donde sea. Firme y ligera, justo lo que buscaba.' },
        { nm: 'Nallely', stars: 5, thumb: ME + 'reviews/rc22.webp', date: '11 de marzo de 2026', text: 'La ocupo para vender postres los fines de semana y se ve muy profesional con un mantel. Aguanta las charolas sin moverse. Encantada.' }
      ],

      faq: [
        { q: '¿Cómo funciona la promo "Compra 1 Lleva 2"?', a: 'Con esta promo te llevás 2 mesas plegables por un solo precio. Solo elegí el paquete y el combo de colores (2 blancas, 2 negras o 1 de cada) y recibís las 2 mesas.' },
        { q: '¿De qué material están hechas las mesas?', a: 'La cubierta es de HDPE de alta resistencia (el mismo plástico de las mesas profesionales) sobre una estructura de acero pintado. Es impermeable, no se astilla y se limpia con un solo paño.' },
        { q: '¿Cuánto peso soportan?', a: 'Cada mesa soporta hasta 120 kg distribuidos sobre la cubierta, más que suficiente para buffets, comida, bebidas y todo tipo de reuniones.' },
        { q: '¿Qué medidas tienen abiertas y plegadas?', a: 'Cada mesa abierta mide 180 × 74 × 70 cm. Plegada queda como un maletín de 74 × 90 × 7 cm, fácil de guardar en cualquier rincón o en el baúl del auto.' },
        { q: '¿Vienen armadas o hay que montarlas?', a: 'Vienen listas para usar. Solo las desplegás y trabás las patas: quedan firmes en segundos, sin herramientas ni instrucciones.' },
        { q: '¿En qué colores están disponibles?', a: 'Podés elegir el combo de colores de tus 2 mesas: 2 blancas, 2 negras o 1 de cada color.' },
        { q: '¿Puedo agregar sillas?', a: 'Sí. Al elegir tu paquete podés seleccionar el combo de 2 mesas + 8 sillas, o el de 3 mesas + 12 sillas plegables a juego.' },
        { q: '¿Hacen envíos a toda Argentina y cuánto tarda?', a: 'Sí, enviamos a todo el país con envío gratis. El tiempo estimado de entrega es de 3 a 7 días hábiles según tu ubicación.' }
      ]
    },

    'gazebo-shademax-3x3': {
      slug: 'gazebo-shademax-3x3',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/gazebo/shademax-3x3/',
      brand: 'ShadeMax',
      shopInitials: 'SM',
      shopName: 'ShadeMax Oficial',
      title: 'Gazebo Plegable Portátil 3×3 m — Estructura de Acero Reforzado, Lona Oxford Impermeable con Protección UV UPF 50+, Sistema Pop-Up sin Herramientas (con 3 Paredes y Bolso con Ruedas)',
      shortName: 'Gazebo Plegable Portátil 3×3 m',
      variant: 'Azul',
      variantFull: 'Azul / 3×3 m',
      price: 29900,
      was: 74900,
      discount: '-60%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '3,410',
      sold: '8,700 vendidos',
      stock: 9,
      giftBonus: '2 Sillas Plegables',
      metaTitle: 'Gazebo Plegable Portátil 3×3 m — Acero Reforzado, Impermeable UPF 50+ | Envío Gratis Argentina',
      metaDesc: 'Gazebo plegable pop-up 3×3 m: estructura de acero reforzado, lona Oxford 210D impermeable con protección UV UPF 50+, 3 alturas y bolso con ruedas. Se arma en minutos sin herramientas. 4.8★, 8,700 vendidos. Envío gratis a toda Argentina.',

      gallery: [
        { src: G + 'main.webp',        alt: 'Gazebo plegable portátil 3×3 m azul con bolso de transporte y sistema pop-up' },
        { src: G + 'hero.webp',        alt: 'Gazebo plegable portátil 3×3 m azul con estructura de acero' },
        { src: G + 'con-paredes.webp', alt: 'Gazebo 3×3 con 3 paredes laterales impermeables' },
        { src: G + 'folding.webp',     alt: 'Sistema pop-up del gazebo, se pliega y despliega en minutos' },
        { src: G + 'toldo.webp',       alt: 'Toldo plegable de acero inoxidable con lona impermeable' },
        { src: G + 'event.webp',       alt: 'Gazebo 3×3 en una fiesta en el jardín' },
        { src: G + 'resist.webp',      alt: 'Materiales resistentes: velcro, refuerzos y puntos de apoyo' },
        { src: G + 'multiuso.webp',    alt: 'Diseño multiusos: jardines, playas, terrazas y mercados' }
      ],

      colors: [
        { name: 'Azul',   sw: '#1f63d6' },
        { name: 'Verde',  sw: '#1b7a3d' },
        { name: 'Negro',  sw: '#1c1c1e' },
        { name: 'Blanco', sw: '#eef0f2' },
        { name: 'Rojo',   sw: '#cf2e2e' }
      ],
      offers: [
        { id: '1', name: 'Gazebo 3×3 m', price: 29900, was: 74900, discount: '-60%', badge: 'ENVÍO GRATIS', img: G + 'main.webp' },
        { id: '2', name: 'Gazebo 4×3 m + 3 Laterales', price: 39900, was: 99900, discount: '-60%', badge: 'MÁS ELEGIDO', img: G + 'con-paredes.webp' },
        { id: '3', name: 'Gazebo 6×3 m + Laterales', price: 49900, was: 124900, discount: '-60%', badge: 'MEJOR PRECIO', img: G + 'event.webp' }
      ],

      whyCheap: 'Cerramos la temporada de verano y liquidamos el stock restante en lugar de almacenarlo. Cada gazebo es 100% nuevo, en su empaque original y con la garantía completa del fabricante. Cuando repongamos inventario, el precio volverá a <b>$74.900 ARS</b>.',

      description: 'Gazebo plegable portátil de 3×3 m con sistema pop-up: se arma en minutos, sin herramientas y sin tornillos. La lona es de tela Oxford 210D con revestimiento plateado impermeable y protección solar UPF 50+, así que te cubre del sol y de la lluvia. La estructura es de acero reforzado con tubo cruzado y seguros de fijación en 3 alturas ajustables (hasta 2.63 m). Incluye 3 paredes laterales desmontables con ventanas (en la versión con paredes), estacas de anclaje, cuerdas de estabilización y un bolso 600D con ruedas para transportarlo y guardarlo fácil. Ideal para fiestas, ferias, camping, playa, jardín, food trucks o uso comercial. Disponible en varios colores.',

      specs: [
        ['Marca', 'ShadeMax'],
        ['Medidas', '3 × 3 m'],
        ['Altura', '3 alturas ajustables, hasta 2.63 m'],
        ['Techo', 'Tela Oxford 210D con revestimiento plateado impermeable'],
        ['Protección solar', 'UPF 50+'],
        ['Estructura', 'Acero reforzado con tubo cruzado'],
        ['Armado', 'Sistema pop-up, sin herramientas (2 personas)'],
        ['Paredes', '3 paredes desmontables con ventanas (versión con paredes)'],
        ['Anclaje', 'Estacas + cuerdas de estabilización incluidas'],
        ['Transporte', 'Bolso 600D con ruedas incluido'],
        ['Colores', 'Blanco, Negro, Azul, Rojo'],
        ['Incluye', '1 × Gazebo 3×3 + estacas + cuerdas + bolso con ruedas']
      ],

      descImages: [
        { src: G + 'anclaje.webp', alt: 'Sistema de anclaje, seguros de altura y acero inoxidable texturizado' },
        { src: G + 'facil.webp',   alt: 'Fácil de armar y desmontar, se adapta a cualquier espacio' }
      ],

      reviews: [
        { nm: 'Rodrigo_mx', stars: 5, thumb: G + 'rev1.jpg', date: '10 de julio de 2026', variant: 'Con 3 paredes / 3×3 m', text: 'Lo usé para la carne asada del domingo y quedó increíble. Entre dos lo armamos en menos de 5 minutos. Las paredes ayudan un montón cuando pega el aire. Muy resistente.' },
        { nm: 'Fernanda G.', stars: 5, thumb: G + 'rev2.jpg', date: '5 de julio de 2026', variant: 'Sin paredes / 3×3 m', text: 'Nos salvó en la playa, el sol estaba pesadísimo y abajo se sentía fresco. La lona no deja pasar nada de agua, nos agarró un aguacero y todo seco. Súper recomendado.' },
        { nm: 'Emilio_ferias', stars: 5, thumb: G + 'rev3.jpg', date: '30 de junio de 2026', variant: 'Con 3 paredes / 3×3 m', text: 'Lo uso para mi puesto en el tianguis cada fin. El acero se siente firme, no se tambalea. El bolso con ruedas es una maravilla para cargarlo yo solo.' },
        { nm: 'Carolina R.', stars: 4, thumb: G + 'rev4.jpg', date: '24 de junio de 2026', variant: 'Sin paredes / 3×3 m', text: 'Muy bueno y bonito el color azul. Le doy 4 estrellas solo porque de verdad se necesitan dos personas para armarlo bien, una sola batalla un poco. Calidad excelente.' },
        { nm: 'el_chef_toño', stars: 5, thumb: G + 'rev5.jpg', date: '19 de junio de 2026', variant: 'Con 3 paredes / 3×3 m', text: 'Lo tengo afuera de mi food truck. Aguantó lluvia y viento sin problema. Las alturas ajustables me sirven para nivelarlo en la banqueta despareja.' },
        { nm: 'Mariana V.', stars: 5, thumb: G + 'rev6.jpg', date: '14 de junio de 2026', variant: 'Sin paredes / 3×3 m', text: 'Llegó en 3 días con envío gratis. Se guarda en su bolso y no ocupa nada en la cajuela. Lo llevamos de camping y fue lo mejor del viaje.' }
      ],

      reviewPool: [
        { nm: 'Gustavo_gdl', stars: 5, date: '9 de junio de 2026', variant: 'Con 3 paredes / 3×3 m', text: 'Excelente para eventos. Ya lo armé como 6 veces y sigue como nuevo. Las paredes con ventana se ven muy pro y dan sombra completa.' },
        { nm: 'Adriana P.', stars: 5, date: '3 de junio de 2026', variant: 'Sin paredes / 3×3 m', text: 'Perfecto para el jardín. Los niños juegan abajo sin quemarse con el sol. Muy fácil de limpiar la lona.' },
        { nm: 'Beto_camping', stars: 4, date: '28 de mayo de 2026', variant: 'Sin paredes / 3×3 m', text: 'Buen gazebo por el precio. Tardó un día más de lo estimado pero llegó completo con estacas y cuerdas. Bien reforzado.' },
        { nm: 'Lucero M.', stars: 5, date: '22 de mayo de 2026', variant: 'Con 3 paredes / 3×3 m', text: 'Lo compré para la fiesta de mi hija y fue un éxito. Cupieron dos mesas largas abajo. Se ve carísimo y no lo fue.' },
        { nm: 'Ramiro_eventos', stars: 5, date: '16 de mayo de 2026', variant: 'Con 3 paredes / 3×3 m', text: 'Trabajo montando eventos y ya compré 3. Resisten el uso rudo y el armado pop-up ahorra muchísimo tiempo. Muy recomendables.' },
        { nm: 'Paty', stars: 5, date: '10 de mayo de 2026', variant: 'Sin paredes / 3×3 m', text: 'Lo uso en la terraza para el café de la mañana. Impermeable de verdad, resistió las lluvias de la temporada sin gotear. Encantada.' }
      ]
    },

    'bici-electrica-l20': {
      hidden: true,
      slug: 'bici-electrica-l20',
      url: '/bici-electrica/l20/',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      brand: 'Urban E-Bike',
      shopInitials: 'UE',
      shopName: 'Urban E-Bike',
      reviewSource: 'Comprado en Black Friday Arg',
      reviewPhotos: [ '/images/bici/reviews/r1.webp', '/images/bici/reviews/r2.webp', '/images/bici/reviews/r3.webp', '/images/bici/reviews/r4.webp', '/images/bici/reviews/r5.webp', '/images/bici/reviews/r6.webp', '/images/bici/reviews/r7.jpg' ],
      title: 'Bicicleta Eléctrica Urbana L20 Step-Through — Motor 250 W, Batería de Litio Extraíble 48V, Autonomía hasta 140 km, Llantas Fat Tire de 20 pulgadas, 7 Velocidades, Suspensión Delantera y Doble Freno de Disco',
      shortName: 'Bicicleta Eléctrica Urbana L20',
      variant: 'Verde militar',
      variantFull: 'Verde militar / Step-Through · Fat Tire 20 pulgadas',
      price: 38900,
      was: 149900,
      discount: '-74%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '1,873',
      sold: '1,873 vendidos',
      stock: 7,
      metaTitle: 'Bicicleta Eléctrica Urbana L20 Step-Through 250W — Autonomía 140 km, Batería Extraíble 48V, Fat Tire 20" | Envío Gratis Argentina',
      metaDesc: 'Bicicleta eléctrica urbana L20 de cuadro step-through (paso bajo): motor de 250 W, batería de litio extraíble 48V/13Ah con autonomía de hasta 140 km, 7 velocidades, llantas fat tire de 20 pulgadas, horquilla con suspensión, doble freno de disco, portaequipajes delantero y trasero y luz LED. Envío gratis a toda Argentina.',

      gallery: [
        { src: '/images/bici-electrica-l20/g-verde.jpg', alt: 'Bicicleta eléctrica urbana L20 step-through color verde militar' },
        { src: '/images/bici-electrica-l20/g-negro.jpg', alt: 'Bicicleta eléctrica urbana L20 en color negro con portaequipajes y llantas fat tire' },
        { src: '/images/bici-electrica-l20/g-coral.jpg', alt: 'Bicicleta eléctrica urbana L20 en color coral, cuadro de paso bajo step-through' },
        { src: '/images/bici-electrica-l20/g-blanco.jpg', alt: 'Bicicleta eléctrica urbana L20 en color blanco, cuadro step-through de paso bajo' }
      ],

      colors: [
        { name: 'Verde militar', img: '/images/bici-electrica-l20/g-verde.jpg' },
        { name: 'Negro', img: '/images/bici-electrica-l20/g-negro.jpg' },
        { name: 'Coral', img: '/images/bici-electrica-l20/g-coral.jpg' },
        { name: 'Blanco', img: '/images/bici-electrica-l20/g-blanco.jpg' }
      ],

      whyCheap: 'Estamos renovando la temporada y liquidando el stock restante de la bici eléctrica urbana L20 en lugar de almacenarlo. Cada unidad es 100% nueva, sellada y con garantía. Cuando repongamos inventario, el precio vuelve a <b>$149.900 ARS</b>.',

      description: 'Bicicleta eléctrica urbana L20 con cuadro step-through de paso bajo que hace muy fácil subir y bajar, ideal para la ciudad y para todo terreno. Su motor de 250 W de alto par junto con la batería de litio extraíble de 48V/13Ah te dan una autonomía de hasta 140 km con asistencia al pedaleo. Tenés cambios de 7 velocidades, horquilla delantera con suspensión y asiento acolchado para un andar suave, llantas fat tire de 20 × 4.0 pulgadas que ruedan firmes sobre asfalto, tierra, arena o pasto, y doble freno de disco para frenadas seguras. Incluye portaequipajes delantero y trasero para tus compras o mochila, luz LED delantera, guardabarros y pantalla LCD. La batería es extraíble, así que la cargás cómodamente dentro de casa. Disponible en verde militar, negro, coral y blanco.',

      specs: [
        ['Marca', 'Urban E-Bike'],
        ['Modelo', 'L20 Step-Through'],
        ['Motor', '250 W (buje trasero de alto par)'],
        ['Velocidad máxima', 'hasta 25 km/h'],
        ['Batería', 'Litio extraíble 48V / 13 Ah (624 Wh)'],
        ['Autonomía', 'hasta 140 km (con asistencia al pedaleo)'],
        ['Tiempo de carga', '6 - 8 horas'],
        ['Cambios', '7 velocidades'],
        ['Suspensión', 'Horquilla delantera + asiento acolchado'],
        ['Llantas', 'Fat tire 20 × 4.0 pulgadas, todo terreno'],
        ['Frenos', 'Doble freno de disco (delantero y trasero)'],
        ['Cuadro', 'Step-through de paso bajo, aluminio'],
        ['Carga máxima', '120 kg'],
        ['Extras', 'Portaequipajes delantero y trasero, luz LED, guardabarros, pantalla LCD'],
        ['Colores', 'Verde militar, Negro, Coral, Blanco'],
        ['Garantía', 'Devolución gratis en 30 días']
      ],

      descImages: [
        { src: '/images/bici-electrica-l20/d1.jpg', alt: 'Andá con estilo y comodidad en la bicicleta eléctrica L20 coral' },
        { src: '/images/bici-electrica-l20/d2.jpg', alt: 'Gran autonomía: la L20 está diseñada para viajes largos por la ciudad' },
        { src: '/images/bici-electrica-l20/d3.jpg', alt: 'Motor de cubo de 250 W de alto par que te lleva más lejos' },
        { src: '/images/bici-electrica-l20/d4.jpg', alt: 'Subite y deslizate sin esfuerzo en la L20 blanca' },
        { src: '/images/bici-electrica-l20/d5.jpg', alt: 'Neumáticos anchos: cualquier terreno, calle, sendero o montaña' }
      ],

      reviews: [
        { nm: 'Emiliano_caba', stars: 5, date: '9 de julio de 2026', variant: 'Verde militar / 20"', text: 'No esperaba tanto por el precio. Voy al laburo en la mitad del tiempo y la batería me aguanta la ida y la vuelta sin drama. El doble freno de disco responde bárbaro.' },
        { nm: 'Regina T.', stars: 5, date: '6 de julio de 2026', variant: 'Coral / 20"', text: 'Llegó en 4 días con envío gratis. Facilísima de usar, las llantas anchas se sienten suaves hasta en calles rotas. Mi novio ya quiere una.' },
        { nm: 'Diego_movilidad', stars: 5, date: '2 de julio de 2026', variant: 'Negro / 20"', text: 'Subo una loma en mi barrio y la agarra sin problema con la asistencia. La luz LED alumbra bien de noche. Calidad muy buena para lo que salió.' },
        { nm: 'Paola M.', stars: 5, date: '28 de junio de 2026', variant: 'Blanco / 20"', text: 'La compré para dejar el auto en casa y fue la mejor decisión. La batería se saca y la cargo adentro. Ahorro un montón de nafta.' },
        { nm: 'Santiago', stars: 4, date: '24 de junio de 2026', variant: 'Verde militar / 20"', text: 'Muy buena bici por el precio. Le saco una estrella solo porque tardó un día más de lo estimado, pero la calidad vale la pena.' },
        { nm: 'urbana_fer', stars: 5, date: '20 de junio de 2026', variant: 'Negro / 20"', text: 'El cuadro de paso bajo es comodísimo para subir y bajar. Firme cuando agarrás velocidad. Ya llevo 200 km y sigue como nueva.' }
      ],

      reviewPool: [
        { nm: 'Alejandro R.', stars: 5, date: '17 de junio de 2026', variant: 'Negro / 20"', text: 'Rendimiento sorprendente. La asistencia al pedaleo te lleva lejos y frena parejo. La uso todos los días para ir a la facu.' },
        { nm: 'Mariana', stars: 5, date: '13 de junio de 2026', variant: 'Coral / 20"', text: 'El color coral es divino. La batería dura muchísimo y se carga en una noche. Súper recomendada.' },
        { nm: 'jorge_bike', stars: 5, date: '9 de junio de 2026', variant: 'Verde militar / 20"', text: 'Vengo de los monopatines y esta bici me ganó por la autonomía. Las fat tire hacen toda la diferencia en la ciudad.' },
        { nm: 'Valeria C.', stars: 4, date: '5 de junio de 2026', variant: 'Blanco / 20"', text: 'Muy linda y cómoda. El manual venía en inglés pero es intuitivo. El portaequipajes me re sirve para las compras.' },
        { nm: 'Kevin_rosario', stars: 5, date: '1 de junio de 2026', variant: 'Negro / 20"', text: 'En Rosario la uso a diario. Aguanta mi peso (98 kg) sin perder fuerza. El doble freno de disco da mucha seguridad.' },
        { nm: 'Daniela', stars: 5, date: '28 de mayo de 2026', variant: 'Coral / 20"', text: 'Se la regalé a mi hermano y no la suelta. Llegó cargada al 80% y armarla fue cosa de minutos. Excelente compra.' },
        { nm: 'el_profe_luis', stars: 5, date: '24 de mayo de 2026', variant: 'Verde militar / 20"', text: 'La uso para ir a dar clases. Ahorro un montón en colectivo y nafta. La autonomía real me da como 120 km tranquilo.' },
        { nm: 'Renata', stars: 5, date: '20 de mayo de 2026', variant: 'Blanco / 20"', text: 'Diseño limpio y elegante. Las luces LED se ven geniales de noche. Muy fácil de manejar aunque nunca había usado una.' }
      ]
    },
    'patinete-cross-pro': {
      slug: 'patinete-cross-pro',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/patinete/cross-pro/',
      brand: 'CrossPro',
      shopInitials: 'CP',
      shopName: 'CrossPro',
      title: 'Monopatín Eléctrico Cross Pro 10" — Motor 350W, Freno de Disco, Llantas Inflables, Autonomía hasta 25 km, Velocidad 25 km/h (Soporta 120 kg)',
      shortName: 'Monopatín Eléctrico Cross Pro 10"',
      variant: 'Negro',
      variantFull: 'Negro / 10"',
      price: 27900,
      was: 74900,
      discount: '-63%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '2,884',
      sold: '11,300 vendidos',
      stock: 12,
      metaTitle: 'Monopatín Eléctrico Cross Pro 10" — Motor 350W, hasta 25 km/h | Envío Gratis Argentina',
      metaDesc: 'Patín eléctrico Cross Pro 10": motor 350W, hasta 25 km/h, autonomía de 25 km, freno de disco y llantas inflables. Soporta 120 kg. 4.8★, 11,300 vendidos. Envío gratis a toda Argentina.',

      gallery: [
        { src: IMG.negro,    alt: 'Patín eléctrico Cross Pro 10" color negro' },
        { src: IMG.g1,       alt: 'Patín eléctrico Cross Pro en uso urbano' },
        { src: IMG.g2,       alt: 'Detalle del manubrio y pantalla del Cross Pro' },
        { src: IMG.features, alt: 'Características: motor 350W, freno de disco, llantas de 10", faro LED' },
        { src: IMG.g3,       alt: 'Patín eléctrico Cross Pro plegado y portátil' },
        { src: IMG.azul,     alt: 'Patín eléctrico Cross Pro color azul' }
      ],

      colors: [
        { name: 'Negro',   img: IMG.negro },
        { name: 'Azul',    img: IMG.azul },
        { name: 'Rosa',    img: IMG.rosa },
        { name: 'Blanco',  img: IMG.blanco },
        { name: 'Naranja', img: IMG.naranja }
      ],

      whyCheap: 'Estamos renovando el modelo de temporada y liquidando el stock restante en lugar de almacenarlo. Cada unidad es 100% nueva, en su empaque original y con la garantía completa del fabricante. Cuando repongamos inventario, el precio volverá a <b>$74.900 ARS</b>.',

      description: 'Patín eléctrico diseñado para la movilidad urbana: motor de 350W, batería de larga duración y freno de disco para un transporte práctico y seguro. Alcanza hasta 25 km/h y una autonomía de hasta 25 km con una sola carga. Llantas inflables de 10" que absorben los baches, faro LED y luz trasera para rodar de noche, y estructura plegable para guardarlo o llevarlo en el transporte. Ideal para ir al trabajo, la escuela o pasear por la ciudad.',

      specs: [
        ['Marca', 'CrossPro'],
        ['Motor', '350W'],
        ['Velocidad máxima', '25 km/h en terreno plano'],
        ['Autonomía', 'Hasta 25 km'],
        ['Batería', '36V 7.8Ah Li-ion'],
        ['Llantas', '10" inflables'],
        ['Frenos', 'Disco + electrónico'],
        ['Carga máxima', 'Hasta 120 kg'],
        ['Pendiente', 'Hasta 15°'],
        ['Iluminación', 'Faro LED + luz trasera'],
        ['Tiempo de carga', '4 - 6 horas'],
        ['Resistencia al agua', 'IPX4 (salpicaduras)'],
        ['Edad recomendada', '14 años en adelante'],
        ['Incluye', '1 × Patín eléctrico + cargador']
      ],

      descImages: [
        { src: IMG.features, alt: 'Motor 350W, freno de disco, llantas de 10" y faro LED' },
        { src: IMG.g2,       alt: 'Pantalla con velocidad y nivel de batería' }
      ],

      reviews: [
        { nm: 'Emiliano_cdmx', stars: 5, thumb: IMG.rev1, date: '9 de julio de 2026', variant: 'Negro / 10"', text: 'No esperaba tanto por el precio y me sorprendió. Llego al trabajo en la mitad del tiempo y la batería aguanta toda mi ida y vuelta. El freno de disco responde muy bien.' },
        { nm: 'Regina T.', stars: 5, thumb: IMG.rev2, date: '6 de julio de 2026', variant: 'Rosa / 10"', text: 'Llegó en 3 días con envío gratis. Muy fácil de usar, las llantas inflables se sienten suaves hasta en calles con baches. Mi novio ya quiere uno.' },
        { nm: 'Diego_movilidad', stars: 5, thumb: IMG.rev3, date: '2 de julio de 2026', variant: 'Negro / 10"', text: 'Subo una loma en mi colonia y la agarra sin problema. El faro LED alumbra bien de noche. Calidad muy buena para lo que costó.' },
        { nm: 'Paola M.', stars: 5, thumb: IMG.rev4, date: '28 de junio de 2026', variant: 'Azul / 10"', text: 'Lo compré para dejar el coche en casa y fue la mejor decisión. Se pliega y lo subo al metro sin problema. Anda rapidísimo.' },
        { nm: 'Santiago', stars: 4, date: '24 de junio de 2026', variant: 'Negro / 10"', text: 'Muy buen patín por el precio. Le quito una estrella solo porque tardó un día más de lo estimado, pero la calidad vale la pena.' },
        { nm: 'urbana_fer', stars: 5, date: '20 de junio de 2026', variant: 'Blanco / 10"', text: 'Ligero para cargarlo y firme cuando vas arriba. La app de velocidad es un plus. Ya llevo 200 km y sigue como nuevo.' }
      ],

      reviewPool: [
        { nm: 'Alejandro R.', stars: 5, date: '17 de junio de 2026', variant: 'Negro / 10"', text: 'Rendimiento sorprendente. Alcanza los 25 km/h sin batallar y frena parejo. Lo uso todos los días para ir a la uni.' },
        { nm: 'Mariana', stars: 5, date: '13 de junio de 2026', variant: 'Naranja / 10"', text: 'El color naranja se ve increíble. Batería dura mucho y se carga en una noche. Súper recomendado.' },
        { nm: 'jorge_bike', stars: 5, date: '9 de junio de 2026', variant: 'Negro / 10"', text: 'Vengo de las bicis eléctricas y este patín me ganó por lo práctico. Se pliega y cabe en la cajuela. Muy estable a alta velocidad.' },
        { nm: 'Valeria C.', stars: 4, date: '5 de junio de 2026', variant: 'Rosa / 10"', text: 'Muy bonito y rápido. El manual venía en inglés pero es intuitivo. Las llantas inflables hacen toda la diferencia.' },
        { nm: 'Kevin_gdl', stars: 5, date: '1 de junio de 2026', variant: 'Negro / 10"', text: 'En Guadalajara lo uso a diario. Aguanta mi peso (98 kg) sin perder velocidad. El freno de disco da mucha seguridad.' },
        { nm: 'Daniela', stars: 5, date: '28 de mayo de 2026', variant: 'Azul / 10"', text: 'Se lo regalé a mi hermano y no lo suelta. Llega cargado al 80% y armarlo fue cosa de minutos. Excelente compra.' },
        { nm: 'el_profe_luis', stars: 5, date: '24 de mayo de 2026', variant: 'Negro / 10"', text: 'Llevo un mes usándolo para ir a dar clases. Ahorro muchísimo en gasolina y transporte. La autonomía real me da como 22 km.' },
        { nm: 'Renata', stars: 5, date: '20 de mayo de 2026', variant: 'Blanco / 10"', text: 'Diseño limpio y elegante. Las luces LED se ven geniales de noche. Muy fácil de manejar aunque nunca había usado uno.' }
      ]
    },

    'armario-flexhome': {
      slug: 'armario-flexhome',
      url: '/armario/flexhome/',
      brand: 'FlexHome',
      shopInitials: 'FH',
      shopName: 'FlexHome',
      reviewSource: 'Comprado en Black Friday Arg',
      title: 'Armario FlexHome de Acero Multifuncional — Aparador de Cocina de 4 Niveles, Puertas Abatibles de Vidrio, Acero Reforzado (Soporta 200 kg por estante)',
      shortName: 'Armario FlexHome de Acero',
      variant: 'Negro grafito',
      variantFull: 'Negro grafito / 145×80 cm',
      price: 27900,
      was: 116900,
      discount: '-76%',
      currency: 'ARS',
      rating: '4.9',
      reviewsCount: '1,502',
      sold: '9,229 vendidos',
      stock: 14,
      metaTitle: 'Armario FlexHome de Acero Multifuncional — 4 niveles, puertas de vidrio | Envío Gratis Argentina',
      metaDesc: 'Armario FlexHome de acero al carbono reforzado con recubrimiento antióxido: 4 niveles, puertas abatibles de vidrio, soporta 200 kg por estante. 145×80×32 cm. 4.9★, 9,229 vendidos. Envío gratis a toda Argentina.',

      gallery: [
        { src: A + 'hero.webp', alt: 'Armario FlexHome Pre Black Friday 2x1 — Comprá 1, Llevá 2' },
        { src: A + 'arm-1.png', alt: 'Armario FlexHome disponible en negro grafito y blanco' },
        { src: A + 'arm-2.png', alt: 'Armario FlexHome de acero negro grafito con puertas de vidrio' },
        { src: A + 'arm-3.png', alt: 'Armario FlexHome de acero blanco con puertas de vidrio' },
        { src: A + 'arm-4.png', alt: 'Armario FlexHome en la cocina con patas niveladoras ajustables' }
      ],

      colors: [
        { name: 'Negro grafito', img: A + 'arm-2.png' },
        { name: 'Blanco',        img: A + 'arm-3.png' }
      ],


      bogo: {
        title: 'Compre 1 y Lleve 2',
        sub: 'Te llevas 2 armarios por el precio de 1 — elige tu combinación.',
        cta: '¡Lo quiero!'
      },
      giftBonus: 'Set de 12 Contenedores Herméticos de Vidrio',
      giftBonusImg: A + 'bonus-contenedores.webp',

      whyCheap: 'Estamos renovando el catálogo de temporada y liquidando el stock restante en lugar de almacenarlo. Cada unidad es 100% nueva, en su empaque original y con la garantía completa del fabricante. Cuando repongamos inventario, el precio volverá a <b>$116.900 ARS</b>.',

      description: '',

      specs: [
        ['Marca', 'FlexHome'],
        ['Material', 'Acero al carbono reforzado, recubrimiento antióxido'],
        ['Dimensiones', '145 × 80 × 32 cm (alto × ancho × fondo)'],
        ['Niveles', '4 compartimentos'],
        ['Puertas', 'Vidrio templado esmerilado, abatibles'],
        ['Capacidad', 'Hasta 200 kg por estante'],
        ['Color', 'Negro grafito / Blanco'],
        ['Patas', 'Niveladoras de acero inoxidable'],
        ['Incluye', '1 × Armario + kit organizador de regalo + manual']
      ],

      descExpanded: true, descImages: [
        { src: A + 'desc1.webp', alt: 'Armario FlexHome Black Friday 2×1 — medidas, acero al carbono, puertas con estilo, montaje sencillo, uso multifuncional' },
        { src: A + 'desc2.webp', alt: 'Armario FlexHome — puertas rebatibles, estantes ajustables, espacio para electrodomésticos, patas regulables' }
      ],

      reviews: [
        { nm: 'Juliana F.', stars: 5, thumb: A + 'rev1.webp', av: A + 'av-juliana.webp', date: '1 de julio de 2026', variant: 'Negro grafito / 145×80 cm', text: '¡El armario es simplemente perfecto! Cabe todo: ollas, sartenes, hasta la freidora de aire. Las puertas de vidrio se ven carísimas y no entra nada de polvo.' },
        { nm: 'Rafael O.', stars: 5, thumb: A + 'rev2.webp', av: A + 'av-rafael.webp', date: '3 de junio de 2026', variant: 'Negro grafito / 145×80 cm', text: 'Excelente material, bien resistente. El armado me tomó menos de una hora con el manual y el video. Quedó firme y perfectamente nivelado.' },
        { nm: 'Amanda C.', stars: 5, thumb: A + 'rev3.webp', av: A + 'av-amanda.webp', date: '6 de mayo de 2026', variant: 'Blanco / 145×80 cm', text: 'Llegó súper rápido y es exactamente como en la descripción. Lo uso como rincón de café en la cocina y se ve precioso.' },
        { nm: 'Patricia A.', stars: 5, thumb: A + 'rev4.webp', av: A + 'av-patricia.webp', date: '23 de mayo de 2026', variant: 'Negro grafito / 145×80 cm', text: 'Calidad excepcional y muy versátil. Lo puse en el comedor como aparador y todos me preguntan dónde lo compré.' },
        { nm: 'Carla M.', stars: 5, date: '9 de mayo de 2026', variant: 'Blanco / 145×80 cm', text: 'Las puertas de vidrio se ven de lujo y mantienen todo libre de polvo. El acero es muy resistente, aguanta muchísimo peso.' },
        { nm: 'Fernanda L.', stars: 5, date: '21 de marzo de 2026', variant: 'Negro grafito / 145×80 cm', text: 'La mejor relación calidad-precio. Aguanta muchísimo peso por estante y el recubrimiento antióxido es un gran plus.' }
      ],

      reviewPool: [
        { nm: 'Gabriela_cocina', stars: 5, date: '17 de marzo de 2026', variant: 'Negro grafito / 145×80 cm', text: 'Organicé toda mi cocina con este armario. Las puertas de vidrio dejan ver todo y se limpia en segundos. Me encantó.' },
        { nm: 'Héctor R.', stars: 5, date: '13 de marzo de 2026', variant: 'Negro grafito / 145×80 cm', text: 'Muy sólido y elegante. Lo armé solo en 40 minutos. Los estantes aguantan un montón de peso sin doblarse.' },
        { nm: 'Mónica', stars: 4, date: '8 de marzo de 2026', variant: 'Blanco / 145×80 cm', text: 'Precioso y muy funcional. Le quito una estrella porque tardó un día extra, pero la calidad lo vale totalmente.' },
        { nm: 'depto_valeria', stars: 5, date: '2 de marzo de 2026', variant: 'Blanco / 145×80 cm', text: 'Perfecto para mi departamento chico. Guarda muchísimo y ocupa poco espacio. El vidrio esmerilado se ve carísimo.' },
        { nm: 'Ricardo M.', stars: 5, date: '26 de febrero de 2026', variant: 'Negro grafito / 145×80 cm', text: 'Lo uso como mueble de despensa. Las patas niveladoras salvaron mi piso disparejo. Excelente compra.' },
        { nm: 'Sofía', stars: 5, date: '20 de febrero de 2026', variant: 'Negro grafito / 145×80 cm', text: 'Se ve mucho más caro de lo que costó. Firme, bonito y con mucho espacio. Ya quiero comprar otro para la recámara.' }
      ],

      cartBumps: [
        {
          slug: 'bateria-cocina-ceramica', offer: '1', color: 'Crema',
          name: 'Set de 10 Ollas de Cerámica',
          variant: 'Antiadherente · 10 piezas',
          img: '/images/panelas/hero.webp', price: 19900, was: 59900,
          tag: '🎁 Completa tu cocina', hint: '', badge: '-67%',
          ttl: 'Set de 10 Ollas de Cerámica',
          benef: 'Antiadherente · Apta para toda estufa · 10 piezas incluidas'
        },
        {
          slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco',
          name: 'Mesa Plegable FoldEase 180 cm',
          variant: 'Blanco · 180 cm',
          img: '/images/mesa/gal2.jpg', price: 17900, was: 79900,
          tag: '🎁 Añade a tu pedido', hint: '', badge: '-78%',
          ttl: 'Mesa Plegable FoldEase 180 cm',
          benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín'
        }
      ]
    },

    'bateria-cocina-ceramica': {
      slug: 'bateria-cocina-ceramica',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/cocina/bateria-ceramica/',
      brand: "D'Italia",
      shopInitials: 'DI',
      shopName: "D'Italia Oficial",
      title: 'Batería de Cocina Antiadherente de Cerámica — 10 Piezas, Apta para Gas, Eléctrica e Inducción, Tapas de Vidrio Templado y Mangos que No Calientan',
      shortName: 'Batería de Cocina Cerámica 10 Piezas',
      variant: 'Crema',
      variantFull: 'Crema / 10 piezas',
      price: 19900,
      was: 59900,
      discount: '-67%',
      currency: 'ARS',
      rating: '4.9',
      reviewsCount: '14,900',
      sold: '12,400 vendidos',
      stock: 11,
      metaTitle: 'Batería de Cocina Antiadherente de Cerámica 10 Piezas — Apta para Inducción | Envío Gratis Argentina',
      metaDesc: 'Batería de cocina antiadherente de cerámica de 10 piezas: apta para gas, eléctrica e inducción, tapas de vidrio templado, mangos soft-touch y 3 mm de grosor. 4.9★, 12,400 vendidas. Envío gratis a toda Argentina.',

      gallery: [
        { src: C + 'hero.webp', alt: 'Batería de cocina antiadherente de cerámica de 10 piezas color crema' },
        { src: C + 'g1.webp',   alt: 'Batería de cocina de cerámica en color gris con mangos efecto madera' },
        { src: C + 'rev1.webp', alt: 'Batería de cocina en uso sobre estufa de gas' },
        { src: C + 'rev3.webp', alt: 'Set completo recién desempacado con sus tapas de vidrio' }
      ],

      colors: [
        { name: 'Crema', img: C + 'hero.webp' },
        { name: 'Gris',  img: C + 'g1.webp' }
      ],

      whyCheap: 'Estamos renovando el catálogo de temporada y liquidando el stock restante en lugar de almacenarlo. Cada set es 100% nuevo, en su empaque original y con la garantía completa del fabricante. Cuando repongamos inventario, el precio volverá a <b>$59.900 ARS</b>.',

      description: 'Batería de cocina de 10 piezas con triple capa antiadherente de cerámica: la comida no se pega, cocinas con mucho menos aceite y se limpia pasando la esponja. El fondo triple de 4 mm con placa de inducción reparte el calor parejo, así que no se te quema el guisado de un lado mientras el otro sigue crudo, y calienta rápido en fuego bajo o medio. Los mangos de baquelita efecto madera son soft-touch, llevan protector de flama y no transmiten calor. Las tapas de vidrio templado tienen salida de vapor para vigilar la cocción sin destapar. Libre de PFOA y no tóxica. Sirve en estufa de gas, eléctrica y de inducción, y es apta para lavavajillas. Incluye 2 cacerolas con tapa, 2 ollas con tapa, 2 sartenes, 1 olla lechera y 3 utensilios de bambú de regalo.',

      specs: [
        ['Marca', "D'Italia"],
        ['Material', 'Aluminio con triple capa antiadherente de cerámica'],
        ['Piezas', '10 piezas'],
        ['Fondo', 'Triple, 4 mm, con placa para inducción'],
        ['Mangos', 'Baquelita efecto madera soft-touch, con protector de flama'],
        ['Tapas', 'Vidrio templado con salida de vapor'],
        ['Compatibilidad', 'Gas, eléctrica e inducción'],
        ['Libre de PFOA', 'Sí, no tóxica'],
        ['Horno', 'No apta para horno'],
        ['Lavavajillas', 'Apta'],
        ['Medidas', 'Sartén 22×4.5 cm · Cacerolas 20×8.5 cm y 22×10 cm · Olla 18×8 cm · Lechera 14×10 cm'],
        ['Capacidades', '1.4 L · 2.4 L · 3.5 L · 1.7 L · 1.3 L'],
        ['Color', 'Crema / Gris'],
        ['Garantía', '2 años'],
        ['Incluye', '2 cacerolas con tapa, 2 ollas con tapa, 2 sartenes, 1 olla lechera + 3 utensilios']
      ],

      reviews: [
        { nm: 'Mariana G.', stars: 5, thumb: C + 'rev2.webp', av: C + 'av-mariana.jpg', date: '11 de julio de 2026', variant: 'Gris / 10 piezas', text: 'Se ven preciosas en la cocina y son facilísimas de lavar. El huevo se desliza solo, sin nada de aceite. El grosor se siente de calidad, no son de esas hojalatas que se doblan.' },
        { nm: 'Rocío A.', stars: 5, av: C + 'av-rocio.jpg', date: '5 de julio de 2026', variant: 'Crema / 10 piezas', text: 'Las compré para mi parrilla de inducción y calientan parejo y rápido. Los mangos no se calientan ni tantito. Por el precio no encuentras nada igual.' },
        { nm: 'Lucía M.', stars: 5, thumb: C + 'rev4.webp', av: C + 'av-lucia.jpg', date: '28 de junio de 2026', variant: 'Crema / 10 piezas', text: 'Llegaron en 4 días, todas bien protegidas con plástico de burbuja. Las tapas de vidrio son muy prácticas para no destapar a cada rato. Ya regalé otro set a mi mamá.' },
        { nm: 'Ana Sofía', stars: 4, av: C + 'av-anasofia.jpg', date: '22 de junio de 2026', variant: 'Gris / 10 piezas', text: 'Cocinan increíble y no se pega nada. Le quito una estrella porque en estufa de gas la parte de afuera se me manchó un poco con el uso, pero por dentro siguen impecables.' },
        { nm: 'Gerardo_cocina', stars: 5, date: '16 de junio de 2026', variant: 'Crema / 10 piezas', text: 'Cambié toda mi batería vieja por esta. Uso mucho menos aceite y se lava con solo pasarle la esponja. Los utensilios de bambú salieron buenos también.' },
        { nm: 'Paulina R.', stars: 5, date: '9 de junio de 2026', variant: 'Gris / 10 piezas', text: 'El set completo por lo que cuesta una sola olla en la tienda. Pesan lo justo, ni muy pesadas ni corrientes. Muy contenta con la compra.' }
      ],

      reviewPool: [
        { nm: 'Verónica L.', stars: 5, date: '3 de junio de 2026', variant: 'Crema / 10 piezas', text: 'Llevo dos meses usándolas a diario y siguen como nuevas. Nada se pega, ni el arroz ni la carne. Se limpian en segundos.' },
        { nm: 'Emilio T.', stars: 5, date: '27 de mayo de 2026', variant: 'Gris / 10 piezas', text: 'Buenísimas. El fondo grueso reparte el calor parejo y no se queman los guisados por un lado como me pasaba antes. Recomendadísimas.' },
        { nm: 'la_cocina_de_rosy', stars: 5, date: '20 de mayo de 2026', variant: 'Crema / 10 piezas', text: 'Cocino para 6 personas todos los días y me rinden perfecto. La cacerola de 3.5 litros tiene muy buena capacidad.' },
        { nm: 'Néstor V.', stars: 4, date: '14 de mayo de 2026', variant: 'Gris / 10 piezas', text: 'Muy buena relación calidad-precio. Tardaron un día más de lo estimado pero llegaron completas y bien empacadas.' },
        { nm: 'Adriana', stars: 5, date: '7 de mayo de 2026', variant: 'Crema / 10 piezas', text: 'Las tapas de vidrio son mi parte favorita, veo la comida sin perder el vapor. Y van al lavavajillas sin problema.' },
        { nm: 'Ismael G.', stars: 5, date: '1 de mayo de 2026', variant: 'Gris / 10 piezas', text: 'Se las regalé a mi esposa y quedó feliz. Se ven mucho más caras de lo que costaron. Excelente compra.' }
      ]
    },

    'bateria-ceramica-10': {
      slug: 'bateria-ceramica-10', hidden: true,
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS · Bluetooth · Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 — Parlante Bluetooth', benef: '160W RMS · Batería 12h · Luces LED · IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco · 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y portátil · 180 cm · Ideal para camping, fiestas y jardín' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Batería de Cocina Hudson 9 Piezas', variant: 'Gris Granito · 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Batería de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra · Mangos madera · 9 piezas' }
      ],
      url: '/cocina/bateria-ceramica-10/',
      brand: "D'Italia",
      shopInitials: 'DI',
      shopName: "D'Italia Oficial",
      title: 'Batería de Cocina Antiadherente de Cerámica — 10 Piezas, Apta para Gas, Eléctrica e Inducción, Tapas de Vidrio Templado y Mangos que No Calientan',
      shortName: 'Batería de Cocina Cerámica 10 Piezas',
      variant: 'Crema',
      variantFull: 'Crema / 10 piezas',
      price: 28900,
      was: 59900,
      discount: '-52%',
      currency: 'ARS',
      rating: '4.9',
      reviewsCount: '14,900',
      sold: '12,400 vendidos',
      stock: 11,
      metaTitle: 'Batería de Cocina Antiadherente de Cerámica 10 Piezas — Apta para Inducción | Envío Gratis Argentina',
      metaDesc: 'Batería de cocina antiadherente de cerámica de 10 piezas: apta para gas, eléctrica e inducción, tapas de vidrio templado, mangos soft-touch y 3 mm de grosor. 4.9★, 12,400 vendidas. Envío gratis a toda Argentina.',

      gallery: [
        { src: C + 'hero.webp', alt: 'Batería de cocina antiadherente de cerámica de 10 piezas color crema' },
        { src: C + 'g1.webp',   alt: 'Batería de cocina de cerámica en color gris con mangos efecto madera' },
        { src: C + 'rev1.webp', alt: 'Batería de cocina en uso sobre estufa de gas' },
        { src: C + 'rev3.webp', alt: 'Set completo recién desempacado con sus tapas de vidrio' }
      ],

      colors: [
        { name: 'Crema', img: C + 'hero.webp' },
        { name: 'Gris',  img: C + 'g1.webp' }
      ],

      whyCheap: 'Estamos renovando el catálogo de temporada y liquidando el stock restante en lugar de almacenarlo. Cada set es 100% nuevo, en su empaque original y con la garantía completa del fabricante. Cuando repongamos inventario, el precio volverá a <b>$59.900 ARS</b>.',

      description: 'Batería de cocina de 10 piezas con triple capa antiadherente de cerámica: la comida no se pega, cocinas con mucho menos aceite y se limpia pasando la esponja. El fondo triple de 4 mm con placa de inducción reparte el calor parejo, así que no se te quema el guisado de un lado mientras el otro sigue crudo, y calienta rápido en fuego bajo o medio. Los mangos de baquelita efecto madera son soft-touch, llevan protector de flama y no transmiten calor. Las tapas de vidrio templado tienen salida de vapor para vigilar la cocción sin destapar. Libre de PFOA y no tóxica. Sirve en estufa de gas, eléctrica y de inducción, y es apta para lavavajillas. Incluye 2 cacerolas con tapa, 2 ollas con tapa, 2 sartenes, 1 olla lechera y 3 utensilios de bambú de regalo.',

      specs: [
        ['Marca', "D'Italia"],
        ['Material', 'Aluminio con triple capa antiadherente de cerámica'],
        ['Piezas', '10 piezas'],
        ['Fondo', 'Triple, 4 mm, con placa para inducción'],
        ['Mangos', 'Baquelita efecto madera soft-touch, con protector de flama'],
        ['Tapas', 'Vidrio templado con salida de vapor'],
        ['Compatibilidad', 'Gas, eléctrica e inducción'],
        ['Libre de PFOA', 'Sí, no tóxica'],
        ['Horno', 'No apta para horno'],
        ['Lavavajillas', 'Apta'],
        ['Medidas', 'Sartén 22×4.5 cm · Cacerolas 20×8.5 cm y 22×10 cm · Olla 18×8 cm · Lechera 14×10 cm'],
        ['Capacidades', '1.4 L · 2.4 L · 3.5 L · 1.7 L · 1.3 L'],
        ['Color', 'Crema / Gris'],
        ['Garantía', '2 años'],
        ['Incluye', '2 cacerolas con tapa, 2 ollas con tapa, 2 sartenes, 1 olla lechera + 3 utensilios']
      ],

      reviews: [
        { nm: 'Mariana G.', stars: 5, thumb: C + 'rev2.webp', av: C + 'av-mariana.jpg', date: '11 de julio de 2026', variant: 'Gris / 10 piezas', text: 'Se ven preciosas en la cocina y son facilísimas de lavar. El huevo se desliza solo, sin nada de aceite. El grosor se siente de calidad, no son de esas hojalatas que se doblan.' },
        { nm: 'Rocío A.', stars: 5, av: C + 'av-rocio.jpg', date: '5 de julio de 2026', variant: 'Crema / 10 piezas', text: 'Las compré para mi parrilla de inducción y calientan parejo y rápido. Los mangos no se calientan ni tantito. Por el precio no encuentras nada igual.' },
        { nm: 'Lucía M.', stars: 5, thumb: C + 'rev4.webp', av: C + 'av-lucia.jpg', date: '28 de junio de 2026', variant: 'Crema / 10 piezas', text: 'Llegaron en 4 días, todas bien protegidas con plástico de burbuja. Las tapas de vidrio son muy prácticas para no destapar a cada rato. Ya regalé otro set a mi mamá.' },
        { nm: 'Ana Sofía', stars: 4, av: C + 'av-anasofia.jpg', date: '22 de junio de 2026', variant: 'Gris / 10 piezas', text: 'Cocinan increíble y no se pega nada. Le quito una estrella porque en estufa de gas la parte de afuera se me manchó un poco con el uso, pero por dentro siguen impecables.' },
        { nm: 'Gerardo_cocina', stars: 5, date: '16 de junio de 2026', variant: 'Crema / 10 piezas', text: 'Cambié toda mi batería vieja por esta. Uso mucho menos aceite y se lava con solo pasarle la esponja. Los utensilios de bambú salieron buenos también.' },
        { nm: 'Paulina R.', stars: 5, date: '9 de junio de 2026', variant: 'Gris / 10 piezas', text: 'El set completo por lo que cuesta una sola olla en la tienda. Pesan lo justo, ni muy pesadas ni corrientes. Muy contenta con la compra.' }
      ],

      reviewPool: [
        { nm: 'Verónica L.', stars: 5, date: '3 de junio de 2026', variant: 'Crema / 10 piezas', text: 'Llevo dos meses usándolas a diario y siguen como nuevas. Nada se pega, ni el arroz ni la carne. Se limpian en segundos.' },
        { nm: 'Emilio T.', stars: 5, date: '27 de mayo de 2026', variant: 'Gris / 10 piezas', text: 'Buenísimas. El fondo grueso reparte el calor parejo y no se queman los guisados por un lado como me pasaba antes. Recomendadísimas.' },
        { nm: 'la_cocina_de_rosy', stars: 5, date: '20 de mayo de 2026', variant: 'Crema / 10 piezas', text: 'Cocino para 6 personas todos los días y me rinden perfecto. La cacerola de 3.5 litros tiene muy buena capacidad.' },
        { nm: 'Néstor V.', stars: 4, date: '14 de mayo de 2026', variant: 'Gris / 10 piezas', text: 'Muy buena relación calidad-precio. Tardaron un día más de lo estimado pero llegaron completas y bien empacadas.' },
        { nm: 'Adriana', stars: 5, date: '7 de mayo de 2026', variant: 'Crema / 10 piezas', text: 'Las tapas de vidrio son mi parte favorita, veo la comida sin perder el vapor. Y van al lavavajillas sin problema.' },
        { nm: 'Ismael G.', stars: 5, date: '1 de mayo de 2026', variant: 'Gris / 10 piezas', text: 'Se las regalé a mi esposa y quedó feliz. Se ven mucho más caras de lo que costaron. Excelente compra.' }
      ]
    },

    /* ===== JBL PartyBox 110 ===== */
    'jbl-partybox-110': {
      slug: 'jbl-partybox-110',
      cartBumps: [
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/audio/jbl-partybox-110/',
      brand: 'JBL',
      shopInitials: 'JBL',
      shopName: 'JBL Oficial',
      title: 'JBL PartyBox 110 — Parlante Bluetooth con Luces LED, 160 W RMS, hasta 12 h de Reproducción',
      shortName: 'JBL PartyBox 110',
      price: 27990,
      was: 89990,
      discount: '-69%',
      currency: 'ARS',
      rating: '4.8',
      reviewsCount: '8,200',
      sold: '6,500 vendidos',
      stock: 7,
      metaTitle: 'JBL PartyBox 110 — Parlante Bluetooth 160W con Luces LED | Envío Gratis Argentina',
      metaDesc: 'JBL PartyBox 110: 160 W RMS, luces LED sincronizadas con la música, hasta 12 h de batería, Bluetooth 5.1. 4.8★, 6,500 vendidos. Envío gratis a toda Argentina.',

      gallery: [
        { src: '/images/jbl-partybox/hero.webp', alt: 'JBL PartyBox 110 parlante bluetooth con luces LED' },
        { src: '/images/jbl-partybox/g1.webp', alt: 'JBL PartyBox 110 vista frontal con luces encendidas' }
      ],

      whyCheap: 'Estamos liquidando el stock de temporada para hacer lugar a los nuevos modelos. Cada parlante es 100% original JBL, sellado de fábrica y con garantía completa. Cuando repongamos inventario, el precio volverá a <b>$89.990 ARS</b>.',

      description: 'El JBL PartyBox 110 es un parlante portátil de alto rendimiento con 160 W RMS de potencia que llena cualquier espacio de sonido contundente. Sus luces LED dinámicas se sincronizan con la música para crear la atmósfera perfecta en cualquier reunión. Hasta 12 horas de reproducción continua con batería recargable, así no dependés de un enchufe. Conectividad Bluetooth 5.1 para emparejar al instante desde tu celular. Entrada de guitarra y micrófono con controles de eco y tono, ideal para karaoke o presentaciones. Resistente a salpicaduras con certificación IPX4, perfecto para uso exterior. Incluye parlante, cable de alimentación y documentación.',

      specs: [
        ['Marca', 'JBL'],
        ['Modelo', 'PartyBox 110'],
        ['Potencia', '160 W RMS'],
        ['Batería', 'Hasta 12 horas de reproducción'],
        ['Conectividad', 'Bluetooth 5.1'],
        ['Luces LED', 'Sí, sincronizadas con la música'],
        ['Resistencia al agua', 'IPX4 (salpicaduras)'],
        ['Entrada de micrófono', 'Sí, con eco y tono'],
        ['Entrada de guitarra', 'Sí'],
        ['TWS', 'Sí (emparejamiento de 2 parlantes)'],
        ['USB', 'Reproducción de audio vía USB'],
        ['Peso', '10.8 kg'],
        ['Dimensiones', '27.2 × 60.8 × 32.2 cm'],
        ['Incluye', 'Parlante, cable de alimentación, documentación'],
        ['Garantía', '1 año']
      ],

      reviews: [
        { nm: 'Martín R.', stars: 5, date: '2 de noviembre de 2026', variant: 'Negro', text: 'Un monstruo de sonido. Lo usé en un asado con 30 personas y se escuchaba hasta la vereda. Las luces le dan un ambiente increíble.' },
        { nm: 'Camila P.', stars: 5, date: '28 de octubre de 2026', variant: 'Negro', text: 'La batería dura toda la noche. Lo llevé a la pileta y ni una gota lo afectó. Los graves son potentísimos para el tamaño.' },
        { nm: 'Diego_musica', stars: 5, date: '20 de octubre de 2026', variant: 'Negro', text: 'Lo conecté con el micrófono para karaoke y es otro nivel. El eco suena profesional, mis amigos no lo podían creer.' },
        { nm: 'Valentina S.', stars: 4, date: '15 de octubre de 2026', variant: 'Negro', text: 'El sonido es espectacular y las luces son lo más. Le saco una estrella solo porque pesa bastante, pero igual lo llevamos a todos lados.' },
        { nm: 'Nicolás F.', stars: 5, date: '8 de octubre de 2026', variant: 'Negro', text: 'Vendí mi parlante viejo y me compré este. No hay comparación, se nota la calidad JBL. A todo volumen no distorsiona nada.' },
        { nm: 'Luciana M.', stars: 5, date: '1 de octubre de 2026', variant: 'Negro', text: 'El mejor regalo que me hice. Las luces LED sincronizadas con la música transforman cualquier juntada en una fiesta.' }
      ],

      reviewPool: [
        { nm: 'Facundo B.', stars: 5, date: '25 de septiembre de 2026', variant: 'Negro', text: 'Lo emparejé con otro PartyBox de un amigo en modo TWS y fue como tener un mini recital. Sonido envolvente total.' },
        { nm: 'Julieta_dj', stars: 5, date: '18 de septiembre de 2026', variant: 'Negro', text: 'Lo uso para dar clases de zumba y la potencia alcanza para un salón de 80 personas sin problemas. Muy recomendado.' },
        { nm: 'Matías G.', stars: 4, date: '12 de septiembre de 2026', variant: 'Negro', text: 'Excelente parlante, graves muy definidos. Tarda unas 3 horas en cargar completamente, pero la batería dura lo que prometen.' },
        { nm: 'Sol_fiesta', stars: 5, date: '5 de septiembre de 2026', variant: 'Negro', text: 'Lo mejor es que podés conectar la guitarra eléctrica directo. Mis vecinos me odian pero suena increíble jaja.' },
        { nm: 'Andrés C.', stars: 5, date: '30 de agosto de 2026', variant: 'Negro', text: 'Llegó en 3 días, perfectamente embalado. Lo prendí y fue wow. Por este precio no encontrás nada parecido.' },
        { nm: 'Carolina T.', stars: 5, date: '22 de agosto de 2026', variant: 'Negro', text: 'Tercer parlante JBL que tengo y siguen sin fallar. Este se luce en las fiestas con las luces. Vale cada peso.' }
      ]
    },
    'zapatillas-running-3x1': {
      slug: 'zapatillas-running-3x1',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/zapatillas-running-3x1/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'Running', shopInitials: 'DA', shopName: 'Black Friday Arg',
      title: 'Zapatillas Running 3x1 — Llevás 3 Pares y Pagás Solo 1 (Negras + Blancas + Grises con Verde Agua)',
      shortName: 'Zapatillas Running 3x1 — 3 Pares',
      variant: '40', variantFull: 'Kit 3 pares: Negras + Blancas + Grises con Verde Agua', pickLabel: 'Talle (elegí el tuyo)',
      price: 39900, was: 119700, discount: '-67%', currency: 'ARS',
      rating: '4.9', reviewsCount: '9.980', sold: '9.980+ vendidos', stock: 6,
      metaTitle: 'Zapatillas Running 3x1 — Llevás 3 Pares y Pagás Solo 1 | Envío Gratis Argentina',
      metaDesc: 'Oferta 3x1: llevás 3 pares de zapatillas running (negras, blancas y grises con verde agua) y pagás solo 1. Livianas, suela con buen agarre y máxima comodidad para entrenar, caminar o uso diario. Elegí tu talle. Envío gratis a toda Argentina.',
      gallery: [
        { src: '/images/zapatillas-running-3x1/g1.jpg', alt: 'Oferta 3x1: llevás 3 pares de zapatillas running (negras, blancas y grises con verde agua) y pagás solo 1' },
        { src: '/images/zapatillas-running-3x1/g2.jpg', alt: 'Zapatilla running negra con suela blanca, vista de perfil' },
        { src: '/images/zapatillas-running-3x1/g3.jpg', alt: 'Zapatilla running blanca con detalles verde lima, vista de perfil' },
        { src: '/images/zapatillas-running-3x1/g4.jpg', alt: 'Zapatilla running negra con suela verde agua, vista de perfil' }
      ],
      colors: [
        { name: '36' }, { name: '37' }, { name: '38' }, { name: '39' }, { name: '40' },
        { name: '41' }, { name: '42' }, { name: '43' }, { name: '44' }
      ],
      whyCheap: 'Promoción 3x1 por tiempo limitado: te llevás los 3 pares pagando solamente 1. La oferta se aplica mientras haya stock asignado. Una vez agotado, cada par vuelve a su precio normal.',
      description: 'Oferta 3x1: con una sola compra te llevás 3 pares de zapatillas running y pagás solamente 1. El kit incluye los 3 colores —Negras, Blancas y Grises con Verde Agua— en el talle que elijas, para tener un par para cada momento: entrenar, caminar o usar a diario. Son livianas y cómodas desde el primer paso, con suela de buen agarre para mayor estabilidad y un diseño versátil, fácil de combinar con looks deportivos y urbanos.',
      descExpanded: true,
      descImages: [ { src: '/images/zapatillas-running-3x1/talles.png', alt: 'Tabla de talles (AR) y cómo medir tu pie en centímetros' } ],
      specs: [ ['Oferta','3x1 — llevás 3 pares, pagás 1'], ['Incluye','3 pares: Negras + Blancas + Grises con Verde Agua'], ['Talles','36 al 44 (AR)'], ['Uso','Running, gimnasio, caminata y uso diario'], ['Suela','Antideslizante, buen agarre'], ['Diseño','Liviano y transpirable'], ['Envío','Gratis a toda Argentina'], ['Garantía','Cambio o devolución en 30 días'] ],
      reviewsRecommend: '98%',
      ratingBars: [ {lbl:'5★',w:'92%',pct:'92%'}, {lbl:'4★',w:'6%',pct:'6%'}, {lbl:'3★',w:'1%',pct:'1%'}, {lbl:'2★',w:'0.5%',pct:'0.5%'}, {lbl:'1★',w:'0.5%',pct:'0.5%'} ],
      faq: [
        { q:'¿Cómo funciona la oferta 3x1?', a:'Con una sola compra te llevás 3 pares y pagás solamente 1. Recibís los tres pares incluidos en la promoción.' },
        { q:'¿Puedo elegir el talle?', a:'Sí. Seleccioná tu talle disponible (del 36 al 44) antes de comprar. El kit llega en el talle elegido.' },
        { q:'¿Hacen envíos a todo el país?', a:'Sí, enviamos a toda Argentina. Al comprar completás tus datos para coordinar el envío.' },
        { q:'¿Hasta cuándo está disponible el 3x1?', a:'Mientras haya stock asignado a la promoción. Si podés agregarlo al carrito, todavía está disponible.' }
      ],
      reviews: [
        { nm:'Jorge M.', stars:5, date:'18 de octubre de 2026', text:'Pensé que el 3x1 tenía alguna vuelta, pero nada que ver. Llegaron los 3 pares impecables. Un golazo.' },
        { nm:'Martín R.', stars:5, date:'9 de octubre de 2026', text:'Me mandé con la promo y re valió la pena. Tres pares por ese precio es una locura, ya los uso todos los días.' },
        { nm:'Fernando G.', stars:5, date:'1 de octubre de 2026', text:'Llegó todo joya y los talles tal cual pedí. Aproveché el 3x1 y renové las zapas de una.' },
        { nm:'Sofía L.', stars:4, date:'24 de septiembre de 2026', text:'Llegaron antes de lo esperado y la calidad sorprende para el precio. Cómodas para entrenar y para el día a día.' }
      ]
    },
    'set-contenedores-bambu': {
      slug: 'set-contenedores-bambu',
      cartBumps: [
        { slug: 'jbl-partybox-110', offer: '1', color: 'Negro', name: 'JBL PartyBox 110', variant: '160W RMS \u00b7 Bluetooth \u00b7 Luces LED', img: '/images/jbl-partybox/hero.webp', price: 29900, was: 89990, tag: '', hint: '', badge: '-67%', ttl: 'JBL PartyBox 110 \u2014 Parlante Bluetooth', benef: '160W RMS \u00b7 Bater\u00eda 12h \u00b7 Luces LED \u00b7 IPX4' },
        { slug: 'mesa-plegable-fold', offer: '1', color: 'Blanco', name: 'Mesa Plegable FoldEase 180 cm', variant: 'Blanco \u00b7 180 cm', img: '/images/mesa/gal2.jpg', price: 19900, was: 79900, tag: '', hint: '', badge: '-75%', ttl: 'Mesa Plegable FoldEase 180 cm', benef: 'Plegable y port\u00e1til \u00b7 180 cm \u00b7 Ideal para camping, fiestas y jard\u00edn' },
        { slug: 'bateria-ollas-hudson', offer: '1', color: 'Gris', name: 'Bater\u00eda de Cocina Hudson 9 Piezas', variant: 'Gris Granito \u00b7 9 piezas', img: '/images/bateria-ollas-hudson/bump.webp', price: 29900, was: 52900, tag: '', hint: '', badge: '-43%', ttl: 'Bater\u00eda de Cocina Hudson 9 Piezas', benef: 'Antiadherente piedra \u00b7 Mangos madera \u00b7 9 piezas' }
      ],
      url: '/cocina/contenedores-bambu/',
      reviewSource: 'Comprado en Black Friday Arg',
      brand: 'APT 1101',
      shopInitials: 'AP',
      shopName: 'APT 1101',
      hideStore: true,
      title: 'Contenedores para Alimentos de Bambú y Vidrio — Sets de 12, 18 o 28 Piezas, 2 L, con Tapa Deslizante',
      shortName: 'Set de Contenedores de Bambú y Vidrio',
      variant: 'Set de 12 piezas',
      variantFull: 'Set de 12 piezas',
      price: 19900,
      was: 53900,
      discount: '-63%',
      currency: 'ARS',
      rating: '4.7',
      reviewsCount: '1,208',
      sold: '6,540 vendidos',
      stock: 12,
      descExpanded: true,
      metaTitle: 'Set de Contenedores de Bambú y Vidrio para Alimentos — 12, 18 o 28 piezas | Envío Gratis Argentina',
      metaDesc: 'Organizá cereal, arroz, harina, avena y snacks con contenedores de 2 L de bambú y vidrio con tapa deslizante. Elegí sets de 12, 18 o 28 piezas. Envío gratis a toda Argentina.',

      gallery: [
        { src: BAM + 'principal.webp', alt: 'Set de contenedores de bambú y vidrio para alimentos' },
        { src: BAM + 'conjunto.png', alt: 'Conjunto de contenedores de bambú apilables' },
        { src: BAM + 'organizacion.jpg', alt: 'Alacena organizada con contenedores de bambú' },
        { src: BAM + 'vidrio.jpg', alt: 'Contenedor con panel de vidrio para ver el contenido' },
        { src: BAM + 'uso.webp', alt: 'Uso de los contenedores en la cocina' },
        { src: BAM + 'tapa-deslizante.jpg', alt: 'Tapa de bambú con apertura deslizante' }
      ],

      offers: [
        { id: '12p', name: 'Set de 12 piezas', price: 19900, was: 53900,  discount: '-63%', badge: 'MÁS ELEGIDO', img: BAM + 'principal.webp' },
        { id: '18p', name: 'Set de 18 piezas', price: 29900, was: 79900,  discount: '-63%', badge: 'MÁS POPULAR', img: BAM + 'conjunto.png' },
        { id: '28p', name: 'Set de 28 piezas', price: 39900, was: 107900, discount: '-63%', badge: 'MEJOR VALOR', badgeColor: 'green', img: BAM + 'organizacion.jpg' }
      ],

      description: 'Mantené tu despensa ordenada y los alimentos secos siempre a la vista con este set de contenedores APT 1101. Cada contenedor combina una estructura de bambú con un panel transparente de vidrio, para identificar el contenido de un vistazo y sin recurrir al plástico. La tapa deslizante permite abrir, servir y cerrar con facilidad, mientras que su formato rectangular aprovecha mejor el espacio en repisas y alacenas. Son ideales para guardar cereal, arroz, pasta, harina, avena, semillas, proteína en polvo y snacks. Elegí la presentación que mejor se adapte a tu hogar: 12, 18 o 28 piezas.',

      specs: [
        ['Marca', 'APT 1101'],
        ['Presentaciones', 'Sets de 12, 18 o 28 piezas'],
        ['Capacidad', '2 L por contenedor'],
        ['Materiales', 'Bambú y vidrio apto para uso alimentario'],
        ['Tapa', 'Bambú con apertura deslizante'],
        ['Diseño', 'Rectangular, compacto y apilable'],
        ['Uso recomendado', 'Cereal, arroz, pasta, harina, avena, semillas y snacks'],
        ['Ubicación', 'Cocina, alacena o despensa'],
        ['Incluye', 'Contenedores y etiquetas de identificación según la presentación elegida']
      ],

      descImages: [
        { src: BAM + 'conjunto.png', alt: 'Conjunto de contenedores de bambú y vidrio' },
        { src: BAM + 'tapa-deslizante.jpg', alt: 'Tapa de bambú con apertura deslizante' },
        { src: BAM + 'organizacion.jpg', alt: 'Alacena organizada y a la vista' },
        { src: BAM + 'vidrio.jpg', alt: 'Panel de vidrio para identificar el contenido' },
        { src: BAM + 'uso.webp', alt: 'Contenedores en uso en la cocina' }
      ],

      reviews: [
        { nm: 'Carla M.', stars: 5, date: '18 de agosto de 2026', variant: 'Set de 18 piezas', text: 'Divinos, le dieron otra cara a mi alacena. Se ve todo de un vistazo y la tapa deslizante es súper práctica. Re recomendables.' },
        { nm: 'Sofía R.', stars: 5, date: '9 de agosto de 2026', variant: 'Set de 28 piezas', text: 'Compré el set de 28 y me alcanzó para toda la cocina. El vidrio con bambú queda hermoso y son bien resistentes.' },
        { nm: 'Martín G.', stars: 4, date: '1 de agosto de 2026', variant: 'Set de 12 piezas', text: 'Muy buenos y prácticos. Le saco una estrella porque uno vino con la tapa un poco dura, pero deslizó bien después de usarla.' },
        { nm: 'Valentina P.', stars: 5, date: '24 de julio de 2026', variant: 'Set de 18 piezas', text: 'Cierran perfecto, no entra humedad y la harina se mantiene seca. Encima quedan divinos a la vista. Volvería a comprar.' }
      ]
    },

  };
})();
