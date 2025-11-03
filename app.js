// --- Base de datos de productos (respetando tu información) ---
const PRODUCTS = {
  viokal: {
    name: "VIOKAL", codigo: "A01", category: "suplementos",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: [
      "95 por ciento de absorción biológica",
      "Provee rigidez y fortaleza a huesos, dientes y encías",
      "Ayuda a regular la frecuencia cardíaca",
      "Transmisión de impulsos nerviosos",
      "Previene enfermedades cardiovasculares",
      "Disminuye niveles de colesterol en sangre",
      "Asegura coagulación normal de la sangre",
      "Contracción de músculos esqueléticos",
      "Ideal desde gestación hasta tercera edad"
    ],
    dosage: "1 sachet al día, 30 minutos después del desayuno, disuelto en medio vaso de agua tibia",
    precautions: "Contraindicado en personas con cálculos renales e hipercalcemia. No administrar simultáneamente con tetraciclinas, fluoruros, cimetidina o ranitidina.",
    ingredients: "Calcio de hueso bovino, Vitamina D3, Lecitina de soya.",
    presentation: "Caja x 10 sachets",
    registroSanitario: "R.S. I8901513E NATAPR",
    conditions: ["osteoporosis","embarazo","cardiovascular"]
  },
  viokalDiet: {
    name: "VIOKAL DIET", codigo: "A02", category: "suplementos",
    priceAfiliado: 96.50, pricePublico: 125.45, puntos: 21,
    benefits: [
      "Especial para personas con alto nivel de azúcar",
      "Enriquecido con polvo de calabaza",
      "Facilita secreción eficaz del páncreas e hígado",
      "Regula niveles de glucosa en sangre",
      "Reduce acumulación de proteínas",
      "Reduce problemas de diabetes",
      "Provee rigidez y fortaleza a huesos",
      "Eleva la inmunidad con raíz de malta",
      "95 por ciento de absorción"
    ],
    dosage: "1 sachet al día con comida principal",
    precautions: "Desarrollado especialmente para diabéticos. Consultar médico en caso de tratamiento.",
    ingredients: "Calcio, Polvo de calabaza, Raíz de malta. Sin azúcar añadida.",
    presentation: "Caja x 10 sachets",
    registroSanitario: "R.S. P2954713E NATAPR",
    conditions: ["peso","diabetes","osteoporosis"]
  },
  vitaPlus: {
    name: "VITA PLUS", codigo: "A03", category: "suplementos",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: [
      "Fórmula nutritiva para desarrollo de niños",
      "Yema de huevo contiene Vitamina D",
      "Mantiene niveles adecuados de calcio",
      "Zinc combate falta de apetito",
      "Ayuda al crecimiento",
      "Salud de piel, uñas y cabello",
      "Refuerza sistema nervioso",
      "95 por ciento de absorción"
    ],
    dosage: "1 sachet al día según edad del niño",
    precautions: "Seguro para niños. Consultar pediatra para menores de 2 años.",
    ingredients: "Vitaminas A, D, C. Yema de Huevo (Lecitina y Zinc).",
    presentation: "Caja x 10 sachets",
    registroSanitario: "R.S. I8904518E NATAPR",
    conditions: ["niños","crecimiento","osteoporosis"]
  },
  viokalLecitina: {
    name: "VIOKAL CON LECITINA", codigo: "A50", category: "suplementos",
    priceAfiliado: 46.00, pricePublico: 59.80, puntos: 10,
    benefits: [
      "Potencia rendimiento mental y físico","Enriquecido con Lecitina","Mejora la memoria y aumenta intelecto","Facilita circulación sanguínea","Nutre órganos reproductores","Buena transmisión de impulsos nerviosos","95 por ciento de absorción","Tónico cerebral con energía"
    ],
    dosage: "Según indicación profesional",
    precautions: "Contraindicado en cálculos renales e hipercalcemia. No con tetraciclinas, fluoruros.",
    ingredients: "Calcio, Lecitina.",
    presentation: "Cápsula",
    registroSanitario: "R.S. DE-3251",
    conditions: ["osteoporosis","memoria","energia"]
  },
  totalFlex: {
    name: "TOTAL FLEX TIENS", codigo: "A51", category: "suplementos",
    priceAfiliado: 88.00, pricePublico: 114.40, puntos: 17,
    benefits: [
      "Flexibilidad y movilidad articular","Estimula formación y reparación de cartílago","Estimula procesos de reparación natural","Reduce dolor y rigidez de osteoartritis","Reduce dolor en huesos","Mejora función articular","Ideal para deportistas","Previene desgaste articular"
    ],
    dosage: "3 cápsulas 2 veces al día (desayuno y cena)",
    precautions: "No consumir en embarazo, lactancia, ni menores. No alérgicos a mariscos.",
    ingredients: "Glucosamina, Condroitina, Calcio, Colágeno",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. DE-4434",
    conditions: ["articulaciones","osteoporosis","deportistas"]
  },
  jiaogulan: {
    name: "JIAOGULAN PLUS", codigo: "A10", category: "suplementos",
    priceAfiliado: 140.00, pricePublico: 182.00, puntos: 30.5,
    benefits: [
      "Hierba de la Inmortalidad (84 gipenosidos)","Mantiene mecanismos de defensa corporal","Combinación de antioxidantes potentes","Sistema circulatorio saludable","Ayuda a controlar lípidos sanguíneos","Reduce glucosa en sangre","Regula colesterol y triglicéridos"
    ],
    dosage: "2-3 cápsulas 2 veces al día con comidas (desayuno y cena)",
    precautions: "Puede causar náuseas leves inicialmente. Consultar si toma medicamentos presión.",
    ingredients: "Gynostemma Pentaphyllum + antioxidantes",
    presentation: "Frasco x 150 cápsulas",
    registroSanitario: "R.S. D9600217E NATAPR",
    conditions: ["diabetes","vph","detox","colesterol","inmunidad"]
  },
  cordyceps: {
    name: "CORDYCEPS MICELIO", codigo: "A06", category: "suplementos",
    priceAfiliado: 156.00, pricePublico: 202.80, puntos: 34,
    benefits: [
      "Sistema inmunológico resistente y saludable","Contribuye en tratamiento de tos y asma","Ideal para convalecientes y débiles","Disminuye fatiga y aumenta libido","Mejora desempeño físico","Protege hígado y riñones"
    ],
    dosage: "2 cápsulas cada 8 horas o 1-2 cápsulas 2 veces al día con comidas",
    precautions: "Contraindicado con anticoagulantes. Evitar en cáncer mielógeno. Precaución en próstata.",
    ingredients: "Cordyceps sinensis",
    presentation: "Frasco x 100 cápsulas",
    registroSanitario: "R.S. PNE-1324",
    conditions: ["inmunidad","respiratorio","energia","prostata","deportistas"]
  },
  chitosan: {
    name: "CHITOSA QUITOSANO", codigo: "A07", category: "suplementos",
    priceAfiliado: 158.50, pricePublico: 206.05, puntos: 34.5,
    benefits: ["Elimina toxinas del cuerpo","Reduce absorción de colesterol y glucosa","Coadyuvante en reducción de peso","Limpia sistema digestivo","Actúa como fibra reduciendo grasa"],
    dosage: "500mg: 2 cápsulas 30 min antes de cada comida",
    precautions: "No administrar en alérgicos a crustáceos. Tomar mucha agua.",
    ingredients: "Quitosano (caparazón de crustáceos)",
    presentation: "Frasco x 100 cápsulas",
    registroSanitario: "R.S. PNE-1465",
    conditions: ["peso","colesterol","gastritis","detox","diabetes"]
  },
  espirulina: {
    name: "ESPIRULINA", codigo: "A08", category: "suplementos",
    priceAfiliado: 108.00, pricePublico: 140.40, puntos: 23.5,
    benefits: ["Alto contenido de proteína vegetal","Mejora sistema inmunológico","Incrementa energía y memoria","Previene anemia","Antioxidante"],
    dosage: "250mg: 3-6 comprimidos al día con las comidas",
    precautions: "Puede causar reacciones alérgicas. Embarazo consultar médico.",
    ingredients: "Spirulina platensis",
    presentation: "Frasco x 100 comprimidos",
    registroSanitario: "R.S. PNE-1466",
    conditions: ["energia","anemia","niños","diabetes","vegetarianos","inmunidad"]
  },
  zinc: {
    name: "ZINC PROTEIN", codigo: "A13", category: "suplementos",
    priceAfiliado: 50.50, pricePublico: 65.65, puntos: 11,
    benefits: ["Fortalece defensas","Piel, pelo y uñas","Crecimiento y desarrollo neurológico","Antioxidante","Falta de apetito"],
    dosage: "3 cápsulas juntas por la noche",
    precautions: "No tomar con ciertos medicamentos. Separar 2 horas.",
    ingredients: "Gluconato de zinc, Vitamina C, Proteína",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. DE-2791",
    conditions: ["inmunidad","piel","niños","prostata","fertilidad","crecimiento"]
  },
  selenio: {
    name: "SELENIO PLUS", codigo: "A73", category: "suplementos",
    priceAfiliado: 87.00, pricePublico: 113.10, puntos: 19,
    benefits: ["Mineral anticancerígeno y antienvejecimiento","Antioxidante","Refuerza sistema inmune","Protege de enfermedades cardiovasculares"],
    dosage: "22μg: 2 cápsulas a las 10am y 2 a las 4pm",
    precautions: "No en embarazadas/lactantes. Vitamina C disminuye absorción.",
    ingredients: "Selenio orgánico, Vitamina E",
    presentation: "Frasco x 100 cápsulas",
    registroSanitario: "R.S. DE-3674",
    conditions: ["vph","cancer","tiroides","herpes","lupus","inmunidad"]
  },
  aceiteShaji: {
    name: "ACEITE SEMILLA DE SHAJI", codigo: "A32", category: "suplementos",
    priceAfiliado: 200.00, pricePublico: 260.00, puntos: 34,
    benefits: ["Cuidado del corazón","Reduce grasa en sangre","Trastornos gastrointestinales","Cardioprotector","Rico en Omega 6 y Omega 3"],
    dosage: "1 cápsula después almuerzo y 1 después cena",
    precautions: "Puede causar heces amarillentas (normal)",
    ingredients: "Aceite de espino amarillo, Vitamina E",
    presentation: "Frasco x 60 cápsulas blandas 500mg",
    registroSanitario: "R.S. PNE-1691",
    conditions: ["gastritis","cardiovascular","piel"]
  },
  teTianshi: {
    name: "TÉ TIANSHI", codigo: "A05", category: "bebidas",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: ["Desintoxica, limpia y regula funciones","Permite mejor asimilación de nutrientes","Refuerza las defensas","Reduce colesterol"],
    dosage: "1 sobre en 1 litro de agua; tomar durante el día (no después de 6pm)",
    precautions: "No tomar después de 6pm por efecto diurético",
    ingredients: "Mezcla de hierbas chinas",
    presentation: "Caja x 40 sobres",
    registroSanitario: "R.S. Q3305811E NATAPR",
    conditions: ["detox","riñones","prostata","colesterol"]
  },
  teMillenario: {
    name: "TÉ MILENARIO", codigo: "A39", category: "bebidas",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: ["Elimina grasa y mejora metabolismo","Reducción de peso","Ayuda sistema digestivo","Propiedades diuréticas"],
    dosage: "1 sobre en 1 litro; tomar durante el día",
    precautions: "Evitar con anticoagulantes",
    ingredients: "7 hierbas medicinales chinas",
    presentation: "Caja x 40 sobres",
    registroSanitario: "R.S. Q1600112E NATAPR",
    conditions: ["peso","detox","riñones","colesterol","digestion"]
  },
  fibraTabletas: {
    name: "FIBRA TIENS TABLETAS", codigo: "A86", category: "suplementos",
    priceAfiliado: 106.00, pricePublico: 137.80, puntos: 18,
    benefits: ["Mejora salud intestinal","Reduce azúcar y grasa","Previene estreñimiento"],
    dosage: "Tabletas masticables: 2-4 al día",
    precautions: "Tomar con agua abundante",
    ingredients: "Fibra de avena, manzana y jujube",
    presentation: "Frasco tabletas masticables",
    registroSanitario: "R.S. PNE-1687",
    conditions: ["digestion","peso","estreñimiento"]
  },
  fibraPrebiotica: {
    name: "BEBIDA FIBRA PREBIÓTICA", codigo: "A89", category: "suplementos",
    priceAfiliado: 165.00, pricePublico: 214.50, puntos: 24,
    benefits: ["Fibra prebiótica soluble","Reduce liberación de azúcares","Mantiene colesterol","Efecto saciante"],
    dosage: "1-2 sobres al día disueltos en agua o jugo",
    precautions: "Mayores de 18 años. Tomar 2L agua",
    ingredients: "Inulina, GOS, MOS, Xilitol, Betaglucano",
    presentation: "Caja x 30 sobres polvo oral",
    registroSanitario: "R.S. DE-3261",
    conditions: ["digestion","estreñimiento","peso","detox"]
  },
  fosSyrup: {
    name: "FOS SYRUP", codigo: "A74", category: "suplementos",
    priceAfiliado: 29.50, pricePublico: 38.35, puntos: 5,
    benefits: ["Endulzante natural con efectos prebióticos","Flora bacteriana saludable","Menos calorías que azúcar"],
    dosage: "1-2 cucharaditas al día",
    precautions: "Apto para diabéticos. No exceder consumo",
    ingredients: "Fructooligosacáridos (FOS)",
    presentation: "Frasco jarabe 275g",
    registroSanitario: "R.S. F5612819E NATAPR",
    conditions: ["digestion","niños","detox","diabetes"]
  },
  cordycafe: {
    name: "CORDYCAFE", codigo: "A75", category: "bebidas",
    priceAfiliado: 53.00, pricePublico: 68.90, puntos: 9,
    benefits: ["Energético y reparador","Fortalece defensas","Mejora humor y concentración"],
    dosage: "1 sachet en agua caliente (mañanas)",
    precautions: "Contiene cafeína. No después de 4pm",
    ingredients: "Café arábico + Cordyceps",
    presentation: "Caja x 12 sachets",
    registroSanitario: "R.S. Q1004419E NATAPR",
    conditions: ["energia","concentracion","inmunidad"]
  },
  tocolecic: {
    name: "TOCOLECIC", codigo: "A11", category: "suplementos",
    priceAfiliado: 133.00, pricePublico: 172.90, puntos: 29,
    benefits: ["Vitalidad","Antioxidante Vitamina E","Funciones cerebrales, concentración","Reduce colesterol"],
    dosage: "1-2 cápsulas al día con comidas",
    precautions: "Evitar con anticoagulantes",
    ingredients: "Vitamina E, Lecitina, Betacaroteno",
    presentation: "Frasco cápsulas blandas",
    registroSanitario: "R.S. PNE-1351",
    conditions: ["energia","memoria","cardiovascular","antioxidante"]
  },
  extractoUva: {
    name: "EXTRACTO DE UVA TIANSHI", codigo: "A09", category: "suplementos",
    priceAfiliado: 174.50, pricePublico: 226.85, puntos: 38,
    benefits: ["Fortalece cardiovascular","Antioxidante resveratrol","Refuerza vasos sanguíneos"],
    dosage: "1-2 cápsulas al día",
    precautions: "Con anticoagulantes puede retardar coagulación",
    ingredients: "Extracto de semilla de uva",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. PNE-1505",
    conditions: ["cardiovascular","antioxidante","vista"]
  },
  tiensEnergy: {
    name: "TIENS ENERGY VITAMINA C", codigo: "A92", category: "bebidas",
    priceAfiliado: 123.00, pricePublico: 159.90, puntos: 20,
    benefits: ["Refuerza sistema inmune","Reduce fatiga","Tecnología liposomal"],
    dosage: "1 sobre antes de actividad física o cuando necesite energía",
    precautions: "No exceder 2 sobres al día",
    ingredients: "Vitamina C (liposomal), CitriSlim",
    presentation: "Caja sobres solución oral",
    registroSanitario: "R.S. DE-4291",
    conditions: ["energia","deportistas","inmunidad"]
  },
  colageno: {
    name: "COLÁGENO FORTE + GINSENG", codigo: "A93", category: "suplementos",
    priceAfiliado: 117.00, pricePublico: 152.10, puntos: 17,
    benefits: ["Huesos, músculos y piel","Mejora hidratación de piel","Previene artrosis y sarcopenia","Con ginseng"],
    dosage: "1 sobre al día en ayunas o antes de dormir",
    precautions: "Consultar si alérgico a pescado/bovino",
    ingredients: "Colágeno hidrolizado I y III, Vitamina C, Ginseng, Ácido hialurónico",
    presentation: "Caja x 30 sobres solución oral",
    registroSanitario: "R.S. DE-4370",
    conditions: ["piel","articulaciones","menopausia","osteoporosis"]
  },
  feFolic: {
    name: "TIENS FE FOLIC", codigo: "A94", category: "suplementos",
    priceAfiliado: 83.00, pricePublico: 107.90, puntos: 14,
    benefits: ["Formación de glóbulos rojos","Salud del sistema nervioso","Embarazo saludable","Energía"],
    dosage: "1-2 cápsulas al día con comidas",
    precautions: "No con Calcio/Zinc al mismo tiempo",
    ingredients: "Hierro, Ácido fólico, B12, Vitamina C",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. DE-4778",
    conditions: ["anemia","embarazo","energia","fertilidad"]
  },
  toallasAiriz: {
    name: "TOALLAS AIRIZ SET COMPLETO", codigo: "F17", category: "cuidadoPersonal",
    priceAfiliado: 66.00, pricePublico: 85.80, puntos: 8,
    benefits: ["Tecnología de oxígeno activo e ión negativo","Previenen bacterias dañinas","8 capas de protección","Hipoalergénicas"],
    dosage: "Usar durante período menstrual. Cambiar cada 4-6 horas",
    precautions: "Cambiar regularmente. Mantener en lugar seco.",
    ingredients: "Aniones naturales y extractos de hierbas",
    presentation: "Set completo (Día, Noche, Protector Diario)",
    registroSanitario: "F17 NSOA00056-11PE, F17-1 NSOA00055-11PE, F17-2 NSOA00053-11PE",
    conditions: ["quistes","infecciones","salud-femenina"]
  },
  pastaDental: {
    name: "PASTA DENTAL HERBAL ORECARE", codigo: "F18", category: "cuidadoPersonal",
    priceAfiliado: 27.50, pricePublico: 35.75, puntos: 6,
    benefits: ["Previene caries","Protege esmalte dental","Evita placa y sarro","Extractos naturales"],
    dosage: "Usar 2-3 veces al día",
    precautions: "No ingerir. Mantener fuera del alcance de niños pequeños",
    ingredients: "Extractos de hierbas chinas, mentol natural",
    presentation: "Tubo 150g",
    registroSanitario: "R.S. NSOC43496-19PE",
    conditions: ["salud-bucal"]
  },
  pastaBlanqueadora: {
    name: "PASTA BLANQUEADORA HERBAL 5", codigo: "F24", category: "cuidadoPersonal",
    priceAfiliado: 30.00, pricePublico: 39.00, puntos: 6.5,
    benefits: ["Tecnología de blanqueamiento","Elimina manchas","Protección a largo plazo","No daña esmalte"],
    dosage: "Usar 2-3 veces al día",
    precautions: "No ingerir",
    ingredients: "5 hierbas chinas: Bletilla, Paeonia, Imperata, Oldenlandia, Anthemis",
    presentation: "Tubo",
    registroSanitario: "R.S. NSOC53329-22PE",
    conditions: ["salud-bucal"]
  }
};

