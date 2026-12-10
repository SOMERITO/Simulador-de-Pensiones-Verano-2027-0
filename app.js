/**
 * Datos oficiales del Simulador de Pensiones Verano 2027-0 (UPC)
 * Fuentes:
 * - Resolución Directoral DAF-374-2026 (Pregrado EPE y Working Student EPE)
 * - Resolución Directoral DAF-375-2026 (Pregrado Regular y Working Student Pregrado)
 * - Calendario Académico Pregrado - Curso de Verano 2027
 * - Calendario Académico EPE - Curso de Verano 2027
 */
window.SIMULADOR_DATA = (function () {
  "use strict";

  const MATRICULA = 182.5;

  const CALENDARIOS = {
    pregrado: {
      nombre: "Calendario de Pagos Pregrado Verano 2027",
      boletas: [
        { codigo: "B1", numero: 1, publicacion: "03/12/2026", vencimiento: "16/12/2026", sinMora: true },
        { codigo: "B2", numero: 2, publicacion: "15/01/2027", vencimiento: "22/01/2027", sinMora: false },
        { codigo: "B3", numero: 3, publicacion: "12/02/2027", vencimiento: "19/02/2027", sinMora: false }
      ],
      devolucion: "Del 18 de enero al 26 de febrero de 2027",
      notaCuota1: "La cuota 1 no tiene recargos por moras o gastos administrativos.",
      urlDevolucion: "https://explora.upc.edu.pe/77774-devolucion-de-pagos/como-solicito-una-devolucion-de-pago"
    },
    epe: {
      nombre: "Calendario de Pagos EPE Verano 2027",
      boletas: [
        { codigo: "B1", numero: 1, publicacion: "03/12/2026", vencimiento: "17/12/2026", sinMora: true },
        { codigo: "B2", numero: 2, publicacion: "15/01/2027", vencimiento: "22/01/2027", sinMora: false },
        { codigo: "B3", numero: 3, publicacion: "12/02/2027", vencimiento: "19/02/2027", sinMora: false }
      ],
      devolucion: "Del 27 de enero al 04 de marzo de 2027",
      notaCuota1: "La cuota 1 no tiene recargos por moras o gastos administrativos.",
      urlDevolucion: "https://explora.upc.edu.pe/77774-devolucion-de-pagos/como-solicito-una-devolucion-de-pago"
    }
  };

  const NOTA_PRONABEC =
    "DAF-472-2024: Los beneficiarios Pronabec activos podrán realizar el pago en base a la categoría H5, siempre y cuando hayan sido beneficiarios activos en la matrícula del periodo 2026-02.";

  // Tablas de categorías de Pregrado Regular (DAF-375-2026) — cuota1 = 1.2 créditos
  const TABLAS_PREGRADO = {
    MINERA_BIOMEDICA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1762.8, costoCredito: 1469.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1461.6, costoCredito: 1218.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1244.4, costoCredito: 1037.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 1072.8, costoCredito: 894.0 },
      { id: "U5", label: "U5 (A-B-C-D)", cuota1: 849.6, costoCredito: 708.0 },
      { id: "H5", label: "H5 (A)", cuota1: 726.0, costoCredito: 605.0 }
    ],
    ODONTO_VET: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1689.6, costoCredito: 1408.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1405.2, costoCredito: 1171.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1196.4, costoCredito: 997.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 1030.8, costoCredito: 859.0 },
      { id: "U5", label: "U5 (A-B-C-D)", cuota1: 817.2, costoCredito: 681.0 },
      { id: "H5", label: "H5 (A)", cuota1: 697.2, costoCredito: 581.0 }
    ],
    CONTA_FARMACIA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1527.6, costoCredito: 1273.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1273.2, costoCredito: 1061.0 },
      { id: "S5", label: "S5 (A)", cuota1: 1082.4, costoCredito: 902.0 },
      { id: "T5", label: "T5 (A)", cuota1: 933.6, costoCredito: 778.0 },
      { id: "U5", label: "U5 (A)", cuota1: 736.8, costoCredito: 614.0 },
      { id: "X5*", label: "X5* (A-B-C-D)", cuota1: 1029.6, costoCredito: 858.0 },
      { id: "Y5*", label: "Y5* (A-B-C-D)", cuota1: 774.0, costoCredito: 645.0 },
      { id: "Z5*", label: "Z5* (A-B-C-D)", cuota1: 574.8, costoCredito: 479.0 },
      { id: "H5", label: "H5 (A)", cuota1: 489.6, costoCredito: 408.0 }
    ],
    CIVIL: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1542.0, costoCredito: 1285.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1285.2, costoCredito: 1071.0 },
      { id: "S5", label: "S5 (A)", cuota1: 1090.8, costoCredito: 909.0 },
      { id: "T5", label: "T5 (A)", cuota1: 942.0, costoCredito: 785.0 },
      { id: "U5", label: "U5 (A)", cuota1: 746.4, costoCredito: 622.0 },
      { id: "X5*", label: "X5* (A-B-C-D)", cuota1: 1036.8, costoCredito: 864.0 },
      { id: "Y5*", label: "Y5* (A-B-C-D)", cuota1: 781.2, costoCredito: 651.0 },
      { id: "Z5*", label: "Z5* (A-B-C-D)", cuota1: 579.6, costoCredito: 483.0 },
      { id: "H5", label: "H5 (A)", cuota1: 495.6, costoCredito: 413.0 }
    ],
    MODA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1762.8, costoCredito: 1469.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1461.6, costoCredito: 1218.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1244.4, costoCredito: 1037.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 1072.8, costoCredito: 894.0 },
      { id: "H5", label: "H5 (A)", cuota1: 848.4, costoCredito: 707.0 }
    ],
    BIOLOGIA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1689.6, costoCredito: 1408.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1405.2, costoCredito: 1171.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1196.4, costoCredito: 997.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 1030.8, costoCredito: 859.0 },
      { id: "H5", label: "H5 (A)", cuota1: 814.8, costoCredito: 679.0 }
    ],
    DERECHO_ARQ: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1542.0, costoCredito: 1285.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1285.2, costoCredito: 1071.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1090.8, costoCredito: 909.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 942.0, costoCredito: 785.0 },
      { id: "U5", label: "U5 (A-B-C-D)", cuota1: 746.4, costoCredito: 622.0 },
      { id: "H5", label: "H5 (A)", cuota1: 636.0, costoCredito: 530.0 }
    ],
    MUSICA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1527.6, costoCredito: 1273.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1273.2, costoCredito: 1061.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1082.4, costoCredito: 902.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 933.6, costoCredito: 778.0 },
      { id: "H5", label: "H5 (A)", cuota1: 738.0, costoCredito: 615.0 }
    ],
    ENFERMERIA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1527.6, costoCredito: 1273.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1273.2, costoCredito: 1061.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1082.4, costoCredito: 902.0 },
      { id: "T5", label: "T5 (A)", cuota1: 933.6, costoCredito: 778.0 },
      { id: "U5", label: "U5 (A)", cuota1: 736.8, costoCredito: 614.0 },
      { id: "N5", label: "N5 (A-B-C-D)", cuota1: 655.2, costoCredito: 546.0 },
      { id: "X5", label: "X5 (A)", cuota1: 1029.6, costoCredito: 858.0 },
      { id: "Y5", label: "Y5 (A)", cuota1: 774.0, costoCredito: 645.0 },
      { id: "Z5", label: "Z5 (A)", cuota1: 574.8, costoCredito: 479.0 },
      { id: "F5", label: "F5 (A-B-C-D)", cuota1: 332.4, costoCredito: 277.0 },
      { id: "H5", label: "H5 (A)", cuota1: 322.8, costoCredito: 269.0 }
    ],
    TERAPIA_FISICA: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1527.6, costoCredito: 1273.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1273.2, costoCredito: 1061.0 },
      { id: "S5", label: "S5 (A)", cuota1: 1082.4, costoCredito: 902.0 },
      { id: "T5", label: "T5 (A)", cuota1: 933.6, costoCredito: 778.0 },
      { id: "U5", label: "U5 (A)", cuota1: 736.8, costoCredito: 614.0 },
      { id: "X5*", label: "X5* (A-B-C-D)", cuota1: 1029.6, costoCredito: 858.0 },
      { id: "Y5*", label: "Y5* (A-B-C-D)", cuota1: 332.4, costoCredito: 277.0 },
      { id: "Z5*", label: "Z5* (A)", cuota1: 574.8, costoCredito: 479.0 },
      { id: "5Z*", label: "5Z* (A-B-C-D)", cuota1: 332.4, costoCredito: 277.0 },
      { id: "H5", label: "H5 (A)", cuota1: 322.8, costoCredito: 269.0 }
    ],
    AMB_IND_ANI: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1527.6, costoCredito: 1273.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1273.2, costoCredito: 1061.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1082.4, costoCredito: 902.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 933.6, costoCredito: 778.0 },
      { id: "U5", label: "U5 (A-B-C-D)", cuota1: 736.8, costoCredito: 614.0 },
      { id: "Z5*", label: "Z5 (A)*", cuota1: 579.6, costoCredito: 483.0 },
      { id: "H5", label: "H5 (A)", cuota1: 631.2, costoCredito: 526.0 }
    ],
    MEDICINA: [
      { id: "A5", label: "A5 (A-D)", cuota1: 2144.4, costoCredito: 1787.0 },
      { id: "B5", label: "B5 (A-D)", cuota1: 1912.8, costoCredito: 1594.0 },
      { id: "C5", label: "C5 (A-D)", cuota1: 1609.2, costoCredito: 1341.0 },
      { id: "D5", label: "D5 (A-D)", cuota1: 1490.4, costoCredito: 1242.0 },
      { id: "H5", label: "H5 (A)", cuota1: 1448.4, costoCredito: 1207.0 }
    ],
    RESTANTES: [
      { id: "Q5", label: "Q5 (A-B-C-D)", cuota1: 1527.6, costoCredito: 1273.0 },
      { id: "R5", label: "R5 (A-B-C-D)", cuota1: 1273.2, costoCredito: 1061.0 },
      { id: "S5", label: "S5 (A-B-C-D)", cuota1: 1082.4, costoCredito: 902.0 },
      { id: "T5", label: "T5 (A-B-C-D)", cuota1: 933.6, costoCredito: 778.0 },
      { id: "U5", label: "U5 (A-B-C-D)", cuota1: 736.8, costoCredito: 614.0 },
      { id: "H5", label: "H5 (A)", cuota1: 631.2, costoCredito: 526.0 }
    ]
  };

  // Carreras de Pregrado Regular (18 específicas + 42 Anexo N°1 = 60 carreras)
  const CARRERAS_PREGRADO = [
    { codigo: "U03310469", nombre: "Ingeniería de Gestión Minera", tabla: "MINERA_BIOMEDICA", nota: "" },
    { codigo: "U03310709", nombre: "Ingeniería Biomédica", tabla: "MINERA_BIOMEDICA", nota: "" },
    { codigo: "U03310374", nombre: "Odontología", tabla: "ODONTO_VET", nota: "" },
    { codigo: "U03310375", nombre: "Medicina Veterinaria", tabla: "ODONTO_VET", nota: "" },
    {
      codigo: "U03310013",
      nombre: "Contabilidad y Administración",
      tabla: "CONTA_FARMACIA",
      nota: "* En los procesos de recategorización (X5*, Y5*, Z5*) no aplica para alumnos que realicen cambios de carrera a Contabilidad y Administración y cuya categoría de origen se encuentre entre Q y U."
    },
    {
      codigo: "U03310774",
      nombre: "Farmacia y Bioquímica",
      tabla: "CONTA_FARMACIA",
      nota: "* Las categorías X5*, Y5*, Z5* mantienen las restricciones de recategorización establecidas en la tabla."
    },
    {
      codigo: "U03310003",
      nombre: "Ingeniería Civil",
      tabla: "CIVIL",
      nota: "* En los procesos de recategorización (X5*, Y5*, Z5*) no aplica para alumnos que realicen cambio de carrera a Ingeniería Civil y cuya categoría de origen se encuentre entre Q y U."
    },
    { codigo: "U03310466", nombre: "Diseño y Gestión en Moda", tabla: "MODA", nota: "" },
    { codigo: "U03310411", nombre: "Biología", tabla: "BIOLOGIA", nota: "" },
    { codigo: "U03310016", nombre: "Derecho", tabla: "DERECHO_ARQ", nota: "" },
    { codigo: "U03310005", nombre: "Arquitectura", tabla: "DERECHO_ARQ", nota: "" },
    { codigo: "U03310429", nombre: "Música", tabla: "MUSICA", nota: "" },
    { codigo: "U03310787", nombre: "Enfermería", tabla: "ENFERMERIA", nota: "" },
    {
      codigo: "U03310384",
      nombre: "Terapia Física",
      tabla: "TERAPIA_FISICA",
      nota: "* En los procesos de recategorización (X5*, Y5*, Z5*, 5Z*) no aplica para alumnos que realicen cambio de carrera a Terapia Física y cuya categoría de origen se encuentre entre Q y U."
    },
    {
      codigo: "U03310460",
      nombre: "Ingeniería Ambiental",
      tabla: "AMB_IND_ANI",
      nota: "* Z5 (A): Aplica solo en la sede San Miguel para ingresantes del 2017-02 e ingresantes de Ingeniería Ambiental en la sede Villa del 2020-01."
    },
    {
      codigo: "U03310004",
      nombre: "Ingeniería Industrial",
      tabla: "AMB_IND_ANI",
      nota: "* Z5 (A): Aplica solo en la sede San Miguel para ingresantes del 2017-02 e ingresantes de Ingeniería Ambiental en la sede Villa del 2020-01."
    },
    {
      codigo: "U03310014",
      nombre: "Administración y Negocios Internacionales",
      tabla: "AMB_IND_ANI",
      nota: "* Z5 (A): Aplica solo en la sede San Miguel para ingresantes del 2017-02 e ingresantes de Ingeniería Ambiental en la sede Villa del 2020-01."
    },
    { codigo: "U03310373", nombre: "Medicina", tabla: "MEDICINA", nota: "" },
    // Anexo N°1: Lista de Carreras Restantes (42 carreras)
    { codigo: "U03310704", nombre: "Administración", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310712", nombre: "Administración y Ciencia de Datos para Negocios", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310008", nombre: "Administración y Finanzas", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310543", nombre: "Administración y Gerencia del Emprendimiento", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310010", nombre: "Administración y Marketing", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310444", nombre: "Administración y Negocios del Deporte", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310786", nombre: "Administración y Negocios Digitales", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310268", nombre: "Administración y Recursos Humanos", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310026", nombre: "Alumnos Libres", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310442", nombre: "Artes Escénicas", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310605", nombre: "Ciencias de la Actividad Física y el Deporte", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310465", nombre: "Ciencias de la Computación", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310603", nombre: "Ciencias Políticas", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310404", nombre: "Comunicación Audiovisual y Medios Interactivos", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310388", nombre: "Comunicación e Imagen Empresarial", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310484", nombre: "Comunicación y Fotografía", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310389", nombre: "Comunicación y Marketing", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310385", nombre: "Comunicación y Periodismo", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310387", nombre: "Comunicación y Publicidad", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310620", nombre: "Contabilidad y Finanzas", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310430", nombre: "Diseño Industrial", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310432", nombre: "Diseño Profesional de Interiores", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310383", nombre: "Diseño Profesional Gráfico", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310467", nombre: "Economía Gerencial", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310773", nombre: "Economía y Ciencia de Datos", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310015", nombre: "Economía y Finanzas", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310295", nombre: "Economía y Negocios Internacionales", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310492", nombre: "Educación y Gestión del Aprendizaje", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310512", nombre: "Gastronomía y Gestión Culinaria", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310345", nombre: "Hotelería y Administración", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310710", nombre: "Ingeniería de Ciberseguridad", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310453", nombre: "Ingeniería de Gestión Empresarial", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310800", nombre: "Ingeniería de Inteligencia Artificial", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310159", nombre: "Ingeniería de Sistemas de Información", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310160", nombre: "Ingeniería de Software", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310002", nombre: "Ingeniería Electrónica", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310412", nombre: "Ingeniería Mecatrónica", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310343", nombre: "Nutrición y Dietética", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310344", nombre: "Psicología", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310604", nombre: "Relaciones Internacionales", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310409", nombre: "Traducción e Interpretación Profesional", tabla: "RESTANTES", nota: "" },
    { codigo: "U03310346", nombre: "Turismo y Administración", tabla: "RESTANTES", nota: "" }
  ].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  // Carreras Working Student (compartidas por DAF-375-2026 WS Pregrado y DAF-374-2026 WS EPE)
  const CARRERAS_WS = [
    { codigo: "U03310448", nombre: "Administración de Banca y Finanzas (WS)" },
    { codigo: "U03310681", nombre: "Administración de Empresas (WS)" },
    { codigo: "U03310724", nombre: "Administración y Recursos Humanos (WS)" },
    { codigo: "U03310673", nombre: "Contabilidad (WS)" },
    { codigo: "U03310680", nombre: "Derecho (WS)", sinCategoriaZ: true },
    { codigo: "U03310678", nombre: "Ingeniería Civil (WS)" },
    { codigo: "U03310725", nombre: "Ingeniería de Sistemas (WS)" },
    { codigo: "U03310679", nombre: "Ingeniería Industrial (WS)" },
    { codigo: "U03310672", nombre: "Marketing (WS)" },
    { codigo: "U03310671", nombre: "Negocios Internacionales (WS)" }
  ];

  // Categorías Working Student Pregrado (DAF-375-2026 — Alumnos Working Student, cuota 1 = 1.2 créditos)
  const CATEGORIAS_WS_PREGRADO = [
    { id: "SW", label: "SW (A)", cuota1: 985.2, costoCredito: 821.0 },
    { id: "TW", label: "TW (A)", cuota1: 860.4, costoCredito: 717.0 },
    { id: "UW", label: "UW (A)", cuota1: 541.2, costoCredito: 451.0 },
    { id: "ZW*", label: "ZW* (A)", cuota1: 450.0, costoCredito: 375.0, esZ: true }
  ];

  // Carreras EPE Regular (DAF-374-2026 Anexo N°1 — 25 carreras)
  const CARRERAS_EPE = [
    { codigo: "U03310421", nombre: "Administración de Banca y Finanzas" },
    { codigo: "U03310463", nombre: "Administración de Empresas (Fin de Semana)" },
    { codigo: "U03310331", nombre: "Administración de Empresas" },
    { codigo: "U03310422", nombre: "Administración de Hotelería y Turismo EPE" },
    { codigo: "U03310777", nombre: "Administración y Ciencia de Datos" },
    { codigo: "U03310475", nombre: "Administración y Gerencia del Emprendimiento" },
    { codigo: "U03310532", nombre: "Administración y Recursos Humanos" },
    { codigo: "U03310778", nombre: "Comunicación" },
    { codigo: "U03310319", nombre: "Contabilidad" },
    { codigo: "U03310726", nombre: "Derecho" },
    { codigo: "U03310801", nombre: "Diseño Gráfico Digital" },
    { codigo: "U03310780", nombre: "Educación" },
    { codigo: "U03310731", nombre: "Gestión Deportiva Internacional" },
    { codigo: "U03310474", nombre: "Ingeniería Civil" },
    { codigo: "U03310456", nombre: "Ingeniería de Redes y Comunicaciones" },
    { codigo: "U03310452", nombre: "Ingeniería Industrial (Fin de Semana)" },
    { codigo: "U03310018", nombre: "Ingeniería Industrial" },
    { codigo: "U03310021", nombre: "Ingeniería Sistemas" },
    { codigo: "U03310320", nombre: "Marketing" },
    { codigo: "U03310318", nombre: "Negocios Internacionales" },
    { codigo: "U03310781", nombre: "Psicología" },
    { codigo: "U03310805", nombre: "Ingeniería de Sistemas de Información – Virtual" },
    { codigo: "U03310806", nombre: "Ingeniería de Software – Virtual" },
    { codigo: "U03310808", nombre: "Ingeniería de Ciberseguridad – Virtual" },
    { codigo: "U03310809", nombre: "Comunicación, Marketing y Gestión de Entornos Digitales - Virtual" }
  ].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  // Tarifas EPE Regular (DAF-374-2026)
  const EPE_TARIFAS = {
    "1_curso": [
      { id: "E1", label: "Categoría E1", cuota1: 700.0, cuota2: 709.0, cuota3: 709.0, totalPension: 2118.0 },
      { id: "E2", label: "Categoría E2", cuota1: 700.0, cuota2: 709.0, cuota3: 709.0, totalPension: 2118.0 },
      { id: "E4", label: "Categoría E4", cuota1: 700.0, cuota2: 709.0, cuota3: 709.0, totalPension: 2118.0 },
      { id: "E5", label: "Categoría E5", cuota1: 700.0, cuota2: 709.0, cuota3: 709.0, totalPension: 2118.0 },
      { id: "E6", label: "Categoría E6", cuota1: 700.0, cuota2: 709.0, cuota3: 709.0, totalPension: 2118.0 },
      { id: "E7", label: "Categoría E7", cuota1: 700.0, cuota2: 709.0, cuota3: 709.0, totalPension: 2118.0 }
    ],
    "2_3_cursos": [
      { id: "E1", label: "Categoría E1", cuota1: 700.0, cuota2: 1255.0, cuota3: 1255.0, totalPension: 3210.0 },
      { id: "E2", label: "Categoría E2", cuota1: 700.0, cuota2: 1142.0, cuota3: 1142.0, totalPension: 2984.0 },
      { id: "E4", label: "Categoría E4", cuota1: 700.0, cuota2: 1084.0, cuota3: 1084.0, totalPension: 2868.0 },
      { id: "E5", label: "Categoría E5", cuota1: 700.0, cuota2: 1223.0, cuota3: 1223.0, totalPension: 3146.0 },
      { id: "E6", label: "Categoría E6", cuota1: 700.0, cuota2: 1111.0, cuota3: 1111.0, totalPension: 2922.0 },
      { id: "E7", label: "Categoría E7", cuota1: 700.0, cuota2: 1052.0, cuota3: 1052.0, totalPension: 2804.0 }
    ]
  };

  // Categorías Working Student EPE (DAF-374-2026 — cuota 1 fija de S/ 700.00)
  const CATEGORIAS_WS_EPE = [
    { id: "Q5", label: "Categoría Q5", cuota1: 700.0, costoCredito: 1145.0 },
    { id: "R5", label: "Categoría R5", cuota1: 700.0, costoCredito: 955.0 },
    { id: "S5", label: "Categoría S5", cuota1: 700.0, costoCredito: 811.0 },
    { id: "T5", label: "Categoría T5", cuota1: 700.0, costoCredito: 707.0 },
    { id: "U5", label: "Categoría U5", cuota1: 700.0, costoCredito: 446.0 },
    { id: "Z5*", label: "Categoría Z5*", cuota1: 700.0, costoCredito: 371.0 },
    { id: "5Q", label: "Categoría 5Q", cuota1: 700.0, costoCredito: 1124.0 },
    { id: "5R", label: "Categoría 5R", cuota1: 700.0, costoCredito: 936.0 },
    { id: "5S", label: "Categoría 5S", cuota1: 700.0, costoCredito: 795.0 },
    { id: "5T", label: "Categoría 5T", cuota1: 700.0, costoCredito: 693.0 },
    { id: "5U", label: "Categoría 5U", cuota1: 700.0, costoCredito: 437.0 },
    { id: "5Z*", label: "Categoría 5Z*", cuota1: 700.0, costoCredito: 364.0 }
  ];

  const MODALIDADES = {
    pregrado: {
      id: "pregrado",
      nombre: "Pregrado",
      nombreCorto: "Pregrado",
      resolucion: "DAF-375-2026",
      tipoCarga: "creditos",
      maxCreditos: 11,
      calendario: "pregrado",
      descripcion: "Matrícula S/ 182.50 + Cuota 1 (1.2 créditos). El saldo restante se divide entre B2 y B3."
    },
    ws_pregrado: {
      id: "ws_pregrado",
      nombre: "Working Student (Pregrado)",
      nombreCorto: "WS Pregrado",
      resolucion: "DAF-375-2026",
      tipoCarga: "creditos",
      maxCreditos: 11,
      calendario: "pregrado",
      descripcion: "Categorías SW, TW, UW, ZW*. Matrícula S/ 182.50 + Cuota 1 (1.2 créditos). Saldo entre B2 y B3."
    },
    epe: {
      id: "epe",
      nombre: "Pregrado EPE",
      nombreCorto: "EPE",
      resolucion: "DAF-374-2026",
      tipoCarga: "cursos",
      calendario: "epe",
      descripcion: "Tarifa por rango de cursos (1 curso o 2–3 cursos). Matrícula S/ 182.50 + Cuota 1 fija de S/ 700.00."
    },
    ws_epe: {
      id: "ws_epe",
      nombre: "Working Student (EPE)",
      nombreCorto: "WS EPE",
      resolucion: "DAF-374-2026",
      tipoCarga: "creditos",
      maxCreditos: 11,
      calendario: "epe",
      descripcion: "Categorías Q5–Z5* y 5Q–5Z*. Matrícula S/ 182.50 + Cuota 1 fija de S/ 700.00. Saldo entre B2 y B3."
    }
  };

  return {
    MATRICULA,
    CALENDARIOS,
    NOTA_PRONABEC,
    MODALIDADES,
    TABLAS_PREGRADO,
    CARRERAS_PREGRADO,
    CARRERAS_WS,
    CATEGORIAS_WS_PREGRADO,
    CARRERAS_EPE,
    EPE_TARIFAS,
    CATEGORIAS_WS_EPE
  };
})();

