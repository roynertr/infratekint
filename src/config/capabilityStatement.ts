/**
 * Verified facts from the INFRATEK INT. L.L.C. Capability Statement PDF.
 * Keep this file aligned with public/docs/INFRATEK-Capability-Statement.pdf.
 */

export const CAPABILITY_STATEMENT_PDF_HREF = "/docs/INFRATEK-Capability-Statement.pdf";
export const CAPABILITY_STATEMENT_PDF_FILENAME = "INFRATEK-Capability-Statement.pdf";
export const CAPABILITY_STATEMENT_ROUTE = "/capability-statement";

export const capabilityStatementFacts = {
  legalName: "INFRATEK INT. L.L.C.",
  samStatus: "Active",
  uei: "DT7BF3VNLM76",
  cage: "24EC2",
  primaryNaics: "541330",
  size: "Small Business",
  entity: "New Jersey LLC, formed 2024",
  location: "Belleville, NJ",
  naics: [
    { code: "541330", label: "Engineering Services (primary)" },
    { code: "541618", label: "Other Management Consulting" },
    { code: "541611", label: "General Management Consulting" },
  ],
  engagement: [
    "Subcontract, teaming agreement, or MSA",
    "Remote delivery nationwide",
    "Travel when authorized",
  ],
  contact: {
    name: "Royner Tineo",
    title: "MSc., PMP®, COBie CP, Managing Principal",
    phone: "+1 (551) 587-1393",
    email: "roynertineo@infratekint.com",
    website: "www.infratekint.com",
  },
} as const;

export const capabilityStatementCopy = {
  en: {
    nav: "Capability",
    footer: "Capability Statement",
    badge: "Capability Statement",
    pageTitle: "INFRATEK Capability Statement — SAM.gov, UEI, CAGE, and NAICS",
    pageDescription:
      "View or download the INFRATEK INT. L.L.C. Capability Statement. SAM.gov Active, UEI DT7BF3VNLM76, CAGE 24EC2, Primary NAICS 541330, Small Business.",
    heading: "Capability Statement",
    lead: "INFRATEK provides BIM management and COBie quality control for building owners and prime contractors. We help make sure the digital models and equipment data delivered with a building are complete, accurate, and ready for operations and maintenance.",
    tagline: "Building Information You Can Trust, from Design to Operations",
    calloutHeading: "Federal contracting details, ready to share",
    calloutLead:
      "Review the INFRATEK Capability Statement for SAM.gov registration, UEI, CAGE, NAICS, and how we support building owners and prime contractors.",
    viewPdf: "View PDF",
    downloadPdf: "Download PDF",
    openPage: "Capability Statement details",
    previewHeading: "Preview",
    previewFallback: "If the preview does not load in your browser, open the PDF in a new tab or download the file.",
    facts: {
      sam: "SAM.gov",
      uei: "UEI",
      cage: "CAGE",
      naics: "Primary NAICS",
      size: "Size",
    },
    corporateHeading: "Corporate data",
    naicsHeading: "NAICS",
    engageHeading: "How to engage",
    competenciesHeading: "Core competencies",
    competencies: [
      {
        title: "BIM Management",
        text: "BIM execution plans (BEP), model coordination, clash reviews, and shared project data environments (CDE).",
      },
      {
        title: "COBie & Asset Data Quality Control",
        text: "Checks of equipment, warranty, and maintenance data in COBie, a standard format for building handover.",
      },
      {
        title: "Owner Information Requirements",
        text: "Clear specifications for the models and data contractors must deliver, aligned with ISO 19650.",
      },
      {
        title: "Reality Capture & Automation",
        text: "Laser scans converted to BIM models (Scan-to-BIM) and automated data checks.",
      },
    ],
    pdfLanguageNote: "",
    contactHeading: "Need the Capability Statement for a bid or teaming discussion?",
    contactLead:
      "Open or download the PDF, or contact INFRATEK to discuss subcontract, teaming, or MSA engagement.",
  },
  es: {
    nav: "Capacidades",
    footer: "Declaración de capacidades",
    badge: "Declaración de capacidades",
    pageTitle: "Declaración de capacidades INFRATEK — SAM.gov, UEI, CAGE y NAICS",
    pageDescription:
      "Consulte o descargue la Capability Statement de INFRATEK INT. L.L.C. SAM.gov Active, UEI DT7BF3VNLM76, CAGE 24EC2, NAICS principal 541330, Small Business.",
    heading: "Declaración de capacidades",
    lead: "INFRATEK ofrece gestión BIM y control de calidad COBie para propietarios de edificios y contratistas principales. Ayudamos a que los modelos digitales y los datos de equipos entregados con un edificio estén completos, sean precisos y queden listos para operación y mantenimiento.",
    tagline: "Building Information You Can Trust, from Design to Operations",
    calloutHeading: "Datos de contratación federal, listos para compartir",
    calloutLead:
      "Revise la Capability Statement de INFRATEK: registro SAM.gov, UEI, CAGE, NAICS y cómo apoyamos a propietarios y contratistas principales.",
    viewPdf: "Ver PDF",
    downloadPdf: "Descargar PDF",
    openPage: "Detalles de la declaración",
    previewHeading: "Vista previa",
    previewFallback:
      "Si la vista previa no carga en su navegador, abra el PDF en una pestaña nueva o descargue el archivo.",
    facts: {
      sam: "SAM.gov",
      uei: "UEI",
      cage: "CAGE",
      naics: "NAICS principal",
      size: "Tamaño",
    },
    corporateHeading: "Datos corporativos",
    naicsHeading: "NAICS",
    engageHeading: "Cómo contratar",
    competenciesHeading: "Competencias principales",
    competencies: [
      {
        title: "Gestión BIM",
        text: "Planes de ejecución BIM (BEP), coordinación de modelos, revisiones de interferencias y entornos comunes de datos (CDE).",
      },
      {
        title: "Control de calidad COBie y datos de activos",
        text: "Revisión de datos de equipos, garantías y mantenimiento en COBie, formato estándar para la entrega del edificio.",
      },
      {
        title: "Requisitos de información del propietario",
        text: "Especificaciones claras de los modelos y datos que deben entregar los contratistas, alineadas con ISO 19650.",
      },
      {
        title: "Captura de realidad y automatización",
        text: "Nubes de puntos convertidas a modelos BIM (Scan-to-BIM) y chequeos automatizados de datos.",
      },
    ],
    pdfLanguageNote: "El PDF oficial está en inglés, como documento de contratación para clientes en Estados Unidos.",
    contactHeading: "¿Necesita la Capability Statement para una oferta o un acuerdo de equipo?",
    contactLead:
      "Abra o descargue el PDF, o contacte a INFRATEK para hablar de subcontrato, teaming o MSA.",
  },
} as const;