// --- Alias aceptados para claves de tratamientos (evita errores por nombres abreviados) ---
const KEY_ALIAS = {
  fos: "fosSyrup",
  viokalPlus: "vitaPlus",
  aceiteDeShaji: "aceiteShaji",
  te: "teTianshi"
};

// --- Tratamientos ampliados (10+) ---
const TREATMENTS = [
  {name:"Osteoporosis Avanzado", icon:"🦴",
   products:["viokal","colageno","totalFlex","teTianshi"],
   duration:"6-12 meses", tips:"Ejercicio de bajo impacto, exposición solar 15 minutos diarios.",
   protocol:"Viokal 1/día + Colágeno 1/día + Total Flex 3-0-3 + Té Tianshi 1L/día"},
  {name:"Control de Azúcar y Peso", icon:"🩸",
   products:["jiaogulan","viokalDiet","teMillenario","espirulina"],
   duration:"Continuo con control médico", tips:"Dieta baja en carbohidratos simples. Monitoreo de glucosa.",
   protocol:"Jiaogulan 2-2-2 + Viokal Diet 1/día + Té Milenario 1L + Espirulina 2-2-2"},
  {name:"Sistema Inmune Fuerte", icon:"🛡️",
   products:["cordyceps","zinc","selenio","espirulina"],
   duration:"4-8 semanas", tips:"Dormir 7-8h, evitar estrés y azúcar refinada.",
   protocol:"Cordyceps 2-2-2 + Zinc 3 noche + Selenio 2-2 + Espirulina 2-2-2"},
  {name:"Detox & Digestión", icon:"🌿",
   products:["fosSyrup","fibraPrebiotica","teTianshi","chitosan"],
   duration:"4-8 semanas", tips:"Agua 2-3L/día; frutas y verduras a diario.",
   protocol:"FOS 1-2 cdta/día + Fibra 1-2 sobres + Té Tianshi 1L + Chitosan 2-2-2 antes de comidas"},
  {name:"Salud Cardiovascular", icon:"❤️",
   products:["extractoUva","aceiteShaji","teMillenario"],
   duration:"Uso continuo", tips:"Ejercicio aeróbico 30 min, controlar presión.",
   protocol:"Uva 1-1 + Shaji 1-1 + Té Milenario 1L/día"},
  {name:"Energía y Rendimiento", icon:"⚡",
   products:["tiensEnergy","cordyceps","espirulina"],
   duration:"8 semanas", tips:"Hidratación adecuada y descanso.",
   protocol:"Tiens Energy 1 sobre pre-entreno + Cordyceps 2-2-2 + Espirulina 2-2-2"},
  {name:"Cuidado Femenino Integral", icon:"🌸",
   products:["toallasAiriz","colageno","viokal"],
   duration:"3-6 meses", tips:"Ropa de algodón; cambiar toallas cada 4-6h.",
   protocol:"Airiz uso continuo + Colágeno 1/día + Viokal 1/día"},
  {name:"Próstata Saludable", icon:"🫘",
   products:["cordyceps","zinc","teTianshi"],
   duration:"3-6 meses", tips:"Evitar alcohol y picantes. Control PSA.",
   protocol:"Cordyceps 2-2-2 + Zinc 3 noche + Té Tianshi 1L/día"},
  {name:"Belleza y Piel Joven", icon:"✨",
   products:["colageno","tocolecic","espirulina"],
   duration:"3-6 meses", tips:"Protección solar diaria y agua 2L.",
   protocol:"Colágeno 1/día + Tocolecic 1-0-1 + Espirulina 2-2-2"},
  {name:"Memoria y Concentración", icon:"🧠",
   products:["viokalLecitina","tocolecic","zinc"],
   duration:"10-12 semanas", tips:"Dormir 7-8h y pausas activas.",
   protocol:"Viokal Lecitina según indicación + Tocolecic 1-0-1 + Zinc 3 noche"},
  {name:"Hígado Graso", icon:"🫀",
   products:["chitosan","jiaogulan","teTianshi"],
   duration:"4-6 meses", tips:"Evitar alcohol y grasas trans.",
   protocol:"Chitosan 2-2-2 antes de comidas + Jiaogulan 2-2-2 + Té 1L/día"},
  {name:"Salud Bucal Integral", icon:"🦷",
   products:["pastaDental","pastaBlanqueadora","zinc"],
   duration:"Continuo", tips:"Cepillado y seda dental diaria.",
   protocol:"Orecare 2-3/día + Blanqueadora 2-3/día + Zinc 3 noche"}
];

