// Mock Data - Productos para el E-commerce
// Datos almacenados en memoria, NO usar localStorage

const PRODUCTS_DATA = [
  // ELECTRÓNICOS - SMARTPHONES
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Electrónicos > Smartphones",
    brand: "Apple",
    price: 1199.99,
    oldPrice: 1299.99,
    rating: 4.8,
    reviews: 2345,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop"
    ],
    description: "El iPhone 15 Pro Max presenta un diseño de titanio con chip A17 Pro, cámara principal de 48 MP y teleobjetivo 5x. La mejor experiencia iPhone hasta ahora.",
    specs: {
      "Pantalla": "6.7 pulgadas Super Retina XDR",
      "Procesador": "A17 Pro",
      "Cámara": "48MP Principal + 12MP Ultra Wide + 12MP Teleobjetivo",
      "Batería": "Hasta 29 horas de reproducción de video",
      "Almacenamiento": "256GB"
    },
    features: [
      "Diseño de titanio resistente y ligero",
      "Chip A17 Pro para rendimiento excepcional",
      "Sistema de cámara Pro con teleobjetivo 5x",
      "Dynamic Island",
      "USB-C con velocidades USB 3"
    ]
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    category: "Electrónicos > Smartphones",
    brand: "Samsung",
    price: 1099.99,
    oldPrice: 1199.99,
    rating: 4.7,
    reviews: 1876,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&h=600&fit=crop"
    ],
    description: "Galaxy S24 Ultra con S Pen integrado, cámara de 200MP y Galaxy AI. El smartphone más potente de Samsung.",
    specs: {
      "Pantalla": "6.8 pulgadas Dynamic AMOLED 2X",
      "Procesador": "Snapdragon 8 Gen 3",
      "Cámara": "200MP Principal + 12MP Ultra Wide + 10MP Teleobjetivo (3x) + 10MP Teleobjetivo (10x)",
      "Batería": "5000 mAh",
      "Almacenamiento": "512GB"
    },
    features: [
      "S Pen integrado para productividad",
      "Galaxy AI con funciones inteligentes",
      "Cámara de 200MP con zoom 100x",
      "Pantalla anti-reflejo",
      "Carga rápida 45W"
    ]
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    category: "Electrónicos > Smartphones",
    brand: "Google",
    price: 899.99,
    oldPrice: 999.99,
    rating: 4.6,
    reviews: 1234,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=600&fit=crop"
    ],
    description: "Pixel 8 Pro con Google Tensor G3 y AI avanzada. La mejor cámara fotográfica en un smartphone.",
    specs: {
      "Pantalla": "6.7 pulgadas LTPO OLED",
      "Procesador": "Google Tensor G3",
      "Cámara": "50MP Principal + 48MP Ultra Wide + 48MP Teleobjetivo",
      "Batería": "5050 mAh",
      "Almacenamiento": "256GB"
    },
    features: [
      "Magic Eraser y Best Take con IA",
      "Llamadas más claras con Audio Magic Eraser",
      "Temperatura de cuerpo con sensor",
      "7 años de actualizaciones de Android",
      "Carga inalámbrica rápida"
    ]
  },

  // ELECTRÓNICOS - LAPTOPS
  {
    id: 4,
    name: "MacBook Pro 16\" M3 Max",
    category: "Electrónicos > Laptops",
    brand: "Apple",
    price: 2499.99,
    oldPrice: 2699.99,
    rating: 4.9,
    reviews: 987,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1541807084-5c52b6b92bc9?w=600&h=600&fit=crop"
    ],
    description: "MacBook Pro con chip M3 Max, pantalla Liquid Retina XDR de 16 pulgadas. Para profesionales creativos.",
    specs: {
      "Pantalla": "16.2 pulgadas Liquid Retina XDR",
      "Procesador": "Apple M3 Max",
      "RAM": "36GB",
      "Almacenamiento": "1TB SSD",
      "Gráficos": "GPU de 40 núcleos"
    },
    features: [
      "Hasta 22 horas de batería",
      "Pantalla XDR con brillo de 1600 nits",
      "Sistema de sonido de seis altavoces",
      "Cámara FaceTime HD 1080p",
      "Tres puertos Thunderbolt 4"
    ]
  },
  {
    id: 5,
    name: "Dell XPS 15",
    category: "Electrónicos > Laptops",
    brand: "Dell",
    price: 1799.99,
    oldPrice: 1999.99,
    rating: 4.6,
    reviews: 756,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop"
    ],
    description: "Dell XPS 15 con Intel Core i7 de 13ª generación y NVIDIA RTX 4060. Potencia para crear y jugar.",
    specs: {
      "Pantalla": "15.6 pulgadas 4K OLED",
      "Procesador": "Intel Core i7-13700H",
      "RAM": "32GB DDR5",
      "Almacenamiento": "1TB SSD",
      "Gráficos": "NVIDIA GeForce RTX 4060"
    },
    features: [
      "Pantalla táctil 4K OLED",
      "Diseño premium en aluminio",
      "Teclado retroiluminado",
      "Lector de huellas",
      "Thunderbolt 4"
    ]
  },
  {
    id: 6,
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Electrónicos > Laptops",
    brand: "Lenovo",
    price: 1499.99,
    oldPrice: 1699.99,
    rating: 4.7,
    reviews: 643,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&h=600&fit=crop"
    ],
    description: "ThinkPad X1 Carbon Gen 11, ultraligero y potente. La laptop empresarial definitiva.",
    specs: {
      "Pantalla": "14 pulgadas 2.8K OLED",
      "Procesador": "Intel Core i7-1355U",
      "RAM": "16GB LPDDR5",
      "Almacenamiento": "512GB SSD",
      "Peso": "1.12 kg"
    },
    features: [
      "Diseño ultraligero de fibra de carbono",
      "Teclado ThinkPad legendario",
      "Certificación militar MIL-STD-810H",
      "Hasta 16 horas de batería",
      "Cámara con obturador de privacidad"
    ]
  },

  // ELECTRÓNICOS - AURICULARES
  {
    id: 7,
    name: "Sony WH-1000XM5",
    category: "Electrónicos > Auriculares",
    brand: "Sony",
    price: 349.99,
    oldPrice: 399.99,
    rating: 4.8,
    reviews: 3421,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop"
    ],
    description: "Los auriculares con la mejor cancelación de ruido del mercado. Sonido excepcional y comodidad superior.",
    specs: {
      "Tipo": "Over-ear, cerrados",
      "Cancelación de ruido": "Sí, adaptativa",
      "Batería": "Hasta 30 horas",
      "Conectividad": "Bluetooth 5.2, cable 3.5mm",
      "Peso": "250g"
    },
    features: [
      "Cancelación de ruido líder en la industria",
      "Audio de alta resolución",
      "Carga rápida (3 min = 3 horas)",
      "Multipoint connection",
      "Controles táctiles intuitivos"
    ]
  },
  {
    id: 8,
    name: "AirPods Pro (2ª generación)",
    category: "Electrónicos > Auriculares",
    brand: "Apple",
    price: 249.99,
    oldPrice: 279.99,
    rating: 4.7,
    reviews: 5678,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1588156979435-379b9d802b0a?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop"
    ],
    description: "AirPods Pro con chip H2 para cancelación de ruido hasta 2x mejor. Audio adaptativo inteligente.",
    specs: {
      "Tipo": "In-ear, true wireless",
      "Cancelación de ruido": "Sí, activa",
      "Batería": "Hasta 6 horas (30h con estuche)",
      "Conectividad": "Bluetooth 5.3",
      "Resistencia": "IPX4"
    },
    features: [
      "Audio espacial personalizado",
      "Modo ambiente adaptativo",
      "Estuche con carga MagSafe",
      "Control de volumen por deslizamiento",
      "Localización precisa con U1"
    ]
  },

  // ELECTRÓNICOS - TABLETS
  {
    id: 9,
    name: "iPad Pro 12.9\" M2",
    category: "Electrónicos > Tablets",
    brand: "Apple",
    price: 1099.99,
    oldPrice: 1199.99,
    rating: 4.8,
    reviews: 1432,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=600&h=600&fit=crop"
    ],
    description: "iPad Pro con chip M2 y pantalla Liquid Retina XDR. La tablet más poderosa del mundo.",
    specs: {
      "Pantalla": "12.9 pulgadas Liquid Retina XDR",
      "Procesador": "Apple M2",
      "RAM": "8GB",
      "Almacenamiento": "256GB",
      "Cámara": "12MP Wide + 10MP Ultra Wide"
    },
    features: [
      "Pantalla mini-LED con tecnología XDR",
      "Compatible con Apple Pencil 2",
      "Magic Keyboard support",
      "5G cellular option",
      "Thunderbolt / USB 4"
    ]
  },
  {
    id: 10,
    name: "Samsung Galaxy Tab S9 Ultra",
    category: "Electrónicos > Tablets",
    brand: "Samsung",
    price: 999.99,
    oldPrice: 1099.99,
    rating: 4.6,
    reviews: 876,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1632882765546-1ee75f53becb?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=600&fit=crop"
    ],
    description: "Galaxy Tab S9 Ultra con pantalla gigante de 14.6 pulgadas y S Pen incluido. Perfecta para productividad.",
    specs: {
      "Pantalla": "14.6 pulgadas Dynamic AMOLED 2X",
      "Procesador": "Snapdragon 8 Gen 2",
      "RAM": "12GB",
      "Almacenamiento": "512GB",
      "Batería": "11,200 mAh"
    },
    features: [
      "S Pen incluido con latencia ultra baja",
      "Resistencia al agua IP68",
      "DeX mode para experiencia desktop",
      "Altavoces AKG cuádruples",
      "Carga rápida 45W"
    ]
  },

  // HOGAR Y COCINA
  {
    id: 11,
    name: "KitchenAid Artisan 5-Qt Mixer",
    category: "Hogar y Cocina > Electrodomésticos",
    brand: "KitchenAid",
    price: 379.99,
    oldPrice: 449.99,
    rating: 4.9,
    reviews: 8765,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1594385208974-2e75f8d7bb48?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop"
    ],
    description: "La batidora de pie icónica con motor potente y 10 velocidades. Incluye 3 accesorios esenciales.",
    specs: {
      "Capacidad": "4.8 litros",
      "Potencia": "325W",
      "Velocidades": "10",
      "Material": "Metal fundido a presión",
      "Color": "Rojo Imperio"
    },
    features: [
      "Motor directo robusto",
      "Tazón de acero inoxidable",
      "Incluye batidor plano, gancho para masa y batidor de varillas",
      "Hub para más de 15 accesorios opcionales",
      "Garantía de 1 año"
    ]
  },
  {
    id: 12,
    name: "Ninja Foodi 10-in-1 Air Fryer",
    category: "Hogar y Cocina > Electrodomésticos",
    brand: "Ninja",
    price: 199.99,
    oldPrice: 249.99,
    rating: 4.7,
    reviews: 12543,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600&h=600&fit=crop"
    ],
    description: "Freidora de aire multifuncional 10 en 1 con tecnología Smart Cook. Cocina saludable y rápida.",
    specs: {
      "Capacidad": "8 cuartos",
      "Funciones": "10 (Air Fry, Roast, Bake, Dehydrate, etc)",
      "Potencia": "1760W",
      "Material": "Acero inoxidable",
      "Temperatura": "Hasta 450°F"
    },
    features: [
      "TenderCrisp Technology",
      "Cesta cerámica antiadherente",
      "Programas preestablecidos",
      "Apta para lavavajillas",
      "Recetario incluido"
    ]
  },
  {
    id: 13,
    name: "iRobot Roomba j7+",
    category: "Hogar y Cocina > Aspiradoras",
    brand: "iRobot",
    price: 599.99,
    oldPrice: 799.99,
    rating: 4.6,
    reviews: 3456,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1590552515252-3a5a1bce7bed?w=600&h=600&fit=crop"
    ],
    description: "Robot aspiradora con IA que evita obstáculos. Vaciado automático y compatible con Alexa.",
    specs: {
      "Tipo": "Robot aspiradora",
      "Batería": "Hasta 120 minutos",
      "Navegación": "PrecisionVision con IA",
      "Conectividad": "WiFi, App iRobot",
      "Base": "Clean Base Auto-Empty"
    },
    features: [
      "Evita cables y desechos de mascotas",
      "Mapeo inteligente Imprint",
      "Vaciado automático por 60 días",
      "Limpieza por habitaciones",
      "Compatible con Alexa y Google Assistant"
    ]
  },

  // LIBROS
  {
    id: 14,
    name: "Atomic Habits - James Clear",
    category: "Libros > Autoayuda",
    brand: "Penguin Random House",
    price: 16.99,
    oldPrice: 27.00,
    rating: 4.8,
    reviews: 87654,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=600&fit=crop"
    ],
    description: "El método fácil y comprobado para construir buenos hábitos y romper los malos. Best seller del New York Times.",
    specs: {
      "Autor": "James Clear",
      "Editorial": "Avery",
      "Páginas": "320",
      "Formato": "Tapa dura",
      "Idioma": "Inglés"
    },
    features: [
      "#1 New York Times Best Seller",
      "Más de 15 millones de copias vendidas",
      "Estrategias prácticas y accionables",
      "Basado en investigación científica",
      "Incluye ilustraciones y ejemplos"
    ]
  },
  {
    id: 15,
    name: "Clean Code - Robert C. Martin",
    category: "Libros > Técnicos",
    brand: "Prentice Hall",
    price: 39.99,
    oldPrice: 54.99,
    rating: 4.7,
    reviews: 5432,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=600&fit=crop"
    ],
    description: "Manual de estilo ágil de artesanía del software. Esencial para todo desarrollador profesional.",
    specs: {
      "Autor": "Robert C. Martin",
      "Editorial": "Prentice Hall",
      "Páginas": "464",
      "Formato": "Tapa blanda",
      "Idioma": "Inglés"
    },
    features: [
      "Principios fundamentales de código limpio",
      "Casos de estudio reales",
      "Técnicas de refactorización",
      "Mejores prácticas de la industria",
      "Lectura obligada para programadores"
    ]
  },
  {
    id: 16,
    name: "The Midnight Library - Matt Haig",
    category: "Libros > Ficción",
    brand: "Viking",
    price: 14.99,
    oldPrice: 26.00,
    rating: 4.6,
    reviews: 23456,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=600&fit=crop"
    ],
    description: "Una novela deslumbrante sobre las infinitas posibilidades de la vida. Best seller internacional.",
    specs: {
      "Autor": "Matt Haig",
      "Editorial": "Viking",
      "Páginas": "304",
      "Formato": "Tapa blanda",
      "Idioma": "Inglés"
    },
    features: [
      "Best seller del New York Times",
      "Goodreads Choice Award Winner",
      "Traducido a más de 40 idiomas",
      "Historia inspiradora y conmovedora",
      "Perfecto para clubs de lectura"
    ]
  },

  // ROPA
  {
    id: 17,
    name: "Levi's 501 Original Jeans",
    category: "Ropa > Hombre > Pantalones",
    brand: "Levi's",
    price: 69.99,
    oldPrice: 98.00,
    rating: 4.5,
    reviews: 9876,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&h=600&fit=crop"
    ],
    description: "El jean icónico desde 1873. Corte recto con botones, el original que definió el denim.",
    specs: {
      "Material": "100% Algodón",
      "Corte": "Recto, regular fit",
      "Cierre": "Botones",
      "Color": "Medium Stonewash",
      "Tallas": "28-42 waist"
    },
    features: [
      "Diseño atemporal y versátil",
      "Denim duradero de alta calidad",
      "Cierre de botones clásico",
      "Múltiples tallas y colores",
      "Garantía Levi's"
    ]
  },
  {
    id: 18,
    name: "Nike Air Max 270",
    category: "Ropa > Zapatos > Deportivos",
    brand: "Nike",
    price: 150.00,
    oldPrice: 180.00,
    rating: 4.7,
    reviews: 6543,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop"
    ],
    description: "Zapatillas con la unidad Air más grande de Nike. Comodidad y estilo todo el día.",
    specs: {
      "Material": "Mesh y sintético",
      "Suela": "Goma con Air Max 270",
      "Tipo": "Lifestyle/Running casual",
      "Colores": "Negro/Naranja",
      "Tallas": "US 6-15"
    },
    features: [
      "Unidad Air Max 270 visible",
      "Upper de mesh transpirable",
      "Diseño moderno y llamativo",
      "Comodidad para todo el día",
      "Múltiples opciones de color"
    ]
  },
  {
    id: 19,
    name: "Patagonia Better Sweater Fleece",
    category: "Ropa > Unisex > Abrigos",
    brand: "Patagonia",
    price: 139.99,
    oldPrice: 169.00,
    rating: 4.8,
    reviews: 4321,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop"
    ],
    description: "Chaqueta de lana sintética suave y cálida. Perfecta para capas en climas fríos.",
    specs: {
      "Material": "100% Poliéster reciclado",
      "Peso": "370g",
      "Fit": "Regular",
      "Color": "Verde bosque",
      "Tallas": "XS-XXL"
    },
    features: [
      "Hecho con botellas recicladas",
      "Tejido de lana suave y cálido",
      "Resistente al viento",
      "Bolsillos con cremallera",
      "Fair Trade Certified™"
    ]
  },

  // DEPORTES
  {
    id: 20,
    name: "Bowflex SelectTech 552 Dumbbells",
    category: "Deportes > Fitness > Pesas",
    brand: "Bowflex",
    price: 399.99,
    oldPrice: 549.00,
    rating: 4.6,
    reviews: 7654,
    inStock: true,
    prime: false,
    images: [
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=600&fit=crop"
    ],
    description: "Mancuernas ajustables de 5 a 52.5 libras. Reemplazan 15 sets de pesas en un espacio compacto.",
    specs: {
      "Rango de peso": "2.5 - 24 kg (5 - 52.5 lbs)",
      "Incrementos": "2.5 lbs hasta 25 lbs, luego 5 lbs",
      "Material": "Acero y plástico moldeado",
      "Dimensiones": "40 x 20 x 23 cm",
      "Garantía": "2 años"
    },
    features: [
      "Sistema de dial para ajuste rápido",
      "Ahorra espacio - reemplaza 15 sets",
      "Pesos marcados en lb y kg",
      "Incluye bandeja de almacenamiento",
      "Construcción duradera"
    ]
  },
  {
    id: 21,
    name: "Peloton Bike+",
    category: "Deportes > Fitness > Bicicletas",
    brand: "Peloton",
    price: 2495.00,
    oldPrice: 2695.00,
    rating: 4.8,
    reviews: 3210,
    inStock: true,
    prime: false,
    images: [
      "https://images.unsplash.com/photo-1520877880798-5ee004e3f11e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=600&fit=crop"
    ],
    description: "Bicicleta estática premium con pantalla giratoria de 24 pulgadas y clases en vivo. Fitness desde casa.",
    specs: {
      "Pantalla": "24 pulgadas HD touchscreen giratorio",
      "Resistencia": "Magnética, ajuste automático",
      "Audio": "Sistema de sonido integrado",
      "Conectividad": "WiFi, Bluetooth",
      "Peso máximo": "297 lbs"
    },
    features: [
      "Clases en vivo y bajo demanda",
      "Auto-Follow resistance",
      "Pantalla giratoria para workouts fuera de la bici",
      "Métricas de rendimiento en tiempo real",
      "Suscripción All-Access incluida (primeros 12 meses)"
    ]
  },
  {
    id: 22,
    name: "Adidas Ultraboost 22",
    category: "Deportes > Running > Zapatillas",
    brand: "Adidas",
    price: 190.00,
    oldPrice: 220.00,
    rating: 4.7,
    reviews: 5432,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=600&fit=crop"
    ],
    description: "Zapatillas de running con tecnología Boost para máximo retorno de energía. Comodidad premium.",
    specs: {
      "Tecnología": "Boost midsole",
      "Upper": "Primeknit+ adaptable",
      "Suela": "Continental™ Rubber",
      "Peso": "310g (US 9)",
      "Drop": "10mm"
    },
    features: [
      "Energía infinita con Boost",
      "Upper de una sola pieza sin costuras",
      "Suela Continental para tracción",
      "Linear Energy Push system",
      "Hecho con materiales reciclados"
    ]
  },
  {
    id: 23,
    name: "YETI Rambler 30 oz Tumbler",
    category: "Deportes > Outdoor > Accesorios",
    brand: "YETI",
    price: 39.99,
    oldPrice: 45.00,
    rating: 4.9,
    reviews: 15678,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=600&h=600&fit=crop"
    ],
    description: "Vaso térmico de acero inoxidable con aislamiento al vacío. Mantiene bebidas frías o calientes por horas.",
    specs: {
      "Capacidad": "30 oz (887 ml)",
      "Material": "Acero inoxidable 18/8",
      "Aislamiento": "Doble pared al vacío",
      "Tapa": "MagSlider™ Lid incluida",
      "Dimensiones": "20 x 9 cm"
    },
    features: [
      "Mantiene hielo por 24+ horas",
      "Resistente a abolladuras",
      "Apto para lavavajillas",
      "No-sweat design",
      "Compatible con portavasos"
    ]
  },
  {
    id: 24,
    name: "TRX Home2 Suspension Training",
    category: "Deportes > Fitness > Accesorios",
    brand: "TRX",
    price: 179.95,
    oldPrice: 199.95,
    rating: 4.7,
    reviews: 2345,
    inStock: true,
    prime: true,
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=600&fit=crop"
    ],
    description: "Sistema de entrenamiento en suspensión para todo el cuerpo. Entrena en cualquier lugar.",
    specs: {
      "Material": "Nylon militar de alta resistencia",
      "Peso máximo": "450 lbs",
      "Longitud": "Ajustable hasta 2.4m",
      "Peso del kit": "1.2 kg",
      "Incluye": "Correas, anclaje de puerta, bolsa de transporte"
    },
    features: [
      "Más de 300 ejercicios posibles",
      "Setup en menos de 60 segundos",
      "Incluye guía de entrenamiento",
      "Construcción militar premium",
      "Garantía de 1 año"
    ]
  }
];

