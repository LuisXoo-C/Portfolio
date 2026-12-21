export function formatDuration(startYM, endYM = null) {
  const [startY, startM] = startYM.split('-').map(Number);
  const now = new Date();
  const [endY, endM] = endYM
    ? endYM.split('-').map(Number)
    : [now.getFullYear(), now.getMonth() + 1];

  const totalMonths = Math.max(1, (endY - startY) * 12 + (endM - startM) + 1);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'año' : 'años'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mes' : 'meses'}`);
  return parts.join(' ');
}

export const experiences = [
  {
    period: 'Octubre 2026 - Presente',
    startDate: '2026-10',
    position: 'Ingeniero de Datos - Oficial ETL',
    company: 'Grupo Ficohsa - OE System',
    description: 'Realizando pipelines de datos para la automatización de procesos y consumo de datos con Microsoft Fabric y Azure Synapse.',
    achievements: [],
    technologies: ['Microsoft Fabric', 'Azure Synapse', 'ETL/ELT', 'Python', 'SQL', 'PySpark'],
    references: [
    ],
  },
  {
    period: 'Mayo 2026 - Septiembre 2026 · 5 meses',
    position: 'Ingeniero de datos - Práctica Profesional',
    company: 'Grupo Vesta - Vesta Customs S.A.',
    description: 'Estoy realizando proyectos de ingeniería de datos e ingeniería de software, automatizaciones de procesos, incluyendo ETL, análisis de datos, visualización con Power BI y desarrollo de sistemas para consumo interno.',
    achievements: [
      'API Validador de CAI: Hecha con automatización web scraping sustituyendo procesos operativos manuales por consumo directo de APIs, ofrece respuestas flexibles únicamente en JSON o acompañadas de un reporte PDF generado dinámicamente con respaldo en FileShare Azure, reduciendo los tiempos y costos operativos. Siendo ahora necesaria para más de 3 departamentos.',
      'Estandarización de nomenclaturas para mejorar la consistencia y calidad los BI. Facilitando la captura de errores de actualización o reportes desactualizados desde API service de Power BI.',
      'API Jetstereo: Sabana de datos estructurados para el seguimiento logístico de importaciones en tránsito, gestión de tiempos y administración de contenedores desde su origen hasta su destino final.',
      'API Agrolibano: Sabana de datos para la trazabilidad operativa de las declaraciones de exportaciones agrícolas',
      'Reportes en Power BI para la facilitar la captura de visitas a clientes y licitaciones próximas a vencer.',
      'Sistema Full-stack de consumo interno para llevar seguimiento de las exportaciones e importaciones desde el origen hasta el destino y automatiza la entrega del Record Keeping de Cargill. Hecho bajo los estándares SDLC.',
      'Migración de Dashboard P2P a Stack robusto con Python, DuckDB, Airflow y Astro para la visualización web, mejorando la eficiencia de procesamiento de datos y calidad del reporte.'
    ],
    technologies: ['Python', 'ETL', 'Power BI', 'Web Scraping', 'Angular 21', 'C#', 'SQL SERVER', "API's", 'SDLC', 'Git'],
    references: [
    ],
  },
  {
    period: 'Enero 2026 - Junio 2026 · 6 meses',
    position: 'Desarrollador de Sistemas - Pasante',
    company: 'Universidad Nacional Autónoma de Honduras (UNAH) - DIPP',
    description: 'Asumí la responsabilidad en la modernización del Sistema de Gestión Acádemica de la Universidad Nacional Autónoma de Honduras. Para de más de 70,000 usuarios.',
    achievements: [
      'Implementación de Clean Architecture utilizando Angular y TypeScript para garantizar un código modular, escalable y de fácil mantenimiento.',
      'Aplicación de metodologías del Ciclo de Vida del Desarrollo de Software (SDLC) y estándares de ingeniería para rediseñar y escalar el sistema.'
    ],
    technologies: ['Angular', 'TypeScript', 'JS', 'CSS','HTML5', 'Clean Architecture', 'SDLC'],
    references: [
    ],

  },
  {
    period: 'Enero 2024 - Mayo 2025 · 1 año 5 meses',
    position: 'Desarrollador Principal de IoT & DBA',
    company: 'Logix-UET / Logix GPS',
    roles: [
      {
        title: 'Desarrollador Principal de IoT & DBA',
        period: 'Agosto 2024 - Mayo 2025 · 10 meses',
        isPromotion: true,
        description: 'Asumí la responsabilidad total de los desarrollos del núcleo de negocio de la empresa. Desarrollé y migré todos los procesos empíricos hacia estándares de ingeniería de software profesionalizando el ecosistema IoT desde la arquitectura hasta el despliegue final.',
        achievements: [
          'SDLC y Liderazgo: Migré procesos empíricos a estándares formales de ingeniería de software, acelerando la entrega y fiabilidad de los proyectos.',
          'Arquitectura IoT: Diseñé la arquitectura de datos core que permitió la expansión masiva y escalable del parque de dispositivos IoT activos.',
          'Optimización: Eliminé años de deuda técnica refactorizando y modernizando proyectos legados, logrando reducir en más de la mitad el consumo de datos de red y mejorando el margen financiero.',
          'Implementé estándares de control de versiones y documentación técnica (macro/micro).'
        ]
      },
      {
        title: 'Desarrollador IoT',
        period: 'Enero 2024 - Julio 2024 · 7 meses',
        isPromotion: false,
        description: 'Rol inicial en la organización enfocado en desarrollo IoT.',
        achievements: []
      }
    ],
    technologies: ['C++', 'ESP32', 'Teltonika IoT', 'Git', 'Clean Architecture', 'SDLC', 'DBA - SQL', 'T-SQL'],
    references: [
    ],

  },
]