// --- Estado ---
let showPublic = false;
let selectedKey = null;

// --- Utilitarios ---
const q = s => document.querySelector(s);
const el = (tag, cls) => { const n = document.createElement(tag); if(cls) n.className = cls; return n; };
const money = v => "S/ " + v.toFixed(2);

// --- UI ---
const lista = q("#lista");
const detalle = q("#detalle");
const contador = q("#contador");
const inputBuscar = q("#buscar");
const selCat = q("#categoria");
const selCond = q("#condicion");
const precioToggle = q("#precioToggle");

precioToggle.addEventListener("click", (e)=>{
  if(e.target.tagName !== "BUTTON") return;
  [...precioToggle.querySelectorAll("button")].forEach(b=>b.classList.remove("active"));
  e.target.classList.add("active");
  showPublic = e.target.dataset.mode === "publico";
  renderList();
  renderDetail(selectedKey);
  renderTreatments();
});

q("#tabProductos").addEventListener("click", ()=>{
  q("#tabProductos").classList.add("tab--active");
  q("#tabTratamientos").classList.remove("tab--active");
  document.querySelector(".grid").style.display = "grid";
  q("#vistaTratamientos").style.display = "none";
  q("#controls").style.display = "block";
});

q("#tabTratamientos").addEventListener("click", ()=>{
  q("#tabTratamientos").classList.add("tab--active");
  q("#tabProductos").classList.remove("tab--active");
  document.querySelector(".grid").style.display = "none";
  q("#vistaTratamientos").style.display = "block";
  q("#controls").style.display = "block";
  renderTreatments();
});