// Función para obtener todos los productos
function getAllProducts() {
  return PRODUCTS_DATA;
}

// Función para obtener producto por ID
function getProductById(id) {
  return PRODUCTS_DATA.find(product => product.id === parseInt(id));
}

// Función para obtener productos por categoría
function getProductsByCategory(category) {
  return PRODUCTS_DATA.filter(product => 
    product.category.toLowerCase().includes(category.toLowerCase())
  );
}

// Función para buscar productos
function searchProducts(query) {
  const searchTerm = query.toLowerCase();
  return PRODUCTS_DATA.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.brand.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );
}

// Función para obtener productos destacados (más valorados)
function getFeaturedProducts(limit = 6) {
  return PRODUCTS_DATA
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

// Función para obtener ofertas del día (productos con descuento)
function getDailyDeals(limit = 4) {
  return PRODUCTS_DATA
    .filter(product => product.oldPrice > product.price)
    .sort((a, b) => {
      const discountA = ((b.oldPrice - b.price) / b.oldPrice) * 100;
      const discountB = ((a.oldPrice - a.price) / a.oldPrice) * 100;
      return discountB - discountA;
    })
    .slice(0, limit);
}

// Función para obtener productos relacionados
function getRelatedProducts(productId, limit = 4) {
  const product = getProductById(productId);
  if (!product) return [];
  
  return PRODUCTS_DATA
    .filter(p => p.id !== productId && p.category === product.category)
    .slice(0, limit);
}

// Función para obtener recomendaciones (simuladas)
function getRecommendedProducts(limit = 6) {
  // Simulación simple: productos con Prime y buena valoración
  return PRODUCTS_DATA
    .filter(product => product.prime && product.rating >= 4.5)
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, limit);
}