/**
 * Base oficial de cursos ofertados para Verano 2027-0 (754 cursos)
 * Formato de cada registro: [PERIODO_NRC, DES_DEPART_CURSO, TITULO_CURSO, NOMBRE_CURSO_LARGO]
 * - 202701: Pregrado (554 cursos)
 * - 202705: EPE (200 cursos)
 */
window.CURSOS_DATA = [
  ["202701", "ADMINISTRACION", "1AAD0170", "Diseño Organizacional y Procesos"],
  ["202701", "ADMINISTRACION", "1AAD0180", "Grandes Ideas en Gerencia"],
  ["202701", "ADMINISTRACION", "1AAD0213", "Administración de Operaciones"],
  ["202701", "ADMINISTRACION", "1AAD0690", "Estrategias de Negociación"],
  ["202701", "ADMINISTRACION", "1AAD2454", "Gestión de Proyectos"],
  ["202701", "ADMINISTRACION", "1AAD2470", "Fundamentos de la Empresa Familiar"],
  ["202701", "ADMINISTRACION", "1AAD2471", "Gobierno Corp. y Gestión de la Empresa Familiar"],
  ["202701", "ADMINISTRACION", "1AAD2472", "Continuidad y Sucesión de la Empresa Familiar"],
  ["202701", "ADMINISTRACION", "1AAD2506", "Sistemas de Información en Ent. Digitales"],
  ["202701", "ADMINISTRACION", "1AAD2767", "Informática Para Negocios En Entornos Digitales"],
  ["202701", "ADMINISTRACION", "1AAD2788", "Organización y Dirección De Empresas"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1AAD1859", "Data Science Foundations"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1AAD2187", "Data Science - Analyst I"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1AAD2188", "Data Science - Analyst II"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1AAD2191", "Data Science- Specialist I"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1AAD2193", "Data Science- Specialist II"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0021", "Introducción a Network Analytics"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0022", "Introducción a Big Data"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0023", "Social Media Analytics"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0024", "Formatos y Gestión de Big Data"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0025", "Introducción a la Minería de Textos"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0026", "Integración y Procesamiento de Big Data"],
  ["202701", "ADMINISTRACIÓN Y CIENCIA DE DATOS", "1ADN0029", "Machine Learning con Big Data"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0103", "Fundamentos de las Finanzas"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0133", "Macroeconomía"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0140", "Finanzas Corporativas"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0141", "Matemática Financiera"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0142", "Teoría Microeconómica"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0176", "Evaluación de Proyectos de Inversión Privada"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0177", "Administración de Capitales de Largo Plazo"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0183", "Mercados de Derivados"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0184", "Mercado de Capitales"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0192", "Introducción a la Contabilidad Gerencial"],
  ["202701", "ADMINISTRACION Y FINANZAS", "1AAF0233", "Fundamentos de las Finanzas"],
  ["202701", "ADMINISTRACIÓN Y GERENCIA DEL EMPRENDIMIENTO", "1APR0133", "Dirección Estratégica para Negocios Propios"],
  ["202701", "ADMINISTRACIÓN Y GERENCIA DEL EMPRENDIMIENTO", "1APR0514", "ISC Tecnología en la nube e IA para Negocios"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0034", "Comportamiento del consumidor"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0075", "Marketing"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0116", "Marketing CRM & Services"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0130", "Advertising Management"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0131", "Competitive Strategy"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0136", "Herramientas de Marketing Digital"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0218", "Marketing III"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0219", "Marketing Digital I"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0220", "Product Management"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0221", "Canales de Distribución"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0223", "Marketing Digital II"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0224", "Branding"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0226", "Ventas y Negociación"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0227", "Pricing"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0228", "Trade Marketing & Retail"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0229", "Dirección de Ventas"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0231", "Derecho Comercial y Publicitario"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0232", "Comunicaciones Integradas de Marketing"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0233", "Investigación de Mercado Aplicada a los Negocios"],
  ["202701", "ADMINISTRACION Y MARKETING", "1AAM0244", "Marketing II"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0022", "Comercio Internacional"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0048", "Operaciones Financieras Internacionales"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0058", "E-Commerce"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0079", "Plan Comercial Internacional"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0080", "Integración Económica Internacional"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0081", "Transporte Global"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0082", "Gerencia Comercial Multinacional"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0085", "International Supply Chain Management"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0086", "Dirección Multinacional"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0096", "Costos y Cotizaciones Internacionales"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0137", "Gestión de Logística Portuaria"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0174", "Mundo Empresarial y Realidad Socioeconómica"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0175", "International Business"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1AAN0178", "Coyuntura Internacional"],
  ["202701", "ADMINISTRACION Y NEGOCIOS INTERNACIONALES", "1ADE0965", "Derecho Empresarial y de Comercio Internacional"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0014", "Comportamiento Organizacional"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0045", "Ética y Responsabilidad Social Empresarial"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0053", "Coaching y Resolución de Conflictos"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0066", "Gestión del Talento"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0067", "Liderazgo y Pensamiento Sistémico"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0087", "Gestión del Capital Humano Global"],
  ["202701", "ADMINISTRACION Y RECURSOS HUMANOS", "1AAH0136", "Gestión del Capital Humano Global"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0000", "IIC Arts & Humanities"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0001", "IIC Business Management Essentials"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0002", "IIC Computer Science, Data Analysis & IT"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0003", "IIC Life Sciences"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0004", "IIC Personal Development"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0005", "IIC Social Sciences"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0007", "ISC Cómo Iniciar su Propio Negocio"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0008", "ISC Hacer Negocios en China"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0010", "ISC Negociación y Mediación de Conflictos"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0017", "ISC Writing and Editing in English"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0018", "ISC Ciencias Sociales Computacionales"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0021", "ISC AI Foundations For Everyone"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0022", "ISC SQL Básico para Ciencia de Datos"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0023", "ISC Positive Psychology"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0024", "ISC Regulatory compliance"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0026", "ISC Agile development"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0027", "ISC Fintech Startups in Emerging Markets"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0028", "ISC Virtual reality"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0029", "ISC Culture-driven Team building"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0030", "ISC Extended Reality Basics"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0032", "ISC Leading people and teams"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0033", "ISC Blockchain"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0034", "ISC Facebook Marketing Analytics"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0035", "Urban landscapes of care"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0036", "ISC Lean Six Sigma"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0037", "ISC Analíticas de Marketing Digital"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0038", "ISC Gestión de Marca"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0041", "ISC Art For Video Games"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0042", "ISC Producción Musical"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0043", "ISC Planificación Estratégica de Marketing Digital"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0044", "IIC Desarrollo sostenible y Negocios"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0047", "ISC Fundamentos de Inteligencia Artificial"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0048", "ISC Prompting y Productividad con IA"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0049", "ISC IA y Liderazgo Estratégico"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0050", "ISC IA y el Futuro del Trabajo"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0051", "IIC Portafolio de Aplicaciones de IA"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0052", "ISC Contenido, Marca y Redes con IA"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0053", "ISC Excel para Analítica Asistida por IA"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0054", "ISC Visualización de datos con Power BI"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0055", "ISC Fundamentos de Microsoft Power Platform"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0056", "ISC Modelamiento Predictivo con Python"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0057", "ISC Gobierno y transformación digital"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1AAO0058", "ISC Fundamentos de la Computación Cuántica"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1ASI0715", "ISC Gestión de Productos Digitales"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1ASI0716", "ISC Python: Programación y Análisis de Datos"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1ASI0717", "ISC Soporte de TI de Google 1"],
  ["202701", "APRENDIZAJE DIGITAL Y ONLINE", "1ASI0718", "ISC Soporte de TI de Google 2"],
  ["202701", "ARQUITECTURA", "1AAR0001", "Introducción a la Arquitectura"],
  ["202701", "ARQUITECTURA", "1AAR0061", "Modelado y Animación CAD"],
  ["202701", "ARQUITECTURA", "1AAR0091", "CAD Avanzado"],
  ["202701", "ARQUITECTURA", "1AAR0110", "Arquitectura Peruana"],
  ["202701", "ARQUITECTURA", "1AAR0112", "Teoría de la Arquitectura"],
  ["202701", "ARQUITECTURA", "1AAR0152", "Infografía"],
  ["202701", "ARQUITECTURA", "1AAR0161", "Conservación del Patrimonio Cultural Inmueble"],
  ["202701", "ARQUITECTURA", "1AAR0271", "Lineamientos para el Proyecto Profesional"],
  ["202701", "ARQUITECTURA", "1AAR0272", "Seminario de Urbanismo"],
  ["202701", "ARQUITECTURA", "1AAR0284", "Urbanismo"],
  ["202701", "ARQUITECTURA", "1AAR0293", "Instalaciones en Edificaciones"],
  ["202701", "ARQUITECTURA", "1AAR0302", "TIX - Taller de Ejercicio Profesional"],
  ["202701", "ARQUITECTURA", "1AAR0303", "Gestión Urbana"],
  ["202701", "ARQUITECTURA", "1AAR0304", "Curso de Trabajo de Investigación - TX - Taller de Tesis"],
  ["202701", "ARQUITECTURA", "1AAR0334", "TII - Arquitectura y Arte"],
  ["202701", "ARQUITECTURA", "1AAR0335", "Análisis Arquitectónico"],
  ["202701", "ARQUITECTURA", "1AAR0336", "Arte y Arquitectura de la Antigüedad a la E. Media"],
  ["202701", "ARQUITECTURA", "1AAR0337", "Modelación Estructural I"],
  ["202701", "ARQUITECTURA", "1AAR0338", "Sostenibilidad y Medio Ambiente"],
  ["202701", "ARQUITECTURA", "1AAR0339", "Arte y Arquitectura de la E. Media al Renacimiento"],
  ["202701", "ARQUITECTURA", "1AAR0341", "Modelación Estructural II"],
  ["202701", "ARQUITECTURA", "1AAR0342", "Conocimientos del CAD"],
  ["202701", "ARQUITECTURA", "1AAR0343", "Arte y Arquitectura del Barroco al Art Nouveau"],
  ["202701", "ARQUITECTURA", "1AAR0345", "Arte y Arquitectura Moderna y Contemporánea"],
  ["202701", "ARQUITECTURA", "1AAR0347", "Metodología de la Investigación"],
  ["202701", "ARQUITECTURA", "1AAR0348", "Construcción y Acabados en Madera"],
  ["202701", "ARQUITECTURA", "1AAR0349", "Investigación Arquitectónica"],
  ["202701", "ARQUITECTURA", "1AAR0350", "Gestión De Proyectos"],
  ["202701", "ARQUITECTURA", "1AAR0401", "Introducción a la Arquitectura"],
  ["202701", "ARQUITECTURA", "1AAR0408", "Tii - Arquitectura Y Arte"],
  ["202701", "ARQUITECTURA", "1AAR0410", "Análisis Arquitectónico"],
  ["202701", "ARQUITECTURA", "1AAR0412", "Arte Y Arquitectura De Laantigüedad A La E. Media"],
  ["202701", "ARQUITECTURA", "1AAR0413", "Modelación Estructural I"],
  ["202701", "ARQUITECTURA", "1AAR0415", "Sostenibilidad Y Medio Ambiente"],
  ["202701", "ARQUITECTURA", "1AAR0417", "Arte y Arquitectura de la E. Media al Renacimiento"],
  ["202701", "ARQUITECTURA", "1AAR0420", "Modelación Estructural Ii"],
  ["202701", "ARQUITECTURA", "1AAR0436", "TI - Introducción al Diseño Arquitectónico"],
  ["202701", "CIENCIAS", "1AMA0145", "Estadística Aplicada II"],
  ["202701", "CIENCIAS", "1AMA0262", "Cálculo I"],
  ["202701", "CIENCIAS", "1AMA0263", "Cálculo II"],
  ["202701", "CIENCIAS", "1AMA0264", "Ecuaciones Diferenciales y Álgebra Lineal"],
  ["202701", "CIENCIAS", "1AMA0265", "Matemática Discreta"],
  ["202701", "CIENCIAS", "1AMA0368", "Métodos Cuantitativos"],
  ["202701", "CIENCIAS", "1AMA0384", "Fundamentos para el Cálculo"],
  ["202701", "CIENCIAS", "1AMA0420", "Matemática Básica"],
  ["202701", "CIENCIAS", "1AMA0444", "Estadística"],
  ["202701", "CIENCIAS", "1AMA0459", "Cálculo"],
  ["202701", "CIENCIAS", "1AMA0460", "Estadística Descriptiva"],
  ["202701", "CIENCIAS", "1AMA0461", "Estadística Inferencial"],
  ["202701", "CIENCIAS", "1AMA0462", "Física II"],
  ["202701", "CIENCIAS", "1AMA0463", "Matemática Analítica 4"],
  ["202701", "CIENCIAS", "1AMA0465", "Química"],
  ["202701", "CIENCIAS", "1AMA0466", "Física I"],
  ["202701", "CIENCIAS", "1AMA0470", "Estadística para Comunicadores"],
  ["202701", "CIENCIAS", "1AMA0477", "Estadística"],
  ["202701", "CIENCIAS", "1AMA0619", "Cálculo Diferencial"],
  ["202701", "CIENCIAS", "1AMA0621", "Cálculo Integral"],
  ["202701", "CIENCIAS", "1AMA0636", "Matemática Avanzada para Economistas"],
  ["202701", "CIENCIAS", "1AMA0639", "Matemática Básica"],
  ["202701", "CIENCIAS", "1AMA0642", "Estadística Aplicada I"],
  ["202701", "CIENCIAS", "1AMA0653", "Razonamiento Cuantitativo"],
  ["202701", "CIENCIAS", "1AMA0654", "Matemática  Analítica 3"],
  ["202701", "CIENCIAS", "1AMA0655", "Matemática  Analítica 5"],
  ["202701", "CIENCIAS", "1AMA0706", "Cálculo II"],
  ["202701", "CIENCIAS", "1AMA0707", "Ecuaciones Diferenciales y Álgebra Lineal"],
  ["202701", "CIENCIAS", "1AMA0708", "Matemática Discreta"],
  ["202701", "CIENCIAS", "1AMA0711", "Fundamentos para el Cálculo"],
  ["202701", "CIENCIAS", "1AMA0712", "Matemática Básica"],
  ["202701", "CIENCIAS", "1AMA0715", "Matemática Básica"],
  ["202701", "CIENCIAS", "1AMA0717", "Cálculo"],
  ["202701", "CIENCIAS", "1AMA0722", "Química"],
  ["202701", "CIENCIAS", "1AMA0738", "Cálculo Diferencial e Integral para Economistas"],
  ["202701", "CIENCIAS", "1AMA0740", "Matemática Básica"],
  ["202701", "CIENCIAS", "1AMA0745", "Física"],
  ["202701", "CIENCIAS", "1AMA0756", "Matemática Básica"],
  ["202701", "CIENCIAS", "1AMA0758", "Cálculo I"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0057", "Machine Learning"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0182", "Algoritmos y Estructuras de Datos"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0200", "Fundamentos en Programación"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0201", "Programación Orientado a Objetos"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0215", "Algoritmos"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0263", "Introducción a los Algoritmos"],
  ["202701", "CIENCIAS DE LA COMPUTACION", "1ACC0265", "Algoritmos"],
  ["202701", "CIENCIAS POLÍTICAS", "1APO0039", "Economía Política Internacional"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0393", "Fundamentos de Sistemas de Información"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0400", "Diseño de Base de Datos"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0404", "Inteligencia Artificial"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0640", "Redes y Comunicaciones de Datos"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0642", "Finanzas e Ingeniería Económica"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0645", "Implementación de Sistemas Empresariales"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0704", "Arquitectura de Negocio"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0705", "Arquitectura de Aplicaciones Web"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0720", "Diseño y Patrones de Software"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0771", "Diseño y Patrones de Software"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0772", "Arquitectura de Computadoras"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0780", "Fundamentos en Programación"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0781", "Programación Orientada a Objetos"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0787", "Base de Datos"],
  ["202701", "COMPUTACION E INFORMATICA", "1ASI0801", "Lenguaje de Programación"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0032", "Taller de Realización Audiovisual"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0044", "Taller de Producción y Realización de Programas Dramatizados"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0053", "Taller de Proyectos I"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0056", "Fundamentos de Expresión Musical"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0066", "Géneros y Formatos"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0067", "Lenguaje Audiovisual"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0069", "Gestión de la Producción Audiovisual e Interactiva"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0071", "Dirección Artistica"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0077", "Narrativa Audiovisual"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0079", "Dirección de Fotografía"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0080", "Taller de Edición"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0081", "Taller de Programas de Entretenimiento"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0082", "Postproducción Audiovisual"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0084", "Proyectos Audiovisuales e Interactivos"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0085", "Taller de Dirección de Actores"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0086", "Cine Digital"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0088", "Curso de Trabajo de Investigación - Taller de Proyectos II"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0090", "Taller de Documentales"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0091", "Empresas Audiovisuales y Gestión Cultural"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0092", "Animación Digital y Proyectos Multimedia"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0093", "Soportes Tecnológicos"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0107", "Lenguaje Audiovisual"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0111", "Narrativa Audiovisual"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0128", "Soportes Tecnológicos"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0132", "Nuevos Medios y Proyectos Digitales"],
  ["202701", "COMUNICACIÓN AUDIOVISUAL Y MEDIOS INTERACTIVOS", "1AAV0134", "Géneros Audiovisuales e Interactivos"],
  ["202701", "COMUNICACION E IMAGEN EMPRESARIAL", "1AIM0002", "Estudios Cualitativos"],
  ["202701", "COMUNICACION E IMAGEN EMPRESARIAL", "1AIM0077", "Responsabilidad y Sostenibilidad Ambiental"],
  ["202701", "COMUNICACION E IMAGEN EMPRESARIAL", "1AIM0086", "Estudio y Análisis de Bases de Datos"],
  ["202701", "COMUNICACION E IMAGEN EMPRESARIAL", "1APU0033", "Comunicación y Desarrollo"],
  ["202701", "COMUNICACIÓN Y FOTOGRAFÍA", "1ACF0049", "ISC Fotografía Digital: Desde Smartphones a DSLR"],
  ["202701", "COMUNICACIÓN Y FOTOGRAFÍA", "1ACO0010", "Taller de Fotografía General"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0000", "Branding"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0003", "Marketing Relacional-CRM"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0028", "Costos y Presupuestos"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0029", "Canales de Distribución y Trade"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0033", "Business Intelligence"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0051", "Segmentación y Posicionamiento"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0058", "Seminario Avanzado de Investigación"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0066", "Marketing e Innovación de Producto"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0068", "Digital Marketing & Costumer Centric"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0074", "Curso de Trabajo de Investigación - Investigación Avanzada 2 en Marketing"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0075", "Investigación Avanzada 1 en Marketing"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0079", "Diseño del Plan de Marketing"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0083", "Marketing & Strategy"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0084", "Marketing Metrics"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0085", "Marketing Decisions Making"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0087", "Marketing Tools"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0088", "Media Revenue Strategy"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0089", "Digital Project Design"],
  ["202701", "COMUNICACION Y MARKETING", "1ACM0119", "Informática Para El Marketing"],
  ["202701", "COMUNICACION Y MARKETING", "1ACO0007", "Legislación en Comunicaciones"],
  ["202701", "COMUNICACION Y MARKETING", "1AHU0019", "Sociología de la Comunicación"],
  ["202701", "COMUNICACION Y PERIODISMO", "1ACO0009", "Ética Profesional"],
  ["202701", "COMUNICACION Y PERIODISMO", "1ACO0039", "Comunicación, Audiencias Y Nuevas Narrativas"],
  ["202701", "COMUNICACION Y PERIODISMO", "1AHU0015", "Antropología Social"],
  ["202701", "COMUNICACION Y PERIODISMO", "1APE0055", "Evaluación y Gestión de Proyectos Periodísticos"],
  ["202701", "COMUNICACION Y PERIODISMO", "1APE0066", "Taller de Fotografía Periodística"],
  ["202701", "COMUNICACION Y PERIODISMO", "1APE0070", "Curso de Trabajo de Investigación - Taller de Proyectos Periodísticos 2"],
  ["202701", "COMUNICACION Y PERIODISMO", "1APE0076", "Periodismo Literario 2"],
  ["202701", "COMUNICACION Y PERIODISMO", "1APE0086", "Antropología Social"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1ACO0022", "Taller de Diseño Gráfico 1"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1ACO0040", "Fundamentos Del Diseño Gráfico"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0058", "Optimización de la Inversión Publicitaria"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0061", "Fotografía Publicitaria"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0117", "Taller de Proyectos Digitales"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0124", "Taller de Diseño Gráfico 2 (Publicidad)"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0126", "Dirección Gráfica Publicitaria"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0129", "Estrategia Digital Publicitaria"],
  ["202701", "COMUNICACION Y PUBLICIDAD", "1APU0176", "Proyecto de Investigación Académica 1"],
  ["202701", "CONTABILIDAD Y ADMINISTRACION", "1ACA0142", "Introducción a la Contabilidad Financiera"],
  ["202701", "CONTABILIDAD Y ADMINISTRACION", "1ACA0143", "Introducción a la Contabilidad Gerencial"],
  ["202701", "CONTABILIDAD Y ADMINISTRACION", "1ACA0177", "Análisis e Interpretación de EE.FF."],
  ["202701", "DERECHO", "1ADE0019", "Derecho Internacional Público"],
  ["202701", "DERECHO", "1ADE0022", "Análisis Económico del Derecho"],
  ["202701", "DERECHO", "1ADE0024", "Derecho Internacional Privado"],
  ["202701", "DERECHO", "1ADE0050", "Ley Penal y Teoría del Delito"],
  ["202701", "DERECHO", "1ADE0158", "Razonamiento e Investigación Jurídica"],
  ["202701", "DERECHO", "1ADE0197", "Derechos de Propiedad"],
  ["202701", "DERECHO", "1ADE0223", "Efectos Climaticos y Medio Ambiente"],
  ["202701", "DERECHO", "1ADE0237", "Derechos Fundamentales"],
  ["202701", "DERECHO", "1ADE0238", "Organización del Estado"],
  ["202701", "DERECHO", "1ADE0241", "Regulación Financiera"],
  ["202701", "DERECHO", "1ADE0251", "Fundamentos de la Contratación I"],
  ["202701", "DERECHO", "1ADE0253", "Derecho de Familia y Sucesiones"],
  ["202701", "DERECHO", "1ADE0260", "Contratos I"],
  ["202701", "DERECHO", "1ADE0261", "Finanzas para Abogados"],
  ["202701", "DERECHO", "1ADE0262", "Contratos II"],
  ["202701", "DERECHO", "1ADE0273", "Estado, Mercado y Derecho"],
  ["202701", "DERECHO", "1ADE0276", "Procesos Constitucionales y Contencioso-Administ."],
  ["202701", "DERECHO", "1ADE0292", "Fundamentos de La Contratación II"],
  ["202701", "DERECHO", "1ADE0312", "Derecho Procesal Civil I"],
  ["202701", "DERECHO", "1ADE0313", "Derecho Procesal Civil II"],
  ["202701", "DERECHO", "1ADE0337", "Taller de Liderazgo II"],
  ["202701", "DERECHO", "1ADE0441", "Investigación Jurídica 1"],
  ["202701", "DERECHO", "1ADE0442", "Curso de Trabajo de Investigación - Investigación jurídica 2"],
  ["202701", "DERECHO", "1ADE0732", "Derecho Administrativo"],
  ["202701", "DERECHO", "1ADE0734", "Economía y Finanzas Internacionales"],
  ["202701", "DERECHO", "1ADE0736", "Teoría de los Tributos"],
  ["202701", "DERECHO", "1ADE1134", "Razonamiento E Investigación Jurídica"],
  ["202701", "DERECHO", "1ADE1147", "Derecho De Las Personas"],
  ["202701", "DERECHO", "1ADE1148", "Economía Política"],
  ["202701", "DERECHO", "1ADE1163", "Derecho Laboral"],
  ["202701", "DISEÑO INDUSTRIAL", "1ADS0012", "Diseño, Arte y Estética 1"],
  ["202701", "DISEÑO INDUSTRIAL", "1ADS0066", "Fundamentos del Diseño 2"],
  ["202701", "DISEÑO INDUSTRIAL", "1ADS0067", "Representación Visual 2"],
  ["202701", "DISEÑO PROFESIONAL DE INTERIORES", "1ADI0234", "Mueble Y Objeto 1"],
  ["202701", "DISEÑO PROFESIONAL DE INTERIORES", "1ADI0244", "Técnicas de Investigación"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0281", "ISC Arte y Diseño Moderno y Contemporáneo"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0282", "ISC Design and Creativity: Principios y Aplicación"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0283", "ISC Diseño de Experiencia e Interfaz del Usuario"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0284", "ISC Diseño de Videojuegos Creativos"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0304", "Laboratorio De Diseño Gráfico 3"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0307", "Laboratorio De Diseño Gráfico 2"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0309", "Laboratorio De Diseño Gráfico 4"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0311", "Laboratorio De Diseño Gráfico 5"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0312", "Investigación 1"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0313", "Laboratorio De Diseño Gráfico Integral"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0314", "Investigación 2"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0316", "Motion Graphics"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0317", "Motion Graphics Laboratory"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0346", "Imagen y Comunicación 1"],
  ["202701", "DISEÑO PROFESIONAL GRAFICO", "1ADG0351", "Laboratorio De Diseño Gráfico 1"],
  ["202701", "DISEÑO Y GESTION EN MODA", "1ADM0281", "Comunicación Visual en la Moda III"],
  ["202701", "DISEÑO Y GESTION EN MODA", "1ADM0287", "Comunicación Visual En La Moda V"],
  ["202701", "DISEÑO Y GESTION EN MODA", "1ADM0289", "Laboratorio de Diseño de Indumentaria VI"],
  ["202701", "DISEÑO Y GESTION EN MODA", "1ADM0297", "Dirección de Arte y Fotografía para Moda"],
  ["202701", "ECONOMÍA GERENCIAL", "1AEG0037", "ISC Matlab Básico"],
  ["202701", "ECONOMÍA GERENCIAL", "1AEG0038", "ISC Matlab Avanzado"],
  ["202701", "ECONOMÍA GERENCIAL", "1AEG0040", "IIC Desarrollo Sostenible"],
  ["202701", "ECONOMIA Y FINANZAS", "1AEF0001", "Introducción a la Microeconomía"],
  ["202701", "ECONOMIA Y FINANZAS", "1AEF0003", "Introducción a la Macroeconomía"],
  ["202701", "ECONOMIA Y FINANZAS", "1AEF0106", "Introducción a la Microeconomía"],
  ["202701", "ECONOMIA Y FINANZAS", "1AEF0112", "Introducción a las Finanzas"],
  ["202701", "ECONOMIA Y FINANZAS", "1AEF0126", "Matemática Financiera para Economistas"],
  ["202701", "ECONOMIA Y FINANZAS", "1AEN0013", "Matemática Financiera para Economistas"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AEF0091", "Matemática Aplicada al Marketing"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AEN0010", "Microeconomía"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AEN0034", "ISC Excel para Negocios Básico"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AEN0035", "ISC Excel para Negocios Avanzado"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AEN0059", "Fundamentos De Economía General"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AEN0065", "Microeconomía"],
  ["202701", "ECONOMIA Y NEGOCIOS INTERNACIONALES", "1AHU0049", "Economía para la Gestión"],
  ["202701", "ENFERMERÍA", "1AEM0041", "Integración De Sist. Card"],
  ["202701", "ENFERMERÍA", "1AEM0042", "Integración De Sistemas D"],
  ["202701", "ENFERMERÍA", "1AEM0043", "Farmacología"],
  ["202701", "ENFERMERÍA", "1AEM0044", "Cuidados Generales"],
  ["202701", "ENFERMERÍA", "1AEM0045", "Integración De Sistemas E"],
  ["202701", "ENFERMERÍA", "1AEM0047", "Integración De Sistemas T"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0132", "Tecnología de Audio"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0198", "Taller de Instrumento II"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0200", "Taller de Instrumento IV"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0201", "Taller de Instrumento V"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0257", "Lectura y Entrenamiento Auditivo I"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0307", "Taller de Instrumento I"],
  ["202701", "ESCUELA DE MUSICA", "1AMS0309", "Taller de Instrumento III"],
  ["202701", "HUMANIDADES", "1AHU0159", "Seminario de Investigación Académica I"],
  ["202701", "HUMANIDADES", "1AHU0187", "Temas de Historia del Perú"],
  ["202701", "HUMANIDADES", "1AHU0193", "Taller de Creatividad"],
  ["202701", "HUMANIDADES", "1AHU0318", "Fundamentos de la Investigación Académica"],
  ["202701", "HUMANIDADES", "1AHU0345", "Ética y Profesionalismo"],
  ["202701", "HUMANIDADES", "1AHU0508", "Cine y Mundo Contemporáneo"],
  ["202701", "HUMANIDADES", "1AHU0548", "Ética y Ciudadanía"],
  ["202701", "HUMANIDADES", "1AHU0610", "ISC Diseñando el Futuro: Tendencias y Escenarios"],
  ["202701", "HUMANIDADES", "1AHU0625", "Comprensión y Producción de Lenguaje I"],
  ["202701", "HUMANIDADES", "1AHU0626", "Comprensión y Producción de Lenguaje II"],
  ["202701", "HUMANIDADES", "1AHU0627", "Comunicación"],
  ["202701", "HUMANIDADES", "1AHU0695", "Seminario de Investigación Académica I"],
  ["202701", "HUMANIDADES", "1AHU0697", "Temas de Historia del Perú"],
  ["202701", "HUMANIDADES", "1AHU0702", "Seminario Integrado de Investigación"],
  ["202701", "HUMANIDADES", "1AHU0703", "Fundamentos de la Investigación Académica"],
  ["202701", "HUMANIDADES", "1AHU0705", "Crítica y Comunicación"],
  ["202701", "HUMANIDADES", "1AHU0706", "Sistemas y Sociedad"],
  ["202701", "HUMANIDADES", "1AHU0712", "Aprendizaje Estratégico y Liderazgo"],
  ["202701", "HUMANIDADES", "1AHU0713", "Pensamiento Crítico Aplicado"],
  ["202701", "HUMANIDADES", "1AHU0722", "Temas de Historia del Perú GEN"],
  ["202701", "HUMANIDADES", "1AHU0757", "Applied AI"],
  ["202701", "INGENIERÍA AMBIENTAL", "1AIG0016", "Flujo de Fluidos"],
  ["202701", "INGENIERÍA AMBIENTAL", "1AIG0046", "ISC Agente de Cambio para Negocios Sustentables"],
  ["202701", "INGENIERÍA AMBIENTAL", "1AIG0073", "ISC Acción por el Clima"],
  ["202701", "INGENIERÍA BIOMÉDICA", "1ABO0001", "Biomateriales"],
  ["202701", "INGENIERIA CIVIL", "1ACI0119", "Estática"],
  ["202701", "INGENIERIA CIVIL", "1ACI0164", "Materiales de Construcción"],
  ["202701", "INGENIERIA CIVIL", "1ACI0558", "Dinámica"],
  ["202701", "INGENIERIA CIVIL", "1ACI0559", "Ingeniería De Carreteras"],
  ["202701", "INGENIERIA CIVIL", "1ACI0560", "Construcción I"],
  ["202701", "INGENIERIA CIVIL", "1ACI0561", "Mecánica de Suelos"],
  ["202701", "INGENIERIA CIVIL", "1ACI0565", "Mecánica De Fluidos"],
  ["202701", "INGENIERIA CIVIL", "1ACI0566", "Modelación De Edificaciones"],
  ["202701", "INGENIERIA CIVIL", "1ACI0570", "Costos Y Presupuestos"],
  ["202701", "INGENIERIA CIVIL", "1ACI0572", "Hidráulica De Canales"],
  ["202701", "INGENIERIA CIVIL", "1ACI0575", "Planificación Y Control De Obras"],
  ["202701", "INGENIERIA CIVIL", "1ACI0576", "Ingeniería Sismo-Resistente"],
  ["202701", "INGENIERIA CIVIL", "1ACI0586", "Bim"],
  ["202701", "INGENIERIA CIVIL", "1ACI0706", "Análisis Estructural"],
  ["202701", "INGENIERIA CIVIL", "1ACI0707", "Ingeniería de Cimentaciones"],
  ["202701", "INGENIERIA CIVIL", "1ACI0708", "Análisis Numérico para Ingenieros Civiles"],
  ["202701", "INGENIERIA DE GESTION EMPRESARIAL", "1AGE0077", "Gerencia Financiera Para Ingenieros"],
  ["202701", "INGENIERIA DE GESTION MINERA", "1AGM0069", "Mecánica de Rocas"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0172", "Programación de Computadoras"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0218", "Ingeniería de Control 1"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0222", "Procesamiento Digital de Señales"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0227", "Software para Ingeniería"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0228", "Procesamiento Avanzado de Señales e Imágenes"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0233", "Diseño de Circuitos Electrónicos"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0244", "Análisis de Circuitos Eléctricos 2"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0245", "Circuitos Lógicos Digitales"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0256", "Microcontroladores"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0290", "Análisis de Circuitos Eléctricos 1"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0310", "Matemática Analítica 4"],
  ["202701", "INGENIERIA ELECTRONICA", "1AEL0311", "Matemática Analítica 3"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0176", "Costeo de Operaciones"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0213", "Simulación de Sistemas Discretos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0216", "Gerencia de Proyectos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0318", "Software para Ingenieros"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0319", "Ingeniería de Procesos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0320", "Ingeniería de Métodos 2"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0321", "Calidad"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0322", "Planeamiento y Control de Operaciones"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0323", "Logística Integrada y Cadena de Abastecimientos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0324", "Tecnología de Materiales y Manufactura"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0325", "Gestión del Mantenimiento"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0326", "Taller de Integración Profesional"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0328", "Optimización de Procesos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0329", "Factores Humanos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0342", "Ingeniería de Métodos 1"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0343", "Ingeniería Económica"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0344", "Enfoque Al Cliente"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0345", "Six Sigma"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0395", "Investigación de Operaciones 1"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0396", "Investigación de Operaciones 2"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0398", "Algoritmos"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0421", "ISC Data Analytics Aplicado a Cadena de Suministro"],
  ["202701", "INGENIERIA INDUSTRIAL", "1AIN0447", "Administración para Ingenieros"],
  ["202701", "INGENIERIA MECATRONICA", "1AMC0047", "Circuitos Eléctricos"],
  ["202701", "INGENIERIA MECATRONICA", "1AMC0048", "Circuitos Electrónicos"],
  ["202701", "INGENIERIA MECATRONICA", "1AMC0055", "Sistemas Cad/Cam"],
  ["202701", "INGENIERIA MECATRONICA", "1AMC0061", "Inteligencia Artificial"],
  ["202701", "INGENIERIA MECATRONICA", "1AMC0071", "Ingeniería de Control 2"],
  ["202701", "INICIATIVA EMPRESARIAL", "1AAD0185", "Intrapreneurship"],
  ["202701", "INICIATIVA EMPRESARIAL", "1AAD0204", "Emprendimiento de Negocios Sostenibles: Formulación"],
  ["202701", "INICIATIVA EMPRESARIAL", "1AAD0687", "Design Thinking"],
  ["202701", "MEDICINA", "1AME0021", "Epidemiología"],
  ["202701", "MEDICINA", "1AME0108", "Gestión y Búsqueda de Información Científica"],
  ["202701", "MEDICINA", "1AME0129", "Estructura y Función"],
  ["202701", "MEDICINA", "1AME0141", "Sistema Tegumentario"],
  ["202701", "MEDICINA", "1AME0151", "Estilos de Vida, Medio Ambiente y Salud"],
  ["202701", "MEDICINA", "1AME0156", "Mecanismos Genéticos de la Enfermedad"],
  ["202701", "MEDICINA", "1AME0157", "Integración Clínico-Patológica 1"],
  ["202701", "MEDICINA", "1AME0160", "Integración Clínico-Patológica 2"],
  ["202701", "MEDICINA", "1AME0167", "Seminario Integrador 1"],
  ["202701", "MEDICINA", "1AME0177", "Gestión en Salud"],
  ["202701", "MEDICINA", "1AME0201", "Electivo de Externado 1"],
  ["202701", "MEDICINA", "1AME0202", "Electivo de Externado 2"],
  ["202701", "MEDICINA", "1AME0203", "Electivo de Externado 3"],
  ["202701", "MEDICINA", "1AME0204", "Electivo de Externado 4"],
  ["202701", "MEDICINA", "1AME0208", "Inmunidad e Infección"],
  ["202701", "MEDICINA", "1AME0211", "Estrategias Sanitarias"],
  ["202701", "MEDICINA", "1AME0218", "Medicina Legal"],
  ["202701", "MEDICINA", "1AME0226", "ISC Bioestadística en Salud Pública"],
  ["202701", "MEDICINA", "1AME0227", "ISC Enfermedades Globales"],
  ["202701", "MEDICINA", "1AME0228", "ISC Innovación en Salud Global"],
  ["202701", "MEDICINA", "1AME0229", "ISC Desarrollo de Sistemas de Salud"],
  ["202701", "MEDICINA", "1AME0253", "Práctica Médica: Exploración Mental"],
  ["202701", "MEDICINA", "1AME0254", "Práctica Médica: S Circulatorio y Respiratorio"],
  ["202701", "MEDICINA", "1AME0369", "Sistema Nervioso"],
  ["202701", "MEDICINA", "1AME0370", "Sistema Circulatorio"],
  ["202701", "MEDICINA", "1AME0371", "Sistema Respiratorio"],
  ["202701", "MEDICINA", "1AME0373", "Práctica Médica: S Locom Hemat y Digest"],
  ["202701", "MEDICINA", "1AME0374", "Sistema Digestivo"],
  ["202701", "MEDICINA", "1AME0375", "Sistema Hematopoyético"],
  ["202701", "MEDICINA", "1AME0376", "Sistema Locomotor"],
  ["202701", "MEDICINA", "1AME0377", "Cerebro y Comportamiento"],
  ["202701", "MEDICINA", "1AME0379", "Sistema Excretor"],
  ["202701", "MEDICINA", "1AME0388", "ISC Global Health and Development 1"],
  ["202701", "MEDICINA", "1AME0389", "ISC Global Health and Development 2"],
  ["202701", "MEDICINA", "1AME0403", "Estructura y Función"],
  ["202701", "MEDICINA", "1AME0404", "Fundamentos de la Salud"],
  ["202701", "MEDICINA", "1AME0405", "Sistema Tegumentario"],
  ["202701", "MEDICINA", "1AME0408", "Estilos de Vida, Medio Ambiente y Salud"],
  ["202701", "MEDICINA", "1AME0423", "Procesos Biológicos 2"],
  ["202701", "MEDICINA", "1AME0438", "Práctica Médica: S Nervioso y Tegumentario"],
  ["202701", "MEDICINA", "1AME0440", "Práctica Médica: S Circulatorio y Respiratorio"],
  ["202701", "MEDICINA", "1AME0441", "Práctica Médica: S Endoc Repr y Excr"],
  ["202701", "MEDICINA", "1AME0442", "Sistema Nervioso"],
  ["202701", "MEDICINA", "1AME0443", "Sistema Circulatorio"],
  ["202701", "MEDICINA", "1AME0444", "Sistema Respiratorio"],
  ["202701", "MEDICINA", "1AME0445", "Sistema Endocrino Y Reproductor"],
  ["202701", "MEDICINA", "1AME0452", "Sistema Excretor"],
  ["202701", "MEDICINA", "1AME0458", "Inteligencia Artificial y Gestión de la Información Científica"],
  ["202701", "MEDICINA", "1AME0459", "Procesos Biológicos 1"],
  ["202701", "MEDICINA VETERINARIA", "1AVT0189", "Integración de los Sistemas 1"],
  ["202701", "MEDICINA VETERINARIA", "1AVT0190", "Integración de los Sistemas 2"],
  ["202701", "MEDICINA VETERINARIA", "1AVT0202", "Estructura y Función"],
  ["202701", "NUTRICIÓN Y DIETÉTICA", "1ANU0232", "Epidemiología"],
  ["202701", "NUTRICIÓN Y DIETÉTICA", "1ANU0286", "Bioquímica de Alimentos y Bromatología"],
  ["202701", "PSICOLOGIA", "1APS0176", "Teorías de la Personalidad"],
  ["202701", "PSICOLOGIA", "1APS0252", "Psicología de la Conducta"],
  ["202701", "PSICOLOGIA", "1APS0254", "Psicoanálisis"],
  ["202701", "PSICOLOGIA", "1APS0283", "Selección Y Evaluación De Personal"],
  ["202701", "PSICOLOGIA", "1APS0287", "Patologías Actuales"],
  ["202701", "PSICOLOGIA", "1APS0314", "Psicología Forense"],
  ["202701", "PSICOLOGIA", "1APS0353", "Psicología de las Adicciones"],
  ["202701", "PSICOLOGIA", "1APS0378", "Psicopatología del Adulto"],
  ["202701", "PSICOLOGIA", "1APS0381", "Intervenciones en Contextos Laborales"],
  ["202701", "PSICOLOGIA", "1APS0389", "Curso de trabajo de Investigación y Seminarios Integradores"],
  ["202701", "PSICOLOGIA", "1APS0414", "Técnicas e Instrumentos de Evaluación Psicológica"],
  ["202701", "PSICOLOGIA", "1APS0418", "Estadística Aplicada"],
  ["202701", "PSICOLOGIA", "1APS0419", "Metodología De La Investigación"],
  ["202701", "PSICOLOGIA", "1APS0434", "Introducción A La Estadística"],
  ["202701", "PSICOLOGIA", "1APS0435", "Trabajo, Subjetividad y Salud Mental"],
  ["202701", "PSICOLOGIA", "1APS0496", "Bases De Evaluación Psicológica"],
  ["202701", "PSICOLOGIA", "1APS0572", "Introducción a la Psicología"],
  ["202701", "PSICOLOGIA", "1APS0584", "Bases Estruc. y Func. del Comportamiento Humano"],
  ["202701", "PSICOLOGIA", "1APS0592", "Salud Pública"],
  ["202701", "RELACIONES INTERNACIONALES", "1ARI0008", "Estadística Aplicada en Relaciones Internacionales"],
  ["202701", "RELACIONES INTERNACIONALES", "1ARI0016", "Métodos Cualitativos y Cuantitativos"],
  ["202701", "RELACIONES INTERNACIONALES", "1ARI0025", "Sistema Financiero y Monetario Internacional"],
  ["202701", "RELACIONES INTERNACIONALES", "1ARI0026", "Comercio Internacional"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1AHU0233", "Inglés Aplicado I"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1AHU0234", "Inglés Aplicado II"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0189", "Portugués Básico"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0195", "Chino Básico 1"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0224", "Francés Básico 1"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0247", "English Composition 2"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0324", "Traducción Directa del Inglés 1"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0329", "Traducción Directa Del Inglés 2"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0352", "Iniciación a la Traducción"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0354", "Iniciación a la Traducción Especializada"],
  ["202701", "TRADUCCION E INTERPRETACION PROFESIONAL", "1ATR0355", "Spanish-To-English Translation 3"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FAP0259", "Data Science Foundations"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FAP0315", "Data Science II - Analyst"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FAP0411", "SBA I_Foundations -Use of Big Data"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FAP0412", "SBA II_Data Analysis For Business"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FAP0428", "Data Science III - Specialist"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FAP0429", "Business Analytics"],
  ["202705", "ADMIN Y CIENCIA DE DATOS", "1FDA0019", "Social Media Analytics"],
  ["202705", "ADMINISTRACION DE EMPRESAS", "1FAP0126", "Administración de las Operaciones"],
  ["202705", "ADMINISTRACION DE EMPRESAS", "1FAP0127", "Dirección y Planificación Estratégica"],
  ["202705", "ADMINISTRACION DE EMPRESAS", "1FAP0419", "Gestión de la Cadena de Suministros"],
  ["202705", "ADMINISTRACION DE EMPRESAS", "1FAP0423", "Proyecto de Investigación I"],
  ["202705", "ADMINISTRACION DE EMPRESAS", "1FAP0432", "Estrategias de Negociación"],
  ["202705", "ADMINISTRACIÓN Y GERENCIA DEL EMPRENDIMIENTO", "1FGD0018", "Innovación para los Negocios"],
  ["202705", "ADMINISTRACIÓN Y GERENCIA DEL EMPRENDIMIENTO", "1FGD0023", "Desarrollo de Negocios 1"],
  ["202705", "ADMINISTRACIÓN Y GERENCIA DEL EMPRENDIMIENTO", "1FGD0029", "Financiamiento para la Innovación"],
  ["202705", "BANCA EPE", "1FBA0030", "Seminario de Empresas Familiares"],
  ["202705", "BANCA EPE", "1FBA0031", "Fund. Empresa Familiar & Gobierno Corporativo"],
  ["202705", "BANCA EPE", "1FBA0032", "Gestión y Sucesión de Empresas Familiares"],
  ["202705", "BANCA EPE", "1FBA0036", "Renta Fija y Renta Variable"],
  ["202705", "CIENCIAS EPE", "1FCE0082", "Matemática Básica"],
  ["202705", "CIENCIAS EPE", "1FCE0084", "Cálculo 1"],
  ["202705", "CIENCIAS EPE", "1FCE0085", "Cálculo 2"],
  ["202705", "CIENCIAS EPE", "1FCE0086", "Estadística Aplicada 1"],
  ["202705", "CIENCIAS EPE", "1FCE0087", "Estadística Aplicada 2"],
  ["202705", "CIENCIAS EPE", "1FCE0088", "Física 1"],
  ["202705", "CIENCIAS EPE", "1FCE0089", "Ecuaciones Diferenciales y Álgebra Lineal"],
  ["202705", "CIENCIAS EPE", "1FCE0090", "Física 2"],
  ["202705", "CIENCIAS EPE", "1FCE0091", "Matemática Discreta"],
  ["202705", "CIENCIAS EPE", "1FCE0101", "Matemática"],
  ["202705", "CIENCIAS EPE", "1FCE0102", "Matemática Empresarial"],
  ["202705", "CIENCIAS EPE", "1FCE0105", "Métodos Cuantitativos para los Negocios"],
  ["202705", "CIENCIAS EPE", "1FCE0141", "Estadística Descriptiva"],
  ["202705", "CIENCIAS EPE", "1FCE0142", "Estadística Inferencial"],
  ["202705", "CONTABILIDAD", "1FCP0037", "Costeo de Operaciones"],
  ["202705", "CONTABILIDAD", "1FCP0038", "Contabilidad"],
  ["202705", "CONTABILIDAD", "1FCP0040", "Contabilidad Intermedia"],
  ["202705", "CONTABILIDAD", "1FCP0041", "Costos y Presupuestos"],
  ["202705", "CONTABILIDAD", "1FCP0045", "Sistemas Avanzados de Costeo"],
  ["202705", "CONTABILIDAD", "1FCP0046", "Integración Contable"],
  ["202705", "CONTABILIDAD", "1FCP0047", "Análisis y Proyección de Estados Financieros"],
  ["202705", "CONTABILIDAD", "1FCP0049", "Contabilidad Gerencial"],
  ["202705", "CONTABILIDAD", "1FCP0052", "Niifs y su Incidencia Tributaria"],
  ["202705", "CONTABILIDAD", "1FCP0054", "Dirección Contable"],
  ["202705", "CONTABILIDAD", "1FCP0087", "Análisis e Interpretación de EEFF"],
  ["202705", "CONTABILIDAD", "1FCP0089", "Análisis e Interpretación de Estados Financieros"],
  ["202705", "CONTABILIDAD", "1FCP0090", "Valoración De Empresas, Fusiones Y Adquisiciones"],
  ["202705", "CONTABILIDAD", "1FCP0092", "Sistemas Integrados"],
  ["202705", "CONTABILIDAD", "1FCP0093", "Taller de Niifs"],
  ["202705", "CONTABILIDAD", "1FCP0094", "Tópicos de Derecho Tributario"],
  ["202705", "CONTABILIDAD", "1FCP0095", "Impuesto a la Renta"],
  ["202705", "CONTABILIDAD", "1FCP0096", "Impuestos Al Consumo"],
  ["202705", "DERECHO EPE", "1FDE0750", "Razonamiento e Investigación Jurídica"],
  ["202705", "DERECHO EPE", "1FDE0752", "Derechos de Propiedad"],
  ["202705", "DERECHO EPE", "1FDE0756", "Derecho Laboral"],
  ["202705", "DERECHO EPE", "1FDE0759", "Derechos Fundamentales"],
  ["202705", "DERECHO EPE", "1FDE0762", "Contratos I"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0000", "ISC Gestionar y Liderar para el Futuro del Trabajo"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0001", "ISC SQL Básico para Ciencia de Datos"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0002", "ISC Extended Reality Basics"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0003", "ISC Facebook Marketing Analytics"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0004", "ISC Acción por el Clima"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0005", "IIC Desarrollo Sostenible"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0006", "ISC Global Health and Development 1"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0007", "ISC Global Health and Development 2"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0008", "ISC Positive Psychology"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0009", "ISC Fotografía Digital: Desde Smartphones a DSLR"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0010", "ISC Diseño de Experiencia e Interfaz del Usuario"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0011", "ISC Python: Programación y Análisis de Datos"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0012", "ISC Lean Six Sigma"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0013", "ISC Analíticas de Marketing Digital"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0014", "ISC Gestión de Marca"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0016", "ISC Planificación Estratégica de Marketing Digital"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0017", "IIC Desarrollo Sostenible y Negocios"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0021", "ISC Fundamentos de Inteligencia Artificial"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0022", "ISC Prompting y Productividad con IA"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0023", "ISC IA y Liderazgo Estratégico"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0024", "ISC IA y el Futuro del Trabajo"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0025", "IIC Portafolio de Aplicaciones de IA"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0026", "ISC Contenido, Marca y Redes con IA"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0027", "ISC Excel para Analítica Asistida por IA"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0028", "ISC Visualización de datos con Power BI"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0029", "ISC Fundamentos de Microsoft Power Platform"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0030", "ISC Modelamiento Predictivo con Python"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0031", "ISC Gobierno y Transformación Digital"],
  ["202705", "DIRECCIÓN DE APRENDIZAJE DIGITAL", "1FOA0032", "ISC Fundamentos de la Computación Cuántica"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0028", "Economía"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0030", "Matemática Financiera"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0032", "Finanzas Aplicadas"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0034", "Finanzas Corporativas 2"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0035", "Evaluación de Proyectos"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0037", "Administración de Portafolios"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0054", "Historia Empresarial Peruana"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0055", "Evaluación Financiera de Proyectos de Inversión"],
  ["202705", "FINANZAS Y ECONOMIA EPE", "1FFP0059", "Análisis Y Evaluación Financiera"],
  ["202705", "HUMANIDADES EPE", "1FHE0059", "Estrategias de Redacción"],
  ["202705", "HUMANIDADES EPE", "1FHE0060", "Estrategias de Comunicación"],
  ["202705", "HUMANIDADES EPE", "1FHE0061", "Ética y Ciudadanía"],
  ["202705", "HUMANIDADES EPE", "1FHE0068", "Seminario de Investigación Académica"],
  ["202705", "HUMANIDADES EPE", "1FHE0130", "Applied AI"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0042", "Mecánica de Materiales"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0049", "Costos y Presupuestos"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0091", "Topografía"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0092", "Materiales De Construcción"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0093", "Tecnología del Concreto"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0094", "Estática"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0095", "Ingeniería De Carreteras"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0096", "Construcción I"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0097", "Mecánica de Suelos"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0098", "Dinámica"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0103", "Comportamiento y Diseño en Concreto"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0104", "Ingeniería de Tránsito"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0105", "Construcción II"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0108", "Planificación y Control de Obras"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0111", "Productividad en Obras"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0114", "Modelación de Edificaciones"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0115", "Mecánica de Fluidos"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0116", "Hidráulica de Canales"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0119", "Ingeniería Sismo-Resistente"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0132", "Análisis Estructural"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0133", "Ingeniería de Cimentaciones"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0134", "Análisis Numérico para Ingenieros Civiles"],
  ["202705", "INGENIERÍA CIVIL EPE", "1FIP0148", "Gerencia de Proyectos de Construcción"],
  ["202705", "INGENIERIA DE REDES Y COMUNICACIONES", "1FRC0070", "Comunicaciones Ópticas"],
  ["202705", "INGENIERIA DE REDES Y COMUNICACIONES", "1FRC0071", "Gestión de Servicios de Red 02"],
  ["202705", "INGENIERIA DE REDES Y COMUNICACIONES", "1FRC0072", "Seguridad de la Información"],
  ["202705", "INGENIERIA DE REDES Y COMUNICACIONES", "1FRC0075", "Arquitectura en Cloud Computing"],
  ["202705", "INGENIERIA DE REDES Y COMUNICACIONES", "1FRC0078", "Gestion de la Continuidad de Negocios"],
  ["202705", "INGENIERIA DE REDES Y COMUNICACIONES", "1FRC0095", "IOT en Cloud Computing"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0208", "Diseño de Base de Datos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0212", "Implementación de Base de Datos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0221", "Gerencia de Proyectos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0225", "Gestión de Servicios de TI"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0254", "Diseño de Procesos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0255", "Ingeniería De Requerimientos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0257", "Gestión De La Calidad Del Software"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0258", "Seguridad y Auditoria de Sistemas"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0278", "Redes y Comunicación de Datos I"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0280", "Planeamiento Estratégico de TI"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0281", "Analítica de Datos y Sistemas Predictivos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0282", "Diseño y Tecnologías UX"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0283", "Desarrollo Ágil"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0284", "Formulación y Evaluación de Proyectos"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0285", "Business Analytics Big Data"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0289", "Soluciones Cloud"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0303", "Open Source Software"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0305", "User Experience - UX"],
  ["202705", "INGENIERIA DE SISTEMAS - EPE", "1FIS0309", "Arquitectura Empresarial"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0165", "Gestión del Mantenimiento"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0217", "Sistemas de Información Erp"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0232", "Dibujo Asistido por el Computador"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0233", "Modelamiento Orientado a Objetos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0234", "Administración para Ingenieros"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0235", "Costeo de Operaciones"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0236", "Software para Ingenieros"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0237", "Estática"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0239", "Ingeniería de Métodos 1"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0240", "Ingeniería Económica"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0241", "Ingeniería de Procesos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0242", "Ingeniería de Métodos 2"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0243", "Calidad"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0245", "Planeamiento y Control de Operaciones"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0246", "Gerencia de Proyectos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0247", "Logística Integrada y Cadena de Abastecimientos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0248", "Simulación de Sistemas Discretos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0249", "Tecnología de Materiales y Manufactura"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0250", "Taller de Integración Profesional"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0251", "Sistemas Avanzados de Manufactura"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0252", "Optimización de Procesos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0254", "Factores Humanos"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0270", "Enfoque Al Cliente"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0271", "Six Sigma"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0272", "Fundamentos De Lean Manufacturing"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0274", "Finanzas"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0285", "Investigación de Operaciones 1"],
  ["202705", "INGENIERIA INDUSTRIAL EPE", "1FII0286", "Investigación de Operaciones 2"],
  ["202705", "MARKETING EPE", "1FMP0071", "Marketing"],
  ["202705", "MARKETING EPE", "1FMP0080", "Marketing y Venta Digital"],
  ["202705", "MARKETING EPE", "1FMP0082", "Project Management para Marketing"],
  ["202705", "MARKETING EPE", "1FMP0087", "Dirección Comercial"],
  ["202705", "MARKETING EPE", "1FMP0121", "Investigación de Mercados e Inteligencia Comercial"],
  ["202705", "MARKETING EPE", "1FMP0125", "Herramientas de Marketing Digital"],
  ["202705", "MARKETING EPE", "1FMP0130", "Planeamiento y Estrategia de Marketing"],
  ["202705", "MARKETING EPE", "1FMP0133", "Diseño de Experiencia Omnicanal"],
  ["202705", "MARKETING EPE", "1FMP0134", "Pricing & Revenue Growth"],
  ["202705", "MARKETING EPE", "1FMP0136", "Legalidad y Negocios Responsables"],
  ["202705", "MARKETING EPE", "1FMP0137", "Etica y Marketing de Compromiso y Sostenibilidad"],
  ["202705", "MARKETING EPE", "1FMP0138", "Inteligencia Analítica de Mercados"],
  ["202705", "MARKETING EPE", "1FMP0139", "Dirección de Ventas y Estrategias de Negociación"],
  ["202705", "MARKETING EPE", "1FMP0148", "Dirección Estrategica y Plan de Marketing"],
  ["202705", "MARKETING EPE", "1FMP0149", "Gestión de la Relación y la Experiencia del Cliente"],
  ["202705", "MARKETING EPE", "1FMP0150", "Agile Marketing & New Tools"],
  ["202705", "NEGOCIOS INTERNACIONALES", "1FNP0060", "International Supply Chain Management"],
  ["202705", "NEGOCIOS INTERNACIONALES", "1FNP0062", "Gerencia Comercial Internacional"],
  ["202705", "NEGOCIOS INTERNACIONALES", "1FNP0096", "Comercio Internacional"],
  ["202705", "NEGOCIOS INTERNACIONALES", "1FNP0098", "Desarrollo De Proyecto Internacional"],
  ["202705", "RECURSOS HUMANOS EPE", "1FAP0152", "Gerencia y Liderazgo"],
  ["202705", "RECURSOS HUMANOS EPE", "1FRH0247", "Gestión Estratégica Del Factor Humano"],
  ["202705", "RECURSOS HUMANOS EPE", "1FRH0254", "Gestión Del Cambio Organizacional"],
  ["202705", "RECURSOS HUMANOS EPE", "1FRH0554", "Gestión del Capital Humano"],
  ["202705", "RECURSOS HUMANOS EPE", "1FRH0555", "Hr Analytics"]
];

/**
 * Lógica principal del Simulador de Pensiones Verano 2027-0 y Buscador de Cursos (UPC)
 */
(function () {
  "use strict";

  const DATA = window.SIMULADOR_DATA;
  const CURSOS = window.CURSOS_DATA || [];

  // ==================== UTILIDADES ====================
  const normalizeText = (str) =>
    String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatMoney = (num) => {
    const val = Number(num) || 0;
    return (
      "S/ " +
      val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  };

  const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-leaving");
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function triggerErrorShake(cardEl, errorEl) {
    if (!cardEl) return;
    cardEl.classList.remove("has-error");
    void cardEl.offsetWidth; // Reinicia animación CSS
    cardEl.classList.add("has-error");
    if (errorEl) errorEl.classList.remove("hidden");
  }

  function clearFieldError(cardEl, errorEl) {
    if (cardEl) cardEl.classList.remove("has-error");
    if (errorEl) errorEl.classList.add("hidden");
  }

  function animateValue(el, target, duration = 620, prefix = "S/ ") {
    if (!el) return;
    const end = Number(target) || 0;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = end * eased;
      el.textContent =
        prefix +
        current.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatMoney(end);
      }
    }

    requestAnimationFrame(step);
  }

  function renderDonutChart(segmentsGroupEl, legendEl, centerValEl, items, totalDisplay) {
    if (!segmentsGroupEl || !legendEl) return;
    const r = 68;
    const circumference = 2 * Math.PI * r;
    const validItems = items.filter((it) => it.value > 0);
    const sumValues = validItems.reduce((acc, it) => acc + it.value, 0) || 1;

    segmentsGroupEl.innerHTML = "";
    legendEl.innerHTML = "";

    let cumulativeOffset = 0;

    validItems.forEach((item) => {
      const fraction = item.value / sumValues;
      const segLength = fraction * circumference;
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("class", "donut-segment");
      circle.setAttribute("cx", "90");
      circle.setAttribute("cy", "90");
      circle.setAttribute("r", String(r));
      circle.setAttribute("stroke", item.color);
      circle.setAttribute("stroke-dasharray", `${segLength} ${circumference}`);
      circle.setAttribute("stroke-dashoffset", String(circumference));

      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${item.label}: ${formatMoney(item.value)}`;
      circle.appendChild(title);

      segmentsGroupEl.appendChild(circle);

      const targetOffset = -cumulativeOffset;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          circle.setAttribute("stroke-dashoffset", String(targetOffset));
        });
      });

      cumulativeOffset += segLength;

      const li = document.createElement("li");
      li.innerHTML = `
        <span class="legend-left">
          <span class="legend-swatch" style="background:${item.color}"></span>
          <span>${escapeHtml(item.label)}</span>
        </span>
        <span class="legend-val">${formatMoney(item.value)}</span>
      `;
      legendEl.appendChild(li);
    });

    if (centerValEl) {
      animateValue(centerValEl, totalDisplay, 680);
    }
  }

  // ==================== ESTADO GLOBAL ====================
  const state = {
    view: "simulador",
    modality: "pregrado",
    selectedCareer: null,
    selectedCategory: null,
    selectedCredits: null,
    selectedCourseRange: null, // "1_curso" | "2_3_cursos"
    lastCalculationText: "",
    // Buscador de cursos
    courseQuery: "",
    coursePeriod: "ALL",
    courseDept: "ALL",
    courseVisibleLimit: 40,
    // Personalizado
    manualBoletas: []
  };

  // ==================== ELEMENTOS DOM ====================
  const els = {
    appTitle: document.getElementById("appTitle"),
    appSubtitle: document.getElementById("appSubtitle"),
    mainNav: document.getElementById("mainNav"),
    mainNavIndicator: document.getElementById("mainNavIndicator"),
    navTabs: Array.from(document.querySelectorAll(".seg-tab")),
    views: {
      simulador: document.getElementById("view-simulador"),
      cursos: document.getElementById("view-cursos"),
      personalizado: document.getElementById("view-personalizado")
    },

    modalityCards: Array.from(document.querySelectorAll(".modality-card")),
    modalityRuleHint: document.getElementById("modalityRuleHint"),

    careerFieldCard: document.getElementById("careerFieldCard"),
    careerInput: document.getElementById("careerInput"),
    clearCareerBtn: document.getElementById("clearCareerBtn"),
    careerDropdown: document.getElementById("careerDropdown"),
    careerStatusBadge: document.getElementById("careerStatusBadge"),
    careerCodePill: document.getElementById("careerCodePill"),
    careerErrorMsg: document.getElementById("careerErrorMsg"),

    categoryFieldCard: document.getElementById("categoryFieldCard"),
    categorySelect: document.getElementById("categorySelect"),
    categoryRateHint: document.getElementById("categoryRateHint"),
    categoryErrorMsg: document.getElementById("categoryErrorMsg"),

    loadFieldCard: document.getElementById("loadFieldCard"),
    loadFieldLabel: document.getElementById("loadFieldLabel"),
    loadSelectedBadge: document.getElementById("loadSelectedBadge"),
    creditBarContainer: document.getElementById("creditBarContainer"),
    epeCourseContainer: document.getElementById("epeCourseContainer"),
    epeCourseCards: Array.from(document.querySelectorAll(".course-option-card")),
    loadErrorMsg: document.getElementById("loadErrorMsg"),
    loadErrorText: document.getElementById("loadErrorText"),

    calcularBtn: document.getElementById("calcularBtn"),
    resetBtn: document.getElementById("resetBtn"),

    resultsSection: document.getElementById("resultsSection"),
    donutBadge: document.getElementById("donutBadge"),
    donutSegments: document.getElementById("donutSegments"),
    donutCenterLabel: document.getElementById("donutCenterLabel"),
    donutCenterValue: document.getElementById("donutCenterValue"),
    donutLegend: document.getElementById("donutLegend"),
    calendarBadge: document.getElementById("calendarBadge"),
    timelineContainer: document.getElementById("timelineContainer"),
    timelineNote: document.getElementById("timelineNote"),
    boletasList: document.getElementById("boletasList"),
    overpaymentNotice: document.getElementById("overpaymentNotice"),
    overpaymentAmount: document.getElementById("overpaymentAmount"),
    overpaymentText: document.getElementById("overpaymentText"),
    financialSummaryList: document.getElementById("financialSummaryList"),
    resolutionNotesBox: document.getElementById("resolutionNotesBox"),
    timestampLabel: document.getElementById("timestampLabel"),
    copyResultBtn: document.getElementById("copyResultBtn"),

    // Cursos
    courseSearchInput: document.getElementById("courseSearchInput"),
    clearCourseSearchBtn: document.getElementById("clearCourseSearchBtn"),
    coursePeriodFilters: Array.from(document.querySelectorAll("#coursePeriodFilters .filter-pill")),
    courseDeptFilter: document.getElementById("courseDeptFilter"),
    courseResultsCount: document.getElementById("courseResultsCount"),
    courseResultsGrid: document.getElementById("courseResultsGrid"),
    courseEmptyState: document.getElementById("courseEmptyState"),
    emptyStateHint: document.getElementById("emptyStateHint"),
    resetCourseFiltersBtn: document.getElementById("resetCourseFiltersBtn"),
    courseLoadMoreWrap: document.getElementById("courseLoadMoreWrap"),
    loadMoreCoursesBtn: document.getElementById("loadMoreCoursesBtn"),
    exampleChips: Array.from(document.querySelectorAll(".example-chip")),

    // Personalizado
    mConcepto: document.getElementById("mConcepto"),
    mCategoria: document.getElementById("mCategoria"),
    mCreditos: document.getElementById("mCreditos"),
    mMatricula: document.getElementById("mMatricula"),
    mCostoCredito: document.getElementById("mCostoCredito"),
    mPlantillaB1: document.getElementById("mPlantillaB1"),
    mNumBoletas: document.getElementById("mNumBoletas"),
    mDistribucion: document.getElementById("mDistribucion"),
    mUsarTotalManual: document.getElementById("mUsarTotalManual"),
    mTotalManual: document.getElementById("mTotalManual"),
    mGenerarBtn: document.getElementById("mGenerarBtn"),
    mLimpiarBtn: document.getElementById("mLimpiarBtn"),
    manualBoletasEditor: document.getElementById("manualBoletasEditor"),
    mObservaciones: document.getElementById("mObservaciones"),
    manualResultBox: document.getElementById("manualResultBox"),
    mDonutBadge: document.getElementById("mDonutBadge"),
    mDonutSegments: document.getElementById("mDonutSegments"),
    mDonutCenterValue: document.getElementById("mDonutCenterValue"),
    mDonutLegend: document.getElementById("mDonutLegend"),
    mSummaryList: document.getElementById("mSummaryList"),
    mCopyBtn: document.getElementById("mCopyBtn")
  };

  // ==================== NAVEGACIÓN PRINCIPAL ====================
  function switchView(viewName) {
    state.view = viewName;
    const idx = els.navTabs.findIndex((t) => t.dataset.view === viewName);
    els.navTabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    if (els.mainNavIndicator && idx >= 0) {
      els.mainNavIndicator.style.transform = `translateX(${idx * 100}%)`;
    }

    Object.entries(els.views).forEach(([key, panel]) => {
      panel.classList.toggle("hidden", key !== viewName);
      if (key === viewName) {
        panel.classList.remove("active");
        void panel.offsetWidth;
        panel.classList.add("active");
      }
    });

    updateHeaderSubtitle();

    if (viewName === "personalizado") {
      syncSimuladorToPersonalizado();
    } else if (viewName === "cursos") {
      setTimeout(() => els.courseSearchInput && els.courseSearchInput.focus(), 80);
    }
  }

  function updateHeaderSubtitle() {
    if (state.view === "cursos") {
      els.appTitle.textContent = "Buscador de Cursos";
      els.appSubtitle.textContent = "Oferta académica Verano 2027-0 · Pregrado (202701) y EPE (202705)";
    } else if (state.view === "personalizado") {
      els.appTitle.textContent = "Simulador Personalizado";
      els.appSubtitle.textContent = "Cálculo libre del asesor · Verano 2027-0";
    } else {
      const mod = DATA.MODALIDADES[state.modality];
      els.appTitle.textContent = "Simulador de Pensiones";
      els.appSubtitle.textContent = `${mod.nombre} · Resolución ${mod.resolucion}`;
    }
  }

  // ==================== SIMULADOR: MODALIDAD Y CARRERAS ====================
  function getCareersForModality(modality) {
    if (modality === "pregrado") return DATA.CARRERAS_PREGRADO;
    if (modality === "ws_pregrado" || modality === "ws_epe") return DATA.CARRERAS_WS;
    if (modality === "epe") return DATA.CARRERAS_EPE;
    return [];
  }

  function getCategoriesForSelection() {
    const mod = state.modality;
    if (!state.selectedCareer) return [];

    if (mod === "pregrado") {
      return DATA.TABLAS_PREGRADO[state.selectedCareer.tabla] || [];
    }
    if (mod === "ws_pregrado") {
      return DATA.CATEGORIAS_WS_PREGRADO.filter(
        (cat) => !(state.selectedCareer.sinCategoriaZ && cat.esZ)
      );
    }
    if (mod === "ws_epe") {
      return DATA.CATEGORIAS_WS_EPE;
    }
    if (mod === "epe") {
      const rangeKey = state.selectedCourseRange || "1_curso";
      return DATA.EPE_TARIFAS[rangeKey] || [];
    }
    return [];
  }

  function selectModality(modality) {
    state.modality = modality;
    state.selectedCareer = null;
    state.selectedCategory = null;
    state.selectedCredits = null;
    state.selectedCourseRange = modality === "epe" ? "1_curso" : null;

    els.modalityCards.forEach((btn) => {
      const active = btn.dataset.modality === modality;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    const modInfo = DATA.MODALIDADES[modality];
    els.modalityRuleHint.textContent = modInfo.descripcion;

    // Reset campos
    els.careerInput.value = "";
    els.clearCareerBtn.classList.add("hidden");
    els.careerStatusBadge.classList.add("hidden");
    els.careerDropdown.classList.add("hidden");
    clearFieldError(els.careerFieldCard, els.careerErrorMsg);

    resetCategorySelect();
    clearFieldError(els.categoryFieldCard, els.categoryErrorMsg);

    // Configurar Bloque 3 (créditos vs cursos EPE)
    if (modInfo.tipoCarga === "cursos") {
      els.loadFieldLabel.innerHTML = `<span class="step-num">3</span> Modalidad de matrícula (cursos EPE)`;
      els.creditBarContainer.classList.add("hidden");
      els.epeCourseContainer.classList.remove("hidden");
      setEpeCourseRange("1_curso");
    } else {
      els.loadFieldLabel.innerHTML = `<span class="step-num">3</span> Créditos académicos (máximo 11 créditos)`;
      els.epeCourseContainer.classList.add("hidden");
      els.creditBarContainer.classList.remove("hidden");
      renderCreditBar();
      els.loadSelectedBadge.textContent = "Sin seleccionar";
    }
    clearFieldError(els.loadFieldCard, els.loadErrorMsg);
    els.resultsSection.classList.add("hidden");
    updateHeaderSubtitle();
  }

  function resetCategorySelect() {
    els.categorySelect.innerHTML = `<option value="">-- Primero selecciona una carrera --</option>`;
    els.categorySelect.disabled = true;
    els.categoryRateHint.classList.add("hidden");
    els.categoryRateHint.textContent = "";
    state.selectedCategory = null;
  }

  function populateCategorySelect() {
    const categories = getCategoriesForSelection();
    const prevId = state.selectedCategory ? state.selectedCategory.id : "";

    els.categorySelect.innerHTML = `<option value="">-- Seleccione categoría --</option>`;
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      if (state.modality === "epe") {
        opt.textContent = `${cat.label} — C2/C3: ${formatMoney(cat.cuota2)}`;
      } else {
        opt.textContent = `${cat.label} — ${formatMoney(cat.costoCredito)} / créd.`;
      }
      els.categorySelect.appendChild(opt);
    });

    els.categorySelect.disabled = false;

    if (prevId && categories.some((c) => c.id === prevId)) {
      els.categorySelect.value = prevId;
      onCategoryChange();
    } else {
      state.selectedCategory = null;
      els.categoryRateHint.classList.add("hidden");
    }
  }

  function onCategoryChange() {
    const val = els.categorySelect.value;
    const categories = getCategoriesForSelection();
    state.selectedCategory = categories.find((c) => c.id === val) || null;
    clearFieldError(els.categoryFieldCard, els.categoryErrorMsg);

    if (state.selectedCategory) {
      els.categoryRateHint.classList.remove("hidden");
      if (state.modality === "epe") {
        els.categoryRateHint.textContent = `C1: ${formatMoney(state.selectedCategory.cuota1)} · C2/C3: ${formatMoney(state.selectedCategory.cuota2)}`;
      } else {
        els.categoryRateHint.textContent = `${formatMoney(state.selectedCategory.costoCredito)} / crédito`;
      }
    } else {
      els.categoryRateHint.classList.add("hidden");
    }
  }

  function renderCreditBar() {
    els.creditBarContainer.innerHTML = "";
    for (let i = 1; i <= 11; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "credit-btn" + (state.selectedCredits === i ? " active" : "");
      btn.textContent = String(i);
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(state.selectedCredits === i));
      btn.addEventListener("click", () => {
        state.selectedCredits = i;
        renderCreditBar();
        els.loadSelectedBadge.textContent = `${i} ${i === 1 ? "crédito" : "créditos"}`;
        clearFieldError(els.loadFieldCard, els.loadErrorMsg);
      });
      els.creditBarContainer.appendChild(btn);
    }
  }

  function setEpeCourseRange(rangeKey) {
    state.selectedCourseRange = rangeKey;
    els.epeCourseCards.forEach((card) => {
      const active = card.dataset.courseRange === rangeKey;
      card.classList.toggle("active", active);
      card.setAttribute("aria-checked", String(active));
    });
    els.loadSelectedBadge.textContent = rangeKey === "1_curso" ? "1 curso" : "2 y 3 cursos";
    clearFieldError(els.loadFieldCard, els.loadErrorMsg);
    if (state.selectedCareer) {
      populateCategorySelect();
    }
  }

  // ==================== AUTOCOMPLETE DE CARRERAS ====================
  function renderCareerDropdown(query) {
    const list = getCareersForModality(state.modality);
    const q = normalizeText(query);
    const matches = q
      ? list.filter(
          (c) =>
            normalizeText(c.nombre).includes(q) ||
            normalizeText(c.codigo).includes(q)
        )
      : list;

    els.careerDropdown.innerHTML = "";

    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "autocomplete-item";
      empty.innerHTML = `<span class="ac-name" style="color:var(--text-muted)">No se encontraron carreras con "${escapeHtml(query)}"</span>`;
      els.careerDropdown.appendChild(empty);
      els.careerDropdown.classList.remove("hidden");
      return;
    }

    matches.forEach((career) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "autocomplete-item";
      btn.innerHTML = `
        <span class="ac-name">${escapeHtml(career.nombre)}</span>
        <span class="ac-code">${escapeHtml(career.codigo)}</span>
      `;
      btn.addEventListener("click", () => selectCareer(career));
      els.careerDropdown.appendChild(btn);
    });

    els.careerDropdown.classList.remove("hidden");
  }

  function selectCareer(career) {
    state.selectedCareer = career;
    els.careerInput.value = career.nombre;
    els.clearCareerBtn.classList.remove("hidden");
    els.careerDropdown.classList.add("hidden");
    els.careerCodePill.textContent = career.codigo;
    els.careerStatusBadge.classList.remove("hidden");
    clearFieldError(els.careerFieldCard, els.careerErrorMsg);
    populateCategorySelect();
  }

  // ==================== CÁLCULO PRINCIPAL ====================
  function handleCalculate() {
    const modInfo = DATA.MODALIDADES[state.modality];
    let hasErrors = false;
    const missing = [];

    if (!state.selectedCareer) {
      triggerErrorShake(els.careerFieldCard, els.careerErrorMsg);
      hasErrors = true;
      missing.push("carrera");
    }

    if (!state.selectedCategory) {
      triggerErrorShake(els.categoryFieldCard, els.categoryErrorMsg);
      hasErrors = true;
      missing.push("categoría");
    }

    if (modInfo.tipoCarga === "creditos" && !state.selectedCredits) {
      els.loadErrorText.textContent = "Selecciona la cantidad de créditos (1 a 11).";
      triggerErrorShake(els.loadFieldCard, els.loadErrorMsg);
      hasErrors = true;
      missing.push("créditos");
    } else if (modInfo.tipoCarga === "cursos" && !state.selectedCourseRange) {
      els.loadErrorText.textContent = "Selecciona si es matrícula en 1 curso o 2 y 3 cursos.";
      triggerErrorShake(els.loadFieldCard, els.loadErrorMsg);
      hasErrors = true;
      missing.push("cantidad de cursos");
    }

    if (hasErrors) {
      showToast(`Completa los campos requeridos: ${missing.join(", ")}.`, "error");
      return;
    }

    const cal = DATA.CALENDARIOS[modInfo.calendario];
    const cat = state.selectedCategory;
    const matricula = DATA.MATRICULA;

    let cuota1 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let totalPension = 0;
    let totalCronograma = 0;
    let pagoExceso = 0;
    let cargaTexto = "";
    let costoCredTexto = "";
    let formulaNota = "";

    if (state.modality === "pregrado" || state.modality === "ws_pregrado") {
      const creditos = state.selectedCredits;
      cuota1 = cat.cuota1; // Equivale a 1.2 créditos
      totalPension = round2(creditos * cat.costoCredito);
      b1 = round2(matricula + cuota1);
      const saldo = round2(totalPension - cuota1);

      if (saldo < 0) {
        b2 = 0;
        b3 = 0;
        pagoExceso = round2(Math.abs(saldo));
      } else {
        b2 = round2(saldo / 2);
        b3 = round2(saldo - b2);
      }

      totalCronograma = round2(b1 + b2 + b3);
      cargaTexto = `${creditos} ${creditos === 1 ? "crédito" : "créditos"}`;
      costoCredTexto = formatMoney(cat.costoCredito);
      formulaNota = "B1 = Matrícula (S/ 182.50) + Cuota 1 (1.2 créditos). El saldo restante se divide entre B2 y B3.";
    } else if (state.modality === "epe") {
      cuota1 = cat.cuota1; // S/ 700.00
      b1 = round2(matricula + cuota1);
      b2 = cat.cuota2;
      b3 = cat.cuota3;
      totalPension = cat.totalPension;
      totalCronograma = round2(b1 + b2 + b3);
      cargaTexto = state.selectedCourseRange === "1_curso" ? "1 curso" : "2 y 3 cursos";
      costoCredTexto = "Tarifa fija por rango de cursos";
      formulaNota = "B1 = Matrícula (S/ 182.50) + Cuota 1 fija (S/ 700.00). B2 y B3 según escala EPE Verano 2027-0.";
    } else if (state.modality === "ws_epe") {
      const creditos = state.selectedCredits;
      cuota1 = cat.cuota1; // S/ 700.00 fijo
      totalPension = round2(creditos * cat.costoCredito);
      b1 = round2(matricula + cuota1);
      const saldo = round2(totalPension - cuota1);

      if (saldo < 0) {
        b2 = 0;
        b3 = 0;
        pagoExceso = round2(Math.abs(saldo));
      } else {
        b2 = round2(saldo / 2);
        b3 = round2(saldo - b2);
      }

      totalCronograma = round2(b1 + b2 + b3);
      cargaTexto = `${creditos} ${creditos === 1 ? "crédito" : "créditos"}`;
      costoCredTexto = formatMoney(cat.costoCredito);
      formulaNota = "B1 = Matrícula (S/ 182.50) + Cuota 1 fija (S/ 700.00). El saldo restante se divide entre B2 y B3.";
    }

    renderResults({
      modInfo,
      cal,
      career: state.selectedCareer,
      cat,
      matricula,
      cuota1,
      b1,
      b2,
      b3,
      totalPension,
      totalCronograma,
      pagoExceso,
      cargaTexto,
      costoCredTexto,
      formulaNota
    });
  }

  function renderResults(res) {
    // Re-disparar animación stagger
    els.resultsSection.classList.remove("hidden");
    const staggerEls = els.resultsSection.querySelectorAll(".stagger-item");
    staggerEls.forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });

    // 1. Donut SVG
    els.donutBadge.textContent = "3 Boletas";
    els.donutCenterLabel.textContent = res.pagoExceso > 0 ? "Total Boleta 1" : "Total Ciclo";

    const donutItems = [
      { label: "Matrícula", value: res.matricula, color: "#1c1c1e" },
      { label: "Cuota 1 (B1)", value: res.cuota1, color: "#d31010" },
      { label: "Boleta 2 (B2)", value: res.b2, color: "#2563eb" },
      { label: "Boleta 3 (B3)", value: res.b3, color: "#0d9488" }
    ];
    renderDonutChart(els.donutSegments, els.donutLegend, els.donutCenterValue, donutItems, res.totalCronograma);

    // 2. Timeline de fechas oficiales
    els.calendarBadge.textContent = res.modInfo.calendario === "pregrado" ? "Pregrado" : "EPE";
    els.timelineContainer.innerHTML = res.cal.boletas
      .map(
        (b, i) => `
      <div class="timeline-step tl-step-${i + 1}">
        <div class="tl-dot">${b.codigo}</div>
        <div class="tl-dates">
          <strong>Vence: ${b.vencimiento}</strong>
          <span>Publicación: ${b.publicacion}</span>
        </div>
        ${b.sinMora ? `<span class="tl-badge-ok">Sin mora ni gastos adm.</span>` : ""}
      </div>
    `
      )
      .join("");
    els.timelineNote.textContent = `${res.cal.nombre} · ${res.cal.notaCuota1}`;

    // 3. Tarjetas detalladas de boletas
    const b1Desc = `Vence ${res.cal.boletas[0].vencimiento} · Matrícula (${formatMoney(res.matricula)}) + Cuota 1 (${formatMoney(res.cuota1)})`;
    const b2Desc = `Vence ${res.cal.boletas[1].vencimiento} · Publicación ${res.cal.boletas[1].publicacion}`;
    const b3Desc = `Vence ${res.cal.boletas[2].vencimiento} · Publicación ${res.cal.boletas[2].publicacion}`;

    els.boletasList.innerHTML = `
      <div class="boleta-row">
        <div class="boleta-info">
          <strong>Boleta 1 (B1)</strong>
          <small>${escapeHtml(b1Desc)}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.b1}">S/ 0.00</span>
      </div>
      <div class="boleta-row">
        <div class="boleta-info">
          <strong>Boleta 2 (B2)</strong>
          <small>${escapeHtml(b2Desc)}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.b2}">S/ 0.00</span>
      </div>
      <div class="boleta-row">
        <div class="boleta-info">
          <strong>Boleta 3 (B3)</strong>
          <small>${escapeHtml(b3Desc)}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.b3}">S/ 0.00</span>
      </div>
      <div class="boleta-row is-total">
        <div class="boleta-info">
          <strong>${res.pagoExceso > 0 ? "TOTAL SEGÚN CRONOGRAMA" : "TOTAL VERANO 2027-0"}</strong>
          <small>${res.pagoExceso > 0 ? "Incluye saldo a favor en B1" : "Matrícula + Pensión completa del ciclo"}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.totalCronograma}">S/ 0.00</span>
      </div>
    `;

    els.boletasList.querySelectorAll("[data-anim]").forEach((el) => {
      animateValue(el, Number(el.dataset.anim), 560);
    });

    // 4. Pago en exceso
    if (res.pagoExceso > 0) {
      els.overpaymentNotice.classList.remove("hidden");
      els.overpaymentAmount.textContent = formatMoney(res.pagoExceso);
      els.overpaymentText.innerHTML = `Las boletas B2 y B3 quedan en <strong>S/ 0.00</strong> porque el valor de tu pensión (${formatMoney(res.totalPension)}) es menor que la Cuota 1 (${formatMoney(res.cuota1)}). El estudiante debe generar una solicitud virtual de <strong>Devolución de Pagos</strong> por motivo Pago en Exceso (${escapeHtml(res.cal.devolucion)}); la devolución no es automática.`;
    } else {
      els.overpaymentNotice.classList.add("hidden");
    }

    // 5. Ficha financiera
    const realTotalCiclo = round2(res.matricula + res.totalPension);
    els.financialSummaryList.innerHTML = `
      <div class="kv-row"><span class="kv-label">Modalidad</span><span class="kv-value">${escapeHtml(res.modInfo.nombre)}</span></div>
      <div class="kv-row"><span class="kv-label">Resolución</span><span class="kv-value">${escapeHtml(res.modInfo.resolucion)}</span></div>
      <div class="kv-row"><span class="kv-label">Carrera</span><span class="kv-value">${escapeHtml(res.career.nombre)} (${escapeHtml(res.career.codigo)})</span></div>
      <div class="kv-row"><span class="kv-label">Categoría</span><span class="kv-value">${escapeHtml(res.cat.label)}</span></div>
      <div class="kv-row"><span class="kv-label">Carga académica</span><span class="kv-value">${escapeHtml(res.cargaTexto)}</span></div>
      <div class="kv-row"><span class="kv-label">Costo por crédito</span><span class="kv-value">${escapeHtml(res.costoCredTexto)}</span></div>
      <div class="kv-row"><span class="kv-label">Derecho de matrícula</span><span class="kv-value">${formatMoney(res.matricula)}</span></div>
      <div class="kv-row"><span class="kv-label">Total pensión</span><span class="kv-value">${formatMoney(res.totalPension)}</span></div>
      <div class="kv-row highlight"><span class="kv-label">Total del ciclo (Mat. + Pensión)</span><span class="kv-value">${formatMoney(realTotalCiclo)}</span></div>
    `;

    // Notas de resolución
    const notes = [`Nota de cálculo: ${res.formulaNota}`];
    if (res.career.nota) notes.push(res.career.nota);
    if (res.career.sinCategoriaZ) notes.push("* La categoría Z no aplica para la carrera de Derecho (WS).");
    if (state.modality === "pregrado" && res.cat.id === "H5") notes.push(DATA.NOTA_PRONABEC);

    els.resolutionNotesBox.innerHTML = notes.map((n) => `<p>${escapeHtml(n)}</p>`).join("");
    els.resolutionNotesBox.classList.remove("hidden");

    // Timestamp y texto copiable
    const nowStr = new Date().toLocaleString("es-PE");
    els.timestampLabel.textContent = `Generado: ${nowStr}`;

    state.lastCalculationText = [
      `SIMULADOR DE PENSIONES UPC - VERANO 2027-0`,
      `Modalidad: ${res.modInfo.nombre} (${res.modInfo.resolucion})`,
      `Carrera: ${res.career.nombre} (${res.career.codigo})`,
      `Categoría: ${res.cat.label} | Carga: ${res.cargaTexto}`,
      `Matrícula: ${formatMoney(res.matricula)} | Pensión: ${formatMoney(res.totalPension)}`,
      `--- CRONOGRAMA DE BOLETAS ---`,
      `B1 (Vence ${res.cal.boletas[0].vencimiento}): ${formatMoney(res.b1)} [Incluye matrícula + Cuota 1]`,
      `B2 (Vence ${res.cal.boletas[1].vencimiento}): ${formatMoney(res.b2)}`,
      `B3 (Vence ${res.cal.boletas[2].vencimiento}): ${formatMoney(res.b3)}`,
      `Total Cronograma: ${formatMoney(res.totalCronograma)}`,
      res.pagoExceso > 0
        ? `Pago en exceso a favor del alumno: ${formatMoney(res.pagoExceso)} (Devolución: ${res.cal.devolucion})`
        : `Total del ciclo (Matrícula + Pensión): ${formatMoney(realTotalCiclo)}`,
      `Generado: ${nowStr} (Información referencial)`
    ].join("\n");

    els.resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function handleReset() {
    selectModality(state.modality);
    showToast("Consulta reiniciada.", "info");
  }

  // ==================== BUSCADOR DE CURSOS ====================
  function initCoursesModule() {
    const deptSet = new Set();
    CURSOS.forEach((c) => deptSet.add(c[1]));
    const depts = Array.from(deptSet).sort((a, b) => a.localeCompare(b, "es"));

    depts.forEach((dept) => {
      const opt = document.createElement("option");
      opt.value = dept;
      opt.textContent = dept;
      els.courseDeptFilter.appendChild(opt);
    });

    renderCoursesList();
  }

  function highlightMatch(text, rawQuery) {
    const safe = escapeHtml(text);
    const q = rawQuery.trim();
    if (!q) return safe;
    try {
      const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escapedQ})`, "gi");
      return safe.replace(regex, `<mark class="hl">$1</mark>`);
    } catch {
      return safe;
    }
  }

  function renderCoursesList() {
    const qNorm = normalizeText(state.courseQuery);
    const period = state.coursePeriod;
    const dept = state.courseDept;

    els.clearCourseSearchBtn.classList.toggle("hidden", !state.courseQuery);

    const filtered = CURSOS.filter((row) => {
      if (period !== "ALL" && row[0] !== period) return false;
      if (dept !== "ALL" && row[1] !== dept) return false;
      if (!qNorm) return true;
      return (
        normalizeText(row[2]).includes(qNorm) ||
        normalizeText(row[3]).includes(qNorm) ||
        normalizeText(row[1]).includes(qNorm)
      );
    });

    const total = filtered.length;
    const slice = filtered.slice(0, state.courseVisibleLimit);

    els.courseResultsCount.textContent =
      total === 1
        ? "1 curso encontrado"
        : `Mostrando ${slice.length} de ${total} cursos`;

    if (total === 0) {
      els.courseResultsGrid.innerHTML = "";
      els.courseEmptyState.classList.remove("hidden");
      els.courseLoadMoreWrap.classList.add("hidden");
      els.emptyStateHint.textContent = state.courseQuery
        ? `No se halló "${state.courseQuery}" dentro de los 754 cursos programados para Verano 2027-0.`
        : "No hay cursos que coincidan con los filtros seleccionados.";
      return;
    }

    els.courseEmptyState.classList.add("hidden");

    els.courseResultsGrid.innerHTML = slice
      .map((row, idx) => {
        const [per, dep, cod, nom] = row;
        const isPregrado = per === "202701";
        const badgeLabel = isPregrado ? "Pregrado · 202701" : "EPE · 202705";
        const badgeClass = isPregrado ? "pregrado" : "epe";
        const delay = Math.min(idx * 14, 240);

        return `
          <article class="course-card" style="animation-delay:${delay}ms">
            <div>
              <div class="course-card-top">
                <span class="course-code-badge">${highlightMatch(cod, state.courseQuery)}</span>
                <span class="course-period-tag ${badgeClass}">${badgeLabel}</span>
              </div>
              <h3 class="course-title-text">${highlightMatch(nom, state.courseQuery)}</h3>
            </div>
            <div class="course-card-bottom">
              <span class="course-dept" title="${escapeHtml(dep)}">${highlightMatch(dep, state.courseQuery)}</span>
              <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                <span class="course-status-pill">Ofertado 2027-0</span>
                <button type="button" class="copy-course-btn" data-copy="${escapeHtml(cod + " - " + nom)}">Copiar</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.courseResultsGrid.querySelectorAll(".copy-course-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.dataset.copy);
        btn.textContent = "✓";
        showToast(`Curso copiado: ${btn.dataset.copy}`, "success");
        setTimeout(() => (btn.textContent = "Copiar"), 1400);
      });
    });

    if (total > state.courseVisibleLimit) {
      els.courseLoadMoreWrap.classList.remove("hidden");
      els.loadMoreCoursesBtn.textContent = `Mostrar más cursos (${total - state.courseVisibleLimit} restantes)`;
    } else {
      els.courseLoadMoreWrap.classList.add("hidden");
    }
  }

  // ==================== MODO PERSONALIZADO ====================
  function syncSimuladorToPersonalizado() {
    if (state.selectedCareer) {
      els.mConcepto.value = `${state.selectedCareer.nombre} (${state.selectedCareer.codigo})`;
    }
    if (state.selectedCategory) {
      els.mCategoria.value = state.selectedCategory.label;
      if (state.selectedCategory.costoCredito) {
        els.mCostoCredito.value = state.selectedCategory.costoCredito;
      }
    }
    if (state.selectedCredits) {
      els.mCreditos.value = state.selectedCredits;
    }
    if (state.modality === "epe" || state.modality === "ws_epe") {
      els.mPlantillaB1.value = "fijo_700";
    } else {
      els.mPlantillaB1.value = "1.2_creditos";
    }
    if (state.manualBoletas.length === 0) {
      generatePersonalizadoBoletas();
    }
  }

  function generatePersonalizadoBoletas() {
    const num = Math.max(1, Math.min(12, parseInt(els.mNumBoletas.value, 10) || 3));
    const matricula = Math.max(0, parseFloat(els.mMatricula.value) || 0);
    const creditos = Math.max(0, parseFloat(els.mCreditos.value) || 0);
    const costoCred = Math.max(0, parseFloat(els.mCostoCredito.value) || 0);
    const plantilla = els.mPlantillaB1.value;
    const dist = els.mDistribucion.value;

    const totalBase = els.mUsarTotalManual.checked
      ? Math.max(0, parseFloat(els.mTotalManual.value) || 0)
      : round2(matricula + creditos * costoCred);

    let b1Amount = 0;
    if (plantilla === "1.2_creditos") {
      b1Amount = round2(matricula + 1.2 * costoCred);
    } else if (plantilla === "fijo_700") {
      b1Amount = round2(matricula + 700);
    } else if (plantilla === "solo_matricula") {
      b1Amount = round2(matricula);
    } else {
      b1Amount = state.manualBoletas[0] ? Number(state.manualBoletas[0].importe) || 0 : round2(matricula);
    }

    const oldBoletas = state.manualBoletas.slice();
    const newBoletas = [];
    const remainingCount = num - 1;
    const saldo = round2(Math.max(0, totalBase - b1Amount));

    for (let i = 0; i < num; i++) {
      const prev = oldBoletas[i] || {};
      let importe = 0;

      if (i === 0) {
        importe = b1Amount;
      } else if (dist === "iguales" && remainingCount > 0) {
        if (i === num - 1) {
          const prevRest = round2(saldo / remainingCount) * (remainingCount - 1);
          importe = round2(Math.max(0, saldo - prevRest));
        } else {
          importe = round2(saldo / remainingCount);
        }
      } else if (dist === "ceros") {
        importe = 0;
      } else {
        importe = Number(prev.importe) || 0;
      }

      newBoletas.push({
        concepto: prev.concepto || (i === 0 ? "Matrícula + Cuota 1" : `Cuota ${i + 1}`),
        importe,
        vencimiento: prev.vencimiento || ""
      });
    }

    state.manualBoletas = newBoletas;
    renderManualBoletasEditor();
    renderPersonalizadoResults();
  }

  function renderManualBoletasEditor() {
    els.manualBoletasEditor.innerHTML = "";
    state.manualBoletas.forEach((b, idx) => {
      const card = document.createElement("div");
      card.className = "manual-boleta-card";
      card.innerHTML = `
        <strong>Boleta ${idx + 1} (B${idx + 1})</strong>
        <input type="text" class="ios-input m-b-concepto" data-idx="${idx}" value="${escapeHtml(b.concepto)}" placeholder="Concepto">
        <input type="number" class="ios-input m-b-importe" data-idx="${idx}" step="0.01" min="0" value="${b.importe.toFixed(2)}" placeholder="Importe S/">
        <input type="text" class="ios-input m-b-fecha" data-idx="${idx}" value="${escapeHtml(b.vencimiento)}" placeholder="Vencimiento (ej. 16/12/2026)">
      `;
      els.manualBoletasEditor.appendChild(card);
    });

    els.manualBoletasEditor.querySelectorAll(".m-b-concepto").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.manualBoletas[inp.dataset.idx].concepto = inp.value;
        renderPersonalizadoResults();
      });
    });

    els.manualBoletasEditor.querySelectorAll(".m-b-importe").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.manualBoletas[inp.dataset.idx].importe = Math.max(0, parseFloat(inp.value) || 0);
        renderPersonalizadoResults();
      });
    });

    els.manualBoletasEditor.querySelectorAll(".m-b-fecha").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.manualBoletas[inp.dataset.idx].vencimiento = inp.value;
        renderPersonalizadoResults();
      });
    });
  }

  function renderPersonalizadoResults() {
    if (state.manualBoletas.length === 0) return;
    els.manualResultBox.classList.remove("hidden");

    const total = round2(state.manualBoletas.reduce((acc, b) => acc + (Number(b.importe) || 0), 0));
    els.mDonutBadge.textContent = `${state.manualBoletas.length} ${state.manualBoletas.length === 1 ? "Boleta" : "Boletas"}`;

    const palette = ["#d31010", "#2563eb", "#0d9488", "#7c3aed", "#ea580c", "#1c1c1e", "#0284c7", "#16a34a", "#be123c", "#ca8a04", "#4f46e5", "#334155"];
    const items = state.manualBoletas.map((b, idx) => ({
      label: `B${idx + 1} · ${b.concepto || "Cuota"}`,
      value: Number(b.importe) || 0,
      color: palette[idx % palette.length]
    }));

    renderDonutChart(els.mDonutSegments, els.mDonutLegend, els.mDonutCenterValue, items, total);

    const rows = state.manualBoletas.map(
      (b, idx) => `
      <div class="kv-row">
        <span class="kv-label">B${idx + 1} (${escapeHtml(b.concepto || "Cuota")}${b.vencimiento ? " · " + escapeHtml(b.vencimiento) : ""})</span>
        <span class="kv-value">${formatMoney(b.importe)}</span>
      </div>
    `
    );
    if (els.mObservaciones.value.trim()) {
      rows.push(`<div class="kv-row"><span class="kv-label">Observación</span><span class="kv-value">${escapeHtml(els.mObservaciones.value.trim())}</span></div>`);
    }
    rows.push(`<div class="kv-row highlight"><span class="kv-label">Total definido</span><span class="kv-value">${formatMoney(total)}</span></div>`);
    els.mSummaryList.innerHTML = rows.join("");
  }

  // ==================== EVENTOS ====================
  function bindEvents() {
    els.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    els.modalityCards.forEach((btn) => {
      btn.addEventListener("click", () => selectModality(btn.dataset.modality));
    });

    els.careerInput.addEventListener("focus", () => renderCareerDropdown(els.careerInput.value));
    els.careerInput.addEventListener("input", () => {
      state.selectedCareer = null;
      els.careerStatusBadge.classList.add("hidden");
      els.clearCareerBtn.classList.toggle("hidden", !els.careerInput.value);
      resetCategorySelect();
      renderCareerDropdown(els.careerInput.value);
    });

    els.clearCareerBtn.addEventListener("click", () => {
      state.selectedCareer = null;
      els.careerInput.value = "";
      els.clearCareerBtn.classList.add("hidden");
      els.careerStatusBadge.classList.add("hidden");
      resetCategorySelect();
      els.careerInput.focus();
      renderCareerDropdown("");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".autocomplete-wrap")) {
        els.careerDropdown.classList.add("hidden");
      }
    });

    els.categorySelect.addEventListener("change", onCategoryChange);

    els.epeCourseCards.forEach((card) => {
      card.addEventListener("click", () => setEpeCourseRange(card.dataset.courseRange));
    });

    els.calcularBtn.addEventListener("click", handleCalculate);
    els.resetBtn.addEventListener("click", handleReset);

    els.copyResultBtn.addEventListener("click", () => {
      if (!state.lastCalculationText) return;
      navigator.clipboard?.writeText(state.lastCalculationText);
      els.copyResultBtn.classList.add("copied");
      els.copyResultBtn.querySelector("span").textContent = "¡Copiado!";
      showToast("Resumen copiado al portapapeles.", "success");
      setTimeout(() => {
        els.copyResultBtn.classList.remove("copied");
        els.copyResultBtn.querySelector("span").textContent = "Copiar Resumen";
      }, 1800);
    });

    // Cursos
    els.courseSearchInput.addEventListener("input", (e) => {
      state.courseQuery = e.target.value;
      state.courseVisibleLimit = 40;
      renderCoursesList();
    });

    els.clearCourseSearchBtn.addEventListener("click", () => {
      state.courseQuery = "";
      els.courseSearchInput.value = "";
      state.courseVisibleLimit = 40;
      renderCoursesList();
      els.courseSearchInput.focus();
    });

    els.coursePeriodFilters.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.coursePeriod = btn.dataset.period;
        state.courseVisibleLimit = 40;
        els.coursePeriodFilters.forEach((b) => b.classList.toggle("active", b === btn));
        renderCoursesList();
      });
    });

    els.courseDeptFilter.addEventListener("change", (e) => {
      state.courseDept = e.target.value;
      state.courseVisibleLimit = 40;
      renderCoursesList();
    });

    els.resetCourseFiltersBtn.addEventListener("click", () => {
      state.courseQuery = "";
      state.coursePeriod = "ALL";
      state.courseDept = "ALL";
      state.courseVisibleLimit = 40;
      els.courseSearchInput.value = "";
      els.courseDeptFilter.value = "ALL";
      els.coursePeriodFilters.forEach((b) => b.classList.toggle("active", b.dataset.period === "ALL"));
      renderCoursesList();
    });

    els.loadMoreCoursesBtn.addEventListener("click", () => {
      state.courseVisibleLimit += 40;
      renderCoursesList();
    });

    els.exampleChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.courseQuery = chip.dataset.example;
        els.courseSearchInput.value = chip.dataset.example;
        state.courseVisibleLimit = 40;
        renderCoursesList();
      });
    });

    // Personalizado
    els.mUsarTotalManual.addEventListener("change", () => {
      els.mTotalManual.disabled = !els.mUsarTotalManual.checked;
    });
    els.mGenerarBtn.addEventListener("click", () => {
      generatePersonalizadoBoletas();
      showToast("Boletas personalizadas actualizadas.", "success");
    });
    els.mLimpiarBtn.addEventListener("click", () => {
      state.manualBoletas.forEach((b) => (b.importe = 0));
      renderManualBoletasEditor();
      renderPersonalizadoResults();
      showToast("Importes limpiados.", "info");
    });
    els.mObservaciones.addEventListener("input", renderPersonalizadoResults);
    els.mCopyBtn.addEventListener("click", () => {
      const total = round2(state.manualBoletas.reduce((acc, b) => acc + (Number(b.importe) || 0), 0));
      const lines = [
        `SIMULACIÓN PERSONALIZADA UPC - VERANO 2027-0`,
        els.mConcepto.value ? `Concepto: ${els.mConcepto.value}` : null,
        els.mCategoria.value ? `Categoría: ${els.mCategoria.value}` : null,
        ...state.manualBoletas.map(
          (b, i) => `B${i + 1} (${b.concepto}${b.vencimiento ? " - Vence " + b.vencimiento : ""}): ${formatMoney(b.importe)}`
        ),
        `Total: ${formatMoney(total)}`,
        els.mObservaciones.value.trim() ? `Observación: ${els.mObservaciones.value.trim()}` : null
      ].filter(Boolean);
      navigator.clipboard?.writeText(lines.join("\n"));
      showToast("Resumen personalizado copiado.", "success");
    });
  }

  // ==================== INICIALIZACIÓN ====================
  function init() {
    bindEvents();
    selectModality("pregrado");
    initCoursesModule();
    generatePersonalizadoBoletas();
  }

  init();
})();