// --- Filtro / Buscador (en tiempo real) ---
[inputBuscar, selCat, selCond].forEach(ctrl=>{
  ctrl.addEventListener("input", ()=>renderList());
  ctrl.addEventListener("change", ()=>renderList());
});

// --- Filtrado ---
function getFiltered(){
  const txt = inputBuscar.value.trim().toLowerCase();
  const cat = selCat.value;
  const cond = selCond.value;
  const entries = Object.entries(PRODUCTS);
  const res = entries.filter(([k,p])=>{
    const byCat = (cat==="todos") || p.category===cat;
    const byCond = (!cond) || (p.conditions && p.conditions.includes(cond));
    let byText = true;
    if(txt){
      const haystack = (p.name+" "+p.codigo+" "+(p.benefits||[]).join(" ")).toLowerCase();
      byText = haystack.includes(txt);
    }
    return byCat && byCond && byText;
  });
  // alfabético por nombre
  res.sort((a,b)=>a[1].name.localeCompare(b[1].name,'es'));
  return res;
}

// --- Render listado ---
function renderList(){
  const items = getFiltered();
  lista.innerHTML = "";
  contador.textContent = `Resultados: ${items.length} producto(s)`;
  items.forEach(([key,p])=>{
    const card = el("div","item"+(selectedKey===key?" item--active":""));
    const header = el("div");
    const code = el("span","pill"); code.textContent=p.codigo;
    const pts = el("span","pill"); pts.textContent = `${p.puntos} pts`;
    header.append(code," ",pts);
    const title = el("h3"); title.className="title"; title.textContent = p.name;
    const price = el("div","price"); price.textContent = money(showPublic?p.pricePublico:p.priceAfiliado);
    const tags = el("div","chips");
    (p.benefits||[]).slice(0,2).forEach(b=>{
      const t=el("span"); t.textContent = "✓ "+b; tags.appendChild(t);
    });
    const actions = el("div");
    const btnShare = el("button","btn btn-green"); btnShare.innerHTML="📲 WhatsApp";
    btnShare.addEventListener("click", (ev)=>{ev.stopPropagation(); shareProduct(key)});
    const btnPdf = el("button","btn btn-blue"); btnPdf.innerHTML="📄 PDF";
    btnPdf.addEventListener("click", (ev)=>{ev.stopPropagation(); pdfProduct(key)});
    actions.append(btnShare," ",btnPdf);

    card.append(header,title,price,tags,actions);
    card.addEventListener("click", ()=>{ selectedKey=key; renderList(); renderDetail(key); });
    lista.appendChild(card);
  });
  if(!items.length){ detalle.innerHTML = '<div class="muted">Sin resultados</div>'; }
}

