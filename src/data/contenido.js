export const contenido = {
  titulo: 'Prevención y mitigación de riesgos ambientales en El Salvador',
  subtitulo: 'Propuesta de Diseño Instruccional y Virtualización de una Unidad de Ciudadanía y Valores',
  integrantes: ['Carlos Josué Morales Ángel', 'Mario Elmer Ramírez Grande', 'Evelin Marisol Velásquez Velásquez'],
  grado: '1.º año de bachillerato', fechas: '30 de noviembre — 4 de diciembre de 2026', asignatura: 'Estudios Sociales / Ciudadanía y Valores',
  enlaces: {
    moodle: 'https://proyectofinal-ciudadaniayvalores.moodlecloud.com/course/view.php?id=9',
    thinglink: 'https://www.thinglink.com/view/scene/2180874060148245348', eco: 'https://gemini.google.com/gem/8c1a98e70c48?usp=sharing',
    canva: 'https://emu-443h90.my.canva.site/gu-a-de-estudio-sobre-riesgos-ambientales', genially: 'https://view.genially.com/6b0266c36891edcf464749e7',
    revista: 'https://drive.google.com/file/d/1bqCOb-TKr3qNztEsEEtHVWnr0N6ueOC2/view', educaplay: 'https://es.educaplay.com/juego/31633458-mision_salvar_nuestra_comunidad.html',
    formulario: 'https://docs.google.com/forms/d/e/1FAIpQLSe63W2gOy1E7nMVUNiQh_ahJofXXpgdTYaeE89XcyaHiFcptg/viewform',
    video: 'https://drive.google.com/file/d/1Er5AxGC_DFjwtHaspCjkWDZVyqgI3j_c/view?usp=drivesdk'
  },
  addie: [
    { id:'analisis', n:'01', name:'Análisis', color:'#37d7f2', short:'Comprender el contexto', summary:'Reconocemos amenazas, vulnerabilidad y necesidades del grupo.', detail:'Partimos del tema curricular de riesgos ambientales y de la necesidad de relacionar amenazas, vulnerabilidad y decisiones cotidianas. El diseño contempla diversidad de acceso, ritmos y formas de participación.' },
    { id:'diseno', n:'02', name:'Diseño', color:'#b69aff', short:'Trazar la experiencia', summary:'Planeamos cinco jornadas, sus metas y evidencias.', detail:'Organizamos cinco jornadas y definimos resultados, actividades y evidencias. La secuencia avanza del reconocimiento de amenazas hacia la prevención y la responsabilidad ciudadana.' },
    { id:'desarrollo', n:'03', name:'Desarrollo', color:'#36d6a0', short:'Crear recursos con propósito', summary:'Creamos recursos digitales para cada momento pedagógico.', detail:'Integramos materiales de consulta y recursos digitales: guía, revista, OVA, actividad lúdica, reto SCORM y recorrido de casos. Cada recurso acompaña un momento pedagógico.' },
    { id:'implementacion', n:'04', name:'Implementación', color:'#ffd166', short:'Acompañar el aprendizaje', summary:'Acompañamos la ruta desde MoodleCloud y el contexto local.', detail:'MoodleCloud ordena el acceso a las actividades y recursos. El docente orienta, ofrece instrucciones claras y conecta los ejemplos con el contexto de cada estudiante.' },
    { id:'evaluacion', n:'05', name:'Evaluación', color:'#ff8293', short:'Recoger evidencias y reflexionar', summary:'Revisamos evidencias y reflexionamos sobre la propuesta.', detail:'La propuesta combina diagnóstico, seguimiento formativo, práctica y cierre. También invita a valorar el diseño mediante un formulario, sin anticipar resultados.' }
  ],
  ruta: [
    { dia:'Lunes · 30 nov.', titulo:'Reconocemos el territorio', foco:'Amenazas naturales y riesgo', recurso:'Cuestionario diagnóstico · guía de estudio', link:'canva', icon:'compass' },
    { dia:'Martes · 1 dic.', titulo:'Comprendemos la vulnerabilidad', foco:'Relación entre amenazas, exposición y vulnerabilidad', recurso:'Actividad SCORM de retos', link:'genially', icon:'layers' },
    { dia:'Miércoles · 2 dic.', titulo:'Analizamos casos', foco:'Lectura del entorno y toma de decisiones', recurso:'Recorrido ThingLink 360', link:'thinglink', icon:'scan' },
    { dia:'Jueves · 3 dic.', titulo:'Practicamos la prevención', foco:'Medidas antes, durante y después', recurso:'Video SCORM · Educaplay', link:'educaplay', icon:'shield' },
    { dia:'Viernes · 4 dic.', titulo:'Actuamos y reflexionamos', foco:'Mitigación y responsabilidad ciudadana', recurso:'Evaluación final · reflexión', link:'moodle', icon:'flag' }
  ],
  estrategias: [
    { n:'01', titulo:'Gamificación', nombre:'Misión: salvar nuestra comunidad', herramienta:'Educaplay', objetivo:'Recuperar y aplicar conceptos de prevención en una dinámica breve de participación.', actividad:'Resolver el juego identificando acciones que ayudan a proteger a la comunidad ante un riesgo ambiental.', participa:'Toma decisiones, contrasta opciones y practica vocabulario del tema.', mediacion:'Presenta el propósito, orienta la lectura de consignas y abre una conversación posterior sobre las decisiones.', evidencia:'Desempeño en la actividad y explicación de las decisiones; no se anticipan calificaciones.', justificacion:'La dinámica lúdica ofrece práctica activa y retroalimentación durante la resolución.', link:'educaplay', color:'cyan', icon:'gamepad-2' },
    { n:'02', titulo:'Aprendizaje basado en retos', nombre:'Reto interactivo SCORM', herramienta:'Genially / SCORM', objetivo:'Aplicar lo aprendido al resolver desafíos secuenciados.', actividad:'Avanzar por retos que requieren observar, interpretar información y seleccionar acciones de prevención.', participa:'Explora el contenido, responde a consignas y revisa su avance en el recurso.', mediacion:'Acompaña el proceso, aclara vocabulario y conecta las respuestas con los principios trabajados.', evidencia:'Respuestas y progreso registrados por la actividad; los resultados dependerán de su aplicación.', justificacion:'Los retos convierten el contenido en decisiones pequeñas y contextualizadas.', link:'genially', color:'violet', icon:'puzzle' },
    { n:'03', titulo:'Aprendizaje basado en casos', nombre:'Exploración inmersiva 360°', herramienta:'ThingLink', objetivo:'Interpretar un escenario y reconocer factores que influyen en el riesgo.', actividad:'Recorrer una escena interactiva, observar sus elementos y proponer medidas pertinentes.', participa:'Examina puntos de interés, interpreta pistas y comunica una propuesta de acción.', mediacion:'Plantea preguntas guía y ofrece una alternativa textual para acompañar la exploración visual.', evidencia:'Análisis del caso y propuesta razonada de prevención o mitigación.', justificacion:'El caso situado ayuda a transferir conceptos al análisis de un entorno cercano.', link:'thinglink', color:'green', icon:'scan' }
  ],
  evaluacion: [
    { etapa:'Diagnóstica', cuando:'Inicio', color:'cyan', instrumento:'Cuestionario inicial de 5 preguntas', evidencia:'Ideas previas sobre amenazas, vulnerabilidad y prevención.', link:'moodle' },
    { etapa:'Formativa', cuando:'Durante', color:'violet', instrumento:'SCORM del martes y video SCORM del jueves', evidencia:'Respuestas a retos y seguimiento de la comprensión.', link:'genially' },
    { etapa:'Práctica', cuando:'Aplicación', color:'green', instrumento:'Educaplay + rúbrica', evidencia:'Aplicación de conceptos y justificación de decisiones.', link:'educaplay' },
    { etapa:'Sumativa', cuando:'Cierre', color:'amber', instrumento:'Examen final en MoodleCloud', evidencia:'Integración de los aprendizajes de la unidad.', link:'moodle' },
    { etapa:'Metacognitiva', cuando:'Reflexión', color:'rose', instrumento:'Consigna: ¿qué acción preventiva puedo promover?', evidencia:'Reflexión sobre responsabilidad y prevención.', link:'moodle' },
    { etapa:'Del diseño', cuando:'Mejora', color:'blue', instrumento:'Formulario Google Forms', evidencia:'Percepción del recorrido y oportunidades de mejora.', link:'formulario' }
  ],
  recursos: [
    { nombre:'Guía de estudio', tipo:'Consulta', valor:'Apoya la revisión y el repaso del tema con un material que puede consultarse durante la ruta.', link:'canva', icon:'book-open' },
    { nombre:'Revista digital', tipo:'Lectura', valor:'Presenta el contenido en formato editorial para ampliar y organizar ideas clave.', link:'revista', icon:'newspaper' },
    { nombre:'EcoPrevención', tipo:'Exploración', valor:'Recurso de consulta para profundizar en acciones de prevención.', link:'eco', icon:'leaf' },
    { nombre:'Recorrido 360°', tipo:'Caso', valor:'Invita a observar el entorno, reconocer elementos del caso y argumentar decisiones.', link:'thinglink', icon:'scan' },
    { nombre:'OVA interactivo', tipo:'Aprendizaje', valor:'Organiza contenidos mediante una experiencia interactiva y retos.', link:'genially', icon:'shapes' },
    { nombre:'Educaplay', tipo:'Práctica', valor:'Propone una práctica lúdica para recuperar conceptos y decidir.', link:'educaplay', icon:'gamepad-2' },
    { nombre:'Video demostrativo', tipo:'Audiovisual', valor:'Complementa el recorrido con una explicación audiovisual del proyecto.', link:'video', icon:'play' },
    { nombre:'Aula MoodleCloud', tipo:'Entorno', valor:'Reúne la secuencia y facilita encontrar actividades y materiales en orden.', link:'moodle', icon:'monitor' }
  ]
};