// Función para filtrar productos
function filterProducts(filters) {
  let results = [...PRODUCTS_DATA];
  
  // Filtrar por categoría
  if (filters.category) {
    results = results.filter(p => 
      p.category.toLowerCase().includes(filters.category.toLowerCase())
    );
  }
  
  // Filtrar por rango de precio
  if (filters.minPrice !== undefined) {
    results = results.filter(p => p.price >= filters.minPrice);
  }
  if (filters.maxPrice !== undefined) {
    results = results.filter(p => p.price <= filters.maxPrice);
  }
  
  // Filtrar por marca
  if (filters.brand) {
    results = results.filter(p => 
      p.brand.toLowerCase() === filters.brand.toLowerCase()
    );
  }
  
  // Filtrar por valoración mínima
  if (filters.minRating) {
    results = results.filter(p => p.rating >= filters.minRating);
  }
  
  // Filtrar por disponibilidad
  if (filters.inStock) {
    results = results.filter(p => p.inStock);
  }
  
  // Filtrar por Prime
  if (filters.prime) {
    results = results.filter(p => p.prime);
  }
  
  return results;
}

// Función para ordenar productos
function sortProducts(products, sortBy) {
  const sorted = [...products];
  
  switch(sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'popularity':
      return sorted.sort((a, b) => b.reviews - a.reviews);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return sorted;
  }
}

// Función para obtener todas las marcas únicas
function getAllBrands() {
  return [...new Set(PRODUCTS_DATA.map(p => p.brand))].sort();
}

// Función para obtener todas las categorías únicas
function getAllCategories() {
  return [...new Set(PRODUCTS_DATA.map(p => p.category))].sort();
}
