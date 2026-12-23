/* Catálogo formativo, en el orden recomendado de estudio.
 * Área:   { id (único), title, desc, courses: [...] }
 * Curso:  { id (único), code, level, title, desc, goals: [...], modules: [...] }
 * Módulo: { id (único en toda la escuela), title, videos: [...] }
 * Vídeo:  { id: 'ID_DE_YOUTUBE', title: '...', note (opcional) }
 * El progreso de cada alumno se guarda por ID de vídeo: se pueden mover vídeos
 * entre cursos sin que nadie pierda lo que ya ha visto. */
(function () {
  'use strict';

  var NEW = '2026-12-23'; // fecha en que se añadieron: se marcan como «Nuevo» durante 30 días
  var SPARK_NOTE = 'Antes esta herramienta se llamaba Gemini Spark. Ahora son «Tareas» y se usan desde la misma caja de texto de Google Gemini.';

  var AREAS = [
    {
      id: 'fundamentos', title: 'Fundamentos y productividad',
      desc: 'La base para trabajar con inteligencia artificial con criterio: cómo funciona, cómo dirigirla y cómo convertirla en un asistente que trabaja por ti.',
      courses: [
        {
          id: 'bases', code: 'F101', level: 'Principiante', title: 'Fundamentos de la inteligencia artificial',
          desc: 'Qué es la IA, cómo funcionan los modelos y cómo darles instrucciones para obtener resultados fiables.',
          goals: ['Entender cómo funcionan los modelos de lenguaje', 'Detectar y evitar respuestas incorrectas', 'Redactar instrucciones (prompts) eficaces'],
          modules: [
            {
              id: 'b1', title: 'Introducción a la inteligencia artificial',
              videos: [
                { id: 'PU8MppMMcCo', title: 'Primeros pasos con la inteligencia artificial' },
                { id: '1DPMTG5LGwo', title: 'Cómo funcionan los modelos de inteligencia artificial' }
              ]
            },
            {
              id: 'b2', title: 'Fiabilidad y limitaciones',
              videos: [
                { id: '2braETkQGQ8', title: 'Por qué la inteligencia artificial se equivoca y cómo evitarlo' }
              ]
            },
            {
              id: 'b3', title: 'Ingeniería de instrucciones',
              videos: [
                { id: 'XlvR6JTRuKo', title: 'Fundamentos de la ingeniería de prompts' },
                { id: '-h0PIjHWvbk', title: 'Cinco prompts de referencia para Google Gemini' }
              ]
            }
          ]
        },
        {
          id: 'asistentes', code: 'F102', level: 'Principiante', title: 'Asistentes, investigación y herramientas de IA',
          desc: 'Crea asistentes a medida, investiga con fuentes propias y domina las herramientas de IA de Google, Claude y ChatGPT.',
          goals: ['Configurar asistentes personalizados (Gems)', 'Investigar y estudiar con NotebookLM', 'Elegir la herramienta adecuada para cada tarea'],
          modules: [
            {
              id: 's1', title: 'Asistentes personalizados',
              videos: [
                { id: 'fvG6tuNeAdI', title: 'Asistentes de IA y Gems' }
              ]
            },
            {
              id: 's2', title: 'Investigación y estudio',
              videos: [
                { id: 'pVxRXpbw1I0', title: 'Investigación con NotebookLM' }
              ]
            },
            {
              id: 's3', title: 'Herramientas de Google',
              videos: [
                { id: 'F3W5Twru-OQ', title: 'Google AI Studio: los modelos de Google en un solo entorno' },
                { id: 'UGXuPonOrTQ', title: 'Gemini Notebook: novedades y funciones' },
                { id: 'Am_6FBB6UzE', title: 'Google Maps con Gemini: siete nuevas capacidades', added: NEW }
              ]
            },
            {
              id: 's4', title: 'Claude y ChatGPT',
              videos: [
                { id: 'z3ZKiSmf0ys', title: 'Claude Opus 5.6: ocho creaciones con una sola instrucción', added: NEW },
                { id: 'CN9Oarng7yk', title: 'Claude Duet: qué es y cómo usarlo', added: NEW },
                { id: 'mehTz7ztyI8', title: 'ChatGPT Plus: siete funciones que conviene activar', added: NEW }
              ]
            }
          ]
        },
        {
          id: 'gemini', code: 'F103', level: 'Intermedio', title: 'Actualización: los modelos de Google Gemini',
          desc: 'Qué aporta cada nueva generación de Gemini y cómo sacarle partido desde el primer día.',
          goals: ['Conocer la familia de modelos Gemini', 'Preparar tu forma de trabajar para Gemini 4', 'Aplicar las nuevas capacidades de Gemini 4 Argon'],
          modules: [
            {
              id: 'g1', title: 'Gemini 3.8',
              videos: [
                { id: 'HBkZ8hIilE4', title: 'Gemini 3.8 Flash: guía de uso' }
              ]
            },
            {
              id: 'g2', title: 'Transición a Gemini 4',
              videos: [
                { id: '-9qRg_GogGc', title: 'Cómo prepararte para Gemini 4' },
                { id: 'WICY9pkRBRs', title: 'Hydrogen, Argon y Carbon: la nueva familia de modelos Gemini' }
              ]
            },
            {
              id: 'g3', title: 'Gemini 4 Argon en la práctica',
              videos: [
                { id: 'x7e6LXuOHVw', title: 'Gemini 4 Argon: cinco novedades clave' },
                { id: 'LFy4VtfReyw', title: 'Gemini 4 Argon: siete nuevas capacidades' }
              ]
            }
          ]
        },
        {
          id: 'spark', code: 'F104', level: 'Intermedio', title: 'Agentes de IA: Tareas de Gemini',
          desc: 'Antes llamadas Gemini Spark, ahora son Tareas y se usan desde la misma caja de texto de Google Gemini. Configúralas, enséñales y deja que trabajen de forma autónoma.',
          goals: ['Configurar un agente que trabaje por ti', 'Darle instrucciones y habilidades (skills)', 'Automatizar tareas que se ejecutan solas'],
          modules: [
            {
              id: 'p1', title: 'Introducción y configuración',
              videos: [
                { id: 'NTf2-xKYqtM', title: 'Qué son las Tareas de Gemini (antes Spark)', note: SPARK_NOTE },
                { id: 'BUJVUaMofYQ', title: 'Cómo configurar las Tareas de Gemini (antes Spark)', note: SPARK_NOTE }
              ]
            },
            {
              id: 'p2', title: 'Instrucciones y habilidades',
              videos: [
                { id: '8DjbIaaicTs', title: 'Cómo dar instrucciones a las Tareas de Gemini (antes Spark)', note: SPARK_NOTE },
                { id: '2TCVcFndXA4', title: 'Qué son las Habilidades (Skills) de Google Gemini' },
                { id: 'pzHNGBckiI4', title: 'Cincuenta nuevas Habilidades (Skills) de Google Gemini' },
                { id: 'Yzm6nXlBt78', title: 'Cómo crear habilidades en las Tareas de Gemini (antes Spark)', note: SPARK_NOTE }
              ]
            },
            {
              id: 'p3', title: 'Automatización desatendida',
              videos: [
                { id: 'aIWWm1rwXd4', title: 'Cómo hacer que las Tareas de Gemini trabajen mientras duermes (antes Spark)', note: SPARK_NOTE }
              ]
            },
            {
              id: 'p4', title: 'Nuevos agentes de Gemini',
              videos: [
                { id: '1J65_HYF9kQ', title: 'El nuevo agente de Google Gemini: funciones y llegada a España', added: NEW },
                { id: 'nD5qvKbLjBI', title: 'Qué son los minis de Google Gemini', added: NEW }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'contenido', title: 'Creación de contenido y producción audiovisual',
      desc: 'Imagen, vídeo, publicidad y redes sociales con calidad profesional, sin cámara ni equipo de producción.',
      courses: [
        {
          id: 'imagenes', code: 'C201', level: 'Intermedio', title: 'Diseño e imagen con IA',
          desc: 'Genera y edita imágenes, iconos y piezas gráficas profesionales sin conocimientos de diseño.',
          goals: ['Generar imágenes con Nano Banana', 'Mantener un estilo visual coherente', 'Editar fotografías y conectar Canva con Gemini'],
          modules: [
            {
              id: 'i1', title: 'Generación de imágenes con Nano Banana',
              videos: [
                { id: 'qM7QGMTSTCw', title: 'Crea imágenes con Nano Banana' },
                { id: 'zIsRjcE0mrA', title: 'Nano Banana: modelos y técnicas avanzadas' }
              ]
            },
            {
              id: 'i5', title: 'Nano Banana 3',
              videos: [
                { id: 'whTlK6fX8SI', title: 'Nano Banana 3: guía de uso', added: NEW },
                { id: '2rACee4piuE', title: 'Nano Banana 3: cinco nuevas capacidades', added: NEW },
                { id: 'cleZ3KQMIsE', title: 'Nano Banana 3 gratis en Google Flow', added: NEW },
                { id: '85LKErC_DtQ', title: 'Nano Banana 3 frente a ChatGPT: doce pruebas', added: NEW }
              ]
            },
            {
              id: 'i2', title: 'Identidad visual e iconografía',
              videos: [
                { id: '-9G0HDHUq_o', title: 'Imágenes con un estilo coherente e iconos con Recraft' }
              ]
            },
            {
              id: 'i3', title: 'Edición con Google Pics',
              videos: [
                { id: 'xC7ZL1qYMic', title: 'Google Pics: cinco funciones que no ofrece Canva' },
                { id: 'VUme8be6JHE', title: 'Google Pics: cómo cambiar el texto de cualquier fotografía' }
              ]
            },
            {
              id: 'i4', title: 'Integración con Canva',
              videos: [
                { id: 'fH6AXOtvR-M', title: 'Cómo conectar Canva con las Tareas de Gemini mediante MCP (antes Spark)', note: SPARK_NOTE }
              ]
            }
          ]
        },
        {
          id: 'video', code: 'C202', level: 'Intermedio', title: 'Producción de vídeo con IA',
          desc: 'Las herramientas y modelos de vídeo actuales, cómo elegir entre ellos y cómo producir más gastando menos.',
          goals: ['Producir vídeo con Flow, Veo y Gemini Omni', 'Elegir el modelo adecuado para cada proyecto', 'Reducir el coste de producción con Higgsfield'],
          modules: [
            {
              id: 'v1', title: 'Herramientas de vídeo de Google',
              videos: [
                { id: 'QO3MIleJ0Yo', title: 'Cómo usar Flow con Veo 3' },
                { id: 'XTGB8muRWFM', title: 'Google Vids: editor de vídeo para tu negocio' },
                { id: 'HGl7NlQLouA', title: 'Gemini Omni 1.2 Flash: guía de uso' },
                { id: 'Pq3IIZ0jALo', title: 'Google Flow con Gemini Omni 1.2 Flash: diez nuevas capacidades' }
              ]
            },
            {
              id: 'v2', title: 'Modelos de vídeo: comparativa y novedades',
              videos: [
                { id: '5eKLC5kDNxk', title: 'Comparativa: Gemini Omni, Veo 3.1, Kling 4.0 y Seedance 2.5' },
                { id: 'H9o05qSNGLk', title: 'Seedance 2.6: cinco nuevas capacidades', added: NEW },
                { id: 'B0URhA3-a5o', title: 'Kling 4.5: siete nuevas capacidades', added: NEW }
              ]
            },
            {
              id: 'v3', title: 'Producción con Higgsfield',
              videos: [
                { id: 'g1dEqF_FAf8', title: 'Qué es Higgsfield Katana y cómo usarlo' },
                { id: 'MoImOgRJpfg', title: 'ChatGPT Astra 6.2 y Higgsfield: cinco nuevas posibilidades' },
                { id: 'P_GrFBp-aUg', title: 'MAGI-2: tres producciones de vídeo a bajo coste' }
              ]
            },
            {
              id: 'v4', title: 'Vídeos de larga duración',
              videos: [
                { id: 'BpexGkDrzn4', title: 'Cómo crear vídeos de 30 segundos paso a paso (Kling 4.0)' }
              ]
            }
          ]
        },
        {
          id: 'formatos', code: 'C203', level: 'Intermedio', title: 'Formatos audiovisuales: virales, series y música',
          desc: 'Formatos de contenido que funcionan hoy en redes, producidos de principio a fin con IA.',
          goals: ['Producir un formato viral desde cero', 'Crear una mini-serie de ficción sin cámara', 'Componer música original con IA'],
          modules: [
            {
              id: 'fo1', title: 'Contenido viral',
              videos: [
                { id: 'xmFHTB8CHYI', title: 'Cómo crear vídeos virales de frutas con IA paso a paso' },
                { id: 'qGtj-JQOOVI', title: 'Muse Video 2: ocho efectos virales', added: NEW }
              ]
            },
            {
              id: 'fo2', title: 'Ficción seriada',
              videos: [
                { id: 'rYiLvo4y9w8', title: 'Cómo crear una mini-serie con IA en cuatro pasos' }
              ]
            },
            {
              id: 'fo3', title: 'Música',
              videos: [
                { id: 'rVuMkYU5S_w', title: 'Google Lyria 3.5: composición musical profesional con IA' }
              ]
            }
          ]
        },
        {
          id: 'marketing', code: 'C204', level: 'Intermedio', title: 'Publicidad y marketing audiovisual',
          desc: 'Vídeos de producto, anuncios, influencers virtuales y presentaciones comerciales con IA.',
          goals: ['Crear el vídeo de un producto sin grabarlo', 'Producir anuncios con tu imagen y tu voz', 'Diseñar presentaciones comerciales'],
          modules: [
            {
              id: 'm1', title: 'Vídeo de producto',
              videos: [
                { id: '3Vegf524ibs', title: 'Cómo crear el vídeo de tu producto con IA sin grabar' },
                { id: '_klriNz3hBA', title: 'Cómo crear anuncios a partir de una sola foto (Claude Fable 5.2 y Higgsfield)' }
              ]
            },
            {
              id: 'm2', title: 'Producción de anuncios',
              videos: [
                { id: 'u-UAU8P-w10', title: 'Cómo crear anuncios con IA para tu negocio' },
                { id: 'zXBoNCagkFo', title: 'Anuncios realistas y de bajo coste con IA para principiantes' },
                { id: 'B-05eMvwFEc', title: 'Anuncios profesionales con tu imagen y tu voz (Seedance 2.5 en 4K)' }
              ]
            },
            {
              id: 'm3', title: 'Influencers y avatares virtuales',
              videos: [
                { id: 'rQjaEciKElA', title: 'Cómo crear un influencer virtual en tres pasos' },
                { id: 'JHcJWzERWJM', title: 'Avatares digitales con HeyGen' }
              ]
            },
            {
              id: 'm4', title: 'Presentaciones comerciales',
              videos: [
                { id: 'dpoA2JEQeqw', title: 'Presentaciones profesionales con Gamma' }
              ]
            }
          ]
        },
        {
          id: 'redes', code: 'C205', level: 'Intermedio', title: 'Contenido para redes sociales',
          desc: 'Define qué publicar y produce el contenido de semanas en pocos minutos.',
          goals: ['Definir una línea de contenido', 'Planificar un mes de publicaciones', 'Producir reels, shorts y TikToks sin grabarte'],
          modules: [
            {
              id: 'r1', title: 'Estrategia de contenido',
              videos: [
                { id: '-0VxlkmW0-Q', title: 'Cómo decidir qué contenido publicar' }
              ]
            },
            {
              id: 'r2', title: 'Producción a escala',
              videos: [
                { id: 'eY2IUEmDNo8', title: 'Cómo crear 30 publicaciones para redes con IA' },
                { id: 'AE9CyEzB6gM', title: 'Diez Tareas de Gemini para crear contenido (antes Spark)', note: SPARK_NOTE },
                { id: 'Tr1PoC6EoGk', title: 'Reels, shorts y TikToks profesionales con IA sin grabarte' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'empresa', title: 'Negocio, ventas y finanzas',
      desc: 'Aplica la IA a tu empresa, entiende cómo decide el cliente y construye un negocio que escale.',
      courses: [
        {
          id: 'negocio', code: 'N301', level: 'Intermedio', title: 'IA aplicada a la empresa',
          desc: 'Automatiza procesos, consigue clientes y descubre nuevas líneas de negocio con IA.',
          goals: ['Automatizar formularios, hojas de cálculo y tareas', 'Captar clientes de forma sistemática', 'Identificar nuevas oportunidades de negocio'],
          modules: [
            {
              id: 'n1', title: 'Automatización de procesos',
              videos: [
                { id: 'xUtWRFn8J2A', title: 'Gemini en Google Forms: formularios en segundos' },
                { id: 'ogNwbm6NFRk', title: 'Hojas de cálculo que trabajan por ti (Excel e IA)' },
                { id: 'L84s3QzqAJQ', title: 'Diez Tareas de Gemini para generar ingresos (antes Spark)', note: SPARK_NOTE }
              ]
            },
            {
              id: 'n2', title: 'Captación de clientes',
              videos: [
                { id: '9RpTC1mE2mw', title: 'Cómo extraer clientes potenciales de Google Maps con Apify' },
                { id: 'HFnGVXsoNe0', title: 'Cómo aparecer en el nuevo buscador de Google con IA' }
              ]
            },
            {
              id: 'n3', title: 'Nuevas líneas de negocio',
              videos: [
                { id: '6loMcPsLLWs', title: 'Cuarenta ideas de negocio con Higgsfield' }
              ]
            },
            {
              id: 'n4', title: 'Una empresa con agentes de IA',
              videos: [
                { id: 'sHkErgDuC7U', title: 'Así funciona una empresa con 53 empleados de IA', added: NEW }
              ]
            }
          ]
        },
        {
          id: 'ventas', code: 'N302', level: 'Intermedio', title: 'Psicología de las ventas',
          desc: 'Por qué la gente compra (o no) y cómo aplicarlo para vender más y diferenciarte de la competencia.',
          goals: ['Identificar por qué no te compran', 'Entender los sesgos que guían la decisión de compra', 'Diferenciarte de la competencia'],
          modules: [
            {
              id: 'vs1', title: 'Barreras de compra',
              videos: [
                { id: 'SuapZ9qWNno', title: 'Por qué los clientes no compran aunque el producto sea bueno' },
                { id: '6ySQmoHw58g', title: 'El error más común al intentar vender' }
              ]
            },
            {
              id: 'vs2', title: 'La decisión del cliente',
              videos: [
                { id: 'LIuc6esQ83Q', title: 'El mecanismo que impulsa una compra no planificada' },
                { id: 'xG8lSj3VFbY', title: 'La prueba social en las ventas' },
                { id: 'D5qgFZGS2nE', title: 'La aversión a la pérdida y cómo la usan las marcas' }
              ]
            },
            {
              id: 'vs3', title: 'Estrategia competitiva',
              videos: [
                { id: 'jACAI8W2Vbo', title: 'Tres pasos para dejar atrás a la competencia' }
              ]
            }
          ]
        },
        {
          id: 'libertad', code: 'N303', level: 'Intermedio', title: 'Finanzas y negocio escalable',
          desc: 'Entiende el dinero, el valor de tu tiempo y cómo hacer crecer tu negocio sin trabajar más horas.',
          goals: ['Distinguir deuda productiva de deuda improductiva', 'Aumentar el valor de tu trabajo', 'Diseñar sistemas que generen ingresos'],
          modules: [
            {
              id: 'f1', title: 'Educación financiera',
              videos: [
                { id: '_F3URYD5tJU', title: 'Deuda buena y deuda mala' },
                { id: 'Mh8M7UNEeZM', title: 'La regla de las dos neveras y la libertad económica' }
              ]
            },
            {
              id: 'f2', title: 'Valor y gestión del tiempo',
              videos: [
                { id: 'tyms3E4MkUI', title: 'Cómo aumentar el valor de tu trabajo' },
                { id: 'KAivnql9-GM', title: 'El coste oculto de decir que sí' }
              ]
            },
            {
              id: 'f3', title: 'Escalabilidad',
              videos: [
                { id: 't70mgVTdYkk', title: 'Crecer sin depender de contratar más personal' },
                { id: 'uu61LEF8yGQ', title: 'Por qué el crecimiento se acelera a partir de 100.000 €' }
              ]
            },
            {
              id: 'f4', title: 'Apalancamiento y sistemas',
              videos: [
                { id: '26EKYpzgkJM', title: 'Apalancamiento' },
                { id: '_nYkBSqfQ_A', title: 'Cómo crear un sistema que genere ingresos por ti' },
                { id: 'BPUQPyUXMqA', title: 'Cómo eliminar las tareas repetitivas de tu día a día' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'tecnologia', title: 'Tecnología y desarrollo',
      desc: 'Construye y publica tus propias aplicaciones con IA, sin depender de un programador.',
      courses: [
        {
          id: 'antigravity', code: 'T401', level: 'Avanzado', title: 'Desarrollo de aplicaciones con Google Antigravity',
          desc: 'Programa de diez sesiones para construir y publicar aplicaciones desde cero.',
          goals: ['Entender el desarrollo con agentes (vibe coding)', 'Crear aplicaciones con IA y base de datos', 'Publicar tu proyecto en internet'],
          modules: [
            {
              id: 'a0', title: 'Introducción al vibe coding',
              videos: [
                { id: 'vbCUu1Fb5Uk', title: 'Qué es el vibe coding' }
              ]
            },
            {
              id: 'a1', title: 'Fundamentos',
              videos: [
                { id: 'ApMWsOuHjPk', title: 'Sesión 1 · Introducción a Antigravity' },
                { id: 'bvEe4b2sBEk', title: 'Sesión 2 · Cómo funcionan los agentes' }
              ]
            },
            {
              id: 'a2', title: 'Integraciones y diseño',
              videos: [
                { id: 'ArlIVy6kWaY', title: 'Sesión 3 · Conecta tu agente con otras herramientas mediante MCP' },
                { id: 'xZDS0XZCaPY', title: 'Sesión 4 · Diseño de interfaces con Google Stitch' }
              ]
            },
            {
              id: 'a3', title: 'Aplicaciones con IA integrada',
              videos: [
                { id: 'Vr1ickiFuCY', title: 'Sesión 5 · Trabaja con cinco aplicaciones a la vez' },
                { id: 'yFbMqe4qcQY', title: 'Sesión 6 · Integra IA en tus aplicaciones' }
              ]
            },
            {
              id: 'a4', title: 'Código y base de datos',
              videos: [
                { id: 'MJfgHc9zGwM', title: 'Sesión 7 · Publica tu código en GitHub' },
                { id: 'LitFHXjgpE0', title: 'Sesión 8 · Aplicación completa con Supabase' }
              ]
            },
            {
              id: 'a5', title: 'Publicación y organización',
              videos: [
                { id: 'sc5WCMAEVC8', title: 'Sesión 9 · Publica tu web en internet' },
                { id: 'qEJ1Z-mY3Qc', title: 'Sesión 10 · Organiza tu ordenador con Antigravity' }
              ]
            },
            {
              id: 'a6', title: 'Equipos de agentes',
              videos: [
                { id: 'g8KkjkvVHsI', title: 'Crea tu equipo de agentes de IA con Antigravity', added: NEW }
              ]
            }
          ]
        }
      ]
    }
  ];

  var courses = [];
  AREAS.forEach(function (a, i) {
    a.n = i + 1;
    a.courses.forEach(function (c) { c.area = a; courses.push(c); });
  });

  window.ESIA_AREAS = AREAS;
  window.ESIA_COURSES = courses;
})();