// --- Render detalle ---
function renderDetail(key){
  if(!key){ detalle.innerHTML = '<div class="muted">Selecciona un producto</div>'; return; }
  const p = PRODUCTS[key];
  if(!p){ detalle.innerHTML = '<div class="muted">Producto no encontrado</div>'; return; }
  const wrapper = el("div");
  const code = el("span","pill"); code.textContent=p.codigo;
  const h = el("h2"); h.textContent = p.name;
  const price = el("div","price"); price.textContent = money(showPublic?p.pricePublico:p.priceAfiliado);
  const pres = el("div","muted"); pres.textContent = p.presentation;
  wrapper.append(code,h,price,pres);

  const secIng = el("div","section"); secIng.innerHTML = "<h3>🧪 Ingredientes</h3><div>"+(p.ingredients||"")+"</div>";
  const secBen = el("div","section"); secBen.innerHTML = "<h3>✨ Beneficios</h3><ul>"+(p.benefits||[]).map(b=>"<li>"+b+"</li>").join("")+"</ul>";
  const secDos = el("div","section"); secDos.innerHTML = "<h3>💊 Dosificación</h3><div>"+(p.dosage||"")+"</div>";
  const secPre = el("div","section"); secPre.innerHTML = "<h3>⚠️ Precauciones</h3><div>"+(p.precautions||"")+"</div>";
  const secCon = el("div","section"); secCon.innerHTML = "<h3>🎯 Ideal para</h3><div class='chips'>"+(p.conditions||[]).map(c=>"<span>"+c+"</span>").join("")+"</div>";

  const actions = el("div"); actions.style.marginTop = "8px";
  const btnShare = el("button","btn btn-green"); btnShare.innerHTML="📲 Compartir WhatsApp";
  btnShare.addEventListener("click", ()=>shareProduct(key));
  const btnPdf = el("button","btn btn-blue"); btnPdf.innerHTML="📄 PDF";
  btnPdf.addEventListener("click", ()=>pdfProduct(key));
  actions.append(btnShare," ",btnPdf);

  detalle.innerHTML = "";
  detalle.append(wrapper,secIng,secBen,secDos,secPre,secCon,actions);
}

// --- WhatsApp share ---
function shareProduct(key){
  const p = PRODUCTS[key];
  const price = money(showPublic?p.pricePublico:p.priceAfiliado);
  const tipo = showPublic? "Público":"Afiliado";
  let msg = `🌟 *PRODUCTO TIENS PERÚ* 🌟\n\n*${p.name}*\n📝 Código: ${p.codigo}\n💰 Precio ${tipo}: ${price}\n⭐ Puntos: ${p.puntos}\n📦 Presentación: ${p.presentation}\n\n✨ *BENEFICIOS:*\n`;
  (p.benefits||[]).forEach(b=>msg += "• "+b+"\n");
  msg += `\n💊 *DOSIFICACIÓN:*\n${p.dosage || ""}\n\n⚠️ *PRECAUCIONES:*\n${p.precautions||""}\n\n✅ *Guía TIENS Perú*`;
  const url = "https://wa.me/?text="+encodeURIComponent(msg);
  window.open(url,"_blank");
}

// --- PDF producto (edición pro) ---
function pdfProduct(key){
  const p = PRODUCTS[key];
  const price = money(showPublic?p.pricePublico:p.priceAfiliado);
  const tipo = showPublic? "Público":"Afiliado";
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${p.name} - Guía TIENS Perú</title>
  <style>
    body{font-family:Arial,Helvetica,sans-serif;margin:28px;color:#0f172a}
    .hero{background:linear-gradient(90deg,#10b981,#2563eb);color:#fff;border-radius:16px;padding:24px}
    h1{margin:0;font-size:26px} .sub{opacity:.95;margin-top:4px}
    .code{display:inline-block;background:#e0e7ff;color:#3730a3;padding:6px 12px;border-radius:999px;font-weight:800}
    .price{font-size:28px;color:#7c3aed;font-weight:900;margin:10px 0}
    .muted{color:#475569}
    .sec{margin:16px 0;padding:16px;border-left:6px solid #10b981;background:#f0fdf4;border-radius:8px}
    .sec.blue{border-color:#2563eb;background:#eff6ff}
    .sec.purple{border-color:#7c3aed;background:#f5f3ff}
    ul{margin:8px 0 0 18px}
    footer{margin-top:28px;border-top:2px solid #e5e7eb;padding-top:12px;text-align:center;color:#64748b}
    @media print {.no-print{display:none}}
  </style></head><body>
  <div class="hero">
    <h1>🌟 TIENS PERÚ 🌟</h1>
    <div class="sub">Catálogo Oficial de Productos</div>
  </div>
  <div style="text-align:center;margin:22px 0 6px 0">
    <span class="code">${p.codigo}</span>
    <h2 style="margin:8px 0 2px 0">${p.name}</h2>
    <div class="price">Precio ${tipo}: ${price}</div>
    <div class="muted">⭐ ${p.puntos} puntos | 📦 ${p.presentation}</div>
  </div>
  <div class="sec">
    <h3>✨ Beneficios</h3>
    <ul>${(p.benefits||[]).map(b=>`<li>${b}</li>`).join("")}</ul>
  </div>
  <div class="sec blue">
    <h3>💊 Dosificación</h3>
    <div>${p.dosage||""}</div>
  </div>
  <div class="sec purple">
    <h3>🧪 Ingredientes</h3>
    <div>${p.ingredients||""}</div>
  </div>
  <div class="sec" style="border-color:#f59e0b;background:#fef3c7">
    <h3>⚠️ Precauciones</h3>
    <div>${p.precautions||""}</div>
  </div>
  <footer>✅ Guía TIENS Perú • Productos originales con garantía</footer>
  <script>window.print()</script>
  </body></html>`;
  const w = window.open("","_blank");
  w.document.write(html);
  w.document.close();
}

// --- Tratamientos view ---
function renderTreatments(){
  const host = document.querySelector("#listaTratamientos");
  host.innerHTML = "";
  const cards = TREATMENTS.map((t)=>{
    // resolver alias de claves
    const prods = t.products.map(pk => PRODUCTS[KEY_ALIAS[pk]||pk]).filter(Boolean);
    let totalA = 0, totalP = 0;
    prods.forEach(p=>{ totalA += p.priceAfiliado; totalP += p.pricePublico; });
    const price = showPublic? totalP: totalA;
    const card = el("div","item");
    const head = el("div"); head.innerHTML = `<h3 style="margin:.2rem 0;color:#1d4ed8">${t.icon} ${t.name}</h3>`;
    const cost = el("div","muted"); cost.innerHTML = `<strong>${showPublic? "Público":"Afiliado"}:</strong> ${money(price)} / set`;
    const list = el("div"); list.innerHTML = `<div class="chips">${prods.map(p=>`<span>${p.codigo}</span>`).join("")}</div>`;
    const proto = el("div","section"); proto.innerHTML = `<h3>📋 Protocolo</h3><div>${t.protocol}</div>`;
    const horarios = el("div","section"); horarios.innerHTML = `<h3>💡 Consejos y duración</h3><div>${t.tips} • <em>${t.duration}</em></div>`;
    const btns = el("div"); const b1 = el("button","btn btn-green"); b1.textContent="Compartir WhatsApp";
    b1.addEventListener("click", ()=>shareTreatment(t));
    const b2 = el("button","btn btn-blue"); b2.textContent="PDF";
    b2.addEventListener("click", ()=>pdfTreatment(t));
    btns.append(b1," ",b2);
    card.append(head,cost,list,proto,horarios,btns);
    return card;
  });
  cards.forEach(c=>host.appendChild(c));
}

function shareTreatment(t){
  const prods = t.products.map(pk => PRODUCTS[KEY_ALIAS[pk]||pk]).filter(Boolean);
  let totalA=0,totalP=0; prods.forEach(p=>{ totalA+=p.priceAfiliado; totalP+=p.pricePublico; });
  const price = showPublic? totalP: totalA;
  let msg = `🌟 *TRATAMIENTO TIENS PERÚ* 🌟\n\n${t.icon} *${t.name}*\n`;
  msg += `💰 *Precio ${showPublic? "Público":"Afiliado"}:* ${money(price)}\n`;
  msg += `🧩 *Productos:* ${prods.map(p=>p.name+" ("+p.codigo+")").join(", ")}\n\n`;
  msg += `📋 *Protocolo:*\n${t.protocol}\n\n`;
  msg += `⏱️ *Duración:* ${t.duration}\n💡 *Consejos:* ${t.tips}\n\n✅ *Guía TIENS Perú*`;
  const url = "https://wa.me/?text="+encodeURIComponent(msg);
  window.open(url,"_blank");
}

function pdfTreatment(t){
  const prods = t.products.map(pk => PRODUCTS[KEY_ALIAS[pk]||pk]).filter(Boolean);
  let totalA=0,totalP=0; prods.forEach(p=>{ totalA+=p.priceAfiliado; totalP+=p.pricePublico; });
  const price = showPublic? totalP: totalA;
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${t.name} - Guía TIENS Perú</title>
  <style>
    body{font-family:Arial,Helvetica,sans-serif;margin:28px;color:#0f172a}
    .hero{background:linear-gradient(90deg,#10b981,#2563eb);color:#fff;border-radius:16px;padding:24px}
    h1{margin:0;font-size:26px} .sub{opacity:.95;margin-top:4px}
    .sec{margin:16px 0;padding:16px;border-left:6px solid #10b981;background:#f0fdf4;border-radius:8px}
    .chips span{display:inline-block;margin:2px;background:#e0e7ff;color:#3730a3;border-radius:999px;padding:4px 10px;font-weight:800}
    footer{margin-top:28px;border-top:2px solid #e5e7eb;padding-top:12px;text-align:center;color:#64748b}
  </style></head><body>
  <div class="hero"><h1>🌟 TIENS PERÚ 🌟</h1><div class="sub">Protocolo de Tratamiento</div></div>
  <h2 style="margin:18px 0 8px 0">${t.icon} ${t.name}</h2>
  <div><strong>Precio ${showPublic? "Público":"Afiliado"}:</strong> ${money(price)}</div>
  <div class="sec">
    <h3>📦 Productos incluidos</h3>
    <div class="chips">${prods.map(p=>`<span>${p.codigo} ${p.name}</span>`).join("")}</div>
  </div>
  <div class="sec"><h3>📋 Protocolo</h3><div>${t.protocol}</div></div>
  <div class="sec"><h3>⏱️ Duración & Consejos</h3><div>${t.duration} • ${t.tips}</div></div>
  <footer>✅ Guía TIENS Perú • Productos originales con garantía</footer>
  <script>window.print()</script>
  </body></html>`;
  const w = window.open("","_blank"); w.document.write(html); w.document.close();
}

// --- Inicialización ---
window.addEventListener("DOMContentLoaded", ()=>{
  if("serviceWorker" in navigator){ navigator.serviceWorker.register("./sw.js").catch(()=>{}); }
  renderList();
});
